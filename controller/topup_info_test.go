package controller

import (
	"net/http/httptest"
	"testing"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/setting/operation_setting"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

type topUpInfoResponse struct {
	Success bool `json:"success"`
	Data    struct {
		PayMethods []map[string]string `json:"pay_methods"`
	} `json:"data"`
}

func TestGetTopUpInfoWeChatDemoVisibility(t *testing.T) {
	gin.SetMode(gin.TestMode)
	paymentSetting := operation_setting.GetPaymentSetting()
	originalConfirmed := paymentSetting.ComplianceConfirmed
	originalTermsVersion := paymentSetting.ComplianceTermsVersion
	originalDemoEnabled := paymentSetting.WeChatPayDemoEnabled
	originalPayMethods := operation_setting.PayMethods
	t.Cleanup(func() {
		paymentSetting.ComplianceConfirmed = originalConfirmed
		paymentSetting.ComplianceTermsVersion = originalTermsVersion
		paymentSetting.WeChatPayDemoEnabled = originalDemoEnabled
		operation_setting.PayMethods = originalPayMethods
	})

	operation_setting.PayMethods = []map[string]string{
		{"name": "微信", "icon": "SiWechat", "type": "wxpay"},
	}

	tests := []struct {
		name                string
		complianceConfirmed bool
		demoEnabled         bool
		wantDemo            bool
		wantWxPay           bool
	}{
		{name: "hidden by default", complianceConfirmed: true, demoEnabled: false, wantDemo: false, wantWxPay: true},
		{name: "hidden without compliance", complianceConfirmed: false, demoEnabled: true, wantDemo: false, wantWxPay: false},
		{name: "visible when both gates pass", complianceConfirmed: true, demoEnabled: true, wantDemo: true, wantWxPay: true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			paymentSetting.ComplianceConfirmed = tt.complianceConfirmed
			paymentSetting.ComplianceTermsVersion = operation_setting.CurrentComplianceTermsVersion
			paymentSetting.WeChatPayDemoEnabled = tt.demoEnabled

			recorder := httptest.NewRecorder()
			ctx, _ := gin.CreateTestContext(recorder)
			GetTopUpInfo(ctx)

			require.Equal(t, 200, recorder.Code)
			var response topUpInfoResponse
			require.NoError(t, common.Unmarshal(recorder.Body.Bytes(), &response))
			require.True(t, response.Success)

			methodCounts := make(map[string]int)
			for _, method := range response.Data.PayMethods {
				methodCounts[method["type"]]++
			}
			if tt.wantDemo {
				assert.Equal(t, 1, methodCounts["wechat_demo"])
			} else {
				assert.Zero(t, methodCounts["wechat_demo"])
			}
			if tt.wantWxPay {
				assert.Equal(t, 1, methodCounts["wxpay"])
			} else {
				assert.Zero(t, methodCounts["wxpay"])
			}
		})
	}
}

func TestGetTopUpInfoWeChatDemoDoesNotDuplicateConfiguredMethod(t *testing.T) {
	gin.SetMode(gin.TestMode)
	paymentSetting := operation_setting.GetPaymentSetting()
	originalConfirmed := paymentSetting.ComplianceConfirmed
	originalTermsVersion := paymentSetting.ComplianceTermsVersion
	originalDemoEnabled := paymentSetting.WeChatPayDemoEnabled
	originalPayMethods := operation_setting.PayMethods
	t.Cleanup(func() {
		paymentSetting.ComplianceConfirmed = originalConfirmed
		paymentSetting.ComplianceTermsVersion = originalTermsVersion
		paymentSetting.WeChatPayDemoEnabled = originalDemoEnabled
		operation_setting.PayMethods = originalPayMethods
	})

	paymentSetting.ComplianceConfirmed = true
	paymentSetting.ComplianceTermsVersion = operation_setting.CurrentComplianceTermsVersion
	paymentSetting.WeChatPayDemoEnabled = true
	operation_setting.PayMethods = []map[string]string{
		{"name": "微信", "type": "wxpay"},
		{"name": "Configured demo", "type": "wechat_demo"},
	}

	recorder := httptest.NewRecorder()
	ctx, _ := gin.CreateTestContext(recorder)
	GetTopUpInfo(ctx)

	var response topUpInfoResponse
	require.NoError(t, common.Unmarshal(recorder.Body.Bytes(), &response))
	methodCounts := make(map[string]int)
	for _, method := range response.Data.PayMethods {
		methodCounts[method["type"]]++
	}
	assert.Equal(t, 1, methodCounts["wxpay"])
	assert.Equal(t, 1, methodCounts["wechat_demo"])
}

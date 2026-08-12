/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, ShieldAlert, Smartphone } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { SectionPageLayout } from '@/components/layout'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { TitledCard } from '@/components/ui/titled-card'
import { formatCurrency } from '@/features/wallet/lib'

const weChatDemoSearchSchema = z.object({
  amount: z.coerce.number().positive().max(1_000_000_000),
  payment: z.coerce.number().nonnegative().max(1_000_000_000),
})

export const Route = createFileRoute('/_authenticated/wallet/wechat-demo')({
  component: WeChatDemoCheckout,
  validateSearch: weChatDemoSearchSchema,
})

function WeChatDemoCheckout() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { amount, payment } = Route.useSearch()
  const demoReference = useMemo(() => {
    // HTTP IP / insecure contexts may lack crypto.randomUUID()
    const id =
      typeof crypto !== 'undefined' &&
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
    return `DEMO-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`
  }, [])

  return (
    <SectionPageLayout>
      <SectionPageLayout.Title>
        {t('WeChat Pay demo checkout')}
      </SectionPageLayout.Title>
      <SectionPageLayout.Content>
        <div className='mx-auto w-full max-w-2xl'>
          <TitledCard
            title={t('WeChat Pay demo')}
            description={t('Interface preview only')}
            icon={<Smartphone className='h-4 w-4' />}
            iconTone='success'
            disableHoverEffect
            contentClassName='space-y-5'
          >
            <Alert variant='destructive'>
              <ShieldAlert className='h-4 w-4' />
              <AlertTitle>{t('No real payment will be made')}</AlertTitle>
              <AlertDescription>
                {t(
                  'This page does not open WeChat Pay, charge any account, create a payment order, or add wallet balance.'
                )}
              </AlertDescription>
            </Alert>

            <dl className='divide-y rounded-lg border'>
              <div className='flex items-center justify-between gap-4 px-4 py-3'>
                <dt className='text-muted-foreground text-sm'>
                  {t('Top-up amount')}
                </dt>
                <dd className='font-medium'>{formatCurrency(amount)}</dd>
              </div>
              <div className='flex items-center justify-between gap-4 px-4 py-3'>
                <dt className='text-muted-foreground text-sm'>
                  {t('Demo payment amount')}
                </dt>
                <dd className='font-medium'>{formatCurrency(payment)}</dd>
              </div>
              <div className='flex items-center justify-between gap-4 px-4 py-3'>
                <dt className='text-muted-foreground text-sm'>
                  {t('Demo reference')}
                </dt>
                <dd className='font-mono text-sm'>{demoReference}</dd>
              </div>
            </dl>

            <p className='text-muted-foreground text-sm'>
              {t(
                'Return to the wallet to end this demonstration. Your balance and billing history remain unchanged.'
              )}
            </p>

            <Button
              className='w-full sm:w-auto'
              onClick={() => navigate({ to: '/wallet' })}
            >
              <ArrowLeft className='h-4 w-4' />
              {t('Return to wallet')}
            </Button>
          </TitledCard>
        </div>
      </SectionPageLayout.Content>
    </SectionPageLayout>
  )
}

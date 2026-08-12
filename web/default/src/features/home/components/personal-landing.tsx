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
import {
  ArrowUpRight,
  Bot,
  Braces,
  CodeXml,
  Cpu,
  Mail,
  Radio,
  Server,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const capabilities = [
  {
    titleKey: 'portfolio.capabilities.ai.title',
    descriptionKey: 'portfolio.capabilities.ai.description',
    icon: Bot,
  },
  {
    titleKey: 'portfolio.capabilities.frontend.title',
    descriptionKey: 'portfolio.capabilities.frontend.description',
    icon: CodeXml,
  },
  {
    titleKey: 'portfolio.capabilities.backend.title',
    descriptionKey: 'portfolio.capabilities.backend.description',
    icon: Braces,
  },
] as const

const stackItems = [
  { label: 'Go', icon: Server },
  { label: 'React', icon: CodeXml },
  { label: 'AI Gateway', icon: Cpu },
  { label: 'Docker', icon: Sparkles },
] as const

export function PersonalLanding() {
  const { t } = useTranslation()

  return (
    <main className='portfolio-tech-surface relative overflow-hidden'>
      <section className='relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden px-6 pt-24 pb-16 md:pt-28'>
        <div
          aria-hidden='true'
          className='portfolio-tech-orb portfolio-tech-orb-a pointer-events-none absolute -z-20'
        />
        <div
          aria-hidden='true'
          className='portfolio-tech-orb portfolio-tech-orb-b pointer-events-none absolute -z-20'
        />
        <div
          aria-hidden='true'
          className='portfolio-tech-grid pointer-events-none absolute inset-0 -z-10'
        />
        <div
          aria-hidden='true'
          className='portfolio-tech-scan pointer-events-none absolute inset-0 -z-10'
        />

        <div className='mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12'>
          <div className='max-w-2xl'>
            <div className='landing-animate-fade-up border-cyan-500/25 bg-background/60 text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium opacity-0 shadow-sm backdrop-blur-md'>
              <span className='relative flex size-2' aria-hidden='true'>
                <span className='absolute inline-flex size-full animate-ping rounded-full bg-cyan-400/50' />
                <span className='relative inline-flex size-2 rounded-full bg-cyan-500' />
              </span>
              {t('portfolio.hero.availability')}
            </div>

            <p className='landing-animate-fade-up mb-3 text-sm font-semibold tracking-[0.22em] text-cyan-600 uppercase opacity-0 [animation-delay:60ms] dark:text-cyan-400'>
              {t('portfolio.hero.role')}
            </p>
            <h1 className='landing-animate-fade-up text-5xl leading-none font-bold tracking-[-0.05em] opacity-0 [animation-delay:120ms] sm:text-6xl md:text-7xl'>
              万博辉
              <span className='text-muted-foreground/35 ml-3 font-normal'>
                /
              </span>
              <span className='ml-3 bg-gradient-to-r from-cyan-600 via-sky-500 to-teal-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-teal-300'>
                Erer
              </span>
            </h1>
            <p className='landing-animate-fade-up text-muted-foreground mt-6 max-w-xl text-lg leading-8 opacity-0 [animation-delay:180ms] md:text-xl'>
              {t('portfolio.hero.introduction')}
            </p>

            <div className='landing-animate-fade-up mt-8 flex flex-wrap gap-3 opacity-0 [animation-delay:240ms]'>
              <Button
                size='lg'
                className='h-11 rounded-full bg-cyan-600 px-6 text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400'
                render={<a href='mailto:erer@vn.com' />}
              >
                <Mail aria-hidden='true' />
                {t('portfolio.hero.contact')}
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='h-11 rounded-full border-cyan-500/30 px-6 hover:border-cyan-500/50 hover:bg-cyan-500/5'
                render={<a href='#capabilities' />}
              >
                {t('portfolio.hero.explore')}
                <ArrowUpRight aria-hidden='true' />
              </Button>
            </div>
          </div>

          <div className='landing-animate-fade-up relative mx-auto w-full max-w-[280px] opacity-0 [animation-delay:300ms] sm:max-w-[300px] lg:mx-0 lg:justify-self-end'>
            <div
              aria-hidden='true'
              className='absolute -inset-6 rounded-[1.75rem] bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(14,165,233,0.14),transparent_50%)]'
            />
            <div
              aria-hidden='true'
              className='absolute -inset-px rounded-[1.35rem] bg-gradient-to-br from-cyan-400/40 via-transparent to-sky-500/30 opacity-80'
            />

            <div className='border-border/60 bg-card/80 relative overflow-hidden rounded-[1.25rem] border p-5 shadow-[0_20px_50px_-28px_rgba(14,116,144,0.45)] backdrop-blur-xl'>
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent'
              />

              <div className='mb-4 flex items-center justify-between'>
                <span className='font-mono text-[11px] tracking-wider text-cyan-700/80 dark:text-cyan-300/80'>
                  01 / PROFILE
                </span>
                <span className='inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-700 dark:text-cyan-300'>
                  <Radio className='size-3' aria-hidden='true' />
                  {t('Systems online')}
                </span>
              </div>

              <div className='flex items-center gap-3.5'>
                <div className='relative size-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-cyan-500/30'>
                  <img
                    src='/personal-avatar.png'
                    alt={t('portfolio.card.label')}
                    className='h-full w-full object-cover'
                  />
                </div>
                <div className='min-w-0'>
                  <p className='text-muted-foreground text-xs'>
                    {t('portfolio.card.label')}
                  </p>
                  <p className='mt-0.5 truncate text-base font-semibold tracking-tight'>
                    万博辉 / Erer
                  </p>
                  <p className='text-muted-foreground mt-0.5 truncate text-xs'>
                    {t('portfolio.hero.role')}
                  </p>
                </div>
              </div>

              <div className='mt-4 border-t border-dashed border-cyan-500/20 pt-4'>
                <p className='text-muted-foreground mb-2 text-[11px] font-medium tracking-[0.16em] uppercase'>
                  {t('Core stack')}
                </p>
                <div className='flex flex-wrap gap-1.5'>
                  {stackItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <span
                        key={item.label}
                        className='border-border/70 bg-background/50 text-foreground/80 inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium'
                      >
                        <Icon
                          className='size-3 text-cyan-600 dark:text-cyan-400'
                          aria-hidden='true'
                        />
                        {item.label}
                      </span>
                    )
                  })}
                </div>
              </div>

              <a
                href='mailto:erer@vn.com'
                className='text-muted-foreground hover:text-foreground focus-visible:ring-ring mt-4 inline-flex w-fit items-center gap-1.5 rounded-sm font-mono text-xs transition-colors outline-none focus-visible:ring-2'
              >
                <Mail className='size-3.5' aria-hidden='true' />
                erer@vn.com
              </a>
            </div>

            <div className='mt-3 grid grid-cols-3 gap-2'>
              {[
                { label: t('AI'), value: 'LLM' },
                { label: t('API'), value: 'Gateway' },
                { label: t('Cloud'), value: 'Docker' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className='border-border/60 bg-card/55 rounded-xl border px-2.5 py-2 text-center backdrop-blur-md'
                >
                  <p className='font-mono text-[10px] tracking-wider text-cyan-700/80 uppercase dark:text-cyan-300/80'>
                    {metric.label}
                  </p>
                  <p className='mt-0.5 text-xs font-semibold'>{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id='capabilities'
        aria-labelledby='capabilities-title'
        className='border-border/50 relative border-y px-6 py-20 md:py-28'
      >
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.08),transparent_55%)]'
        />
        <div className='relative mx-auto max-w-6xl'>
          <AnimateInView className='max-w-2xl'>
            <p className='text-sm font-semibold tracking-[0.2em] text-cyan-600 uppercase dark:text-cyan-400'>
              {t('portfolio.capabilities.eyebrow')}
            </p>
            <h2
              id='capabilities-title'
              className='mt-3 text-3xl font-bold tracking-tight md:text-4xl'
            >
              {t('portfolio.capabilities.title')}
            </h2>
            <p className='text-muted-foreground mt-4 text-base leading-7'>
              {t('portfolio.capabilities.description')}
            </p>
          </AnimateInView>

          <div className='mt-10 grid gap-4 md:grid-cols-3'>
            {capabilities.map((capability, index) => {
              const Icon = capability.icon
              return (
                <AnimateInView key={capability.titleKey} delay={index * 80}>
                  <Card className='border-border/60 bg-card/70 h-full py-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-[0_16px_40px_-28px_rgba(6,182,212,0.55)]'>
                    <CardHeader className='gap-4 px-6'>
                      <div className='flex size-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'>
                        <Icon className='size-5' aria-hidden='true' />
                      </div>
                      <CardTitle className='text-lg'>
                        {t(capability.titleKey)}
                      </CardTitle>
                      <CardDescription className='leading-6'>
                        {t(capability.descriptionKey)}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </AnimateInView>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby='contact-title' className='px-6 py-20 md:py-28'>
        <AnimateInView className='border-border/60 bg-card/70 relative mx-auto max-w-6xl overflow-hidden rounded-3xl border px-6 py-14 text-center backdrop-blur-md md:px-12 md:py-20'>
          <div
            aria-hidden='true'
            className='absolute inset-x-0 top-0 mx-auto h-40 w-2/3 bg-[radial-gradient(circle,rgba(34,211,238,0.2),transparent_70%)] blur-2xl'
          />
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent'
          />
          <div className='relative'>
            <p className='text-sm font-semibold tracking-[0.2em] text-cyan-600 uppercase dark:text-cyan-400'>
              {t('portfolio.contact.eyebrow')}
            </p>
            <h2
              id='contact-title'
              className='mt-3 text-3xl font-bold tracking-tight md:text-5xl'
            >
              {t('portfolio.contact.title')}
            </h2>
            <p className='text-muted-foreground mx-auto mt-4 max-w-xl leading-7'>
              {t('portfolio.contact.description')}
            </p>
            <Button
              size='lg'
              className='mt-8 h-11 rounded-full bg-cyan-600 px-6 text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400'
              render={<a href='mailto:erer@vn.com' />}
            >
              <Mail aria-hidden='true' />
              erer@vn.com
            </Button>
          </div>
        </AnimateInView>
      </section>
    </main>
  )
}

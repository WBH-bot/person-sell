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
import { useRouterState } from '@tanstack/react-router'

import { cn } from '@/lib/utils'

import type { TopNavLink } from '../types'
import { PublicHeader, type PublicHeaderProps } from './public-header'

type PublicLayoutProps = {
  children: React.ReactNode
  showMainContainer?: boolean
  navContent?: React.ReactNode
  headerProps?: Omit<PublicHeaderProps, 'navContent'>
  navLinks?: TopNavLink[]
  showThemeSwitch?: boolean
  showAuthButtons?: boolean
  showNotifications?: boolean
  logo?: React.ReactNode
  siteName?: string
  /** Force black-blue gradient surface. Auto-enabled for pricing/rankings/about/docs. */
  surface?: 'default' | 'black-blue'
}

function shouldUseBlackBlueSurface(pathname: string): boolean {
  return (
    pathname === '/pricing' ||
    pathname.startsWith('/pricing/') ||
    pathname === '/rankings' ||
    pathname.startsWith('/rankings/') ||
    pathname === '/about' ||
    pathname.startsWith('/about/') ||
    pathname === '/docs' ||
    pathname.startsWith('/docs/')
  )
}

export function PublicLayout(props: PublicLayoutProps) {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  })
  const useBlackBlue =
    props.surface === 'black-blue' ||
    (props.surface !== 'default' && shouldUseBlackBlueSurface(pathname))

  return (
    <div
      className={cn(
        'text-foreground relative min-h-svh overflow-x-clip',
        useBlackBlue
          ? 'dark page-surface-black-blue'
          : 'bg-background'
      )}
    >
      <PublicHeader
        navContent={props.navContent}
        navLinks={props.navLinks}
        showThemeSwitch={props.showThemeSwitch}
        showAuthButtons={props.showAuthButtons}
        showNotifications={props.showNotifications}
        logo={props.logo}
        siteName={props.siteName}
        {...props.headerProps}
      />

      {props.showMainContainer !== false ? (
        <main className='container px-4 py-6 pt-20 md:px-4'>
          {props.children}
        </main>
      ) : (
        props.children
      )}
    </div>
  )
}

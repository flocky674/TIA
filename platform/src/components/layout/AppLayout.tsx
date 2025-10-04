import type { PropsWithChildren } from 'react'
import { Sidebar } from './Sidebar'
import { cn } from '../../utils/cn'

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen bg-cream-50 dark:bg-charcoal-700">
      <Sidebar />
      <main className={cn('flex-1 transition-all duration-300 md:ml-70 p-4 md:p-8')}>
        {children}
      </main>
    </div>
  )
}

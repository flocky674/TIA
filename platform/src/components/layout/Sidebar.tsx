import { useState } from 'react'
import { cn } from '../../utils/cn'
import { Link, useLocation } from 'react-router-dom'
import { Brain, BookOpen, LayoutDashboard, MemoryStick, PlugZap } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/knowledge', label: 'Knowledge Base', icon: BookOpen },
  { to: '/skillsmith', label: 'SkillSmith', icon: Brain },
  { to: '/memory', label: 'Team Memory', icon: MemoryStick },
  { to: '/integrations', label: 'Integrations', icon: PlugZap },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-cream-100 dark:bg-charcoal-800 border-r border-brown-600/20 dark:border-white/10 transition-all duration-300 z-20',
        collapsed ? 'w-16' : 'w-70'
      )}
    >
      <div className="h-16 flex items-center px-4 text-slate-900 dark:text-gray-100 justify-between">
        <span className={cn('font-semibold', collapsed && 'sr-only')}>Team Intelligence</span>
        <button
          className="text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-gray-100"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      <nav className="px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium mb-1 transition-colors',
                'text-slate-700 hover:bg-teal-500/10 hover:text-slate-900',
                'dark:text-gray-300 dark:hover:text-white',
                active && 'bg-teal-500/10 text-slate-900 dark:text-white'
              )}
            >
              <Icon size={18} />
              <span className={cn(collapsed && 'sr-only')}>{label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

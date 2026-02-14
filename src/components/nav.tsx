'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Cpu,
  MessageSquare,
  FileText,
  Users,
  Library,
  Code,
  Settings,
  Activity,
  ChevronDown,
} from 'lucide-react'

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Home' },
  { href: '/ops', icon: Activity, label: 'Ops' },
  { href: '/agents', icon: Cpu, label: 'Agents' },
  { href: '/chat', icon: MessageSquare, label: 'Chat' },
  { href: '/content', icon: FileText, label: 'Content' },
  { href: '/comms', icon: Users, label: 'Comms' },
  { href: '/knowledge', icon: Library, label: 'Knowledge' },
  { href: '/code', icon: Code, label: 'Code' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/20 backdrop-blur-xl">
      <div className="flex h-14 items-center justify-between px-4">
        {/* Logo / Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 border border-primary/30">
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <span className="hidden md:block text-sm font-medium text-white/90 tracking-wide">
            MISSION CONTROL
          </span>
          <span className="md:hidden text-sm font-medium text-white/90">
            MC
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                )}
              >
                <item.icon className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg border border-primary/30 bg-primary/10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 text-xs text-white/40">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="hidden sm:inline">LIVE</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export function TabBar({
  tabs,
  baseUrl,
}: {
  tabs: { id: string; label: string; icon?: React.ReactNode }[]
  baseUrl: string
}) {
  const pathname = usePathname()
  const currentTab = pathname.split('?')[0].split('/').pop() || tabs[0]?.id

  return (
    <div className="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/[0.06]">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id
        return (
          <Link
            key={tab.id}
            href={`${baseUrl}?tab=${tab.id}`}
            className={cn(
              'relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200',
              isActive
                ? 'text-white bg-white/10'
                : 'text-white/50 hover:text-white/80'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {isActive && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-md border border-white/10 bg-white/5"
                transition={{ type: 'spring', bounce: 0.1, duration: 0.3 }}
              />
            )}
          </Link>
        )
      })}
    </div>
  )
}

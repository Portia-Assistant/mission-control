'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'muted'
  size?: 'sm' | 'md' | 'lg'
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  ...props
}: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white/80 border-white/10',
    success: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/20',
    error: 'bg-red-500/20 text-red-400 border-red-500/20',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/20',
    muted: 'bg-white/5 text-white/40 border-white/5',
  }

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-2.5 py-1 text-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}

interface StatusDotProps {
  status: 'healthy' | 'warning' | 'error' | 'offline'
  size?: 'sm' | 'md' | 'lg'
  animate?: boolean
}

export function StatusDot({
  status,
  size = 'md',
  animate = true,
}: StatusDotProps) {
  const colors = {
    healthy: 'bg-emerald-400',
    warning: 'bg-amber-400',
    error: 'bg-red-400',
    offline: 'bg-white/20',
  }

  const sizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  }

  return (
    <span
      className={cn(
        'relative flex',
        sizes[size]
      )}
    >
      <span
        className={cn(
          'absolute inline-flex h-full w-full rounded-full',
          colors[status],
          animate && 'animate-ping opacity-75'
        )}
      />
      <span
        className={cn(
          'relative inline-flex rounded-full',
          colors[status],
          sizes[size]
        )}
      />
    </span>
  )
}

interface ProgressBarProps {
  value: number
  max?: number
  variant?: 'default' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export function ProgressBar({
  value,
  max = 100,
  variant = 'default',
  size = 'md',
  showLabel = false,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const variants = {
    default: 'bg-white/20',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-red-500',
  }

  const sizes = {
    sm: 'h-1',
    md: 'h-1.5',
    lg: 'h-2',
  }

  return (
    <div className="w-full">
      <div
        className={cn(
          'w-full rounded-full bg-white/5 overflow-hidden',
          sizes[size]
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            variants[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-white/40">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  )
}

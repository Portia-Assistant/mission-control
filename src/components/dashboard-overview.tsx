'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge, StatusDot, ProgressBar } from '@/components/ui/badge'
import { cn, formatRelativeTime } from '@/lib/utils'
import {
  Server,
  Cpu,
  Clock,
  DollarSign,
  FileText,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from 'lucide-react'

interface SystemHealthCardProps {
  services: {
    name: string
    status: 'healthy' | 'warning' | 'error' | 'offline'
    port?: number
    uptime?: number
  }[]
}

export function SystemHealthCard({ services }: SystemHealthCardProps) {
  const healthyCount = services.filter((s) => s.status === 'healthy').length
  const status = healthyCount === services.length ? 'healthy' : healthyCount > services.length / 2 ? 'warning' : 'error'

  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-primary" />
          <CardTitle>System Health</CardTitle>
        </div>
        <StatusDot status={status} />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between py-1.5"
            >
              <div className="flex items-center gap-2">
                <StatusDot status={service.status} size="sm" />
                <span className="text-sm text-white/80">{service.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {service.port && (
                  <span className="text-xs text-white/40">:{service.port}</span>
                )}
                {service.uptime && (
                  <span className="text-xs text-white/40">
                    {formatRelativeTime(Date.now() - service.uptime)}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface AgentStatusCardProps {
  agents: {
    name: string
    role: string
    status: 'active' | 'idle' | 'error'
    subAgents?: number
    model?: string
  }[]
}

export function AgentStatusCard({ agents }: AgentStatusCardProps) {
  const activeCount = agents.filter((a) => a.status === 'active').length

  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-primary" />
          <CardTitle>Agent Status</CardTitle>
        </div>
        <Badge variant="info">{activeCount} / {agents.length} Active</Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/[0.06]"
            >
              <div className="flex items-center gap-2">
                <StatusDot
                  status={agent.status === 'active' ? 'healthy' : agent.status === 'idle' ? 'warning' : 'error'}
                  size="sm"
                />
                <div>
                  <div className="text-sm text-white/90 font-medium">{agent.name}</div>
                  <div className="text-xs text-white/40">{agent.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {agent.model && (
                  <span className="text-xs text-white/30">{agent.model.split('/').pop()}</span>
                )}
                {agent.subAgents !== undefined && agent.subAgents > 0 && (
                  <Badge variant="muted" size="sm">
                    {agent.subAgents} sub
                  </Badge>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface CronHealthCardProps {
  jobs: {
    name: string
    schedule: string
    status: 'healthy' | 'error'
    lastRun?: number
    consecutiveErrors?: number
  }[]
}

export function CronHealthCard({ jobs }: CronHealthCardProps) {
  const errorCount = jobs.filter((j) => j.status === 'error').length

  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <CardTitle>Cron Health</CardTitle>
        </div>
        <Badge variant={errorCount > 0 ? 'warning' : 'success'} size="sm">
          {errorCount > 0 ? `${errorCount} issues` : 'All clear'}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-1.5">
          {jobs.map((job, i) => (
            <motion.div
              key={job.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center justify-between py-1.5"
            >
              <div className="flex items-center gap-2">
                <StatusDot status={job.status} size="sm" />
                <span className="text-sm text-white/80">{job.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/30 font-mono">{job.schedule}</span>
                {job.lastRun && (
                  <span className="text-xs text-white/30">
                    {formatRelativeTime(job.lastRun)}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface RevenueTrackerCardProps {
  revenue: {
    current: number
    burn: number
    net: number
    change?: number
  }
}

export function RevenueTrackerCard({ revenue }: RevenueTrackerCardProps) {
  const isPositive = revenue.change && revenue.change > 0

  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-primary" />
          <CardTitle>Revenue</CardTitle>
        </div>
        {revenue.change && (
          <Badge
            variant={isPositive ? 'success' : 'error'}
            size="sm"
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3 mr-0.5" />
            ) : (
              <ArrowDownRight className="h-3 w-3 mr-0.5" />
            )}
            {Math.abs(revenue.change).toFixed(1)}%
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-white/40 uppercase tracking-wide">Current</div>
            <div className="text-lg font-semibold text-white">
              ${revenue.current.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs text-white/40 uppercase tracking-wide">Burn</div>
            <div className="text-lg font-semibold text-white/70">
              ${revenue.burn.toLocaleString()}
            </div>
          </div>
          <div>
            <div className="text-xs text-white/40 uppercase tracking-wide">Net</div>
            <div className={cn(
              'text-lg font-semibold',
              revenue.net >= 0 ? 'text-emerald-400' : 'text-red-400'
            )}>
              ${revenue.net.toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface ContentPipelineCardProps {
  pipeline: {
    draft: number
    review: number
    approved: number
    published: number
  }
}

export function ContentPipelineCard({ pipeline }: ContentPipelineCardProps) {
  const total = Object.values(pipeline).reduce((a, b) => a + b, 0)

  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <CardTitle>Content Pipeline</CardTitle>
        </div>
        <Badge variant="muted">{total} Total</Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <ProgressBar
            value={pipeline.published}
            max={total}
            variant="success"
            size="sm"
            showLabel
          />
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Draft: {pipeline.draft}</span>
            <span className="text-amber-400">Review: {pipeline.review}</span>
            <span className="text-blue-400">Approved: {pipeline.approved}</span>
            <span className="text-emerald-400">Published: {pipeline.published}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface QuickStatsCardProps {
  stats: {
    label: string
    value: string | number
    icon?: React.ReactNode
    trend?: 'up' | 'down' | 'stable'
  }[]
}

export function QuickStatsCard({ stats }: QuickStatsCardProps) {
  return (
    <Card variant="elevated" padding="lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <CardTitle>Quick Stats</CardTitle>
        </div>
        <Badge variant="muted" size="sm">AUTO 15S</Badge>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="text-center p-2 rounded-lg bg-white/5"
            >
              <div className="flex items-center justify-center gap-1 mb-1 text-white/40">
                {stat.icon}
                <span className="text-xs uppercase tracking-wide">{stat.label}</span>
              </div>
              <div className="text-xl font-semibold text-white">{stat.value}</div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

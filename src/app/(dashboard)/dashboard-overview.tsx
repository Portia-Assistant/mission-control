'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  SystemHealthCard,
  AgentStatusCard,
  CronHealthCard,
  RevenueTrackerCard,
  ContentPipelineCard,
  QuickStatsCard,
} from '@/components/dashboard-overview'
import { Users, CheckCircle, Clock, Zap } from 'lucide-react'

// Mock data - replace with actual API calls
const mockData = {
  systemHealth: {
    services: [
      { name: 'Gateway', status: 'healthy' as const, port: 18789, uptime: Date.now() - 86400000 },
      { name: 'WhatsApp', status: 'healthy' as const, uptime: Date.now() - 7200000 },
      { name: 'iMessage', status: 'healthy' as const },
      { name: 'Voice Server', status: 'warning' as const, port: 3847 },
      { name: 'Hedgeye Scraper', status: 'healthy' as const },
    ],
  },
  agentStatus: {
    agents: [
      { name: 'Portia', role: 'Primary Assistant', status: 'active' as const, subAgents: 2, model: 'anthropic/claude-opus-4-5' },
      { name: 'Research', role: 'Research Agent', status: 'active' as const, subAgents: 0, model: 'anthropic/claude-haiku-4-5' },
      { name: 'Content', role: 'Content Agent', status: 'idle' as const, subAgents: 0, model: 'anthropic/claude-sonnet-4' },
      { name: 'Coder', role: 'Coding Agent', status: 'active' as const, subAgents: 1, model: 'openai/codex-5-3' },
    ],
  },
  cronHealth: {
    jobs: [
      { name: 'Hedgeye Daily', schedule: '0 10 * * 1-5', status: 'healthy' as const, lastRun: Date.now() - 3600000 },
      { name: 'Email Check', schedule: '*/15 * * * *', status: 'healthy' as const, lastRun: Date.now() - 900000 },
      { name: 'Heartbeat', schedule: '*/30 * * * *', status: 'healthy' as const, lastRun: Date.now() - 1800000 },
      { name: 'Market Brief', schedule: '0 7 * * 1-5', status: 'error' as const, lastRun: Date.now() - 86400000, consecutiveErrors: 2 },
    ],
  },
  revenue: {
    current: 24500,
    burn: 8300,
    net: 16200,
    change: 12.4,
  },
  contentPipeline: {
    draft: 5,
    review: 3,
    approved: 2,
    published: 8,
  },
  quickStats: [
    { label: 'Tasks', value: 12, icon: <CheckCircle className="h-3 w-3" /> },
    { label: 'Pending', value: 4, icon: <Clock className="h-3 w-3" /> },
    { label: 'Active', value: 3, icon: <Zap className="h-3 w-3" /> },
    { label: 'Sessions', value: 7, icon: <Users className="h-3 w-3" /> },
  ],
}

export function DashboardOverview() {
  const [data, setData] = useState<typeof mockData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch data from APIs
    async function fetchData() {
      try {
        const [systemRes, agentsRes, cronRes, revenueRes, contentRes] = await Promise.all([
          fetch('/api/system-state').catch(() => null),
          fetch('/api/agents').catch(() => null),
          fetch('/api/cron-health').catch(() => null),
          fetch('/api/revenue').catch(() => null),
          fetch('/api/content-pipeline').catch(() => null),
        ])

        // For now, use mock data
        setData(mockData)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
        setData(mockData)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    
    // Refresh every 15 seconds
    const interval = setInterval(fetchData, 15000)
    return () => clearInterval(interval)
  }, [])

  if (loading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl p-6 animate-pulse"
          >
            <div className="h-4 w-24 bg-white/10 rounded mb-4" />
            <div className="space-y-2">
              <div className="h-3 bg-white/10 rounded w-full" />
              <div className="h-3 bg-white/10 rounded w-3/4" />
              <div className="h-3 bg-white/10 rounded w-5/6" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
      >
        <SystemHealthCard services={data.systemHealth.services} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <AgentStatusCard agents={data.agentStatus.agents} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <CronHealthCard jobs={data.cronHealth.jobs} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <RevenueTrackerCard revenue={data.revenue} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <ContentPipelineCard pipeline={data.contentPipeline} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <QuickStatsCard stats={data.quickStats} />
      </motion.div>
    </div>
  )
}

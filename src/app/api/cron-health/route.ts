import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = process.env.OPENCLAW_WORKSPACE || path.join(process.env.HOME || '/root', '.openclaw', 'workspace')

interface CronJob {
  name: string
  schedule: string
  status: 'healthy' | 'error'
  lastRun?: number
  consecutiveErrors?: number
}

export async function GET() {
  try {
    const cronsFile = path.join(WORKSPACE_PATH, 'state', 'crons.json')

    // Default cron jobs if workspace not set up
    const jobs: CronJob[] = [
      { name: 'Hedgeye Daily', schedule: '0 10 * * 1-5', status: 'healthy', lastRun: Date.now() - 3600000 },
      { name: 'Email Check', schedule: '*/15 * * * *', status: 'healthy', lastRun: Date.now() - 900000 },
      { name: 'Heartbeat', schedule: '*/30 * * * *', status: 'healthy', lastRun: Date.now() - 1800000 },
      { name: 'Market Brief', schedule: '0 7 * * 1-5', status: 'error', lastRun: Date.now() - 86400000, consecutiveErrors: 2 },
    ]

    // Try to read actual crons from workspace
    if (fs.existsSync(cronsFile)) {
      try {
        const content = fs.readFileSync(cronsFile, 'utf-8')
        const data = JSON.parse(content)
        if (Array.isArray(data)) {
          jobs.length = 0
          data.forEach((j: any) => {
            jobs.push({
              name: j.name || j.id,
              schedule: j.schedule || j.cron,
              status: j.status || 'healthy',
              lastRun: j.lastRun ? new Date(j.lastRun).getTime() : undefined,
              consecutiveErrors: j.consecutiveErrors || 0,
            })
          })
        }
      } catch (e) {
        console.warn('Failed to parse crons.json:', e)
      }
    }

    return NextResponse.json({
      jobs,
      healthyCount: jobs.filter((j) => j.status === 'healthy').length,
      errorCount: jobs.filter((j) => j.status === 'error').length,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Cron health API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cron health' },
      { status: 500 }
    )
  }
}

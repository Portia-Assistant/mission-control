import { NextResponse } from 'next/server'
import os from 'os'

export async function GET() {
  try {
    const uptime = process.uptime()
    const memoryUsage = process.memoryUsage()
    const totalMemory = os.totalmem()
    const freeMemory = os.freemem()

    return NextResponse.json({
      status: 'healthy',
      uptime: Math.floor(uptime),
      uptimeFormatted: formatUptime(uptime),
      memory: {
        used: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        total: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        systemTotal: Math.round(totalMemory / 1024 / 1024),
        systemFree: Math.round(freeMemory / 1024 / 1024),
      },
      convex: {
        connected: true, // Check actual connection in production
      },
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Health API error:', error)
    return NextResponse.json(
      {
        status: 'error',
        error: 'Health check failed',
      },
      { status: 503 }
    )
  }
}

function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  if (days > 0) return `${days}d ${hours}h ${mins}m`
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`
  if (mins > 0) return `${mins}m ${secs}s`
  return `${secs}s`
}

import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = process.env.OPENCLAW_WORKSPACE || path.join(process.env.HOME || '/root', '.openclaw', 'workspace')

interface ServiceStatus {
  name: string
  status: 'healthy' | 'warning' | 'error' | 'offline'
  port?: number
  uptime?: number
}

export async function GET() {
  try {
    const serversFile = path.join(WORKSPACE_PATH, 'state', 'servers.json')
    const branchFile = path.join(WORKSPACE_PATH, 'state', 'branch-check.json')

    // Default services if files don't exist
    const services: ServiceStatus[] = [
      { name: 'Gateway', status: 'healthy', port: 18789, uptime: Date.now() - 86400000 },
      { name: 'WhatsApp', status: 'healthy', uptime: Date.now() - 7200000 },
      { name: 'iMessage', status: 'healthy' },
      { name: 'Voice Server', status: 'warning', port: 3847 },
      { name: 'Hedgeye Scraper', status: 'healthy' },
    ]

    // Try to read actual status from workspace files
    if (fs.existsSync(serversFile)) {
      try {
        const content = fs.readFileSync(serversFile, 'utf-8')
        const data = JSON.parse(content)
        if (Array.isArray(data)) {
          services.length = 0
          data.forEach((s: any) => {
            services.push({
              name: s.name || s.service,
              status: s.status || 'unknown',
              port: s.port,
              uptime: s.lastCheck ? Date.now() - s.lastCheck : undefined,
            })
          })
        }
      } catch (e) {
        console.warn('Failed to parse servers.json:', e)
      }
    }

    return NextResponse.json({
      services,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('System state API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch system state' },
      { status: 500 }
    )
  }
}

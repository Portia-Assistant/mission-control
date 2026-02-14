import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = process.env.OPENCLAW_WORKSPACE || path.join(process.env.HOME || '/root', '.openclaw', 'workspace')

interface RevenueData {
  current: number
  burn: number
  net: number
  change?: number
}

export async function GET() {
  try {
    const revenueFile = path.join(WORKSPACE_PATH, 'state', 'revenue.json')

    // Default revenue if workspace not set up
    const revenue: RevenueData = {
      current: 24500,
      burn: 8300,
      net: 16200,
      change: 12.4,
    }

    // Try to read actual revenue from workspace
    if (fs.existsSync(revenueFile)) {
      try {
        const content = fs.readFileSync(revenueFile, 'utf-8')
        const data = JSON.parse(content)
        revenue.current = data.current || revenue.current
        revenue.burn = data.burn || revenue.burn
        revenue.net = data.net || revenue.net
        revenue.change = data.change || revenue.change
      } catch (e) {
        console.warn('Failed to parse revenue.json:', e)
      }
    }

    return NextResponse.json({
      ...revenue,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Revenue API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch revenue data' },
      { status: 500 }
    )
  }
}

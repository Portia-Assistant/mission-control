import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = process.env.OPENCLAW_WORKSPACE || path.join(process.env.HOME || '/root', '.openclaw', 'workspace')

interface AgentInfo {
  name: string
  role: string
  status: 'active' | 'idle' | 'error'
  model?: string
  subAgents?: number
  soul?: string
}

export async function GET() {
  try {
    const registryFile = path.join(WORKSPACE_PATH, 'agents', 'registry.json')
    const agentsDir = path.join(WORKSPACE_PATH, 'agents')

    // Default agents if workspace not set up
    const agents: AgentInfo[] = [
      {
        name: 'Portia',
        role: 'Primary Assistant',
        status: 'active',
        model: 'anthropic/claude-opus-4-5',
        subAgents: 2,
      },
      {
        name: 'Research',
        role: 'Research Agent',
        status: 'active',
        model: 'anthropic/claude-haiku-4-5',
        subAgents: 0,
      },
      {
        name: 'Content',
        role: 'Content Agent',
        status: 'idle',
        model: 'anthropic/claude-sonnet-4',
        subAgents: 0,
      },
      {
        name: 'Coder',
        role: 'Coding Agent',
        status: 'active',
        model: 'openai/codex-5-3',
        subAgents: 1,
      },
    ]

    // Try to read actual agents from workspace
    if (fs.existsSync(registryFile)) {
      try {
        const content = fs.readFileSync(registryFile, 'utf-8')
        const data = JSON.parse(content)
        if (Array.isArray(data.agents)) {
          agents.length = 0
          data.agents.forEach((a: any) => {
            agents.push({
              name: a.name || a.id,
              role: a.role || 'Agent',
              status: a.status || 'idle',
              model: a.model,
              subAgents: a.subAgents || 0,
            })
          })
        }
      } catch (e) {
        console.warn('Failed to parse agents registry:', e)
      }
    } else if (fs.existsSync(agentsDir)) {
      // Read individual agent directories
      try {
        const entries = fs.readdirSync(agentsDir, { withFileTypes: true })
        const agentDirs = entries
          .filter((e) => e.isDirectory())
          .map((e) => e.name)

        agents.length = 0
        for (const dir of agentDirs) {
          const soulFile = path.join(agentsDir, dir, 'SOUL.md')
          let soul = ''
          if (fs.existsSync(soulFile)) {
            soul = fs.readFileSync(soulFile, 'utf-8')
          }

          agents.push({
            name: dir,
            role: 'Custom Agent',
            status: 'idle',
            subAgents: 0,
            soul,
          })
        }
      } catch (e) {
        console.warn('Failed to read agents directory:', e)
      }
    }

    return NextResponse.json({
      agents,
      count: agents.length,
      activeCount: agents.filter((a) => a.status === 'active').length,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Agents API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch agents' },
      { status: 500 }
    )
  }
}

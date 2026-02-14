import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const WORKSPACE_PATH = process.env.OPENCLAW_WORKSPACE || path.join(process.env.HOME || '/root', '.openclaw', 'workspace')

interface ContentPipeline {
  draft: number
  review: number
  approved: number
  published: number
}

export async function GET() {
  try {
    const queueFile = path.join(WORKSPACE_PATH, 'content', 'queue.md')

    // Default pipeline if workspace not set up
    const pipeline: ContentPipeline = {
      draft: 5,
      review: 3,
      approved: 2,
      published: 8,
    }

    // Try to read actual pipeline from workspace
    if (fs.existsSync(queueFile)) {
      try {
        const content = fs.readFileSync(queueFile, 'utf-8')
        // Parse markdown format with status markers
        const draftMatch = content.match(/\[\[DRAFT\]\]/g)
        const reviewMatch = content.match(/\[\[REVIEW\]\]/g)
        const approvedMatch = content.match(/\[\[APPROVED\]\]/g)
        const publishedMatch = content.match(/\[\[PUBLISHED\]\]/g)

        pipeline.draft = draftMatch?.length || 0
        pipeline.review = reviewMatch?.length || 0
        pipeline.approved = approvedMatch?.length || 0
        pipeline.published = publishedMatch?.length || 0
      } catch (e) {
        console.warn('Failed to parse content queue:', e)
      }
    }

    return NextResponse.json({
      ...pipeline,
      total: Object.values(pipeline).reduce((a, b) => a + b, 0),
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Content pipeline API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch content pipeline' },
      { status: 500 }
    )
  }
}

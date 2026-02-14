import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  // Activity logging
  activities: defineTable({
    type: v.string(), // 'task', 'agent', 'system', 'content', 'communication'
    title: v.string(),
    description: v.optional(v.string()),
    status: v.optional(v.string()), // 'pending', 'in_progress', 'completed', 'failed'
    metadata: v.optional(v.any()),
    timestamp: v.number(),
  }).index('by_timestamp', ['timestamp']),

  // Calendar events
  calendarEvents: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    startTime: v.number(),
    endTime: v.number(),
    type: v.string(), // 'meeting', 'task', 'deadline', 'reminder'
    color: v.optional(v.string()),
    allDay: v.optional(v.boolean()),
    createdAt: v.number(),
  }).index('by_time', ['startTime']),

  // Tasks
  tasks: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    status: v.string(), // 'pending', 'in_progress', 'completed', 'cancelled'
    priority: v.optional(v.string()), // 'low', 'medium', 'high', 'urgent'
    category: v.optional(v.string()),
    dueDate: v.optional(v.number()),
    assignee: v.optional(v.string()),
    metadata: v.optional(v.any()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_status', ['status']),

  // Contacts
  contacts: defineTable({
    name: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    platform: v.optional(v.string()), // 'telegram', 'discord', 'email', 'phone'
    platformId: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    lastContacted: v.optional(v.number()),
    notes: v.optional(v.string()),
    createdAt: v.number(),
  }),

  // Content drafts
  contentDrafts: defineTable({
    title: v.string(),
    body: v.string(),
    platform: v.string(), // 'blog', 'twitter', 'linkedin', 'newsletter', 'website'
    status: v.string(), // 'draft', 'review', 'approved', 'published'
    author: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    publishedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index('by_status', ['status']),

  // Ecosystem products
  ecosystemProducts: defineTable({
    name: v.string(),
    slug: v.string(),
    status: v.string(), // 'active', 'development', 'concept', 'archived'
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    health: v.optional(v.string()), // 'healthy', 'warning', 'critical'
    metrics: v.optional(v.any()),
    links: v.optional(v.array(v.object({
      label: v.string(),
      url: v.string(),
    }))),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),
})

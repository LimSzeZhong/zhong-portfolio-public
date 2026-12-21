import { defineCollection, z } from 'astro:content';

const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    status: z.enum(['draft', 'published']),
    category: z.enum(['transformation', 'systems']),
    orgContext: z.string(),
    role: z.string(),
    timeframe: z.string(),
    outcomeOneLiner: z.string(),
    heroStatement: z.string().optional(),
    tags: z.array(z.string()).max(3),
    impactMetrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    stack: z.array(z.string()),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
          fullWidth: z.boolean().optional(),
        })
      )
      .optional(),
    hasBeforeAfterDemo: z.boolean().optional().default(false),
    hasSvgPipeline: z.boolean().optional().default(false),
    featured: z.boolean().default(true),
    order: z.number(),
    objectiveAndImpact: z.string(),
    liveUrl: z.string().url().optional(),
    liveLabel: z.string().optional(),
    systemBuildIntro: z.string().optional(),
    systemBuildBullets: z
      .array(
        z.object({
          label: z.string(),
          detail: z.string(),
        })
      )
      .optional(),
    solutioningSteps: z
      .array(
        z.object({
          phase: z.string(),
          summary: z.string(),
        })
      )
      .min(3)
      .max(4),
    deepDives: z
      .array(
        z.object({
          title: z.string(),
          optionsConsidered: z.string(),
          approachChosen: z.string(),
          image: z
            .object({
              src: z.string(),
              caption: z.string(),
            })
            .optional(),
          footnote: z.string().optional(),
        })
      )
      .min(1)
      .max(3),
    futureImprovements: z.array(z.string()).min(1).max(4),
  }),
});

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    themeGroup: z.enum([
      'Applied AI & ML Systems',
      'Data Engineering & Systems',
      'Transformation & Governance',
    ]),
    whyReadThis: z.string(),
    topicTag: z.string(),
    externalUrl: z.string().url(),
    parts: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
    publishedAt: z.string(),
    featured: z.boolean().default(true),
    order: z.number(),
  }),
});

export const collections = { work, writing };

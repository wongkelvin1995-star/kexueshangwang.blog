import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    category: z.string(),
    categorySlug: z.string(),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    relatedKeywords: z.array(z.string()).default([]),
    author: z.string().default('科学上网编辑部'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    softwareVersion: z.string().optional(),
    operatingSystem: z.string().optional(),
    verificationStatus: z.string().default('技术资料核验'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    sources: z.array(z.object({ label: z.string(), url: z.string().optional() })).default([]),
    relatedArticles: z.array(z.string()).default([]),
    evidenceType: z.string().default('技术原理与官方文档整理'),
    affiliateDisclosure: z.boolean().default(false),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };

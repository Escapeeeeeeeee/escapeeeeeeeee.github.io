import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { globSync } from 'node:fs';

const text = z.string().trim().min(1);
const common = {
  title: text,
  tags: z.array(text).default([]),
  // 新条目需明确标记为可展示。敏感资料仍应保存在仓库外。
  published: z.boolean().default(false),
};

const sitePathOrUrl = text.refine(
  value => /^\/(?![\/\\])/.test(value) || /^https?:\/\//i.test(value),
  '请使用以 / 开头的站内路径或完整的 HTTP(S) 地址',
);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    ...common,
    shortTitle: text,
    fullName: text.optional(),
    category: text.optional(),
    projectLabel: text.optional(),
    summary: text,
    brief: text.optional(),
    status: z.enum(['completed', 'developing', 'experimental', 'archived']),
    featured: z.boolean().default(false),
    order: z.number().int().positive().default(100),
    demo: sitePathOrUrl.optional(),
    code: sitePathOrUrl.optional(),
    cover: sitePathOrUrl.optional(),
  }),
});

const blog = defineCollection({
  // An empty blog is valid. Skip the glob loader until the first article exists.
  loader: globSync('src/content/blog/**/*.md').length
    ? glob({ base: './src/content/blog', pattern: '**/*.md' })
    : async () => [],
  schema: z.object({
    ...common,
    description: text,
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { projects, blog };

import { getCollection, type CollectionEntry } from 'astro:content';
import { globSync } from 'node:fs';

// glob 根据 Markdown 文件路径生成条目 id，页面路由直接使用 entry.id。
export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects', ({ data }) => data.published);
  return projects.sort((a, b) =>
    Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
}

export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  if (!globSync('src/content/blog/**/*.md').length) return [];
  const posts = await getCollection('blog', ({ data }) => data.published);
  return posts.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

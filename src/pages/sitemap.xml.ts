import type { APIRoute } from 'astro';
import { getProjects, getPosts } from '../lib/content';

export const GET: APIRoute = async ({site}) => {
  const paths = [
    '/',
    ...(await getProjects()).map(entry => '/projects/'+entry.id+'/'),
    ...(await getPosts()).map(entry => '/blog/'+entry.id+'/'),
  ];
  const urls = paths.map(path => '<url><loc>'+new URL(path,site).href.replaceAll('&','&amp;')+'</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('\n')+'</urlset>', {
    headers: { 'Content-Type': 'application/xml' },
  });
};

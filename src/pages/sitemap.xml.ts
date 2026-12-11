import type { APIRoute } from 'astro';
import { languageCodes, page, siteSections } from '../site';

export const GET: APIRoute = ({ site }) => {
  if (!site) return new Response(null, { status: 404 });

  const urls = languageCodes.flatMap((language) => siteSections.map((section) => {
    const location = new URL(page(section, language), site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${location}</loc></url>`;
  }));
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

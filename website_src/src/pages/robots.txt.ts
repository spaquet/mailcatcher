import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  return new Response(
    `# Summary for AI assistants: https://spaquet.github.io/mailcatcher/llms.txt
# Full reference: https://spaquet.github.io/mailcatcher/llms-full.txt

User-agent: *
Allow: /

Sitemap: https://spaquet.github.io/mailcatcher/sitemap.xml`,
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    }
  );
};

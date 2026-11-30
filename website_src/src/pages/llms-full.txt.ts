import type { APIRoute } from 'astro';
import installation from '../../../reference/INSTALLATION.md?raw';
import usage from '../../../reference/USAGE.md?raw';
import advanced from '../../../reference/ADVANCED.md?raw';
import api from '../../../reference/API.md?raw';
import integrations from '../../../reference/INTEGRATIONS.md?raw';
import mcp from '../../../reference/MCP_SETUP.md?raw';
import claudePlugin from '../../../reference/CLAUDE_PLUGIN_SETUP.md?raw';

const repository = 'https://github.com/spaquet/mailcatcher/blob/main';
const introduction = `# MailCatcher NG full reference

> MailCatcher NG is a development SMTP server that catches email and displays it in a web interface.

[Documentation index](https://spaquet.github.io/mailcatcher/llms.txt)`;
const guides = [installation, usage, advanced, api, integrations, mcp, claudePlugin];

export const GET: APIRoute = () => {
  const sections = guides.map(guide =>
    guide.trim().replace(/\]\((?:\.\/)?([A-Z_]+\.md)\)/g, `](${repository}/reference/$1)`)
      .replace('](/screenshots/', `](${repository}/screenshots/`)
  );

  return new Response([introduction, ...sections].join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

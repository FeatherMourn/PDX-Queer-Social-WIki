import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: appName },
    links: [
      { text: 'Start Here', url: '/docs/start-here', active: 'url' },
      { text: 'Server Map', url: '/docs/start-here/server-map' },
      { text: 'Bot Modules', url: '/docs/modules' },
      { text: 'Commands', url: '/docs/reference/commands' },
      { text: 'Programs & Ops', url: '/docs/programs' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

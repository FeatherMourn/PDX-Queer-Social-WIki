import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: appName },
    links: [
      { text: 'Discord Channels', url: '/docs/channels', active: 'nested-url' },
      { text: 'Start Here', url: '/docs/start-here', active: 'nested-url' },
      { text: 'Member Modules', url: '/docs/modules', active: 'nested-url' },
      { text: 'Commands', url: '/docs/reference/commands', active: 'url' },
    ],
  };
}

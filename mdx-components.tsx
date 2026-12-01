import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Steps, Step } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { basePath } from '@/lib/shared';
import { ChannelLink } from '@/components/channel-link';
import { DiscordCard } from '@/components/discord-card';
import { ServerMapBrowser } from '@/components/server-map-browser';
import { CommandDirectory } from '@/components/command-directory';

function MdxImage({ src, alt = '', className, ...props }: ComponentProps<'img'>) {
  const Image = defaultMdxComponents.img;
  return <Image {...props} alt={alt} className={['rounded-xl border border-fd-border my-3 max-w-full h-auto', className].filter(Boolean).join(' ')} src={typeof src === 'string' && src.startsWith('/images/') ? basePath + src : src} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Steps, Step, Tab, Tabs, Callout, Card, Cards, Accordion, Accordions,
    ChannelLink, DiscordCard, ServerMapBrowser, CommandDirectory,
    img: MdxImage,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}

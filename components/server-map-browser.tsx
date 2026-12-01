'use client';

import Link from 'next/link';
import { useState } from 'react';
import { channelWikiHref, cleanChannelTitle } from '@/lib/channel-slugs';
import categories from '@/lib/server-channels.json';
import { ChannelLink } from './channel-link';

export function ServerMapBrowser({ wikiPaths = [] }: { wikiPaths?: string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const publishedPaths = new Set(wikiPaths);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = categories
    .filter(({ name }) => category === 'All' || category === name)
    .map(({ name, channels }) => ({
      name,
      channels: channels.filter((channel) =>
        terms.every((term) => `${name} ${channel.name} ${channel.type}`.toLowerCase().includes(term)),
      ),
    }))
    .filter(({ channels }) => channels.length > 0);

  return (
    <section className="rg-directory">
      <h2>Where Does Everything Live?</h2>
      <input className="rg-search" type="search" aria-label="Search channels" placeholder="Search channels or categories..." value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="rg-filters" role="group" aria-label="Server categories">
        {['All', ...categories.map(({ name }) => name)].map((name) => (
          <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      <p role="status">{results.reduce((count, group) => count + group.channels.length, 0)} channels found</p>
      <div className="rg-grid">
        {results.map(({ name, channels }) => (
          <section className="rg-tile" key={name}>
            <h3>{name}</h3>
            <div className="rg-filters">
              {channels.map((channel) => {
                const href = channelWikiHref(name, channel.name);
                const title = cleanChannelTitle(channel.name);

                return publishedPaths.has(href) ? (
                  <Link key={channel.id} className="rg-channel" href={href}>
                    <span aria-hidden="true">{channel.type === 'Voice' ? '🔊 ' : '#'}</span>
                    {title}
                  </Link>
                ) : (
                  <ChannelLink key={channel.id} id={channel.id} name={title} />
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

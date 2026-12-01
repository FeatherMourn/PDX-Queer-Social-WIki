import type { ReactNode } from 'react';

export function ChannelLink({ id, name, children }: { id: string; name?: string; children?: ReactNode }) {
  return (
    <a className="rg-channel" href={`https://discord.com/channels/1433598414494503015/${id}`} target="_blank" rel="noreferrer">
      <span aria-hidden="true">#</span>{children ?? name?.replace(/^#/, '') ?? 'Open channel'}
    </a>
  );
}

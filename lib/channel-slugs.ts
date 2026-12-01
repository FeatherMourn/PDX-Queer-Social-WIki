export function cleanChannelTitle(raw: string): string {
  return raw.slice(raw.indexOf('┃') + 1).trim().replace(/\s+/g, ' ');
}

export function slugifyDiscordName(raw: string): string {
  return cleanChannelTitle(raw)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\+/g, ' plus ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categorySlug(name: string): string {
  return slugifyDiscordName(name);
}

export function channelSlug(name: string): string {
  return slugifyDiscordName(name);
}

export function channelWikiHref(categoryName: string, channelName: string): string {
  return `/docs/channels/${categorySlug(categoryName)}/${channelSlug(channelName)}`;
}

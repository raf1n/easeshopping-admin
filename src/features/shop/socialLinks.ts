export type SocialLink = { name: string; url: string };

export const linksToSave = (links: SocialLink[]): SocialLink[] =>
  links.map(({ name, url }) => ({ name: name.trim(), url: url.trim() })).filter(({ name, url }) => name && url);

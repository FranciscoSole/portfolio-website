import type { Profile } from '../../models/profile';

export type SocialLink = { network: 'GitHub' | 'LinkedIn'; url: string };

export function contactFor({ email, githubUrl, linkedinUrl }: Profile) {
  const links: SocialLink[] = [];
  if (githubUrl) links.push({ network: 'GitHub', url: githubUrl });
  if (linkedinUrl) links.push({ network: 'LinkedIn', url: linkedinUrl });
  return email || links.length ? { email, links } : null;
}

export type ContactInfo = NonNullable<ReturnType<typeof contactFor>>;

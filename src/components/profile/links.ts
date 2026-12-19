import type { Profile } from '../../models/profile';

export type SocialLink = { network: 'GitHub' | 'LinkedIn'; url: string };

export function profileLinks(profile?: Profile) {
  const channels: SocialLink[] = [];
  if (profile?.linkedinUrl) channels.push({ network: 'LinkedIn', url: profile.linkedinUrl });

  const socials = [...channels];
  if (profile?.githubUrl) socials.unshift({ network: 'GitHub', url: profile.githubUrl });

  const email = profile?.email;
  return { socials, contact: email || channels.length ? { email, channels } : null };
}

export type ContactInfo = NonNullable<ReturnType<typeof profileLinks>['contact']>;

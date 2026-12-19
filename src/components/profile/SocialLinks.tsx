import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import type { SocialLink } from './links';

const icons = { GitHub: Github, LinkedIn: Linkedin };

export function SocialLinks({ links }: { links?: readonly SocialLink[] }) {
  if (!links?.length) return null;
  return (
    <div className="socials">
      {links.map(({ network, url }) => {
        const Icon = icons[network];
        return (
          <a key={network} href={url} target="_blank" rel="noreferrer">
            <Icon size={19} aria-hidden />
            {network}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        );
      })}
    </div>
  );
}

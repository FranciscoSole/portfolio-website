import { Download, MapPin } from 'lucide-react';
import type { Layer, Profile } from '../../models/profile';
import type { Copy } from '../../i18n/messages';
import { ServerDiagram } from '../diagram/ServerDiagram';
import { Clock } from './Clock';
import { ExperienceYears } from './ExperienceYears';
import { SocialLinks } from './SocialLinks';
import type { SocialLink } from './links';

interface IntroProps {
  profile: Profile;
  copy: Copy;
  layers: readonly Layer[];
  links?: readonly SocialLink[];
  experienceSince?: string;
}

export function Intro({ profile, copy, layers, links, experienceSince }: IntroProps) {
  return (
    <section className="intro" id="home" aria-labelledby="name">
      <div className="wrap hero">
        <div className="bio">
          <p className="eyebrow">
            {profile.role}
            {experienceSince && (
              <ExperienceYears since={experienceSince} timeZone={profile.timeZone} copy={copy} />
            )}
          </p>
          <h1 id="name">
            {profile.name}
            <span>.</span>
          </h1>
          <p className="summary">{profile.intro}</p>
          {profile.location && (
            <div className="location">
              <MapPin size={16} aria-hidden /> {profile.location}
              {profile.timeZone && <Clock timeZone={profile.timeZone} />}
            </div>
          )}
          <div className="hero-actions">
            {profile.resumeUrl && (
              <a className="button primary" href={profile.resumeUrl} download>
                <Download size={18} aria-hidden />
                {copy.resume}
              </a>
            )}
            <SocialLinks links={links} />
          </div>
        </div>
        <ServerDiagram layers={layers} label={copy.map} />
      </div>
    </section>
  );
}

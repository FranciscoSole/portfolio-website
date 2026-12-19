import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy as CopyIcon, Download, Github, Linkedin, MapPin } from 'lucide-react';
import type { Profile, Layer } from '../api/contract';
import type { Copy } from '../i18n/messages';
import { ServerDiagram } from './ServerDiagram';

function Clock({ timeZone }: { timeZone: string }) {
  const clock = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'shortOffset',
      });
    } catch {
      return null;
    }
  }, [timeZone]);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!clock) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [clock]);
  return clock ? <time className="clock">{clock.format(now).replace('GMT', 'UTC')}</time> : null;
}

function Socials({ githubUrl, linkedinUrl }: Profile) {
  return (
    <div className="socials">
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noreferrer">
          <Github size={19} aria-hidden />
          GitHub
          <ArrowUpRight size={14} aria-hidden />
        </a>
      )}
      {linkedinUrl && (
        <a href={linkedinUrl} target="_blank" rel="noreferrer">
          <Linkedin size={19} aria-hidden />
          LinkedIn
          <ArrowUpRight size={14} aria-hidden />
        </a>
      )}
    </div>
  );
}

interface ProfileProps {
  profile: Profile;
  copy: Copy;
}

export function Intro({ profile, copy, layers }: ProfileProps & { layers: readonly Layer[] }) {
  return (
    <section className="intro" id="home" aria-labelledby="name">
      <div className="wrap hero">
        <div className="bio">
          <p className="eyebrow">{profile.role}</p>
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
            <Socials {...profile} />
          </div>
        </div>
        <ServerDiagram layers={layers} label={copy.map} />
      </div>
    </section>
  );
}

function Email({ email, copy }: { email: string; copy: Copy }) {
  const [copied, setCopied] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      if (link.current) window.getSelection()?.selectAllChildren(link.current);
    }
  }

  return (
    <div className="contact-row">
      <a href={'mailto:' + email} id="mail" ref={link}>
        {email}
      </a>
      <button type="button" onClick={copyEmail} title={copy.copy} aria-label={copy.copy}>
        {copied ? <Check size={19} /> : <CopyIcon size={19} />}
      </button>
      <span role="status">{copied && copy.copied}</span>
    </div>
  );
}

export function Contact({ profile, copy }: ProfileProps) {
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">{copy.contact}</p>
        <h2>
          {copy.heading}
          <span>.</span>
        </h2>
        {profile.email && <Email email={profile.email} copy={copy} />}
        <div className="end">
          <small>
            © {new Date().getFullYear()} {profile.name}
          </small>
          <Socials {...profile} />
          <a href="#home">
            {copy.back} <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

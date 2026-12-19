import { ArrowUp } from 'lucide-react';
import type { Copy } from '../../i18n/messages';
import type { ContactInfo } from './links';
import { Email } from './Email';
import { SocialLinks } from './SocialLinks';

interface ContactProps {
  name: string;
  contact: ContactInfo;
  copy: Copy;
}

export function Contact({ name, contact, copy }: ContactProps) {
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="eyebrow">{copy.contact}</p>
        <h2>
          {copy.heading}
          <span>.</span>
        </h2>
        <div className="contact-channels">
          {contact.email && <Email email={contact.email} copy={copy} />}
          <SocialLinks links={contact.channels} />
        </div>
        <div className="end">
          <small>
            © {new Date().getFullYear()} {name}
          </small>
          <a href="#home">
            {copy.back} <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

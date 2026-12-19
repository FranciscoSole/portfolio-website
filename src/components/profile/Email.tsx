import { useEffect, useRef, useState } from 'react';
import { Check, Copy as CopyIcon } from 'lucide-react';
import type { Copy } from '../../i18n/messages';

export function Email({ email, copy }: { email: string; copy: Copy }) {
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

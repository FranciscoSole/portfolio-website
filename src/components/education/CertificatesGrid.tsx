import { useId, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { Certification } from '../../models/education';
import { formatMonth } from '../../i18n/dates';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';

const PREVIEW_SIZE = 3;

export function CertificatesGrid({
  certifications,
  language,
}: {
  certifications: readonly Certification[];
  language: LanguageCode;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const firstExtra = useRef<HTMLElement>(null);
  if (!certifications.length) return null;

  const copy = translations[language];
  const remaining = certifications.length - PREVIEW_SIZE;
  const visible = expanded ? certifications : certifications.slice(0, PREVIEW_SIZE);

  function toggle({ currentTarget: button }: MouseEvent<HTMLButtonElement>) {
    const top = button.getBoundingClientRect().top;
    setExpanded(!expanded);

    // Wait for the new rows before moving focus or measuring the shorter list.
    requestAnimationFrame(() => {
      if (!button.isConnected) return;
      if (expanded) {
        button.focus({ preventScroll: true });
        window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
      } else {
        firstExtra.current?.focus({ preventScroll: true });
        firstExtra.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      }
    });
  }

  function certificate(item: Certification, index: number) {
    const firstRevealed = index === PREVIEW_SIZE;
    return (
      <article
        key={item.id}
        className="certificate"
        ref={firstRevealed ? firstExtra : undefined}
        tabIndex={firstRevealed ? -1 : undefined}
      >
        <time dateTime={item.issueDate}>{formatMonth(item.issueDate, language)}</time>
        <div>
          <h4>{item.certification}</h4>
          <p>{item.issuer}</p>
        </div>
        {item.credentialUrl && (
          <a
            href={item.credentialUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${copy.credential} · ${item.certification}`}
          >
            <span>{copy.credential}</span>
            <ArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </article>
    );
  }

  return (
    <div className="certificates">
      <h3>{copy.certifications}</h3>
      <div id={listId}>{visible.map(certificate)}</div>
      {remaining > 0 && (
        <button
          type="button"
          className="certificates-toggle"
          aria-controls={listId}
          aria-expanded={expanded}
          onClick={toggle}
        >
          {expanded ? copy.collapse : copy.moreCertificates.replace('{count}', String(remaining))}
          <span className="sr-only"> · {copy.certifications}</span>
          <ChevronDown size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}

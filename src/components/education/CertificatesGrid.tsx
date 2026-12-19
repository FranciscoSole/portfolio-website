import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { Certification } from '../../models/education';
import { formatMonth } from '../../i18n/dates';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';

const VISIBLE_COUNT = 3;

export function CertificatesGrid({
  certifications,
  language,
}: {
  certifications: readonly Certification[];
  language: LanguageCode;
}) {
  if (!certifications.length) return null;
  const copy = translations[language];

  function certificate(item: Certification) {
    return (
      <article key={item.id} className="certificate">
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
      {certifications.slice(0, VISIBLE_COUNT).map(certificate)}
      {certifications.length > VISIBLE_COUNT && (
        <details
          onToggle={({ currentTarget }) => {
            if (currentTarget.open) {
              currentTarget.querySelector('article')?.scrollIntoView({ block: 'nearest' });
            }
          }}
        >
          <summary>
            <span>
              {copy.moreCertificates} ({certifications.length})
            </span>
            <span>{copy.collapse}</span>
            <ChevronDown size={16} aria-hidden />
          </summary>
          {certifications.slice(VISIBLE_COUNT).map(certificate)}
        </details>
      )}
    </div>
  );
}

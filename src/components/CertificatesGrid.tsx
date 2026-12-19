import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { Certification } from '../api/contract';
import { formatMonth, translations, type LanguageCode } from '../i18n';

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
      <article
        key={item.credentialId ?? item.credentialUrl ?? item.certification + item.issuer}
        className="certificate"
      >
        <time dateTime={item.issueDate ?? undefined}>{formatMonth(item.issueDate, language)}</time>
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
        <details>
          <summary>
            <span>
              {copy.moreCertificates} ({certifications.length})
            </span>
            <span>{copy.collapse}</span>
            <ChevronDown size={16} />
          </summary>
          {certifications.slice(VISIBLE_COUNT).map(certificate)}
        </details>
      )}
    </div>
  );
}

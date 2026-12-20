import { useCallback, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { Copy } from '../../i18n/messages';
import { useDismiss } from '../../hooks/useDismiss';
import { BrandMark } from './BrandMark';
import { ThemeSelector } from './ThemeSelector';
import { useActiveSection, type SectionLink } from './useActiveSection';

interface NavigationProps {
  sections: readonly SectionLink[];
  hasContact: boolean;
  loading: boolean;
  name: string;
  copy: Copy;
  languageSelector: ReactNode;
}

export function Navigation({ sections, hasContact, loading, name, copy, languageSelector }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const header = useDismiss<HTMLElement>(open, close, menu);
  const active = useActiveSection(header.ref, sections, hasContact);

  return (
    <header className="masthead" data-loading={loading || undefined} {...header}>
      <div className="wrap bar">
        <a
          href={sections[0] ? '#' + sections[0].id : '#content'}
          aria-label={`${name} · ${copy.home}`}
          onClick={close}
        >
          <BrandMark />
        </a>
        {loading && <span className="mobile-menu" aria-hidden />}
        {sections.length > 0 && (
          <button
            ref={menu}
            type="button"
            className="mobile-menu"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={copy.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        )}
        <nav className={open ? 'open' : ''} id="navigation" aria-label={copy.nav}>
          {sections.map(({ id, title }) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={close}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="bar-actions" onFocus={close} onPointerDown={close}>
          <div className="preferences">
            <ThemeSelector copy={copy} />
            {languageSelector}
          </div>
          {hasContact && (
            <a
              className="button dark"
              href="#contact"
              aria-current={active === 'contact' ? 'location' : undefined}
              onClick={close}
            >
              {copy.contact} <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

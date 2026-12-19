import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { translations } from '../i18n/messages';

export function Navigation({
  sections,
  hasContact,
  name,
  ...locale
}: ComponentProps<typeof LanguageSelector> & {
  sections: ReadonlyArray<{ id: string; title: string }>;
  hasContact: boolean;
  name: string;
}) {
  const copy = translations[locale.language];
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function update() {
      const anchors = document.querySelectorAll<HTMLElement>('main > section');
      let current = 'home';
      for (const anchor of anchors) {
        if (anchor.getBoundingClientRect().top <= (header.current?.offsetHeight ?? 0) + 16) current = anchor.id;
      }
      if (
        hasContact &&
        window.scrollY > 0 &&
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1
      )
        current = 'contact';
      setActive(current);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [hasContact, locale.language]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  return (
    <header
      className="masthead"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a
          href={sections[0] ? '#' + sections[0].id : '#content'}
          aria-label={`${name} · ${copy.home}`}
          onClick={() => setOpen(false)}
        >
          <img width="58" height="32" src="/fs.svg" alt="" />
        </a>
        {sections.length > 0 && (
          <button
            ref={menu}
            type="button"
            className="mobile-menu"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={copy.menu}
            onClick={() => setOpen(!open)}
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
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="bar-actions">
          <LanguageSelector {...locale} />
          {hasContact && (
            <a
              className="button dark"
              href="#contact"
              aria-current={active === 'contact' ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {copy.contact} <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

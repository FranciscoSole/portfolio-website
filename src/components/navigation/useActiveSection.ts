import { useEffect, useState, type RefObject } from 'react';

export interface SectionLink {
  id: string;
  title: string;
}

export function useActiveSection(
  header: RefObject<HTMLElement>,
  sections: readonly SectionLink[],
  hasContact: boolean,
) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const anchors = sections.map(({ id }) => document.getElementById(id));
    function update() {
      const threshold = (header.current?.offsetHeight ?? 0) + 16;
      let current = 'home';
      for (const anchor of anchors) {
        if (anchor && anchor.getBoundingClientRect().top <= threshold) current = anchor.id;
      }
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(hasContact && window.scrollY > 0 && bottom ? 'contact' : current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [header, sections, hasContact]);

  return active;
}

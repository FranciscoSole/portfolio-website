export const translations = {
  ESP: {
    skip: 'Saltar al contenido',
    nav: 'Navegación principal',
    menu: 'Menú',
    language: 'Idioma',
    home: 'Inicio',
    experience: 'Experiencia',
    stack: 'Stack',
    education: 'Formación',
    certifications: 'Certificaciones',
    contact: 'Contacto',
    resume: 'Descargar CV',
    present: 'Actualidad',
    map: 'Capas del backend',
    details: 'Ver más',
    collapse: 'Ver menos',
    technologies: 'Tecnologías',
    credential: 'Ver credencial',
    moreCertificates: 'Ver todas las certificaciones',
    heading: 'Hablemos',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    back: 'Volver arriba',
    loading: 'Cargando portfolio…',
    error: 'No se pudo cargar el portfolio.',
    empty: 'Todavía no hay información disponible.',
    progress: '% completado',
    graduation: 'Finalización prevista en',
    retry: 'Reintentar',
  },
  ENG: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    menu: 'Menu',
    language: 'Language',
    home: 'Home',
    experience: 'Experience',
    stack: 'Stack',
    education: 'Education',
    certifications: 'Certifications',
    contact: 'Contact',
    resume: 'Download CV',
    present: 'Present',
    map: 'Backend layers',
    details: 'Show more',
    collapse: 'Show less',
    technologies: 'Technologies',
    credential: 'View credential',
    moreCertificates: 'See all certifications',
    heading: 'Get in touch',
    copy: 'Copy email',
    copied: 'Email copied',
    back: 'Back to top',
    loading: 'Loading portfolio…',
    error: 'Unable to load this portfolio.',
    empty: 'No information is available yet.',
    progress: '% complete',
    graduation: 'Expected graduation in',
    retry: 'Retry',
  },
} as const;

export type LanguageCode = keyof typeof translations;
export type Copy = (typeof translations)[LanguageCode];

export function isLanguageCode(code: string): code is LanguageCode {
  return Object.prototype.hasOwnProperty.call(translations, code);
}

export function formatMonth(value: string | null, language: LanguageCode) {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return date
    .toLocaleDateString(language === 'ESP' ? 'es-AR' : 'en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .replace('.', '')
    .replace(' de ', ' ');
}

export function period(start: string | null, end: string | null, language: LanguageCode) {
  if (!start && !end) return '';
  return [formatMonth(start, language), end ? formatMonth(end, language) : translations[language].present]
    .filter(Boolean)
    .join(' — ');
}

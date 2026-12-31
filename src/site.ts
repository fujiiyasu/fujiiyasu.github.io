export const filePreview = import.meta.env.PUBLIC_FILE_PREVIEW === '1';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const languageCodes = ['ja', 'en'] as const;
export const siteSections = ['home', 'research', 'publications', 'robots', 'career', 'detours'] as const;
export type Language = (typeof languageCodes)[number];
export type Section = (typeof siteSections)[number];

export function translated<T>(language: Language, japanese: T, english: T): T {
  return language === 'en' ? english : japanese;
}

export function route(section: Section, language: Language) {
  const parts = [];
  if (language === 'en') parts.push('en');
  if (section !== 'home') parts.push(section);
  return parts.join(filePreview ? '-' : '/');
}

export function page(section: Section = 'home', language: Language = 'ja') {
  const path = route(section, language);
  return filePreview ? `./${path || 'index'}.html` : `${base}/${path ? `${path}/` : ''}`;
}

export function asset(path: string) {
  return filePreview ? `./${path}` : `${base}/${path}`;
}

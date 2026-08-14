export const languages = {
  en: 'English',
  pt: 'Portugues',
};

export const defaultLang = 'en';

/* Shared site-wide constants (language-independent) */
export const site = {
  name: 'Rafael Bressan',
  email: 'rafael@bressan.com.br',
  linkedin: 'https://linkedin.com/in/rafaelbressan',
  linkedinHandle: 'in/rafaelbressan',
};

export const ui = {
  en: {
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'home.headline': 'Product Designer & Venture Builder',
    'home.intro': 'Designing products and building ventures at the intersection of finance, technology, and user experience. Currently at Stone, previously co-founded Trampolin (acquired by Stone), Investtools, and NG.Cash.',
    'about.title': 'About',
    'about.location.label': 'Location',
    'about.location': 'Rio de Janeiro, Brazil',
    'about.currently.label': 'Currently',
    'about.currently': 'Specialist Product Designer at Stone',
    'about.previously.label': 'Previously',
    'about.previously': 'Co-founder at Trampolin (acq. by Stone), Investtools, NG.Cash',
    'about.focus.label': 'Focus',
    'about.focus': 'Product Design, Branding, Venture Building',
    'about.contact.label': 'Contact',
    'about.bio': 'Bio to be written.',
    'footer.location': 'Rio de Janeiro',
    'project.context': 'Context',
    'project.role': 'Role',
    'project.outcome': 'Outcome',
    'project.year': 'Year',
  },
  pt: {
    'nav.work': 'Trabalhos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'home.headline': 'Product Designer & Venture Builder',
    'home.intro': 'Projetando produtos e construindo ventures na intersecção de finanças, tecnologia e experiência do usuário. Atualmente na Stone, anteriormente co-fundou <a href="/pt/work/trampolin">Trampolin</a> (adquirida pela Stone) e <a href="https://www.ng.cash" target="_blank" rel="noopener">NG.Cash</a>.',
    'about.title': 'Sobre',
    'about.location.label': 'Localizacao',
    'about.location': 'Rio de Janeiro, Brasil',
    'about.currently.label': 'Atualmente',
    'about.currently': 'Especialista Product Designer na Stone',
    'about.previously.label': 'Anteriormente',
    'about.previously': 'Co-fundador da Trampolin (adq. pela Stone), InvestTools, NG.Cash',
    'about.focus.label': 'Foco',
    'about.focus': 'Product Design, Branding, Venture Building',
    'about.contact.label': 'Contato',
    'about.bio': 'Bio a ser escrita.',
    'footer.location': 'Rio de Janeiro',
    'project.context': 'Contexto',
    'project.role': 'Funcao',
    'project.outcome': 'Resultado',
    'project.year': 'Ano',
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function t(lang: keyof typeof ui, key: keyof typeof ui[typeof defaultLang]) {
  return ui[lang][key] || ui[defaultLang][key];
}

export function getLocalePath(lang: keyof typeof ui, path: string) {
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

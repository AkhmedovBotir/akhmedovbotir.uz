/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Github,
  Mail,
  Send,
  Phone,
  ExternalLink,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Instagram,
  Linkedin,
  Sun,
  Moon,
} from 'lucide-react';
import data from './data/profile.json';
import { LANGS, LANG_LABELS, useI18n, type Dictionary } from './i18n/I18nProvider';
import { useTheme } from './theme/ThemeProvider';

type ContactSubjectId = keyof Dictionary['form']['subjects'];
type SkillTab = keyof typeof data.skillsByCategory;

const SKILL_TABS = data.skillTabs as SkillTab[];
const CONTACT_SUBJECTS = data.contactSubjects as ContactSubjectId[];

function formatUzPhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('998')) digits = digits.slice(3);
  digits = digits.slice(0, 9);
  if (!digits) return '';
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)} ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
}

const ICONS: Record<string, LucideIcon> = {
  GitHub: Github,
  Telegram: Send,
  Instagram,
  LinkedIn: Linkedin,
};

const TECH_ICONS = [
  { name: 'React', d: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z' },
  { name: 'Next.js', d: 'M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z' },
  { name: 'TypeScript', d: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z' },
  { name: 'Node.js', d: 'M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z' },
  { name: 'Tailwind CSS', d: 'M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z' },
  { name: 'MongoDB', d: 'M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z' },
] as const;

function TechIcons() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-10 md:gap-12">
      {TECH_ICONS.map((icon) => (
        <svg key={icon.name} className="h-8 w-8 fill-muted sm:h-10 sm:w-10 md:h-11 md:w-11" viewBox="0 0 24 24" aria-label={icon.name}>
          <title>{icon.name}</title>
          <path d={icon.d} />
        </svg>
      ))}
    </div>
  );
}

const PROJECT_TONES = [
  'from-orange-500/90 to-red-700',
  'from-sky-500/90 to-blue-800',
  'from-violet-500/90 to-fuchsia-800',
  'from-emerald-500/90 to-teal-800',
  'from-amber-400/90 to-orange-700',
  'from-rose-500/90 to-pink-800',
  'from-cyan-400/90 to-indigo-800',
  'from-lime-400/80 to-green-800',
  'from-neutral-300 to-neutral-700',
];

function companyMark(name: string) {
  const parts = name.replace(/[()]/g, '').split(' ').filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="flex shrink-0 items-center" role="group" aria-label={t.aria.lang}>
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className="px-0.5 text-[10px] text-muted sm:px-1">|</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            className={`inline-flex min-h-11 min-w-8 items-center justify-center px-0.5 text-[10px] font-semibold tracking-wide sm:min-w-9 sm:px-1 sm:text-[11px] ${
              lang === code ? 'text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        </span>
      ))}
    </div>
  );
}

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg"
      aria-label={t.aria.theme}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function App() {
  const { profile } = data;
  const { t } = useI18n();
  const [skillTab, setSkillTab] = useState<SkillTab>(SKILL_TABS[0]);
  const [contactForm, setContactForm] = useState({
    ism: '',
    familiya: '',
    telegram: '',
    telefon: '',
    mavzu: 'umumiy' as ContactSubjectId,
    matn: '',
  });
  const [contactSubmitStatus, setContactSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [contactError, setContactError] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    const onResize = () => {
      if (window.innerWidth >= 768) setNavOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const closeNav = () => setNavOpen(false);
  const skills = data.skillsByCategory[skillTab];

  return (
    <div className="min-h-dvh min-w-0 overflow-x-clip bg-bg text-fg">
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-line bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl min-w-0 items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-8 sm:py-4">
          <a href="#bosh" className="font-script min-w-0 shrink truncate text-[1.75rem] leading-none sm:text-3xl md:text-4xl">
            {profile.firstName}
          </a>
          <nav className="hidden min-w-0 items-center gap-5 text-sm lg:gap-8 md:flex">
            {data.nav.map(({ id, href }) => (
              <a key={href} href={href} className="whitespace-nowrap text-muted hover:text-fg">
                {t.nav[id as keyof typeof t.nav]}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center">
            <LangSwitch />
            <ThemeSwitch />
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="flex h-11 w-11 items-center justify-center md:hidden"
              aria-label={t.aria.menu}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {navOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-bg pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-script text-3xl leading-none">{profile.firstName}</span>
            <button type="button" onClick={closeNav} className="flex h-11 w-11 items-center justify-center" aria-label={t.aria.close}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex items-center gap-1 px-4 pb-4">
            <LangSwitch />
            <ThemeSwitch />
          </div>
          <nav className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pt-2 text-2xl">
            {data.nav.map(({ id, href }) => (
              <a key={href} href={href} onClick={closeNav} className="py-1">
                {t.nav[id as keyof typeof t.nav]}
              </a>
            ))}
          </nav>
        </div>
      )}

      <main className="mx-auto max-w-5xl min-w-0 px-4 pt-[calc(4.75rem+env(safe-area-inset-top))] sm:px-8 sm:pt-[calc(5.5rem+env(safe-area-inset-top))]">
        <section id="bosh" className="flex flex-col items-center pt-8 pb-16 text-center sm:pt-14 sm:pb-28">
          <div className="avatar-ring mb-6 rounded-full p-[3px] sm:mb-8">
            <img
              src={profile.avatar}
              alt={profile.fullName}
              className="h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36 md:h-44 md:w-44"
            />
          </div>
          <h1 className="max-w-3xl text-[1.75rem] font-extrabold leading-[1.15] tracking-tight break-words sm:text-4xl md:text-5xl lg:text-6xl">
            {t.hero.headline}{' '}
            <span className="hero-gradient">{t.hero.headlineAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base">
            {t.hero.bio}
          </p>
          <div className="mt-7 flex w-full max-w-sm flex-col items-stretch gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <a href="#boglanish" className="btn-solid">
              {t.hero.ctaContact}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline">
              GitHub
            </a>
          </div>
        </section>

        <section className="pb-16 text-center sm:pb-28">
          <p className="text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
            {t.skills.label}
          </p>
          <TechIcons />
          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2 sm:mt-10">
            {SKILL_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSkillTab(tab)}
                className={`min-h-9 rounded-full px-3 py-1.5 text-xs ${
                  skillTab === tab ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
                }`}
              >
                {t.skills.tabs[tab]}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2 sm:mt-6">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full bg-card px-3 py-1.5 text-xs text-muted">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="loyihalar" className="pb-20 sm:pb-28">
          <h2 className="mb-8 text-center text-2xl font-extrabold tracking-wide text-projects uppercase sm:text-3xl md:text-4xl">
            {t.sections.projects}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((project, i) => {
              const copy = t.projects[project.id as keyof typeof t.projects];
              return (
                <a
                  key={project.id}
                  href={project.github ?? profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-xl bg-card"
                >
                  <div className={`flex h-24 items-end bg-gradient-to-br px-4 py-3 ${PROJECT_TONES[i % PROJECT_TONES.length]}`}>
                    <p className="text-left text-lg font-extrabold leading-tight text-white/95">
                      {copy.title}
                    </p>
                  </div>
                  <div className="flex items-start justify-between gap-2 px-4 py-3">
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted">{copy.description}</p>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted group-hover:text-fg" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section id="tajriba" className="pb-20 sm:pb-28">
          <h2 className="mb-8 text-center text-3xl font-extrabold tracking-wide text-experience uppercase sm:mb-12 sm:text-4xl md:text-5xl">
            {t.sections.experience}
          </h2>
          <ul className="space-y-10">
            {data.experience.map((exp) => {
              const copy = t.experience[exp.id as keyof typeof t.experience];
              return (
                <li key={exp.id} className="flex min-w-0 gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-xs font-semibold">
                    {companyMark(exp.company)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <h3 className="font-semibold break-words">
                        {copy.role} {t.sections.at} {exp.company}
                      </h3>
                      <p className="shrink-0 text-sm text-muted sm:text-right">{copy.period}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed break-words text-muted">{copy.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="talim" className="pb-16 sm:pb-24">
          <h2 className="mb-10 text-2xl font-bold">{t.sections.education}</h2>
          <ul className="space-y-8">
            {data.education.map((item) => {
              const copy = t.education[item.id as keyof typeof t.education];
              return (
                <li key={item.id} className="flex min-w-0 gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-xs font-semibold">
                    {item.mark}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold break-words">{copy.school}</h3>
                    <p className="text-sm break-words text-muted">{copy.field} · {copy.period}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="yutuqlar" className="pb-16 sm:pb-24">
          <h2 className="mb-8 text-2xl font-bold">{t.sections.achievements}</h2>
          <ul className="space-y-4">
            {data.achievements.map((award) => (
              <li key={award.id}>
                <a href={award.link} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-2 text-sm break-words hover:underline">
                  {t.achievements[award.id as keyof typeof t.achievements]} · {award.org}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="boglanish" className="pb-10 sm:pb-16">
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">{t.sections.contact}</h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            {t.form.intro}
          </p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-flex max-w-full items-center gap-2 text-sm break-all hover:underline">
            <Mail className="h-4 w-4 shrink-0" />
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="mt-2 flex max-w-full items-center gap-2 text-sm text-muted hover:text-fg hover:underline">
            <Phone className="h-4 w-4 shrink-0" />
            {profile.phone}
          </a>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!contactForm.ism.trim() || !contactForm.matn.trim()) {
                setContactError(t.form.required);
                setContactSubmitStatus('error');
                return;
              }
              setContactSubmitStatus('loading');
              setContactError('');
              try {
                const res = await fetch('/api/contact', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(contactForm),
                });
                const payload = await res.json() as { error?: string };
                if (!res.ok) throw new Error(payload.error || t.form.fail);
                setContactSubmitStatus('success');
                setContactForm({ ism: '', familiya: '', telegram: '', telefon: '', mavzu: 'umumiy', matn: '' });
              } catch (err) {
                setContactSubmitStatus('error');
                setContactError(err instanceof Error ? err.message : t.form.error);
              }
            }}
            className="mt-10 grid w-full max-w-xl gap-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                id="contact-ism"
                type="text"
                value={contactForm.ism}
                onChange={(e) => setContactForm((s) => ({ ...s, ism: e.target.value }))}
                placeholder={t.form.name}
                className="input-dark"
              />
              <input
                type="text"
                value={contactForm.familiya}
                onChange={(e) => setContactForm((s) => ({ ...s, familiya: e.target.value }))}
                placeholder={t.form.surname}
                className="input-dark"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={contactForm.telegram}
                onChange={(e) => setContactForm((s) => ({ ...s, telegram: e.target.value }))}
                placeholder={t.form.telegram}
                className="input-dark"
              />
              <div className="flex min-w-0 overflow-hidden rounded-xl bg-card focus-within:ring-1 focus-within:ring-fg/20">
                <span className="flex shrink-0 items-center border-r border-line px-4 text-base text-muted sm:text-sm">
                  +998
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={contactForm.telefon}
                  onChange={(e) => setContactForm((s) => ({ ...s, telefon: formatUzPhone(e.target.value) }))}
                  placeholder="90 123 45 67"
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-fg placeholder:text-muted focus:outline-none sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {CONTACT_SUBJECTS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setContactForm((s) => ({ ...s, mavzu: id }))}
                  className={`min-h-9 rounded-full px-3 py-1.5 text-xs ${
                    contactForm.mavzu === id ? 'bg-fg text-bg' : 'bg-card text-muted'
                  }`}
                >
                  {t.form.subjects[id]}
                </button>
              ))}
            </div>
            <textarea
              rows={4}
              value={contactForm.matn}
              onChange={(e) => setContactForm((s) => ({ ...s, matn: e.target.value }))}
              placeholder={t.form.message}
              disabled={contactSubmitStatus === 'loading'}
              className="input-dark resize-none disabled:opacity-60"
            />
            {contactError && <p className="text-sm text-projects">{contactError}</p>}
            {contactSubmitStatus === 'success' && <p className="text-sm text-experience">{t.form.success}</p>}
            <button type="submit" disabled={contactSubmitStatus === 'loading'} className="btn-solid w-full sm:w-fit disabled:opacity-60">
              {contactSubmitStatus === 'loading' ? t.form.sending : t.form.submit}
            </button>
          </form>
        </section>
      </main>

      <footer className="mx-auto flex max-w-5xl min-w-0 flex-col gap-4 px-4 pt-8 pb-[max(2rem,calc(1.25rem+env(safe-area-inset-bottom)))] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex gap-4">
          {data.socialLinks.map(({ label, href }) => {
            const Icon = ICONS[label];
            return (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center text-muted hover:text-fg" title={label}>
                {Icon ? <Icon className="h-5 w-5" /> : label}
              </a>
            );
          })}
        </div>
        <p className="text-xs text-muted/60">© {new Date().getFullYear()} {profile.fullName}</p>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-fg text-bg transition sm:right-8 ${
          showScrollTop ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ bottom: 'max(1.25rem, calc(0.75rem + env(safe-area-inset-bottom, 0px)))' }}
        aria-label={t.aria.top}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

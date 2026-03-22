/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Github,
  Mail,
  Send,
  Phone,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  MapPin,
  Calendar,
  Instagram,
  Linkedin,
  Menu,
  X,
  Code2,
  FolderOpen,
  ArrowUp,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** 90 123 45 67 formatlash (+998 dan keyingi qism) */
function formatUzPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 9);
  if (!digits) return '';
  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)} ${digits.slice(2)}`;
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
}

const NAV_LINKS = [
  { label: "Tajriba", href: '#tajriba' },
  { label: "Ko'nikmalar", href: '#konikmalar' },
  { label: "Ta'lim", href: '#talim' },
  { label: 'Yutuqlar', href: '#yutuqlar' },
  { label: "Loyihalar", href: '#loyihalar' },
] as const;

/** Ko'nikmalar — sohalar bo'yicha */
const SKILL_TABS = ['Barchasi', 'Frontend', 'Backend', 'Mobile', 'DevOps'] as const;

const skillsByCategory: Record<(typeof SKILL_TABS)[number], string[]> = {
  Barchasi: [
    'HTML', 'CSS', 'SASS', 'JavaScript', 'TypeScript', 'React.js', 'Vue.js', 'Next.js',
    'Bootstrap', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Chakra UI', 'Shadcn UI',
    'Framer Motion', 'styled-components', 'Zustand', 'Vite', 'Node.js', 'Express.js',
    'GraphQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Socket.io', 'Prisma',
    'Sequelize', 'React Native', 'Expo', 'React Navigation', 'Docker', 'Nginx', 'Apache',
    'PM2', 'Git', 'GitHub', 'VPS', 'Linux', 'Figma',
  ],
  Frontend: [
    'HTML', 'CSS', 'SASS', 'JavaScript', 'TypeScript', 'React.js', 'Vue.js', 'Next.js',
    'Bootstrap', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Chakra UI', 'Shadcn UI',
    'Framer Motion', 'styled-components', 'Zustand', 'Vite',
  ],
  Backend: [
    'Node.js', 'Express.js', 'GraphQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis',
    'SQLite', 'Socket.io', 'Prisma', 'Sequelize',
  ],
  Mobile: ['React Native', 'Expo', 'React Navigation'],
  DevOps: ['Docker', 'Nginx', 'Apache', 'PM2', 'Git', 'GitHub', 'VPS', 'Linux', 'Figma'],
};

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  yearStart: number;
  yearEnd: number | null;
};

const experience: ExperienceItem[] = [
  {
    company: 'Talab va Taklif Savdo Agency (TTSA)',
    role: 'Frontend / Full-Stack dasturchi',
    period: 'May 2025 — hozirgacha',
    location: 'Andijon',
    description:
      "Noldan savdo-logistika ekotizimini ishlab chiqdim: unda agentlar, savdo nuqtalari, kontragentlar va yetkazib beruvchilar yagona tizimga birlashtirilib, savdo va biznes jarayonlari to‘liq avtomatlashtirildi. Marketplace loyihasini yaratdim — Android ilovasi React Native (Expo) asosida, veb-platformasi esa React.js, Tailwind CSS va Framer Motion yordamida ishlab chiqildi (sayt, admin va manager panellari bilan). Backend qismi uchun Node.js, Express.js va MongoDB asosida yagona monolit arxitektura loyihalab, amaliyotga joriy qildim. Admin panelda xodimlar va rollarni boshqarish, moliyaviy operatsiyalar, analitika va buyurtmalar nazoratini yo‘lga qo‘ydim. Shuningdek, nomzodlarni jalb qilish, o‘qitish va sertifikatlashni o‘z ichiga olgan rekruting tizimini ishlab chiqdim. “Muborak Business Club” loyihasida ishtirok etdim hamda hozirda OPEN va UZUM orqali savdolarni nazorat qilish uchun hisobot tizimi va kompaniyalar uchun HRM tizimi ustida ishlamoqdaman.",
    yearStart: 2025,
    yearEnd: null,
  },
  {
    company: 'Sarget IT Academy',
    role: 'Frontend / Full-Stack dasturchi, mentor',
    period: 'Aprel 2025 — Oktyabr 2025',
    location: 'Andijon',
    description:
      "Frontend, Backend, Mobile Development va boshqa IT yo‘nalishlari bo‘yicha talabalarni o‘qitdim. 100 dan ortiq talabani boshlang‘ich darajadan boshlab ilk real loyihalarigacha va ishga joylashish bosqichigacha tayyorladim. Akademiya uchun ichki IT yechimlarni ishlab chiqib, amaliyotga joriy qildim — jumladan, LMS platformasi, talabalar hisobini yuritish tizimi, CRM hamda mobil ilova. Shuningdek, loyihalar uchun talablarni tahlil qilish va yechimlar arxitekturasini loyihalash jarayonlarida faol ishtirok etdim.",
    yearStart: 2025,
    yearEnd: 2025,
  },
  {
    company: 'Winstrike Group',
    role: 'Frontend / Full-Stack dasturchi',
    period: 'Noyabr 2024 — Mart 2025',
    location: 'Toshkent',
    description:
      "Startapni noldan ishlab chiqishda ishtirok etdim — iCup Launcher ga muqobil yechim sifatida Warcraft o‘yinchilari hamjamiyati uchun mo‘ljallangan platformani yaratishda qatnashdim. Mixmall tizimini ishlab chiqdim (marketplace, admin panel va kuryerlar uchun mobil ilova). Shuningdek, OrzuCRM va MilliyCRM kabi CRM yechimlarini hamda Toshkentdagi uchta o‘yin klubida joriy etilgan Bar System tizimini yaratdim. Loyihalarda React, Next.js, Node.js, MongoDB va React Native texnologiyalaridan foydalanib, kengaytiriladigan (scalable) arxitektura tamoyillariga amal qildim.",
    yearStart: 2024,
    yearEnd: 2025,
  },
  {
    company: 'Andijon viloyat teri-tanosil kasalliklari dispanseri',
    role: 'Frontend dasturchi / IT mutaxassisi',
    period: 'Fevral 2023 — Noyabr 2024',
    location: 'Andijon',
    description:
      "Davlat tibbiyot muassasasida kompyuter tizimlari va ichki IT infratuzilmasining texnik qo‘llab-quvvatlanishini ta’minladim. Xodimlarni tibbiyot, HRM, statistika va buxgalteriya yo‘nalishlaridagi dasturiy hamda axborot tizimlari bilan ishlashga o‘rgatdim. Shu bilan birga, frontend dasturchi sifatida rivojlanib, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Chakra UI va Material UI texnologiyalarini amaliyotda qo‘lladim. Ichki veb-interfeyslarni, jumladan CRM’ga o‘xshash admin panellarni ishlab chiqish va qo‘llab-quvvatlashda ishtirok etib, ichki va tashqi API’lar bilan integratsiyalarni amalga oshirdim. Bundan tashqari, kichik veb-loyihalar yaratib, frilans buyurtmalarni bajardim hamda xavfsizlik va barqarorlik talablarini hisobga olgan holda ma’muriy va tibbiy tizimlarni loyihalash bo‘yicha amaliy tajriba orttirdim.",
    yearStart: 2023,
    yearEnd: 2024,
  },
  {
    company: 'Barkamol Avlod Andijon',
    role: 'Frontend Mentor / Frontend Developer',
    period: 'Sentabr 2022 — Fevral 2023',
    location: 'Andijon',
    description:
      "Frontend Mentor va Frontend Developer sifatida o‘qituvchilik hamda amaliy dasturchilik faoliyatini birgalikda olib bordim. Frontend va Foundation yo‘nalishlari bo‘yicha 30 dan ortiq talabani, shuningdek, kompyuter savodxonligi kursida yana qariyb 30 nafar tinglovchini tayyorladim. HTML, CSS, JavaScript va veb-dasturlash asoslari bo‘yicha nazariy hamda amaliy mashg‘ulotlar o‘tkazdim. “Barkamol Avlod Andijon” rasmiy saytini ishlab chiqish va ishga tushirish jarayonida qatnashib, frontend qismini yaratish, backend bilan integratsiya va testlash uchun mas’ul bo‘ldim. Shu bilan birga, React.js’ni chuqur o‘rganib, Material UI, Chakra UI va Ant Design kabi UI kutubxonalarini o‘zlashtirdim hamda React asosida o‘quv va amaliy loyihalar ishlab chiqdim.",
    yearStart: 2022,
    yearEnd: 2023,
  },
  {
    company: 'Digital City Andijon',
    role: 'Frontend React Developer (stajyor)',
    period: 'May 2022 — Sentabr 2022',
    location: 'Andijon',
    description:
      "Frontend React Developer pozitsiyasida stajirovka o‘tab, 100 dan ortiq nomzodlar orasidan tanlab olindim. Qisqa vaqt ichida React’ni chuqur o‘zlashtirib, sportga oid veb-platforma (yangiliklar, statistika, qidiruv va arenalarni bron qilish) ishlab chiqilishiga faol qo‘shildim. Asosiy frontend modullarni yaratdim va backend API bilan integratsiya jarayonlarida ishtirok etdim. Shuningdek, Git va task-tracking tizimlari yordamida jamoaviy dasturlash tajribasini orttirdim.",
    yearStart: 2022,
    yearEnd: 2022,
  },
];

const achievements = [
  { title: 'Node.js Praktikum', org: 'Mohirdev', link: 'https://assets.mohirdev.uz/users/63695f9e3994610062dd8100/certificates/cert-576f58f0-24a3-4a1f-be43-f02d6b3ae8c1-prac-07b6f2be.pdf' },
  { title: 'Frontend Developer (React)', org: 'HackerRank', link: 'https://www.hackerrank.com/certificates/iframe/7a160c29d448' },
  { title: 'Software Engineer', org: 'HackerRank', link: 'https://www.hackerrank.com/certificates/iframe/5fd9d364d758' },
];

type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  type: 'veb' | 'mobil' | 'fullstack';
};

const projects: ProjectItem[] = [
  {
    title: 'KPI tizim',
    description: "Ichki xodimlarimiz uchun KPI tizim.",
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/KPI-tizim',
  },
  {
    title: 'Sotuv tizim',
    description: "Diller va sotuvchini maktablar aro maxsulot savdo tizimi.",
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/Sotuv-tizim',
  },
  {
    title: 'ishber.uz',
    description: "Ish berish va rekruting platforma.",
    tech: ['React', 'Telegram Bot', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/Recruiting-Company',
  },
  {
    title: 'TTSA Marketplace',
    description: "Savdo-logistika ekotizimi: agentlar, savdo nuqtalari va kontragentlar. Android ilova va veb-platforma.",
    tech: ['React', 'React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/Talab-va-taklif-Agency-Marketplace-System',
  },
  {
    title: 'Mixmall',
    description: "Marketplace va admin-panel, kuryerlar uchun mobil ilova.",
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'React Native'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/MixMall',
  },
  {
    title: 'OrzuCRM',
    description: "CRM tizimlari — mijozlar, Agent va sotib oluvchilar uchun Optom va dona buyurtmalar, hisobotlar.",
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/ORZU-CRM',
  },
  {
    title: 'LMS tizim',
    description: "O'quv markazimiz uchun LMS tizim.",
    tech: ['React Native', 'Next.js', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/LMS-project',
  },
  {
    title: 'Bar tizim',
    description: "O'yin klubimiz uchun Bar tizim.",
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/Bar-System',
  },
  {
    title: 'SMS Bomber bot',
    description: "Qiziqish uchun qilingan SMS Bomber bot.",
    tech: ['Python', 'Telegram Bot'],
    type: 'fullstack',
    github: 'https://github.com/AkhmedovBotir/SMS-Bomber-bot',
  }
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/AkhmedovBotir', icon: Github, color: 'hover:text-zinc-100' },
  { label: 'Telegram', href: 'https://t.me/akhmedovbotirofficial', icon: Send, color: 'hover:text-sky-400' },
  { label: 'Instagram', href: 'https://www.instagram.com/akhmedovbotirofficial/', icon: Instagram, color: 'hover:text-pink-400' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmedov-botir-uz/', icon: Linkedin, color: 'hover:text-blue-400' },
];

const CONTACT_SUBJECTS = [
  { id: 'umumiy', label: "Umumiy savol" },
  { id: 'loyiha', label: "Loyiha taklifi" },
  { id: 'veb', label: "Veb-sayt" },
  { id: 'mobil', label: "Mobil ilova" },
] as const;
type ContactSubjectId = (typeof CONTACT_SUBJECTS)[number]['id'];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [skillTab, setSkillTab] = useState<(typeof SKILL_TABS)[number]>('Barchasi');
  const [contactForm, setContactForm] = useState<{
    ism: string;
    familiya: string;
    telegram: string;
    telefon: string;
    mavzu: ContactSubjectId;
    matn: string;
  }>({
    ism: '',
    familiya: '',
    telegram: '',
    telefon: '',
    mavzu: 'umumiy',
    matn: '',
  });
  const contactCardRef = useRef<HTMLDivElement>(null);
  const [contactSubmitStatus, setContactSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [contactError, setContactError] = useState<string>('');
  const [navOpen, setNavOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeNav = () => setNavOpen(false);

  useEffect(() => {
    if (navOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [navOpen]);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [skillTab]);

  useEffect(() => {
    const t = setTimeout(() => AOS.refresh(), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const card = contactCardRef.current;
    if (!card) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateY: x * 12,
        rotateX: -y * 12,
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    const handleMouseLeave = () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
    };
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 origin-left z-50"
        style={{ scaleX }}
      />

      <header className="fixed top-0 left-0 right-0 z-40">
        {/* Oldingi talqin — ustki bar */}
        <div className="bg-zinc-900/98 border-b border-white/5 py-2 sm:py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-center">
            <a
              href="https://old.akhmedovbotir.uz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-zinc-400 text-xs sm:text-sm font-medium hover:text-emerald-400 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              Oldingi talqinga qaytish
              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 opacity-70" />
            </a>
          </div>
        </div>

        <nav className="w-full glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap justify-between items-center gap-2 sm:gap-4">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg sm:text-xl font-bold tracking-tighter shrink-0 hover:text-emerald-400 transition-colors"
          >
            BOTIR
          </motion.a>
          <div className="hidden md:flex flex-wrap justify-end gap-x-4 lg:gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-zinc-400">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={href} href={href} className="hover:text-emerald-400 transition-colors whitespace-nowrap">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              href="#boglanish"
              rel="noreferrer"
              className="hidden md:inline-flex shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs sm:text-sm font-medium hover:bg-emerald-500 hover:text-white transition-all"
            >
              Bog'lanish
            </motion.a>
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all touch-manipulation"
              aria-label="Menyuni ochish"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
      </header>

      {/* Hamburger canvas — mobil menyu */}
      <motion.div
        initial={false}
        animate={{
          opacity: navOpen ? 1 : 0,
          pointerEvents: navOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 md:hidden"
        aria-hidden={!navOpen}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={closeNav}
          onKeyDown={(e) => e.key === 'Escape' && closeNav()}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          aria-label="Menyuni yopish"
        />
        <motion.aside
          initial={false}
          animate={{ x: navOpen ? 0 : '100%' }}
          transition={{ type: 'tween', duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="absolute top-0 right-0 bottom-0 w-full max-w-[320px] bg-[#0f0f0f] border-l border-white/10 shadow-2xl flex flex-col"
        >
          <div className="flex justify-between items-center p-4 sm:p-6 border-b border-white/5">
            <span className="text-sm font-medium text-zinc-400">Menyu</span>
            <button
              type="button"
              onClick={closeNav}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all touch-manipulation"
              aria-label="Yopish"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 sm:p-6">
            <ul className="space-y-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeNav}
                    className="block py-3 px-4 rounded-xl text-zinc-300 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors font-medium"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#boglanish"
              onClick={closeNav}
              className="mt-6 flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold hover:bg-emerald-500 hover:text-white transition-all"
            >
              Bog'lanish
              <ChevronRight className="w-4 h-4" />
            </a>
          </nav>
        </motion.aside>
      </motion.div>

      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 sm:pt-32 md:pt-24 pb-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-500/10 rounded-full blur-[100px] sm:blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-[100px] sm:blur-[120px] animate-pulse delay-700" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Yangi loyihalar uchun ochiq
            </motion.div>

            <h1 className="hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6">
              Ahmedov <span className="text-gradient">Botir</span>
            </h1>

            <p className="hero-text text-base sm:text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-1">
              4+ yillik tajribaga ega <span className="text-zinc-100">Frontend / Full-Stack</span> dasturchi.
              Zamonaviy, tezkor va foydalanuvchiga qulay raqamli mahsulotlar yarataman.
            </p>

            <div className="hero-text flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <a
                href="#tajriba"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
              >
                Loyihalar va tajriba
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </a>
              <a
                href="mailto:botircoders@gmail.com"
                className="px-6 sm:px-8 py-3 sm:py-4 glass-card font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Bog'lanish
              </a>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
          >
            <div className="w-6 h-10 border-2 border-zinc-800 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-emerald-500 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* Ish tajribasi — vertikal roadmap / timeline */}
        <section id="tajriba" className="py-16 sm:py-24 md:py-32 relative experience-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="relative text-center lg:text-left mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-3">
                <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-500 shrink-0" />
                <span>Ish tajriba</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Karyera yo'lim — yillar bo'yicha roadmap ko'rinishida.
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                EXPERIENCE
              </div>
            </div>

            <div className="relative max-w-7xl mx-auto">
              {/* Roadmap o'qi — vertikal chiziq va o'qlar */}
              <div
                className="absolute left-6 sm:left-8 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2"
                aria-hidden
              >
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500 via-emerald-500/40 to-zinc-700" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-emerald-500" />
              </div>

              <ul className="space-y-0 perspective-[1200px]">
                {experience.map((exp, index) => {
                  const isRight = index % 2 === 1;
                  const Card = (
                    <motion.article
                      className={`experience-card relative overflow-hidden rounded-xl sm:rounded-2xl border bg-gradient-to-br from-white/[0.07] to-transparent p-0 group cursor-pointer active:scale-[0.98] ${isRight ? 'md:text-right' : ''}`}
                      style={{ transformStyle: 'preserve-3d', borderColor: 'rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)' }}
                      initial={false}
                      data-aos={isRight ? 'fade-left' : 'fade-right'}
                      data-aos-delay={index * 80}
                      data-aos-duration="500"
                      whileHover={{
                        y: -10,
                        rotateX: 12,
                        rotateY: -4,
                        scale: 1.02,
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4), 0 0 40px -10px rgba(161,98,247,0.35)',
                        borderColor: 'rgba(161,98,247,0.3)',
                        transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-emerald-500/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-0 left-0 w-24 h-24 bg-violet-500/5 rounded-br-[100%] group-hover:w-32 group-hover:h-32 group-hover:bg-violet-500/10 transition-all duration-300" />
                      <div className="relative p-5 sm:p-7 md:p-10">
                        <div className={`flex items-start gap-3 sm:gap-4 ${isRight ? 'md:flex-row-reverse' : ''}`}>
                        <div className="experience-card-icon w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg md:text-xl font-bold mb-1 group-hover:text-emerald-400 transition-colors">
                            {exp.company}
                          </h3>
                          <p className="text-emerald-500/90 text-sm font-medium mb-2">{exp.role}</p>
                          <div className={`flex flex-wrap items-center gap-2 mb-3 ${isRight ? 'md:justify-end' : ''}`}>
                            <span className="inline-flex items-center gap-1.5 text-zinc-500 text-xs">
                              <Calendar className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                              {exp.period}
                            </span>
                            {exp.location && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-800/80 text-zinc-400 text-xs">
                                <MapPin className="w-3 h-3 shrink-0" />
                                {exp.location}
                              </span>
                            )}
                          </div>
                          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">{exp.description}</p>
                        </div>
                      </div>
                    </div>
                    </motion.article>
                  );

                  return (
                      <li key={exp.company} className="relative">
                      <div
                        className={`flex flex-col md:flex-row md:items-stretch gap-4 sm:gap-6 pl-14 sm:pl-20 md:pl-0 ${
                          isRight ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <div className={`flex-1 min-w-0 md:pr-8 md:pl-0 ${isRight ? 'md:pl-8 md:pr-0' : ''}`}>
                          <div className={isRight ? 'md:text-right' : ''}>{Card}</div>
                        </div>

                        <div className="absolute left-6 sm:left-8 md:left-1/2 md:-translate-x-1/2 top-16 sm:top-16 md:top-1/2 md:-translate-y-1/2 flex flex-col items-center gap-1 pointer-events-none">
                          <div
                            className="relative z-10 flex items-center justify-center min-w-8 h-8 sm:min-w-10 sm:h-10 px-1.5 sm:px-2 rounded-full bg-[#0a0a0a] border-2 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.25)] text-[10px] sm:text-xs"
                            title={exp.period}
                          >
                            <span className="text-[11px] font-bold text-emerald-400 leading-none text-center whitespace-nowrap">
                              {exp.yearEnd === null
                                ? `${exp.yearStart}+`
                                : exp.yearStart === exp.yearEnd
                                  ? `${exp.yearStart}`
                                  : `${exp.yearStart}–${exp.yearEnd}`}
                            </span>
                          </div>
                        </div>

                        <div className="hidden md:block flex-1" />
                      </div>

                      {index < experience.length - 1 ? (
                        <div className="flex justify-center py-2 md:py-3 pl-14 sm:pl-20 md:pl-0">
                          <div className="md:absolute md:left-1/2 md:-translate-x-1/2 flex flex-col items-center text-emerald-500/40">
                            <ChevronDown className="w-5 h-5" strokeWidth={2} />
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Ko'nikmalar */}
        <section id="konikmalar" className="py-16 sm:py-24 md:py-32 skills-section relative overflow-hidden">
          {/* Orqa fondagi bubble'lar */}
          <div className="absolute top-20 -right-20 w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] rounded-full blur-[90px] sm:blur-[110px] pointer-events-none opacity-80" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.25) 0%, transparent 65%)' }} />
          <div className="absolute bottom-32 -left-16 w-[200px] sm:w-[280px] h-[200px] sm:h-[280px] rounded-full blur-[70px] sm:blur-[90px] pointer-events-none opacity-75" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 65%)' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] sm:w-[220px] h-[160px] sm:h-[220px] rounded-full blur-[50px] sm:blur-[70px] pointer-events-none opacity-60" style={{ background: 'radial-gradient(circle, rgba(161,98,247,0.15) 0%, transparent 65%)' }} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="relative text-center lg:text-left mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-3">
                <Code2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-500 shrink-0" />
                <span>Ko'nikmalar</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Texnologiyalar va vositalar — soha bo'yicha.
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                SKILLS
              </div>
            </div>

            <div
              className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 border border-white/[0.08]"
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 4px 24px -4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
              }}
              data-aos="fade-up"
              data-aos-duration="500"
            >
              <div className="skills-filter-scroll w-full max-w-full overflow-x-auto overflow-y-hidden rounded-2xl mb-6 sm:mb-8 scroll-smooth">
                <div className="inline-flex min-w-max w-fit p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="relative flex gap-1 sm:gap-0.5">
                    {SKILL_TABS.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setSkillTab(tab)}
                        className="skill-tab relative flex-shrink-0 px-3 sm:px-5 md:px-6 py-3 sm:py-3 min-h-[44px] sm:min-h-0 rounded-xl sm:rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 touch-manipulation whitespace-nowrap"
                      >
                      {skillTab === tab && (
                        <motion.div
                          layoutId="skill-tab-pill"
                          className="absolute inset-0 rounded-xl sm:rounded-lg bg-emerald-500 shadow-[0_0_16px_-4px_rgba(16,185,129,0.45)]"
                          style={{ zIndex: 0 }}
                          transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                        />
                      )}
                        <span className={`relative z-10 ${skillTab === tab ? 'text-zinc-900 font-semibold' : 'text-zinc-400 hover:text-zinc-300'}`}>
                          {tab}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {skillsByCategory[skillTab].map((skill, i) => (
                  <span
                    key={skill}
                    className="skill-tag px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-medium text-zinc-300 cursor-default transition-all duration-300 bg-white/[0.05] border border-white/[0.08] backdrop-blur-sm hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-200"
                    data-aos="zoom-in"
                    data-aos-delay={i * 25}
                    data-aos-duration="400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ta'lim */}
        <section id="talim" className="py-16 sm:py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="relative text-center lg:text-left mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-3">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-500 shrink-0" />
                <span>Ta'lim</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Oliy va o'rta maxsus ta'lim yo'nalishlar.
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                EDUCATION
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl">
              <motion.div
                className="talim-card glass-card p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-l-4 border-l-emerald-500 group transition-shadow duration-300 hover:border-emerald-500/80 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.25)] active:scale-[0.99]"
                whileHover={{ x: 8, scale: 1.02, transition: { duration: 0.3 } }}
                data-aos="fade-up"
                data-aos-delay="0"
                data-aos-duration="500"
              >
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base sm:text-xl font-bold mb-1 group-hover:text-emerald-400 transition-colors">ISFT Universiteti</h4>
                    <p className="text-emerald-500/80 text-sm mb-2">Axborot texnologiyalari va tizimlari</p>
                    <p className="text-zinc-500 text-sm">Distantsion o'qish • 2025 — hozirgacha (bakalavr)</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                className="talim-card glass-card p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border-l-4 border-l-zinc-600 group transition-shadow duration-300 hover:border-zinc-500 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.25)] active:scale-[0.99]"
                whileHover={{ x: 8, scale: 1.02, transition: { duration: 0.3 } }}
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="500"
              >
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-zinc-500/10 flex items-center justify-center text-zinc-400 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base sm:text-xl font-bold mb-1 group-hover:text-zinc-300 transition-colors">Andijon kasb-hunar maktabi №2</h4>
                    <p className="text-emerald-500/80 text-sm mb-2">Apparat va dasturiy ta'minot mutaxassisi</p>
                    <p className="text-zinc-500 text-sm">2020 — 2022</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Yutuqlar */}
        <section id="yutuqlar" className="py-16 sm:py-24 md:py-32 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="relative text-center lg:text-left mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-3">
                <Award className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-cyan-400 shrink-0" />
                <span>Yutuqlar</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Sertifikatlar va professional yutuqlar.
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                ACHIEVEMENTS
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 perspective-[1200px]">
              {achievements.map((award, i) => (
                <motion.article
                  key={award.title}
                  className="relative overflow-hidden rounded-xl sm:rounded-2xl border bg-gradient-to-br from-white/[0.07] to-transparent p-0 group cursor-pointer active:scale-[0.98]"
                  style={{ transformStyle: 'preserve-3d', borderColor: 'rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)' }}
                  initial={false}
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                  data-aos-duration="500"
                  whileHover={{
                    y: -14,
                    rotateX: 10,
                    rotateY: -6,
                    scale: 1.02,
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4), 0 0 40px -10px rgba(16,185,129,0.35)',
                    borderColor: 'rgba(16,185,129,0.25)',
                    transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-[100%] group-hover:w-32 group-hover:h-32 group-hover:bg-emerald-500/10 transition-all duration-300" />
                  <div className="relative p-5 sm:p-6 md:p-8 flex flex-col h-full min-h-[180px] sm:min-h-[220px]">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400/90 font-semibold">
                        Sertifikat
                      </span>
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 origin-center">
                        <Award className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-100 mb-2 leading-snug group-hover:text-emerald-300 transition-colors">
                      {award.title}
                    </h3>
                    <p className="text-sm text-emerald-500/80 font-medium mb-1">{award.org}</p>
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 pt-4 border-t border-white/10 flex items-center justify-end gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors group/link"
                    >
                      Sertifikat havolasi
                      <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Mening loyihalarim */}
        <section id="loyihalar" className="py-16 sm:py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="relative text-center lg:text-left mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-2 sm:gap-3">
                <FolderOpen className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-500 shrink-0" />
                <span>Mening loyihalarim</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Ishlab chiqilgan loyihalar va qo'llanilgan texnologiyalar.
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                PROJECTS
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 perspective-[1200px]">
              {projects.map((project, i) => (
                <motion.article
                  key={project.title}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl border bg-gradient-to-br from-white/[0.07] to-transparent p-0 cursor-pointer active:scale-[0.98]"
                  style={{ transformStyle: 'preserve-3d', borderColor: 'rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)' }}
                  initial={false}
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                  data-aos-duration="500"
                  whileHover={{
                    y: -12,
                    rotateX: -6,
                    rotateY: 8,
                    scale: 1.02,
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4), 0 0 40px -10px rgba(34,211,238,0.3)',
                    borderColor: 'rgba(34,211,238,0.25)',
                    transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/5 rounded-tr-[100%] group-hover:w-32 group-hover:h-32 group-hover:bg-cyan-500/10 transition-all duration-300" />
                  <div className="relative p-5 sm:p-6 md:p-8 flex flex-col h-full min-w-0">
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <FolderOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-400/80 font-medium">
                        {project.type === 'fullstack' ? 'Full-Stack' : project.type === 'mobil' ? 'Mobil' : 'Veb'}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold mb-2 mt-1 group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-zinc-500 text-sm mb-4 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-zinc-400 border border-white/5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                          >
                            Ko&apos;rish <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.github ?? 'https://github.com/AkhmedovBotir'}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-300 transition-colors"
                          title={project.github ? 'Loyiha repositoriyasi' : 'GitHub profil'}
                        >
                          <Github className="w-4 h-4 shrink-0" /> GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Bog'lanish */}
        <section id="boglanish" className="py-16 sm:py-24 md:py-32 sm:pb-20 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

          {/* Rangli bubble'lar — glassmorphism orqa plan (cyan, purple, pink) */}
          <div className="absolute top-10 right-0 w-[400px] h-[400px] rounded-full blur-[130px] pointer-events-none opacity-90" style={{ background: 'radial-gradient(circle, rgba(112,243,255,0.45) 0%, transparent 65%)' }} />
          <div className="absolute top-1/2 -translate-y-1/2 -left-16 w-[350px] h-[350px] rounded-full blur-[110px] pointer-events-none opacity-90" style={{ background: 'radial-gradient(circle, rgba(161,98,247,0.4) 0%, transparent 65%)' }} />
          <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none opacity-85" style={{ background: 'radial-gradient(circle, rgba(240,147,251,0.4) 0%, transparent 65%)' }} />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[260px] h-[260px] rounded-full blur-[90px] pointer-events-none opacity-70" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 65%)' }} />
          <div className="absolute top-2/3 right-1/3 w-[180px] h-[180px] rounded-full blur-[80px] pointer-events-none opacity-80" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 65%)' }} />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="relative text-center lg:text-left mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 tracking-tight">
                Keling, birga <span className="text-gradient">yaratamiz</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                Savol yoki taklifingiz bormi? Bizga xabar yuboring!
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl sm:text-4xl md:text-5xl font-black text-white/5 select-none hidden lg:block tracking-tight pointer-events-none">
                CONTACT
              </div>
            </div>

            <div className="perspective-[1200px]">
              <div
                ref={contactCardRef}
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.12] shadow-2xl shadow-black/50"
                style={{
                  transformStyle: 'preserve-3d',
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                }}
              >
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] min-h-0 lg:min-h-[520px]">
                {/* Chap — ijtimoiy tarmoqlar */}
                <div className="relative p-6 sm:p-8 md:p-10 rounded-t-2xl sm:rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl border-b lg:border-b-0 lg:border-r border-white/5 overflow-hidden"
                  style={{ background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(12px)' }}
                >
                  {/* Ichki glow — chap panel */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[60px] opacity-60 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(161,98,247,0.5) 0%, transparent 70%)' }} />
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full blur-[50px] opacity-50 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(240,147,251,0.5) 0%, transparent 70%)' }} />
                  <h3 className="relative z-10 text-lg sm:text-xl font-bold text-zinc-100 mb-4 sm:mb-6">Ijtimoiy tarmoqlar</h3>
                  <div className="relative z-10 space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <a href="tel:+998932281884" className="flex items-center gap-3 text-zinc-300 hover:text-cyan-400 transition-colors group/tel">
                      <Phone className="w-5 h-5 shrink-0 text-cyan-500/80 group-hover/tel:text-cyan-400" />
                      <span className="text-sm font-medium">+998 93 228 18 84</span>
                    </a>
                    <a href="mailto:botircoders@gmail.com" className="flex items-center gap-3 text-zinc-300 hover:text-emerald-400 transition-colors group/email">
                      <Mail className="w-5 h-5 shrink-0 text-emerald-500/80 group-hover/email:text-emerald-400" />
                      <span className="text-sm font-medium">botircoders@gmail.com</span>
                    </a>
                  </div>
                  <p className="relative z-10 text-zinc-500 text-sm mb-6 max-w-xs">
                    GitHub, Telegram, Instagram yoki LinkedIn orqali ham bog'laning.
                  </p>
                  <div className="relative z-10 flex flex-wrap gap-2 sm:gap-3">
                    {socialLinks.map(({ label, href, icon: Icon, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 transition-all hover:bg-emerald-500/10 hover:border-emerald-500/30 active:scale-95 touch-manipulation ${color}`}
                        title={label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* O'ng — form */}
                <div className="p-6 sm:p-8 md:p-10 relative" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!contactForm.ism.trim() || !contactForm.matn.trim()) {
                        setContactError('Ism va xabar majburiy');
                        setContactSubmitStatus('error');
                        return;
                      }
                      setContactSubmitStatus('loading');
                      setContactError('');
                      try {
                        const res = await fetch('/api/contact', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            ism: contactForm.ism,
                            familiya: contactForm.familiya,
                            telegram: contactForm.telegram,
                            telefon: contactForm.telefon,
                            mavzu: contactForm.mavzu,
                            matn: contactForm.matn,
                          }),
                        });
                        const data = await res.json();
                        if (!res.ok) {
                          throw new Error(data.error || 'Xabar yuborilmadi');
                        }
                        setContactSubmitStatus('success');
                        setContactForm({ ism: '', familiya: '', telegram: '', telefon: '', mavzu: 'umumiy', matn: '' });
                      } catch (err) {
                        setContactSubmitStatus('error');
                        setContactError(err instanceof Error ? err.message : 'Xatolik yuz berdi');
                      }
                    }}
                    className="space-y-4 sm:space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="contact-ism" className="block text-xs text-zinc-500 mb-2">Ism</label>
                        <input
                          id="contact-ism"
                          type="text"
                          value={contactForm.ism}
                          onChange={(e) => setContactForm((s) => ({ ...s, ism: e.target.value }))}
                          placeholder="Ismingiz"
                          className="w-full py-3 min-h-[44px] bg-transparent border-b border-white/20 text-zinc-100 placeholder-zinc-600 focus:border-emerald-500/60 focus:outline-none transition-colors touch-manipulation"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-familiya" className="block text-xs text-zinc-500 mb-2">Familiya</label>
                        <input
                          id="contact-familiya"
                          type="text"
                          value={contactForm.familiya}
                          onChange={(e) => setContactForm((s) => ({ ...s, familiya: e.target.value }))}
                          placeholder="Familiyangiz"
                          className="w-full py-3 min-h-[44px] bg-transparent border-b border-white/20 text-zinc-100 placeholder-zinc-600 focus:border-emerald-500/60 focus:outline-none transition-colors touch-manipulation"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="contact-telegram" className="block text-xs text-zinc-500 mb-2">Telegram</label>
                        <div className="flex border-b border-white/20 focus-within:border-emerald-500/60 transition-colors">
                          <span className="py-3 text-zinc-500 text-sm select-none">@</span>
                          <input
                            id="contact-telegram"
                            type="text"
                            value={contactForm.telegram}
                            onChange={(e) => setContactForm((s) => ({ ...s, telegram: e.target.value }))}
                            placeholder="username"
                            className="flex-1 py-3 pl-1 bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-telefon" className="block text-xs text-zinc-500 mb-2">Telefon</label>
                        <div className="flex border-b border-white/20 focus-within:border-emerald-500/60 transition-colors">
                          <span className="py-3 text-zinc-500 text-sm select-none">+998</span>
                          <input
                            id="contact-telefon"
                            type="tel"
                            inputMode="numeric"
                            value={contactForm.telefon}
                            onChange={(e) =>
                              setContactForm((s) => ({ ...s, telefon: formatUzPhone(e.target.value) }))
                            }
                            placeholder=" 90 123 45 67"
                            className="flex-1 py-3 pl-2 bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs text-zinc-500 mb-3">Mavzu</span>
                      <div className="flex flex-wrap gap-3 sm:gap-4">
                        {CONTACT_SUBJECTS.map(({ id, label }) => (
                          <label
                            key={id}
                            className="flex items-center gap-2 cursor-pointer group"
                          >
                            <input
                              type="radio"
                              name="mavzu"
                              checked={contactForm.mavzu === id}
                              onChange={() => setContactForm((s) => ({ ...s, mavzu: id }))}
                              className="w-4 h-4 min-w-[16px] min-h-[16px] rounded-full border-2 border-white/30 accent-emerald-500 touch-manipulation"
                            />
                            <span className="text-sm text-zinc-400 group-hover:text-zinc-300">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-matn" className="block text-xs text-zinc-500 mb-2">Xabar</label>
                      <textarea
                        id="contact-matn"
                        rows={3}
                        value={contactForm.matn}
                        onChange={(e) => setContactForm((s) => ({ ...s, matn: e.target.value }))}
                        placeholder="Xabaringizni yozing..."
                        disabled={contactSubmitStatus === 'loading'}
                        className="w-full py-3 bg-transparent border-b border-white/20 text-zinc-100 placeholder-zinc-600 focus:border-emerald-500/60 focus:outline-none resize-none transition-colors disabled:opacity-60"
                      />
                    </div>

                    {contactError && (
                      <p className="text-sm text-red-400">{contactError}</p>
                    )}
                    {contactSubmitStatus === 'success' && (
                      <p className="text-sm text-emerald-400">✅ Xabar muvaffaqiyatli yuborildi! Tez orada javob beramiz.</p>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={contactSubmitStatus === 'loading'}
                        className="px-6 sm:px-8 py-3.5 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors flex items-center gap-2 touch-manipulation active:scale-[0.98]"
                      >
                        {contactSubmitStatus === 'loading' ? (
                          <>Yuborilmoqda...</>
                        ) : (
                          <>
                            Yuborish
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
                </div>
              </div>
            </div>

            <p className="text-zinc-600 text-xs sm:text-sm text-center mt-16 sm:mt-20 md:mt-24 px-4">
              &copy; {new Date().getFullYear()} Botir Ahmedov. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </section>
      </main>

      {/* Tepaga tugmasi */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed right-5 sm:right-6 md:right-8 bottom-6 sm:bottom-8 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-300 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.3)] active:scale-95 transition-all duration-300 touch-manipulation ${!showScrollTop ? 'pointer-events-none' : ''}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0.8 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        aria-label="Tepaga"
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
      </motion.button>
    </div>
  );
}

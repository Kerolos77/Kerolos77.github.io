import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Wrench,
  Award,
  Copy,
  Check,
} from 'lucide-react';
import {
  EXTRA_REPOS,
  Lang,
  PROFILE_INFO,
  PROJECTS,
  ProjectId,
  UI_COPY,
} from './data/portfolioData';
import { PhoneSimulator } from './components/PhoneSimulator';
import { ScopeEstimator } from './components/ScopeEstimator';

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ar';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'ar') return param;
  const navLang = (navigator.language || '').toLowerCase();
  return navLang.startsWith('ar') ? 'ar' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [dark, setDark] = useState<boolean>(true);
  const [activeProject, setActiveProject] = useState<ProjectId>('shakshak');
  const [avatarError, setAvatarError] = useState<boolean>(false);
  const [copiedLinkType, setCopiedLinkType] = useState<'ar' | 'en' | null>(null);

  const isAr = lang === 'ar';
  const currentProject = PROJECTS.find((p) => p.id === activeProject) || PROJECTS[0];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.title =
      lang === 'ar'
        ? 'كيرلس فايق | مطور تطبيقات موبايل Flutter & Native Android'
        : 'Kirollos Fayek | Flutter & Native Android Engineer';

    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [dark]);

  const copyMarketUrl = async (targetLang: 'ar' | 'en') => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', targetLang);
      url.hash = '';
      await navigator.clipboard.writeText(url.toString());
      setCopiedLinkType(targetLang);
      setTimeout(() => setCopiedLinkType(null), 2400);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 relative overflow-x-hidden">
      {/* Subtle Ambient Background Gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      {/* ==================== STICKY NAVBAR ==================== */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-sky-500/20">
              KF
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                {PROFILE_INFO.name[lang]}
              </div>
              <div className="text-[11px] text-sky-600 dark:text-sky-400 font-mono mt-0.5">
                Flutter • Kotlin • Lead
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <a href="#studio" className="hover:text-sky-500 transition">
              {UI_COPY.nav.studio[lang]}
            </a>
            <a href="#why-me" className="hover:text-sky-500 transition">
              {UI_COPY.nav.whyMe[lang]}
            </a>
            <a href="#process" className="hover:text-sky-500 transition">
              {UI_COPY.nav.process[lang]}
            </a>
            <a href="#estimator" className="hover:text-sky-500 transition">
              {UI_COPY.nav.estimator[lang]}
            </a>
          </nav>

          {/* Controls: Language Switcher + Theme + CTA */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-sky-500/50 transition"
              title={isAr ? 'Switch to English (Upwork View)' : 'التبديل للعربية (عرض مستقل)'}
            >
              <Globe className="h-3.5 w-3.5 text-sky-500" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-2 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 transition"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 px-3.5 py-2 text-xs font-bold text-slate-950 transition shadow-md shadow-sky-500/20"
            >
              <span>{UI_COPY.nav.hireCta[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ==================== HERO SECTION (IDEA 2: BUSINESS-FIRST) ==================== */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>{UI_COPY.hero.availability[lang]}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2]">
                {UI_COPY.hero.headlinePart1[lang]}{' '}
                <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
                  {UI_COPY.hero.headlineHighlight[lang]}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {UI_COPY.hero.subheadline[lang]}
              </p>

              {/* Verified Credentials Pills */}
              <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-sky-500" />
                  {isAr
                    ? 'بكالوريوس علوم الحاسب — جامعة حلوان'
                    : 'B.Sc. Computer Science — Helwan Univ.'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-1.5">
                  <Award className="h-3.5 w-3.5 text-amber-500" />
                  {isAr ? 'شهادة Udacity المتقدمة في Kotlin' : 'Udacity Advanced Kotlin Nanodegree'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-1.5">
                  <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                  {isAr ? 'مشارك في مسابقة البرمجة ACPC' : 'ACPC Competitive Programmer'}
                </span>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#studio"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:opacity-95 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-sky-500/20 transition active:scale-95"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                </a>
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-sky-500 px-6 py-3.5 text-sm font-bold text-slate-800 dark:text-white transition"
                >
                  <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                </a>
              </div>
            </div>

            {/* Hero Profile Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 shadow-xl backdrop-blur">
                <div className="flex items-center gap-4">
                  {!avatarError ? (
                    <img
                      src={PROFILE_INFO.avatarUrl}
                      alt={PROFILE_INFO.name[lang]}
                      onError={() => setAvatarError(true)}
                      className="h-16 w-16 rounded-2xl object-cover ring-2 ring-sky-500/40 shrink-0"
                    />
                  ) : (
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shrink-0">
                      KF
                    </div>
                  )}
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {PROFILE_INFO.name[lang]}
                    </h2>
                    <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                      {PROFILE_INFO.title[lang]}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{isAr ? 'القاهرة، مصر (GMT+2)' : 'Cairo, Egypt (GMT+2)'}</span>
                    </p>
                  </div>
                </div>

                {/* Core Stack Pills */}
                <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    {isAr ? 'التقنيات الأساسية' : 'Core Production Stack'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Flutter & Dart',
                      'Native Kotlin',
                      'BLoC / Cubit',
                      'Clean Architecture',
                      'WebSockets',
                      'Google Maps',
                      'Paymob',
                      'Firebase',
                      'Agora RTC',
                      'Laravel API',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-100 dark:bg-slate-800/90 px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Socials */}
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE_INFO.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:border-sky-500 transition"
                      title="GitHub"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE_INFO.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:border-sky-500 transition"
                      title="LinkedIn"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:border-sky-500 transition"
                      title="Email"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                  <a
                    href={PROFILE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{isAr ? 'تواصل سريع' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Impact Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {UI_COPY.hero.stats.map((st, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/70 dark:bg-slate-900/50 p-5 backdrop-blur"
              >
                <div dir="ltr" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono inline-block">
                  {isAr ? st.value : st.enValue}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {st.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE APP STUDIO (IDEA 1 + IDEA 2) ==================== */}
      <section
        id="studio"
        className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-900/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              {UI_COPY.studioSection.eyebrow[lang]}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {UI_COPY.studioSection.title[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {UI_COPY.studioSection.subtitle[lang]}
            </p>
          </div>

          {/* Project Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {PROJECTS.map((proj) => {
              const selected = proj.id === activeProject;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProject(proj.id)}
                  className={`rounded-2xl border p-3.5 text-start transition-all ${
                    selected
                      ? 'border-sky-500 bg-white dark:bg-slate-900 shadow-lg shadow-sky-500/10 ring-1 ring-sky-500'
                      : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${proj.accent}`}
                    />
                    <span className="text-[10px] font-mono text-slate-400">
                      {proj.id === 'kotlin_geo' ? 'Native Kotlin' : 'Flutter'}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1">
                    {proj.id === 'shakshak'
                      ? isAr
                        ? 'شكشك — نقل وتوصيل'
                        : 'Shakshak Ride & Delivery'
                      : proj.id === 'q_app'
                      ? isAr
                        ? 'منصة Q — بث ومتجر'
                        : 'Q Live & Marketplace'
                      : proj.id === 'enote'
                      ? isAr
                        ? 'منظومة e_note & Efteqad'
                        : 'e_note & Efteqad Suite'
                      : isAr
                      ? 'GeoRemind — أندرويد Kotlin'
                      : 'GeoRemind Native Kotlin'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {proj.techStack.slice(0, 2).join(' • ')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Split Showcase: Interactive Live Phone + Business Case Study */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Interactive Live Phone Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-2xl border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-700 dark:text-sky-300 text-center max-w-sm">
                <Smartphone className="h-4 w-4 shrink-0 text-sky-500" />
                <span>{currentProject.interactiveHint[lang]}</span>
              </div>

              <PhoneSimulator projectId={currentProject.id} lang={lang} />
            </div>

            {/* Business Case Study Panel */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-8 shadow-xl space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${currentProject.badgeColor}`}
                  >
                    {currentProject.statusBadge[lang]}
                  </span>
                </div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {currentProject.name[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {currentProject.subtitle[lang]}
                </p>
                <div className="mt-2 text-xs text-sky-600 dark:text-sky-400 font-semibold">
                  {isAr ? 'الدور في المشروع: ' : 'Role: '}
                  {currentProject.role[lang]}
                </div>
              </div>

              {/* 3 Impact Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {currentProject.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 text-center"
                  >
                    <div className={`text-base sm:text-xl font-extrabold text-slate-900 dark:text-white ${isAr ? '' : 'font-mono'}`}>
                      {m.value[lang]}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Challenge & Engineering Solution */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
                    {UI_COPY.studioSection.challengeTitle[lang]}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentProject.challenge[lang]}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/40 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                    {UI_COPY.studioSection.solutionTitle[lang]}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentProject.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Key Deliverables */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  {UI_COPY.studioSection.highlightsTitle[lang]}
                </div>
                <ul className="space-y-2">
                  {currentProject.highlights[lang].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {currentProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/70 px-2.5 py-1 text-[11px] font-mono font-medium text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions: GitHub + Request Similar */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-4 py-2.5 text-xs font-bold text-white dark:text-slate-950 hover:opacity-90 transition"
                >
                  <Github className="h-4 w-4" />
                  <span>{UI_COPY.studioSection.viewCode[lang]}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {currentProject.secondaryGithubUrl && (
                  <a
                    href={currentProject.secondaryGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-sky-500 transition"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>{isAr ? 'مستودع إضافي' : 'Companion Repo'}</span>
                  </a>
                )}

                <a
                  href="#estimator"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-500/30 px-4 py-2.5 text-xs font-bold text-sky-600 dark:text-sky-300 hover:bg-sky-500/25 transition ms-auto"
                >
                  <span>{UI_COPY.studioSection.startSimilar[lang]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Additional Open-Source Projects Strip */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {UI_COPY.studioSection.moreReposTitle[lang]}
              </h3>
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>{isAr ? 'عرض كل الـ 39 مستودع على GitHub' : 'Explore all 39 repos on GitHub'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXTRA_REPOS.map((repo) => (
                <div
                  key={repo.name}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 flex flex-col justify-between hover:border-sky-500/50 transition"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 mb-1">
                      {repo.category[lang]}
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {repo.name}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {repo.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex flex-wrap gap-1 mb-3">
                      {repo.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-600 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs font-bold">
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-sky-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{isAr ? 'معاينة حية' : 'Live Demo'}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHY PARTNER WITH ME (BENTO GRID) ==================== */}
      <section id="why-me" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
              <ShieldCheck className="h-3.5 w-3.5" />
              {UI_COPY.whyMe.eyebrow[lang]}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {UI_COPY.whyMe.title[lang]}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {UI_COPY.whyMe.cards.map((card, i) => {
              const icons = [Code2, Rocket, Wrench, Layers];
              const Icon = icons[i % icons.length];
              return (
                <div
                  key={i}
                  className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-7 hover:border-sky-500/40 transition"
                >
                  <div className="h-11 w-11 rounded-2xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-500 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {card.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4-STEP DELIVERY PROCESS ==================== */}
      <section
        id="process"
        className="py-20 border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-900/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
              {UI_COPY.process.eyebrow[lang]}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {UI_COPY.process.title[lang]}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {UI_COPY.process.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 relative"
              >
                <div className="text-3xl font-extrabold font-mono text-sky-500/30 mb-3">
                  {step.num}
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE APP SCOPE ESTIMATOR ==================== */}
      <ScopeEstimator lang={lang} />

      {/* ==================== CONTACT & FREELANCE LINKS FOOTER ==================== */}
      <footer
        id="contact"
        className="border-t border-slate-200 dark:border-slate-800 bg-slate-900 text-white py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
                ● {isAr ? 'جاهز للبدء فوراً' : 'Ready for Immediate Kickoff'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {isAr
                  ? 'عندك فكرة تطبيق جديد أو مشروع Flutter محتاج خبير ينقذه ويطلقه؟'
                  : 'Ready to Build Your Next Mobile App or Rescue an Existing Codebase?'}
              </h2>
              <p className="text-sm text-slate-300">
                {isAr
                  ? 'تواصل معايا مباشرة أو انسخ ملخص مشروعك من الحاسبة فوق، وهرد عليك بخطة فنية واضحة ومراحل تسليم مضمونة.'
                  : 'Reach out directly via WhatsApp, Email, Upwork, or Mostaql—and get a clear technical roadmap within hours.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
              </a>
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 px-5 py-3.5 text-sm font-bold text-white transition"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>{PROFILE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Proposal Link Copier for Kirollos (Mostaql ?lang=ar & Upwork ?lang=en) */}
          <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span>{isAr ? 'روابط مباشرة للعروض:' : 'Direct Proposal Links:'}</span>
              <button
                type="button"
                onClick={() => copyMarketUrl('ar')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-sky-500/50 px-2.5 py-1.5 text-slate-300 transition"
              >
                {copiedLinkType === 'ar' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-sky-400" />
                )}
                <span>{isAr ? 'نسخ رابط مستقل (?lang=ar)' : 'Copy Arabic Link (?lang=ar)'}</span>
              </button>
              <button
                type="button"
                onClick={() => copyMarketUrl('en')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-sky-500/50 px-2.5 py-1.5 text-slate-300 transition"
              >
                {copiedLinkType === 'en' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-sky-400" />
                )}
                <span>{isAr ? 'نسخ رابط Upwork (?lang=en)' : 'Copy Upwork Link (?lang=en)'}</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                GitHub
              </a>
              <a
                href={PROFILE_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                LinkedIn
              </a>
              <span>© {new Date().getFullYear()} {PROFILE_INFO.name[lang]}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

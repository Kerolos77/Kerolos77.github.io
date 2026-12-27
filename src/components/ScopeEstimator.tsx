import React, { useState } from 'react';
import {
  Calculator,
  Check,
  Copy,
  MessageCircle,
  Mail,
  Sparkles,
  Smartphone,
  Wrench,
  Layers,
  Clock,
} from 'lucide-react';
import { Lang, PROFILE_INFO } from '../data/portfolioData';

interface ScopeEstimatorProps {
  lang: Lang;
}

interface FeatureOption {
  id: string;
  weeks: number;
  label: { ar: string; en: string };
}

const FEATURES: FeatureOption[] = [
  {
    id: 'maps',
    weeks: 1.5,
    label: {
      ar: 'خرائط وتتبع حي (Google Maps & Background GPS)',
      en: 'Google Maps & Live Background GPS Tracking',
    },
  },
  {
    id: 'payments',
    weeks: 1.5,
    label: {
      ar: 'بوابات دفع ومحفظة إلكترونية (Paymob / البطاقات / المحافظ)',
      en: 'Payment Gateways & In-App Wallet (Paymob / Stripe)',
    },
  },
  {
    id: 'realtime',
    weeks: 1.5,
    label: {
      ar: 'تحديثات ومحادثات لحظية (WebSockets / Firebase FCM)',
      en: 'Real-Time Sync, Chat & Push Alerts (WebSockets / FCM)',
    },
  },
  {
    id: 'live',
    weeks: 2,
    label: {
      ar: 'بث مباشر صوت وصورة (Agora Live Streaming)',
      en: 'Live Audio/Video Streaming Rooms (Agora RTC)',
    },
  },
  {
    id: 'rbac',
    weeks: 1,
    label: {
      ar: 'تعدد الأدوار والصلاحيات (عميل + مقدم خدمة / مشرفين)',
      en: 'Multi-Role Experience (e.g., Customer + Driver / Admin)',
    },
  },
  {
    id: 'ai',
    weeks: 1,
    label: {
      ar: 'مزايا ذكاء اصطناعي وتوثيق ذكي (Gemini AI)',
      en: 'AI Features & Smart Verification (Gemini AI)',
    },
  },
  {
    id: 'backend',
    weeks: 1.5,
    label: {
      ar: 'تعديلات أو تطوير في الـ Backend (Laravel / Firebase)',
      en: 'Laravel Backend Adjustments or Firebase Cloud Architecture',
    },
  },
  {
    id: 'stores',
    weeks: 0.5,
    label: {
      ar: 'التوقيع والرفع الرسمي على Google Play / App Store',
      en: 'Store Signing, Google Play & App Store Publishing',
    },
  },
];

export const ScopeEstimator: React.FC<ScopeEstimatorProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [projectMode, setProjectMode] = useState<'new' | 'rescue'>('new');
  const [platform, setPlatform] = useState<'both' | 'android'>('both');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['maps', 'payments', 'stores']);
  const [copied, setCopied] = useState(false);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseWeeks = projectMode === 'new' ? 2.5 : 1.5;
  const platformFactor = platform === 'both' ? 1.15 : 1.0;
  const featureWeeks = selectedFeatures.reduce((acc, fId) => {
    const found = FEATURES.find((f) => f.id === fId);
    return acc + (found ? found.weeks : 0);
  }, 0);

  const minWeeks = Math.max(1, Math.round((baseWeeks + featureWeeks) * platformFactor));
  const maxWeeks = minWeeks + 2;

  const recommendedStack =
    platform === 'both'
      ? 'Flutter + Clean Architecture + BLoC/Cubit'
      : 'Flutter / Native Kotlin + Clean Architecture';

  const selectedNames = selectedFeatures
    .map((id) => {
      const f = FEATURES.find((item) => item.id === id);
      return f ? (isAr ? f.label.ar : f.label.en) : '';
    })
    .filter(Boolean);

  const generatedBrief = isAr
    ? `مرحباً كيرلس، شفت موقع البورتفوليو بتاعك وعندي مشروع موبايل:
• نوع المشروع: ${projectMode === 'new' ? 'بناء تطبيق جديد من الصفر' : 'تطوير / إصلاح تطبيق قائم'}
• المنصات: ${platform === 'both' ? 'Android + iOS (Flutter)' : 'Android فقط'}
• المميزات المطلوبة: ${selectedNames.length ? selectedNames.join(' ، ') : 'أساسيات التطبيق'}
• المدة التقديرية على موقعك: ${minWeeks} إلى ${maxWeeks} أسابيع.
حابب نناقش التفاصيل ونبدأ!`
    : `Hi Kirollos, I explored your interactive portfolio and would like to discuss a mobile project:
• Project Type: ${projectMode === 'new' ? 'New Mobile App (Greenfield)' : 'Existing Flutter/Android App Rescue & Upgrade'}
• Target Platforms: ${platform === 'both' ? 'Android & iOS (Flutter)' : 'Android Only'}
• Key Features: ${selectedNames.length ? selectedNames.join(', ') : 'Core App MVP'}
• Estimated Timeline from Estimator: ~${minWeeks}–${maxWeeks} weeks.
Let's discuss the scope and milestones!`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const whatsappLink = `${PROFILE_INFO.whatsappUrl}?text=${encodeURIComponent(generatedBrief)}`;
  const emailLink = `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
    isAr ? 'استفسار عن مشروع تطبيق موبايل' : 'Mobile App Project Inquiry'
  )}&body=${encodeURIComponent(generatedBrief)}`;

  return (
    <section id="estimator" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-500 dark:text-sky-400 mb-3">
            <Calculator className="h-3.5 w-3.5" />
            {isAr ? 'مخطط وحاسبة المشروع الذكية' : 'Interactive App Scope & Timeline Planner'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isAr
              ? 'خطط مميزات تطبيقك واعرف المدة التقريبية في 30 ثانية'
              : 'Configure Your App Features & Get an Instant Milestone Roadmap'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {isAr
              ? 'اختر تفاصيل مشروعك بالأسفل وهجهزلك ملخص فني جاهز تبعتهولي مباشرة على مستقل، Upwork، أو واتساب.'
              : 'Select your target platforms and required integrations below to generate a ready-to-send technical brief for Upwork, Mostaql, or WhatsApp.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Configuration Column */}
          <div className="lg:col-span-7 space-y-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 shadow-sm">
            {/* Step 1: Project Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {isAr ? '1. حالة المشروع الحالية' : '1. Project Stage'}
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProjectMode('new')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-start transition ${
                    projectMode === 'new'
                      ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Sparkles className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'بناء تطبيق جديد من الصفر' : 'New App from Scratch'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isAr ? 'معمارية نظيفة من الفكرة حتى المتجر' : 'Greenfield MVP to production launch'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setProjectMode('rescue')}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-start transition ${
                    projectMode === 'rescue'
                      ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Wrench className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'إنقاذ / تطوير تطبيق قائم' : 'Rescue or Upgrade Existing App'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isAr ? 'إصلاح أخطاء، استكمال مميزات، ورفع الكفاءة' : 'Fix broken modules, refactor & ship'}
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Target Platforms */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {isAr ? '2. المنصات المستهدفة' : '2. Target Platforms'}
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPlatform('both')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-start transition ${
                    platform === 'both'
                      ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Smartphone className="h-5 w-5 text-sky-500 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'Android + iOS معاً (Flutter)' : 'Android & iOS (Flutter)'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? 'كود موحّد يوفر 40% من التكلفة والوقت' : 'Single codebase, native 60fps feel'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPlatform('android')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-start transition ${
                    platform === 'android'
                      ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <Layers className="h-5 w-5 text-emerald-500 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {isAr ? 'Android فقط (Flutter / Kotlin)' : 'Android Only (Flutter / Kotlin)'}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? 'مثالي للإطلاق السريع على Google Play' : 'Fast Google Play release or OS-level Kotlin'}
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 3: Core Features */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {isAr ? '3. المميزات والتكاملات المطلوبة (اختر ما يناسبك)' : '3. Required Features & Integrations'}
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {FEATURES.map((feat) => {
                  const active = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start text-xs font-semibold transition ${
                        active
                          ? 'border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <span className="leading-snug">{isAr ? feat.label.ar : feat.label.en}</span>
                      <span
                        className={`h-4 w-4 shrink-0 rounded flex items-center justify-center border ${
                          active
                            ? 'bg-sky-500 border-sky-500 text-slate-950'
                            : 'border-slate-400 dark:border-slate-600'
                        }`}
                      >
                        {active && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output Summary Card */}
          <div className="lg:col-span-5 rounded-3xl border border-sky-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 text-white shadow-2xl sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs text-sky-400 font-semibold">
                  {isAr ? 'التقدير الهندسي المبدئي' : 'Estimated Delivery Roadmap'}
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <Clock className="h-5 w-5 text-sky-400 self-center" />
                  <span dir="ltr" className="text-3xl font-extrabold font-mono">
                    {minWeeks} – {maxWeeks}
                  </span>
                  <span className="text-sm text-slate-300">
                    {isAr ? 'أسابيع عمل' : 'Weeks'}
                  </span>
                </div>
              </div>
              <span className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-400">
                {selectedFeatures.length} {isAr ? 'مميزات' : 'Modules'}
              </span>
            </div>

            {/* Recommended Stack & Milestones */}
            <div className="py-5 space-y-4 text-xs">
              <div>
                <div className="text-slate-400 mb-1">
                  {isAr ? 'المعمارية المقترحة:' : 'Recommended Architecture:'}
                </div>
                <div className="font-mono font-semibold text-sky-300 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2">
                  {recommendedStack}
                </div>
              </div>

              <div>
                <div className="text-slate-400 mb-2">
                  {isAr ? 'تقسيم مراحل التسليم الآمنة (Milestones):' : 'Suggested Milestone Split:'}
                </div>
                <ul className="space-y-2 text-slate-200">
                  <li className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2">
                    <span>
                      {isAr
                        ? '1. هيكل المعمارية والواجهات الأساسية'
                        : '1. Core Architecture & UI Flows'}
                    </span>
                    <span className="font-mono text-sky-400">25%</span>
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2">
                    <span>
                      {isAr
                        ? '2. ربط الـ APIs، الخرائط، والدفع اللحظي'
                        : '2. Real-Time APIs, Maps & Payments'}
                    </span>
                    <span className="font-mono text-sky-400">50%</span>
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2">
                    <span>
                      {isAr
                        ? '3. الاختبار الشامل والرفع على المتجر'
                        : '3. QA Polish & Store Deployment'}
                    </span>
                    <span className="font-mono text-emerald-400">25%</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 text-xs sm:text-sm transition shadow-lg shadow-sky-500/20"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied
                  ? isAr
                    ? 'تم نسخ ملخص المشروع — الصقه في مستقل أو Upwork!'
                    : 'Project Brief Copied — Paste on Upwork or Mostaql!'
                  : isAr
                  ? 'نسخ ملخص المشروع لإرساله في مستقل / Upwork'
                  : 'Copy Project Brief for Upwork / Mostaql'}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold py-2.5 text-xs transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  {isAr ? 'إرسال واتساب' : 'WhatsApp'}
                </a>
                <a
                  href={emailLink}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold py-2.5 text-xs transition"
                >
                  <Mail className="h-4 w-4" />
                  {isAr ? 'إرسال إيميل' : 'Email Brief'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Navigation,
  ShieldCheck,
  Wallet,
  CreditCard,
  Banknote,
  Radio,
  Gift,
  ShoppingBag,
  Share2,
  Coins,
  Users,
  CheckCircle2,
  Bell,
  Lock,
  Wifi,
  WifiOff,
  Sun,
  Moon,
  Sparkles,
  Car,
  Package,
  Heart,
  Database,
  Radar,
} from 'lucide-react';
import { Lang, ProjectId } from '../data/portfolioData';

interface PhoneSimulatorProps {
  projectId: ProjectId;
  lang: Lang;
}

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({ projectId, lang }) => {
  const isAr = lang === 'ar';
  const [phoneDark, setPhoneDark] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // --- SHAKSHAK STATE ---
  const [shakshakRole, setShakshakRole] = useState<'passenger' | 'driver'>('passenger');
  const [serviceMode, setServiceMode] = useState<'ride' | 'delivery'>('ride');
  const [womenOnly, setWomenOnly] = useState(false);
  const [fare, setFare] = useState(140);
  const [paymentMode, setPaymentMode] = useState<'wallet_card' | 'card' | 'cash'>('wallet_card');
  const [tripActive, setTripActive] = useState(false);
  const [driverOnline, setDriverOnline] = useState(true);

  // --- Q PLATFORM STATE ---
  const [qTab, setQTab] = useState<'live' | 'store' | 'wallet'>('live');
  const [coins, setCoins] = useState(350);
  const [floatingGiftId, setFloatingGiftId] = useState<number>(0);
  const [liveMessages, setLiveMessages] = useState<string[]>([
    'Sara: الصوت والصورة واضحين جداً 🔥',
    'Omar: Welcome to Agora Live Room!',
  ]);

  // --- E_NOTE & EFTEQAD STATE ---
  const [enoteRole, setEnoteRole] = useState<'stageAdmin' | 'servant' | 'member'>('stageAdmin');
  const [members, setMembers] = useState([
    { id: 1, nameAr: 'مينا سمير', nameEn: 'Mina Samir', group: 'A1', present: true },
    { id: 2, nameAr: 'سارة نبيل', nameEn: 'Sara Nabil', group: 'A1', present: true },
    { id: 3, nameAr: 'مارك هاني', nameEn: 'Mark Hany', group: 'B2', present: false },
    { id: 4, nameAr: 'مريم فوزي', nameEn: 'Mariam Fawzy', group: 'B2', present: true },
  ]);

  // --- KOTLIN GEOFENCE STATE ---
  const [offlineMode, setOfflineMode] = useState(false);
  const [selectedZone, setSelectedZone] = useState<'hq' | 'warehouse' | 'branch'>('hq');
  const [radius, setRadius] = useState(250);
  const [insideZone, setInsideZone] = useState(false);

  const showPhoneToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Reset toast when switching project
  useEffect(() => {
    setToast(null);
    setInsideZone(false);
  }, [projectId]);

  const surface = phoneDark
    ? 'bg-slate-950 text-slate-100'
    : 'bg-slate-50 text-slate-900';
  const cardBg = phoneDark
    ? 'bg-slate-900/90 border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';
  const subtleText = phoneDark ? 'text-slate-400' : 'text-slate-500';

  const presentCount = members.filter((m) => m.present).length;
  const attendancePct = Math.round((presentCount / members.length) * 100);

  return (
    <div className="relative mx-auto w-[315px] sm:w-[336px] select-none">
      {/* Ambient glow behind phone */}
      <div
        className={`pointer-events-none absolute -inset-4 rounded-[56px] opacity-30 blur-2xl transition-all duration-700 bg-gradient-to-br ${
          projectId === 'shakshak'
            ? 'from-amber-500 to-orange-600'
            : projectId === 'q_app'
            ? 'from-violet-500 to-fuchsia-600'
            : projectId === 'enote'
            ? 'from-sky-500 to-cyan-500'
            : 'from-emerald-500 to-teal-600'
        }`}
      />

      {/* Side Hardware Buttons */}
      <div className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-l bg-slate-600" />
      <div className="absolute -left-[3px] top-40 h-12 w-[3px] rounded-l bg-slate-600" />
      <div className="absolute -left-[3px] top-56 h-12 w-[3px] rounded-l bg-slate-600" />
      <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-slate-600" />

      {/* Titanium Phone Outer Bezel */}
      <div className="relative rounded-[46px] border-[6px] border-slate-800 bg-slate-900 p-2 shadow-2xl ring-1 ring-white/15">
        {/* Inner Screen */}
        <div
          className={`relative h-[610px] w-full overflow-hidden rounded-[36px] transition-colors duration-300 flex flex-col ${surface}`}
        >
          {/* Status Bar + Dynamic Island */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold">
            <span className="font-mono">9:41</span>
            <div className="h-5 w-24 rounded-full bg-black ring-1 ring-white/10 flex items-center justify-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-slate-400 font-mono">LIVE</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPhoneDark((d) => !d)}
                title={isAr ? 'تغيير مظهر التطبيق' : 'Toggle App Theme'}
                className={`rounded-full p-1 transition ${
                  phoneDark
                    ? 'bg-slate-800 text-amber-400 hover:bg-slate-700'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {phoneDark ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
              </button>
              <Wifi className="h-3 w-3 opacity-80" />
            </div>
          </div>

          {/* Dynamic Push Notification Banner inside Phone */}
          {toast && (
            <div className="absolute inset-x-3 top-11 z-30 rounded-2xl border border-white/15 bg-slate-900/95 px-3.5 py-2.5 text-xs text-white shadow-xl backdrop-blur-md animate-bounce">
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span className="leading-snug font-medium">{toast}</span>
              </div>
            </div>
          )}

          {/* ==================== APP 1: SHAKSHAK ==================== */}
          {projectId === 'shakshak' && (
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar px-3.5 pb-3 pt-1">
              {/* App Header & Role Switcher */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs shadow">
                    S
                  </div>
                  <div>
                    <div className="text-xs font-bold leading-tight">Shakshak</div>
                    <div className="text-[9px] text-emerald-500 font-mono">● WebSocket Connected</div>
                  </div>
                </div>

                {/* Passenger vs Driver Switch */}
                <div className={`flex rounded-xl p-0.5 text-[10px] font-semibold border ${cardBg}`}>
                  <button
                    type="button"
                    onClick={() => setShakshakRole('passenger')}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      shakshakRole === 'passenger'
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : subtleText
                    }`}
                  >
                    {isAr ? 'راكب' : 'Passenger'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShakshakRole('driver')}
                    className={`px-2.5 py-1 rounded-lg transition ${
                      shakshakRole === 'driver'
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : subtleText
                    }`}
                  >
                    {isAr ? 'كابتن' : 'Captain'}
                  </button>
                </div>
              </div>

              {/* Interactive Vector Map */}
              <div className="relative h-36 w-full rounded-2xl overflow-hidden border border-amber-500/25 bg-slate-900 mb-2.5 shrink-0">
                <svg viewBox="0 0 300 150" className="h-full w-full">
                  <rect width="300" height="150" fill={phoneDark ? '#0f172a' : '#e2e8f0'} />
                  {/* Grid / Streets */}
                  <path
                    d="M0 35 H300 M0 85 H300 M0 125 H300 M55 0 V150 M145 0 V150 M235 0 V150"
                    stroke={phoneDark ? '#1e293b' : '#cbd5e1'}
                    strokeWidth="6"
                  />
                  {/* Demand Heatmap circles in Driver mode */}
                  {shakshakRole === 'driver' && (
                    <>
                      <circle cx="95" cy="60" r="28" fill="#f59e0b" fillOpacity="0.22" />
                      <circle cx="210" cy="95" r="34" fill="#ef4444" fillOpacity="0.22" />
                    </>
                  )}
                  {/* Active Route Path */}
                  <path
                    d="M 55 115 Q 145 110 145 65 T 240 35"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    className="animate-route-line"
                  />
                  {/* Pickup Pin */}
                  <circle cx="55" cy="115" r="6" fill="#10b981" />
                  <circle cx="55" cy="115" r="11" fill="#10b981" fillOpacity="0.25" />
                  {/* Dropoff Pin */}
                  <circle cx="240" cy="35" r="6" fill="#f59e0b" />
                  {/* Moving Captain Car marker */}
                  <g transform={tripActive ? 'translate(145, 65)' : 'translate(105, 95)'}>
                    <circle r="10" fill="#f59e0b" />
                    <circle r="4" fill="#0f172a" />
                  </g>
                </svg>

                <div className="absolute top-2 left-2 right-2 flex justify-between items-center text-[10px]">
                  <span className="rounded-lg bg-slate-950/80 text-white px-2 py-0.5 backdrop-blur font-mono">
                    {shakshakRole === 'driver'
                      ? isAr
                        ? '🔥 خريطة الطلب المرتفع (1.6x)'
                        : '🔥 High-Demand Zone (1.6x)'
                      : isAr
                      ? '📍 التتبع الحي بالخلفية مفعّل'
                      : '📍 Background GPS Active'}
                  </span>
                  {womenOnly && (
                    <span className="rounded-lg bg-pink-500/90 text-white px-2 py-0.5 font-semibold">
                      {isAr ? 'سيدات فقط ✓' : 'Women Only ✓'}
                    </span>
                  )}
                </div>
              </div>

              {shakshakRole === 'passenger' ? (
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  {/* Ride vs Delivery */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setServiceMode('ride')}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold border transition ${
                        serviceMode === 'ride'
                          ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                          : `${cardBg} ${subtleText}`
                      }`}
                    >
                      <Car className="h-3.5 w-3.5" />
                      {isAr ? 'مشوار ذكي' : 'Smart Ride'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setServiceMode('delivery')}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold border transition ${
                        serviceMode === 'delivery'
                          ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                          : `${cardBg} ${subtleText}`
                      }`}
                    >
                      <Package className="h-3.5 w-3.5" />
                      {isAr ? 'توصيل طلب' : 'Parcel Delivery'}
                    </button>
                  </div>

                  {/* Women Only + Gemini AI toggle */}
                  <div className={`flex items-center justify-between rounded-xl border px-3 py-2 ${cardBg}`}>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-pink-400 shrink-0" />
                      <div>
                        <div className="text-[11px] font-semibold">
                          {isAr ? 'رحلة للسيدات فقط' : 'Women-Only Ride'}
                        </div>
                        <div className="text-[9px] text-pink-400">
                          {isAr ? 'موثّق عبر Gemini AI' : 'Gemini AI ID-Verified'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWomenOnly((w) => !w);
                        showPhoneToast(
                          !womenOnly
                            ? isAr
                              ? 'تم التحقق من الهوية بـ Gemini AI وتفعيل وضع السيدات'
                              : 'Gemini AI verified eligibility: Women-Only active'
                            : isAr
                            ? 'تم التبديل للوضع العام'
                            : 'Switched to standard ride mode'
                        );
                      }}
                      className={`h-5 w-9 rounded-full transition p-0.5 ${
                        womenOnly ? 'bg-pink-500' : 'bg-slate-700'
                      }`}
                    >
                      <div
                        className={`h-4 w-4 rounded-full bg-white transition-transform ${
                          womenOnly ? (isAr ? '-translate-x-4' : 'translate-x-4') : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Fare Negotiation (WebSocket) */}
                  <div className={`rounded-xl border px-3 py-2 ${cardBg}`}>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className={subtleText}>
                        {isAr ? 'تفاوض السعر اللحظي (WebSocket)' : 'Live Fare Negotiation'}
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        {fare >= 145
                          ? isAr
                            ? 'قبول سريع جداً'
                            : 'Fast Match'
                          : isAr
                          ? 'عرض اقتصادي'
                          : 'Saver Bid'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between" dir="ltr">
                      <button
                        type="button"
                        onClick={() => setFare((f) => Math.max(90, f - 10))}
                        className="h-7 w-9 rounded-lg bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 font-mono"
                      >
                        -10
                      </button>
                      <div className="text-center font-mono font-bold text-base text-amber-400">
                        {fare} <span className="text-[11px]">{isAr ? 'ج.م' : 'EGP'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFare((f) => Math.min(260, f + 10))}
                        className="h-7 w-9 rounded-lg bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 font-mono"
                      >
                        +10
                      </button>
                    </div>
                  </div>

                  {/* Paymob Mixed Payment Selector */}
                  <div className={`rounded-xl border px-3 py-2 ${cardBg}`}>
                    <div className="text-[10px] font-semibold mb-1.5 flex items-center justify-between">
                      <span>{isAr ? 'طريقة الدفع (Paymob)' : 'Paymob Payment Flow'}</span>
                      {paymentMode === 'wallet_card' && (
                        <span dir="ltr" className="text-[9px] text-amber-400 font-mono">
                          40 Wallet + {fare - 40} Card
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setPaymentMode('wallet_card')}
                        className={`rounded-lg py-1.5 px-1 font-semibold border flex flex-col items-center gap-0.5 transition ${
                          paymentMode === 'wallet_card'
                            ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                            : 'border-transparent bg-slate-800/50 text-slate-400'
                        }`}
                      >
                        <Wallet className="h-3 w-3" />
                        <span>{isAr ? 'محفظة+فيزا' : 'Split Pay'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('card')}
                        className={`rounded-lg py-1.5 px-1 font-semibold border flex flex-col items-center gap-0.5 transition ${
                          paymentMode === 'card'
                            ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                            : 'border-transparent bg-slate-800/50 text-slate-400'
                        }`}
                      >
                        <CreditCard className="h-3 w-3" />
                        <span>{isAr ? 'بطاقة محفوظة' : 'Saved Card'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('cash')}
                        className={`rounded-lg py-1.5 px-1 font-semibold border flex flex-col items-center gap-0.5 transition ${
                          paymentMode === 'cash'
                            ? 'border-amber-500 bg-amber-500/15 text-amber-400'
                            : 'border-transparent bg-slate-800/50 text-slate-400'
                        }`}
                      >
                        <Banknote className="h-3 w-3" />
                        <span>{isAr ? 'كاش' : 'Cash'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Request / Active Trip CTA */}
                  <button
                    type="button"
                    onClick={() => {
                      const next = !tripActive;
                      setTripActive(next);
                      showPhoneToast(
                        next
                          ? isAr
                            ? `تمت مطابقة كابتن عبر WebSocket بسعر ${fare} ج.م • في الطريق!`
                            : `Captain matched via WebSocket at ${fare} EGP • En route!`
                          : isAr
                          ? 'تم إنهاء الرحلة وتخصيم الدفع بنجاح ✓'
                          : 'Trip completed & split payment settled ✓'
                      );
                    }}
                    className={`w-full rounded-xl py-2.5 text-xs font-bold shadow-lg transition active:scale-95 ${
                      tripActive
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:opacity-95'
                    }`}
                  >
                    {tripActive
                      ? isAr
                        ? '✓ الكابتن في الطريق — اضغط لإنهاء الرحلة'
                        : '✓ Captain En Route — Tap to Complete'
                      : isAr
                      ? `اطلب ${serviceMode === 'ride' ? 'المشوار' : 'التوصيل'} الآن (${fare} ج.م)`
                      : `Request ${serviceMode === 'ride' ? 'Ride' : 'Delivery'} (${fare} EGP)`}
                  </button>
                </div>
              ) : (
                /* CAPTAIN / DRIVER VIEW */
                <div className="space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className={`flex items-center justify-between rounded-xl border px-3 py-2.5 ${cardBg}`}>
                    <div>
                      <div className="text-xs font-bold">
                        {isAr ? 'حالة الكابتن' : 'Captain Availability'}
                      </div>
                      <div className="text-[10px] text-emerald-400">
                        {driverOnline
                          ? isAr
                            ? 'متصل • يستقبل الطلبات في الخلفية'
                            : 'Online • Receiving Background Bids'
                          : isAr
                          ? 'غير متصل مؤقتاً'
                          : 'Offline'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDriverOnline((o) => !o)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                        driverOnline ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {driverOnline ? 'ONLINE' : 'OFFLINE'}
                    </button>
                  </div>

                  <div className={`rounded-xl border p-3 space-y-2 ${cardBg}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-semibold">
                        {isAr ? 'طلب جديد • على بُعد 1.2 كم' : 'Incoming Bid • 1.2 km away'}
                      </span>
                      <span className="font-mono font-bold text-sm text-emerald-400">{fare} EGP</span>
                    </div>
                    <div className="text-xs font-semibold">
                      {isAr ? 'المعادي ← التجمع الخامس (14 كم)' : 'Maadi → New Cairo (14.2 km)'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {isAr ? 'الدفع: محفظة + بطاقة Paymob موثّقة' : 'Pay: Split Wallet + Tokenized Paymob Card'}
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          showPhoneToast(
                            isAr
                              ? 'تم قبول الرحلة وفتح مسار الملاحة للكابتن!'
                              : 'Ride accepted! Live turn-by-turn route started.'
                          )
                        }
                        className="rounded-xl bg-emerald-500 py-2 text-[11px] font-bold text-slate-950"
                      >
                        {isAr ? 'قبول السعر' : 'Accept Fare'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFare((f) => f + 15);
                          showPhoneToast(
                            isAr
                              ? `تم إرسال عرض مضاد (${fare + 15} ج.م) للراكب لحظياً!`
                              : `Counter-offer (${fare + 15} EGP) sent via WebSocket!`
                          );
                        }}
                        className="rounded-xl bg-amber-500/20 border border-amber-500/40 py-2 text-[11px] font-bold text-amber-400"
                      >
                        {isAr ? 'اقتراح +15 ج.م' : 'Counter +15'}
                      </button>
                    </div>
                  </div>

                  <div className={`rounded-xl border px-3 py-2 flex items-center justify-between text-[11px] ${cardBg}`}>
                    <span className={subtleText}>{isAr ? 'محفظة الكابتن اليوم' : "Today's Captain Wallet"}</span>
                    <span className="font-mono font-bold text-emerald-400">1,280 EGP</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== APP 2: Q PLATFORM ==================== */}
          {projectId === 'q_app' && (
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar px-3.5 pb-3 pt-1">
              {/* Top Bar */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-white font-extrabold text-xs">
                    Q
                  </div>
                  <div>
                    <div className="text-xs font-bold">Q Super-App</div>
                    <div className="text-[9px] text-fuchsia-400 font-mono">Agora • DeepLink • Wallet</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-[11px] font-mono font-bold text-amber-400">
                  <Coins className="h-3 w-3" />
                  <span>{coins}</span>
                </div>
              </div>

              {/* Navigation Pills */}
              <div className={`grid grid-cols-3 gap-1 rounded-xl p-1 border mb-2.5 text-[10px] font-semibold ${cardBg}`}>
                <button
                  type="button"
                  onClick={() => setQTab('live')}
                  className={`rounded-lg py-1.5 flex items-center justify-center gap-1 transition ${
                    qTab === 'live' ? 'bg-violet-600 text-white' : subtleText
                  }`}
                >
                  <Radio className="h-3 w-3" />
                  {isAr ? 'بث Agora' : 'Agora Live'}
                </button>
                <button
                  type="button"
                  onClick={() => setQTab('store')}
                  className={`rounded-lg py-1.5 flex items-center justify-center gap-1 transition ${
                    qTab === 'store' ? 'bg-violet-600 text-white' : subtleText
                  }`}
                >
                  <ShoppingBag className="h-3 w-3" />
                  {isAr ? 'المتجر' : 'Market'}
                </button>
                <button
                  type="button"
                  onClick={() => setQTab('wallet')}
                  className={`rounded-lg py-1.5 flex items-center justify-center gap-1 transition ${
                    qTab === 'wallet' ? 'bg-violet-600 text-white' : subtleText
                  }`}
                >
                  <Coins className="h-3 w-3" />
                  {isAr ? 'المحفظة' : 'Coins'}
                </button>
              </div>

              {qTab === 'live' && (
                <div className="flex-1 flex flex-col justify-between space-y-2">
                  {/* Simulated Agora Video Stream Stage */}
                  <div className="relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-violet-950 via-slate-900 to-fuchsia-950 border border-violet-500/30 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                        AGORA LIVE
                      </span>
                      <span className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white font-mono">
                        👁 1,428
                      </span>
                    </div>

                    {/* Center Host Avatar + Audio Visualizer */}
                    <div className="my-auto flex flex-col items-center text-center relative">
                      <div className="relative h-16 w-16 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 p-0.5 shadow-lg shadow-fuchsia-500/30">
                        <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-sm">
                          🎙️
                        </div>
                        <span className="absolute -bottom-1 right-0 rounded-full bg-emerald-500 px-1.5 text-[8px] font-bold text-slate-950">
                          60fps
                        </span>
                      </div>
                      <div className="mt-2 text-xs font-bold text-white">
                        {isAr ? 'غرفة رواد الأعمال والتقنية' : 'Tech Creators Live Stage'}
                      </div>
                      <div className="text-[10px] text-violet-300">
                        {isAr ? 'بث منخفض التأخير بعد إصلاح وحدة Agora' : 'Low-latency RTC stream restored'}
                      </div>

                      {/* Floating gift animation */}
                      {floatingGiftId > 0 && (
                        <div
                          key={floatingGiftId}
                          className="pointer-events-none absolute -top-2 right-6 flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-950 shadow-lg animate-coin-float"
                        >
                          <Gift className="h-3.5 w-3.5" /> +25 🪙
                        </div>
                      )}
                    </div>

                    {/* Live Stream Chat */}
                    <div className="space-y-1">
                      {liveMessages.slice(-3).map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-black/45 px-2.5 py-1 text-[10px] text-slate-100 backdrop-blur-sm truncate"
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Send Virtual Coin Gift Action */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (coins < 25) {
                          showPhoneToast(
                            isAr ? 'رصيد العملات غير كافٍ — اشحن من تبويب المحفظة!' : 'Low coins! Top up in Coins tab.'
                          );
                          return;
                        }
                        setCoins((c) => c - 25);
                        setFloatingGiftId((id) => id + 1);
                        setLiveMessages((prev) => [
                          ...prev,
                          isAr ? '🎁 أرسلت هدية (25 عملة) للمضيف!' : '🎁 You sent a Super Gift (25 Coins)!',
                        ]);
                      }}
                      className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-2.5 text-xs font-bold text-white shadow-lg flex items-center justify-center gap-1.5 active:scale-95 transition"
                    >
                      <Gift className="h-3.5 w-3.5" />
                      {isAr ? 'إرسال هدية (25 عملة)' : 'Send Gift (25 Coins)'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showPhoneToast(
                          isAr
                            ? 'تم توليد وحفظ Deep Link للبث: q-app://live/room-904'
                            : 'Backend Deep Link saved & copied: q-app://live/room-904'
                        )
                      }
                      className={`rounded-xl border px-3 flex items-center justify-center ${cardBg}`}
                      title="Deep Link"
                    >
                      <Share2 className="h-4 w-4 text-violet-400" />
                    </button>
                  </div>
                </div>
              )}

              {qTab === 'store' && (
                <div className="space-y-2.5 flex-1">
                  <div className="text-[11px] font-semibold text-violet-400">
                    {isAr ? 'المتجر المدمج + توجيه الروابط العميقة' : 'In-App Marketplace & Deep Linking'}
                  </div>
                  {[
                    {
                      id: '841',
                      titleAr: 'سماعة استوديو لاسلكية Pro',
                      titleEn: 'Wireless Studio Headphones',
                      price: 120,
                    },
                    {
                      id: '912',
                      titleAr: 'إضاءة بث مباشر ذكية RGB',
                      titleEn: 'Smart Streamer Key Light',
                      price: 85,
                    },
                  ].map((item) => (
                    <div key={item.id} className={`rounded-xl border p-3 space-y-2 ${cardBg}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs font-bold">{isAr ? item.titleAr : item.titleEn}</div>
                          <div className="text-[10px] font-mono text-slate-400">
                            q-app://store/item/{item.id}
                          </div>
                        </div>
                        <span className="rounded-lg bg-amber-500/15 px-2 py-0.5 text-xs font-mono font-bold text-amber-400">
                          {item.price} 🪙
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (coins < item.price) {
                              showPhoneToast(isAr ? 'اشحن محفظتك أولاً!' : 'Top up your coin wallet first!');
                              return;
                            }
                            setCoins((c) => c - item.price);
                            showPhoneToast(
                              isAr ? 'تم الشراء بنجاح وخصم العملات من المحفظة ✓' : 'Purchased via Virtual Wallet ✓'
                            );
                          }}
                          className="rounded-lg bg-violet-600 py-1.5 text-[10px] font-bold text-white"
                        >
                          {isAr ? 'شراء بالعملات' : 'Buy w/ Coins'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            showPhoneToast(
                              isAr
                                ? `تم حفظ الرابط في الـ Backend وتوجيه المستخدم للمنتج #${item.id}`
                                : `Deep Link persisted & routed to Product #${item.id}`
                            )
                          }
                          className="rounded-lg border border-violet-500/40 py-1.5 text-[10px] font-semibold text-violet-400 flex items-center justify-center gap-1"
                        >
                          <Share2 className="h-3 w-3" />
                          Deep Link
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {qTab === 'wallet' && (
                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-700 p-4 text-white shadow-lg">
                    <div className="text-[11px] opacity-85">
                      {isAr ? 'رصيد المحفظة والعملات الافتراضية' : 'Virtual Coin & Wallet Balance'}
                    </div>
                    <div className="mt-1 text-2xl font-mono font-extrabold">{coins} COINS</div>
                    <div className="mt-2 text-[10px] opacity-80">
                      {isAr ? 'متزامن لحظياً مع Firebase والـ Backend' : 'Real-time Ledger Sync Restored'}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCoins((c) => c + 150);
                      showPhoneToast(
                        isAr ? 'تم شحن +150 عملة في محفظتك بنجاح!' : '+150 Virtual Coins added to wallet!'
                      );
                    }}
                    className="w-full rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-slate-950 shadow"
                  >
                    {isAr ? '+ شحن فوري (150 عملة)' : '+ Instant Top-Up (150 Coins)'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== APP 3: E_NOTE & EFTEQAD ==================== */}
          {projectId === 'enote' && (
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar px-3.5 pb-3 pt-1">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                    E
                  </div>
                  <div>
                    <div className="text-xs font-bold">e_note & Efteqad</div>
                    <div className="text-[9px] text-sky-400 font-mono">Google Play • 220+ Users</div>
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[9px] font-mono text-emerald-400">
                  RBAC Guard
                </span>
              </div>

              {/* Role Switcher demonstrating SessionCubit + GoRouter RBAC */}
              <div className="mb-2.5">
                <div className={`text-[10px] mb-1 ${subtleText}`}>
                  {isAr ? 'جرّب تغيير صلاحية المستخدم (Cloud Functions RBAC):' : 'Switch Active Role (GoRouter Guard):'}
                </div>
                <div className={`grid grid-cols-3 gap-1 rounded-xl p-1 border text-[10px] font-semibold ${cardBg}`}>
                  {[
                    { id: 'stageAdmin', ar: 'مدير عام', en: 'Admin' },
                    { id: 'servant', ar: 'مشرف مجموعة', en: 'Supervisor' },
                    { id: 'member', ar: 'عضو (قراءة)', en: 'Member' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setEnoteRole(r.id as 'stageAdmin' | 'servant' | 'member')}
                      className={`rounded-lg py-1 transition ${
                        enoteRole === r.id ? 'bg-sky-500 text-slate-950 font-bold' : subtleText
                      }`}
                    >
                      {isAr ? r.ar : r.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Attendance KPI Card */}
              <div className={`rounded-2xl border p-3 mb-2.5 ${cardBg}`}>
                <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-sky-400" />
                    {isAr ? 'نسبة الحضور الفعلي اليوم' : "Today's Live Attendance"}
                  </span>
                  <span className="font-mono text-sky-400">{attendancePct}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${attendancePct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                  <span>
                    {isAr
                      ? `${presentCount} حاضر من ${members.length} (عينة حية)`
                      : `${presentCount} of ${members.length} marked present`}
                  </span>
                  <span>Firestore Sync</span>
                </div>
              </div>

              {/* Member Roster List */}
              <div className="space-y-1.5 flex-1">
                {members.map((m) => {
                  const locked =
                    enoteRole === 'member' || (enoteRole === 'servant' && m.group !== 'A1');
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        if (locked) {
                          showPhoneToast(
                            isAr
                              ? 'محمي بـ GoRouter & Cloud Functions: غير مصرح بتعديل هذه المجموعة!'
                              : 'RBAC Guard Blocked: Scope restricted to your assigned group!'
                          );
                          return;
                        }
                        setMembers((prev) =>
                          prev.map((item) =>
                            item.id === m.id ? { ...item, present: !item.present } : item
                          )
                        );
                      }}
                      className={`w-full flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition ${cardBg} ${
                        locked ? 'opacity-65' : 'hover:border-sky-500/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-400">
                          {m.group}
                        </span>
                        <span className="font-semibold">{isAr ? m.nameAr : m.nameEn}</span>
                      </div>
                      {locked ? (
                        <Lock className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <CheckCircle2
                          className={`h-4 w-4 transition ${
                            m.present ? 'text-emerald-400' : 'text-slate-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* FCM Push Broadcast CTA */}
              <button
                type="button"
                onClick={() => {
                  if (enoteRole === 'member') {
                    showPhoneToast(
                      isAr ? 'إرسال الإشعارات متاح للمشرفين والمديرين فقط' : 'Admin/Supervisor role required for FCM broadcast'
                    );
                    return;
                  }
                  showPhoneToast(
                    isAr
                      ? 'تم إرسال إشعار FCM فوري لـ 200 عضو بتقرير المتابعة اليومي ✓'
                      : 'FCM Push Notification dispatched to 200+ active members ✓'
                  );
                }}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 py-2.5 text-xs font-bold text-slate-950 shadow-lg flex items-center justify-center gap-1.5 active:scale-95 transition"
              >
                <Bell className="h-3.5 w-3.5" />
                {isAr ? 'إرسال تنبيه متابعة (Firebase FCM)' : 'Broadcast FCM Follow-Up Alert'}
              </button>
            </div>
          )}

          {/* ==================== APP 4: NATIVE KOTLIN GEOFENCE ==================== */}
          {projectId === 'kotlin_geo' && (
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar px-3.5 pb-3 pt-1 justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-xs">
                      Kt
                    </div>
                    <div>
                      <div className="text-xs font-bold">GeoRemind Native</div>
                      <div className="text-[9px] text-emerald-400 font-mono">Kotlin • MVVM • Room DB</div>
                    </div>
                  </div>

                  {/* Offline-First Room Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      setOfflineMode((o) => !o);
                      showPhoneToast(
                        !offlineMode
                          ? isAr
                            ? 'تم قطع الشبكة — التطبيق يعمل الآن 100% من Room SQLite محلياً!'
                            : 'Network off — Running 100% offline via local Room SQLite DB!'
                          : isAr
                          ? 'تمت استعادة الشبكة ومزامنة البيانات بـ WorkManager ✓'
                          : 'Online — WorkManager synced Room cache cleanly ✓'
                      );
                    }}
                    className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-mono font-bold border transition ${
                      offlineMode
                        ? 'border-amber-500/40 bg-amber-500/15 text-amber-400'
                        : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                    }`}
                  >
                    {offlineMode ? <WifiOff className="h-3 w-3" /> : <Database className="h-3 w-3" />}
                    {offlineMode ? 'Room Offline' : 'Synced'}
                  </button>
                </div>

                {/* Radar Geofence Visualizer */}
                <div className="relative h-44 w-full rounded-2xl border border-emerald-500/30 bg-slate-900 overflow-hidden flex items-center justify-center mb-2.5">
                  <div
                    className="rounded-full border-2 border-dashed border-emerald-400/60 bg-emerald-500/10 transition-all duration-300 flex items-center justify-center"
                    style={{
                      width: `${Math.round(radius / 2.2)}px`,
                      height: `${Math.round(radius / 2.2)}px`,
                    }}
                  >
                    <MapPin className="h-5 w-5 text-emerald-400" />
                  </div>

                  {/* Moving User Position Dot */}
                  <div
                    className={`absolute h-4 w-4 rounded-full bg-amber-400 ring-4 ring-amber-400/30 transition-all duration-700 ${
                      insideZone ? 'translate-x-2 translate-y-1' : '-translate-x-24 -translate-y-14'
                    }`}
                  />

                  <div className="absolute bottom-2 left-2.5 right-2.5 flex justify-between text-[10px] font-mono text-emerald-300">
                    <span>GeofenceClient API</span>
                    <span>R = {radius}m</span>
                  </div>
                </div>

                {/* Zone Selector */}
                <div className="grid grid-cols-3 gap-1.5 mb-2.5 text-[10px] font-semibold">
                  {[
                    { id: 'hq', ar: 'مقر العميل', en: 'Client HQ' },
                    { id: 'warehouse', ar: 'المستودع', en: 'Warehouse' },
                    { id: 'branch', ar: 'فرع المعادي', en: 'Branch #4' },
                  ].map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => {
                        setSelectedZone(z.id as 'hq' | 'warehouse' | 'branch');
                        setInsideZone(false);
                      }}
                      className={`rounded-xl py-2 border transition ${
                        selectedZone === z.id
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
                          : `${cardBg} ${subtleText}`
                      }`}
                    >
                      {isAr ? z.ar : z.en}
                    </button>
                  ))}
                </div>

                {/* Geofence Radius Slider */}
                <div className={`rounded-xl border px-3 py-2.5 ${cardBg}`}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className={subtleText}>
                      {isAr ? 'نطاق التنبيه الجغرافي (بالمتر)' : 'Geofence Trigger Radius'}
                    </span>
                    <span className="font-mono font-bold text-emerald-400">{radius}m</span>
                  </div>
                  <input
                    type="range"
                    min={150}
                    max={400}
                    step={25}
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const entering = !insideZone;
                  setInsideZone(entering);
                  if (entering) {
                    showPhoneToast(
                      isAr
                        ? `🔔 إشعار أندرويد Native: دخلت نطاق (${
                            selectedZone === 'hq' ? 'مقر العميل' : selectedZone === 'warehouse' ? 'المستودع' : 'فرع المعادي'
                          })!`
                        : `🔔 Native BroadcastReceiver: Entered ${selectedZone.toUpperCase()} (${radius}m)!`
                    );
                  }
                }}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-2.5 text-xs font-bold text-slate-950 shadow-lg flex items-center justify-center gap-1.5 active:scale-95 transition"
              >
                <Navigation className="h-3.5 w-3.5" />
                {insideZone
                  ? isAr
                    ? 'إعادة ضبط الموقع خارج النطاق'
                    : 'Reset Position Outside Zone'
                  : isAr
                  ? 'محاكاة دخول الموقع وإطلاق التنبيه'
                  : 'Simulate Entering Geofence Zone'}
              </button>
            </div>
          )}

          {/* Home Indicator Bar */}
          <div className="py-2 flex justify-center">
            <div className="h-1 w-28 rounded-full bg-slate-500/40" />
          </div>
        </div>
      </div>
    </div>
  );
};

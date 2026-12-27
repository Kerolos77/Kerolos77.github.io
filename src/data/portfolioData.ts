export type Lang = 'ar' | 'en';

export type ProjectId = 'shakshak' | 'q_app' | 'enote' | 'kotlin_geo';

export interface CaseStudyMetric {
  value: { ar: string; en: string };
  label: { ar: string; en: string };
}

export interface PortfolioProject {
  id: ProjectId;
  accent: string;
  badgeColor: string;
  name: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  statusBadge: { ar: string; en: string };
  role: { ar: string; en: string };
  githubUrl: string;
  secondaryGithubUrl?: string;
  liveUrl?: string;
  techStack: string[];
  challenge: { ar: string; en: string };
  solution: { ar: string; en: string };
  highlights: { ar: string[]; en: string[] };
  metrics: CaseStudyMetric[];
  interactiveHint: { ar: string; en: string };
}

export interface ExtraRepo {
  name: string;
  category: { ar: string; en: string };
  description: { ar: string; en: string };
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const PROFILE_INFO = {
  name: { ar: 'كيرلس فايق', en: 'Kirollos Fayek' },
  title: {
    ar: 'مطور تطبيقات موبايل (Flutter & Native Android) | قائد تقني',
    en: 'Flutter & Native Android Engineer | Technical Lead',
  },
  location: {
    ar: 'القاهرة، مصر • متاح للعمل عن بُعد (توقيت مصر والخليج وأوروبا)',
    en: 'Cairo, Egypt • Remote Ready (GMT+2 / MENA & EU Overlap)',
  },
  email: 'kerolosfaie7@gmail.com',
  phoneDisplay: '+20 122 553 6602',
  whatsappUrl: 'https://wa.me/201225536602',
  githubUrl: 'https://github.com/Kerolos77',
  linkedinUrl: 'https://linkedin.com/in/kirollos-fayek-b04b0b1a5',
  avatarUrl: 'https://avatars.githubusercontent.com/u/71794099?v=4',
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'shakshak',
    accent: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    name: {
      ar: 'شكشك (Shakshak) — منصة النقل الذكي والتوصيل',
      en: 'Shakshak — Ride-Hailing & Delivery Platform',
    },
    subtitle: {
      ar: 'تطبيق موحّد للراكب والكابتن بتتبع لحظي ودفع ذكي متعدد الطرق',
      en: 'Single Role-Based App for Passengers & Drivers with Live WebSockets & Split Payments',
    },
    statusBadge: {
      ar: 'مشروع عميل (2025 – الآن) • مرحلة الإطلاق على Google Play',
      en: 'Client Production Project (2025 – Present) • Pre-Release',
    },
    role: {
      ar: 'مطور Flutter رئيسي ومساهم في تطوير الـ Backend (Laravel)',
      en: 'Lead Flutter Developer & Laravel Backend Contributor',
    },
    githubUrl: 'https://github.com/Kerolos77/ShakshakCar',
    techStack: [
      'Flutter & Dart',
      'BLoC & Clean Architecture',
      'WebSockets',
      'Google Maps & Background GPS',
      'Paymob (Tokenized Cards)',
      'Gemini AI Verification',
      'Laravel Backend',
      'Firebase FCM',
    ],
    challenge: {
      ar: 'العميل كان محتاج منصة نقل وتوصيل متكاملة في تطبيق واحد يخدم الراكب والكابتن معاً، مع تفاوض لحظي على سعر الرحلة، وتتبع مستمر في الخلفية بدون انقطاع، ونظام دفع مرن يسمح بدمج المحفظة مع الكاش أو الفيزا، بالإضافة لخيار "رحلات للسيدات فقط" بتوثيق ذكي.',
      en: 'Delivering a full ride-hailing and parcel-delivery ecosystem inside a single role-based mobile app—requiring sub-second fare negotiation, uninterrupted background GPS tracking, complex split-payment allocation, and AI-verified safety modes.',
    },
    solution: {
      ar: 'بنيت دورة حياة الرحلة بالكامل لحظياً عبر WebSockets (طلب، مطابقة الكابتن، تفاوض السعر، تتبع المسار، وإنهاء الرحلة)، مع دمج بوابة Paymob لحفظ البطاقات ودعم 5 طرق دفع (كاش، بطاقة، محفظة، محفظة + كاش، محفظة + بطاقة)، وتوثيق الهوية عبر Gemini AI، وتوسيع قواعد بيانات ومنطق Laravel لدعم مسارات الرحلات المتعددة.',
      en: 'Architected a Clean Architecture + BLoC codebase powered by real-time WebSockets, continuous background geolocation & driver demand heatmaps on Google Maps, Paymob tokenized cards with 5 split-payment combinations, Gemini AI identity verification, and direct Laravel DB/business-logic extensions.',
    },
    highlights: {
      ar: [
        'تفاوض لحظي على التسعيرة وتتبع حي للكابتن عبر WebSockets و Google Maps',
        'محرك دفع هجين عبر Paymob يدعم دمج رصيد المحفظة مع البطاقة البنكية أو الكاش',
        'التحقق الذكي من الهوية باستخدام Gemini AI لتفعيل وضع "سيدات فقط" بأمان',
      ],
      en: [
        'Real-time WebSocket trip lifecycle: request, fare negotiation, pickup & live route tracking',
        '5-mode payment engine with Paymob card tokenization + automated wallet split logic',
        'Gemini AI identity verification powering gender-eligible "Women Only" rides',
      ],
    },
    metrics: [
      { value: { ar: '2 في 1', en: '2-in-1' }, label: { ar: 'تجربة راكب وكابتن في تطبيق واحد', en: 'Unified Passenger & Driver App' } },
      { value: { ar: '5 طرق', en: '5 Modes' }, label: { ar: 'خيارات دفع مرنة ودمج محفظة (Paymob)', en: 'Split Payment Flows via Paymob' } },
      { value: { ar: 'Real-Time', en: 'Real-Time' }, label: { ar: 'تزامن لحظي عبر WebSockets والخرائط', en: 'WebSocket & Background GPS' } },
    ],
    interactiveHint: {
      ar: 'جرّب التطبيق بنفسك: بدّل بين الراكب والكابتن، فاوض على السعر، فعل وضع السيدات، وجرّب الدفع المدمج!',
      en: 'Try it live inside the phone: switch Passenger/Driver, negotiate fare, toggle Women-Only & test split payment!',
    },
  },
  {
    id: 'q_app',
    accent: 'from-violet-500 to-fuchsia-600',
    badgeColor: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    name: {
      ar: 'منصة Q — تواصل اجتماعي، متجر، وبث مباشر',
      en: 'Q Platform — Social, Live Streaming & Marketplace',
    },
    subtitle: {
      ar: 'إنقاذ وإعادة إحياء تطبيق ضخم يجمع البث الحي والتجارة والعملات الافتراضية',
      en: 'Legacy Codebase Rescue: Agora Live Streaming, Virtual Coin Economy & Custom Deep Linking',
    },
    statusBadge: {
      ar: 'مشروع عميل • إنقاذ وتطوير كود قائم (4 أشهر)',
      en: 'Client Project • Codebase Rescue & UI Overhaul',
    },
    role: {
      ar: 'مسؤول الكود الرئيسي (Codebase Owner) ومنسق الربط مع الـ Backend',
      en: 'Lead Flutter Maintainer & Mobile/Backend Integration Coordinator',
    },
    githubUrl: 'https://github.com/Kerolos77/Q',
    techStack: [
      'Flutter & Dart',
      'Agora Live Streaming',
      'Custom Deep Linking',
      'In-App Wallet & Coins',
      'Firebase',
      'REST APIs',
    ],
    challenge: {
      ar: 'استلمت كود مشروع ضخم ومعقد يجمع (سوشيال ميديا + متجر + أخبار + بث مباشر + محفظة وعملات رقمية)، وكانت أهم الوحدات الأساسية فيه متعطلة تماماً (البث المباشر Agora، شحن وتحويل العملات، والروابط العميقة)، مما أوقف إطلاق المشروع.',
      en: 'Inherited a large, unfamiliar multi-module Flutter super-app where critical revenue-generating modules—Agora live video streaming, virtual coin/wallet transactions, and deep linking—were broken and blocking production progress.',
    },
    solution: {
      ar: 'شخّصت الأعطال الجذرية وأعدت تشغيل غرف البث المباشر عبر Agora ونظام المحفظة والهدايا الافتراضية بالكامل، وصممت نظام Deep Linking مخصص يولّد الروابط ويحفظها في الـ Backend ويوجه المستخدم تلقائياً للشاشة المطلوبة، مع إعادة تصميم واجهة المستخدم.',
      en: 'Audited and restored Agora live-streaming pipelines and virtual-coin wallet flows, engineered a custom database-backed Deep Linking system (link generation, backend persistence, incoming link parsing & dynamic routing), and modernized the UI across 4 months of active delivery.',
    },
    highlights: {
      ar: [
        'استعادة وتشغيل البث المرئي المباشر (Agora) ونظام الهدايا والعملات الافتراضية',
        'ابتكار نظام Deep Linking مخصص مربوط بقاعدة البيانات لتوجيه الروابط بدقة',
        'إعادة تصميم تجربة المستخدم والتنسيق الكامل مع فريق الـ Backend',
      ],
      en: [
        'Diagnosed and restored non-functional Agora live video rooms & virtual-coin gifting',
        'Built custom backend-persisted Deep Linking router for posts, products & streams',
        'Redesigned core UI screens while coordinating API contracts with backend engineers',
      ],
    },
    metrics: [
      { value: { ar: '6 وحدات', en: '6 Modules' }, label: { ar: 'سوشيال، بث حي، متجر، أخبار، محفظة، عملات', en: 'Modules Unified in One App' } },
      { value: { ar: '100%', en: '100%' }, label: { ar: 'إصلاح الوحدات الحرجة المتعطلة', en: 'Critical Modules Restored' } },
      { value: { ar: 'Agora', en: 'Agora' }, label: { ar: 'بث مباشر تفاعلي وروابط عميقة ذكية', en: 'Live Video & Custom Deep Links' } },
    ],
    interactiveHint: {
      ar: 'جرّب جوه الموبايل: ادخل غرفة البث المباشر، ابعت هدايا بالعملات، أو انسخ رابط Deep Link من المتجر!',
      en: 'Try inside the phone: enter the Agora Live room, send virtual coin gifts, or test a Marketplace Deep Link!',
    },
  },
  {
    id: 'enote',
    accent: 'from-sky-500 to-cyan-500',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    name: {
      ar: 'منظومة e_note & Efteqad — إدارة الفرق والحضور السحابية',
      en: 'e_note & Efteqad — Multi-Role Attendance & Operations Suite',
    },
    subtitle: {
      ar: 'تطبيقان متصلان في الإنتاج الفعلي على Google Play بإدارة صلاحيات متقدمة',
      en: 'Connected Production Apps on Google Play Serving 220+ Active Users with Role-Based Security',
    },
    statusBadge: {
      ar: 'تطبيق إنتاجي منشور على Google Play • +220 مستخدم نشط',
      en: 'Published on Google Play • 220+ Active Users in Production',
    },
    role: {
      ar: 'مصمم ومطور المنظومة بالكامل ومسؤول النشر على Google Play',
      en: 'End-to-End Product Developer & Google Play Release Manager',
    },
    githubUrl: 'https://github.com/Kerolos77/efteqad-App',
    secondaryGithubUrl: 'https://github.com/Kerolos77/e_note',
    techStack: [
      'Flutter & Dart',
      'Cubit & GoRouter',
      'Firebase Auth & Firestore',
      'Cloud Functions (RBAC)',
      'FCM Notifications',
      'Google Play Console (AAB)',
    ],
    challenge: {
      ar: 'إدارة أكثر من 200 عضو و20 مشرف عبر مجموعات ومراحل متعددة كانت بتتم يدوياً، وده كان بيسبب صعوبة في رصد الحضور والغياب، متابعة التقارير اليومية، وتقييد صلاحيات كل مشرف على مجموعته فقط.',
      en: 'Coordinating 20+ supervisors and 200+ active members required strict hierarchical permissions, real-time attendance tracking, daily progress reporting, and instant notifications across two synchronized mobile apps.',
    },
    solution: {
      ar: 'صممت وطورت تطبيقين متصلين (تطبيق المشرفين وتطبيق الأعضاء) مع معمارية صلاحيات صارمة عبر Cloud Functions و GoRouter (مدير عام، مسؤول مرحلة، مشرف مجموعة، عضو)، ونشرت التطبيقين رسمياً على Google Play مع إدارة التوقيع والتحديثات الدورية.',
      en: 'Built and shipped two connected Flutter production apps backed by Firestore, Cloud Functions role-based access gates, SessionCubit-guarded GoRouter navigation, and FCM notifications—managing the full Google Play Console release lifecycle.',
    },
    highlights: {
      ar: [
        'تشغيل فعلي ومستقر لأكثر من 220 مستخدم نشط (20 مشرف و200 عضو)',
        'نظام صلاحيات هرمي مؤمّن عبر Cloud Functions وحماية المسارات بـ GoRouter',
        'إدارة كاملة للنشر على Google Play (App Signing, AAB Releases, Live Updates)',
      ],
      en: [
        'Proven in active production supporting ~20 supervisors and ~200 members',
        'Strict multi-tier RBAC enforced via Cloud Functions & SessionCubit route guards',
        'Full Google Play Console publishing, signing, versioning & operational updates',
      ],
    },
    metrics: [
      { value: { ar: '+220', en: '220+' }, label: { ar: 'مستخدم نشط في بيئة العمل الفعلية', en: 'Active Production Users' } },
      { value: { ar: 'تطبيقان', en: '2 Apps' }, label: { ar: 'منظومة مترابطة للمشرفين والأعضاء', en: 'Connected Role-Based Apps' } },
      { value: { ar: 'Google Play', en: 'Google Play' }, label: { ar: 'نشر رسمي وإدارة تحديثات كاملة', en: 'Published & Managed Releases' } },
    ],
    interactiveHint: {
      ar: 'جرّب جوه الموبايل: غيّر صلاحية الدخول، سجّل حضور الأعضاء وشوف نسبة الحضور بتتحدث لحظياً، وابعت إشعار FCM!',
      en: 'Try inside the phone: switch Admin/Supervisor role, mark live member attendance & trigger an FCM push alert!',
    },
  },
  {
    id: 'kotlin_geo',
    accent: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    name: {
      ar: 'GeoRemind & Radar — تطبيقات Native Android (Kotlin)',
      en: 'GeoRemind & Radar — Native Android (Kotlin) Suite',
    },
    subtitle: {
      ar: 'تنبيهات مكانية ذكية (Geofencing) وقواعد بيانات محلية تعمل بدون إنترنت',
      en: 'Hardware Geofencing, Offline-First Room DB & MVVM Architecture in Native Kotlin',
    },
    statusBadge: {
      ar: 'Native Android • شهادة Udacity المتقدمة في Kotlin',
      en: 'Native Android • Udacity Advanced Kotlin Nanodegree',
    },
    role: {
      ar: 'مطور أندرويد نيتف (Kotlin & Java)',
      en: 'Native Android Engineer (Kotlin & Java)',
    },
    githubUrl: 'https://github.com/Kerolos77/Location_Reminder',
    secondaryGithubUrl: 'https://github.com/Kerolos77/Asteroid_Radar',
    techStack: [
      'Kotlin & Java',
      'Native Android SDK',
      'Google Maps Geofencing',
      'Room SQLite DB',
      'Kotlin Coroutines',
      'MVVM & WorkManager',
    ],
    challenge: {
      ar: 'بعض المشاريع بتتطلب تكاملاً عميقاً مع نظام أندرويد نفسه—زي إطلاق تنبيهات مكانية دقيقة (Geofencing) حتى والتطبيق مقفول تماماً بأقل استهلاك للبطارية، أو العمل بالكامل Offline مع مزامنة تلقائية في الخلفية.',
      en: 'Certain enterprise features require deep native Android OS integration: battery-efficient hardware geofence triggers while the app is killed, offline-first local SQLite caching, and scheduled background workers.',
    },
    solution: {
      ar: 'طورت حزمة تطبيقات Native Android بلغة Kotlin بمعمارية MVVM، تشمل نظام Geofencing API لتنبيه المستخدم فور دخوله نطاقاً جغرافياً محدداً، ونظام تخزين محلي بـ Room Database ومزامنة خلفية عبر WorkManager و Coroutines.',
      en: 'Engineered native Kotlin applications adhering to clean MVVM architecture—leveraging Google Play Services Geofencing APIs, Room local persistence, Coroutines, Data Binding, and WorkManager background synchronization.',
    },
    highlights: {
      ar: [
        'إتقان Native Android (Kotlin/Java) يمكّنني أيضاً من كتابة MethodChannels مخصصة داخل Flutter',
        'تفعيل نطاقات جغرافية (Geofences) تعمل في الخلفية بكفاءة عالية للبطارية',
        'معمارية Offline-First باستخدام Room Database و WorkManager',
      ],
      en: [
        'Deep Native Kotlin skills—ideal for standalone Android apps or custom Flutter MethodChannels',
        'OS-level Geofencing triggers working reliably even when the app is terminated',
        'Offline-first architecture with Room SQLite caching & WorkManager periodic sync',
      ],
    },
    metrics: [
      { value: { ar: 'Kotlin', en: 'Kotlin' }, label: { ar: 'كود أندرويد أصلي بمعمارية MVVM', en: '100% Native MVVM & Coroutines' } },
      { value: { ar: 'Offline', en: 'Offline' }, label: { ar: 'يعمل بدون إنترنت عبر Room DB', en: 'Offline-First Room Persistence' } },
      { value: { ar: 'Geofence', en: 'Geofence' }, label: { ar: 'تنبيهات مكانية دقيقة على مستوى النظام', en: 'OS-Level Location Triggers' } },
    ],
    interactiveHint: {
      ar: 'جرّب جوه الموبايل: حدد نطاق الـ Geofence على الرادار واضغط "محاكاة دخول الموقع" عشان تشوف إشعار أندرويد اللحظي!',
      en: 'Try inside the phone: select a Geofence zone & tap "Simulate Zone Entry" to trigger a native Android notification!',
    },
  },
];

export const EXTRA_REPOS: ExtraRepo[] = [
  {
    name: 'Glitch — Gaming Platform',
    category: { ar: 'منصة ألعاب متعددة المنصات (Web & Mobile)', en: 'Cross-Platform Gaming Hub (Flutter Web/Mobile)' },
    description: {
      ar: 'منصة ألعاب سريعة مبنية بـ Flutter تدعم العربية (RTL) والإنجليزية والوضع الليلي مع لعبة Minesweeper مدمجة وتصميم متجاوب.',
      en: 'Responsive Flutter gaming hub supporting Arabic RTL/English, dynamic Dark/Light themes, and built-in playable Minesweeper.',
    },
    tech: ['Flutter Web & Mobile', 'RTL / i18n', 'Responsive UI'],
    githubUrl: 'https://github.com/Kerolos77/Glitch',
    liveUrl: 'https://kerolos77.github.io/Glitch/',
  },
  {
    name: 'Stylz (Labbesni)',
    category: { ar: 'تطبيق أزياء ومتجر إلكتروني', en: 'Fashion & E-Commerce App' },
    description: {
      ar: 'تطبيق تسوق وأزياء عصري بواجهات سلسة وتجربة تصفح منتجات وسلة مشتريات متكاملة باستخدام Flutter.',
      en: 'Modern fashion e-commerce mobile experience with smooth product discovery and cart flows built in Flutter.',
    },
    tech: ['Flutter', 'Dart', 'E-Commerce UI'],
    githubUrl: 'https://github.com/Kerolos77/stylz',
  },
  {
    name: 'La Vie — Plant Store',
    category: { ar: 'متجر نباتات ومجتمع تفاعلي', en: 'Smart Plant Store & Community' },
    description: {
      ar: 'تطبيق متجر وموسوعة نباتات بمعمارية BLoC وربط REST API عبر Dio وتسجيل دخول بحساب Google.',
      en: 'Plant e-commerce & care guide featuring Flutter BLoC state management, Dio REST client, and Google Sign-In.',
    },
    tech: ['Flutter', 'BLoC', 'Dio REST API', 'Google Auth'],
    githubUrl: 'https://github.com/Kerolos77/la_vie',
  },
  {
    name: 'Taraneem Library',
    category: { ar: 'مكتبة محتوى عربي وبحث فوري', en: 'Arabic Content & Cloud Sync App' },
    description: {
      ar: 'تطبيق محتوى عربي منظم بتصنيفات سريعة وبحث لحظي ومزامنة سحابية عبر Cloud Firestore و Firebase Auth.',
      en: 'Fast indexed Arabic library with grouped lists, custom Arabic typography, BLoC, and Firebase Firestore sync.',
    },
    tech: ['Flutter', 'BLoC', 'Cloud Firestore', 'Arabic UI'],
    githubUrl: 'https://github.com/Kerolos77/Taraneem',
  },
];

export const UI_COPY = {
  nav: {
    studio: { ar: 'استوديو التطبيقات', en: 'App Studio' },
    whyMe: { ar: 'ليه تشتغل معايا؟', en: 'Why Partner With Me' },
    process: { ar: 'خطوات التنفيذ', en: 'Delivery Process' },
    estimator: { ar: 'احسب تكلفة تطبيقك', en: 'App Estimator' },
    hireCta: { ar: 'تواصل لمشروعك', en: 'Start a Project' },
  },
  hero: {
    availability: {
      ar: 'متاح لاستلام مشاريع جديدة وتطوير التطبيقات القائمة',
      en: 'Available for New Mobile Projects & Existing App Rescue',
    },
    headlinePart1: {
      ar: 'أحوّل فكرتك إلى تطبيق موبايل',
      en: 'Turning Your Business Vision Into a',
    },
    headlineHighlight: {
      ar: 'سريع، مربح، وجاهز للمتاجر',
      en: 'Production-Ready Mobile App',
    },
    subheadline: {
      ar: 'خبرة +3 سنوات كمطور Flutter و Native Android وقائد تقني (Technical Lead) في بناء تطبيقات الخرائط والتتبع اللحظي، بوابات الدفع الإلكتروني، البث المباشر، وإنقاذ المشاريع المتعثرة حتى الإطلاق الرسمي.',
      en: 'Mid-Level Flutter & Native Android Engineer with Technical Lead experience. I build, rescue, and ship high-performance apps featuring real-time WebSockets, Google Maps tracking, tokenized payments, and clean scalable architecture.',
    },
    primaryCta: {
      ar: 'جرّب تطبيقاتي لايف الآن',
      en: 'Test My Apps Live',
    },
    secondaryCta: {
      ar: 'احسب مدة وميزانية تطبيقك',
      en: 'Estimate Your App Scope',
    },
    stats: [
      { value: '+3', enValue: '3+ Yrs', label: { ar: 'سنوات خبرة عملية في مشاريع الإنتاج', en: 'Production Mobile Experience' } },
      { value: '+39', enValue: '39+', label: { ar: 'مشروع ومستودع برمجي على GitHub', en: 'Repositories on GitHub' } },
      { value: '+220', enValue: '220+', label: { ar: 'مستخدم نشط لتطبيقات منشورة', en: 'Active Users on Live Apps' } },
      { value: 'End-to-End', enValue: 'End-to-End', label: { ar: 'من الفكرة والـ API حتى Google Play', en: 'From Architecture to Store Release' } },
    ],
  },
  studioSection: {
    eyebrow: { ar: 'معرض أعمال تفاعلي (تقدر تجربه بإيدك)', en: 'Interactive Live App Studio' },
    title: {
      ar: 'لا تتفرج على صور ثابتة — جرّب مشاريعي الحقيقية داخل الموبايل',
      en: "Don't Just Look at Screenshots — Tap Through My Real Projects",
    },
    subtitle: {
      ar: 'اختر أي مشروع من أعمالي بالأسفل، وتفاعل مع محاكاة حية لأهم مميزاته داخل شاشة الموبايل، واقرأ دراسة الحالة التجارية والتقنية بجانبه.',
      en: 'Select any production case study below to interact with a live simulation of its core workflows inside the phone frame alongside its full technical & business breakdown.',
    },
    challengeTitle: { ar: 'التحدي واحتياج البزنس', en: 'Business Challenge' },
    solutionTitle: { ar: 'الحل الهندسي اللي نفذته', en: 'Engineering Solution' },
    highlightsTitle: { ar: 'أبرز ما تم تسليمه', en: 'Key Deliverables' },
    viewCode: { ar: 'استعراض الكود على GitHub', en: 'View Source on GitHub' },
    startSimilar: { ar: 'عايز تطبيق مشابه لمشروعي', en: 'Build Something Similar' },
    moreReposTitle: { ar: 'مشاريع إضافية مفتوحة المصدر على GitHub', en: 'More Open-Source Flutter & Mobile Projects' },
  },
  whyMe: {
    eyebrow: { ar: 'القيمة المضافة لمشروعك', en: 'Your Unfair Technical Advantage' },
    title: {
      ar: 'ليه أصحاب الشركات يختاروني لتنفيذ أو قيادة تطبيقهم؟',
      en: 'Why Founders & Businesses Trust Me With Their Mobile Product',
    },
    cards: [
      {
        title: { ar: 'فهم عميق للـ Backend و Laravel مش بس شاشات', en: 'Mobile + Laravel Backend Fluency' },
        desc: {
          ar: 'مش بقف عند حدود واجهة الموبايل؛ بقدر أراجع وأعدل قواعد البيانات ومنطق الـ Backend (خصوصاً Laravel) وأنسق مع فريق السيرفر عشان المشروع ميتعطلش.',
          en: "I don't get blocked at API boundaries. I actively coordinate with backend teams and directly contribute to Laravel database schemas & business logic when needed.",
        },
      },
      {
        title: { ar: 'تخصص في المميزات الصعبة واللحظية', en: 'Complex Real-Time & Payment Systems' },
        desc: {
          ar: 'خبرة عملية مثبتة في أصعب المميزات: WebSockets، تتبع GPS مستمر في الخلفية، بوابات الدفع (Paymob والمحافظ المدمجة)، والبث المباشر عبر Agora.',
          en: 'Battle-tested in the features where most apps fail: WebSocket trip lifecycles, background GPS tracking, Paymob tokenized split-payments, and Agora live video.',
        },
      },
      {
        title: { ar: 'إنقاذ وإصلاح المشاريع القائمة المتعثرة', en: 'Existing Codebase Rescue & Refactoring' },
        desc: {
          ar: 'لو عندك تطبيق Flutter بدأه مبرمج قبلي ووقف أو مليان أخطاء، عندي خبرة قوية في استلام الأكواد الكبيرة وتشخيص أعطالها وإعادتها للحياة.',
          en: 'Stuck with a buggy or abandoned Flutter app? I specialize in auditing unfamiliar codebases, restoring broken modules, and getting stalled apps to launch.',
        },
      },
      {
        title: { ar: 'انضباط هندسي والتزام بمعايير الـ SLA', en: 'Technical Lead & SLA Discipline' },
        desc: {
          ar: 'خريج علوم حاسب (جامعة حلوان)، مع خبرة قيادة فرق تقنية صغيرة ومراجعة الكود، بالإضافة لخبرة ~4 سنوات كمهندس دعم فني في المصرية للاتصالات (WE) بالتزام صارم بالوقت.',
          en: 'B.Sc. in Computer Science (Helwan Univ.), ACPC problem solver, Technical Lead experience reviewing PRs, backed by 4 years of SLA-driven engineering at Telecom Egypt.',
        },
      },
    ],
  },
  process: {
    eyebrow: { ar: 'رحلة عمل واضحة وشفافة', en: 'Zero-Surprise Delivery Roadmap' },
    title: {
      ar: 'إزاي بنشتغل سوا من أول مكالمة لحد ظهور تطبيقك على المتجر؟',
      en: 'From Initial Scope to Store Launch in 4 Clear Milestones',
    },
    steps: [
      {
        num: '01',
        title: { ar: 'تحليل البزنس وتقسيم المراحل', en: 'Discovery & Technical Architecture' },
        desc: {
          ar: 'بنحدد أهداف التطبيق، صلاحيات المستخدمين، وهيكل الـ Clean Architecture والـ APIs، وبقسم لك المشروع لمراحل تسليم واضحة (Milestones).',
          en: 'We map user roles, edge cases, API contracts, and Clean Architecture modules—breaking delivery into clear, testable milestones.',
        },
      },
      {
        num: '02',
        title: { ar: 'تطوير الواجهات وربط الدفع والـ APIs', en: 'Agile Flutter / Kotlin Build & Integrations' },
        desc: {
          ar: 'بناء شاشات سريعة ومتجاوبة (60fps) بدعم كامل للعربية والإنجليزية، مع ربط الـ Backend، الخرائط، الإشعارات (FCM)، وبوابات الدفع.',
          en: 'Pixel-accurate responsive UI (RTL & LTR) wired to REST/WebSockets, Firebase, Google Maps, push notifications, and payment gateways.',
        },
      },
      {
        num: '03',
        title: { ar: 'اختبار الأداء ومراجعة الكود', en: 'QA, Performance & Edge-Case Testing' },
        desc: {
          ar: 'اختبار دقيق لحالات ضعف الإنترنت، استهلاك البطارية في الخلفية، وأمان المعاملات المالية، مع تسليم نسخ تجريبية (APK) أولاً بأول.',
          en: 'Rigorous testing across network drops, background location battery usage, payment edge cases, and frequent testable APK builds.',
        },
      },
      {
        num: '04',
        title: { ar: 'التوقيع والرفع على المتاجر والدعم', en: 'Store Signing, Publishing & Post-Launch' },
        desc: {
          ar: 'تجهيز ملفات الإطلاق (App Signing & AAB)، إعداد صفحة Google Play / App Store، متابعة القبول الرسمي، ودعم استقرار التطبيق بعد الإطلاق.',
          en: 'End-to-end release signing, AAB/IPA builds, Google Play Console setup, store review handling, and post-launch stability support.',
        },
      },
    ],
  },
};

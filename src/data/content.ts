import type {
  FaqItem,
  PillarItem,
  ProcessStep,
  ProjectItem,
  ServiceItem,
} from '../types/portfolio';

const BASE_URL =
  ((import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/').replace(
    /\/?$/,
    '/',
  );

const asset = (relativePath: string): string =>
  `${BASE_URL}${relativePath.replace(/^\//, '')}`;

export const IMAGES = {
  portrait: asset('src/assets/images/omar_doodle_portrait_1797461114150.jpg'),
  heroCutout: asset('assets/omar-hero-cutout.png'),
  eemaa: asset('src/assets/images/project_eemaa_showcase_1797387749488.jpg'),
  sakan: asset('src/assets/images/project_sakan_showcase_1797387749891.jpg'),
  mari: asset('src/assets/images/project_mari_showcase_1797387748429.jpg'),
  digitalMakers: asset('src/assets/images/project_digital_makers_showcase_1797387751449.jpg'),
  cybersecurity: asset('src/assets/images/cybersecurity_architecture_showcase_1797387750860.jpg'),
} as const;

/**
 * Configurable personal contact placeholders.
 * Replace these values with Omar's final direct links before deployment.
 */
export const CONTACT_CONFIG = {
  email: 'contact@omar-alsarori.dev',
  phoneDisplay: '+967 7XX XXX XXX',
  phoneHref: 'tel:+967700000000',
  whatsappHref:
    'https://wa.me/967700000000?text=Hello%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20software%20or%20security%20project.',
  githubHref: 'https://github.com/omar-alsarori',
  linkedinHref: 'https://linkedin.com/in/omar-alsarori',
  xHref: 'https://x.com/omar_alsarori',
  location: {
    en: 'Remote · Available Worldwide',
    ar: 'عمل عن بُعد · متاح عالمياً',
  },
} as const;

export const IDENTITY = {
  fullName: {
    en: 'Omar Mokhtar Al-Sarori',
    ar: 'عمر مختار السروري',
  },
  firstName: {
    en: 'Omar',
    ar: 'عمر',
  },
  lastName: {
    en: 'Al-Sarori',
    ar: 'السروري',
  },
  shortBrand: {
    en: 'Omar Al-Sarori',
    ar: 'عمر السروري',
  },
  title: {
    en: 'Software & Cybersecurity Engineer',
    ar: 'مهندس برمجيات وأمن سيبراني',
  },
  availability: {
    en: 'Available for selected projects',
    ar: 'متاح للمشاريع التقنية المختارة',
  },
  positioning: {
    en: 'Software & Cybersecurity Engineer specializing in Flutter mobile applications, artificial intelligence, computer vision, backend engineering, and application security.',
    ar: 'مهندس برمجيات وأمن سيبراني متخصص في تطوير تطبيقات Flutter، والذكاء الاصطناعي، والرؤية الحاسوبية، وهندسة الأنظمة الخلفية، وأمن التطبيقات.',
  },
};

export const HERO_TYPING_WORDS = {
  en: ['Launch.', 'Mobile.', 'AI Vision.', 'Security.'],
  ar: ['الإطلاق.', 'التطبيقات.', 'الذكاء.', 'الأمان.'],
};

export const CTA_ROTATING_WORDS = {
  en: ['BUILD IT.', 'SECURE IT.', 'LAUNCH IT.'],
  ar: ['نبنِها.', 'نؤمّنها.', 'نُطلقها.'],
};

export const TECH_ECOSYSTEM: Array<{ name: string; group: 'mobile' | 'ai' | 'backend' | 'web' | 'tools' }> = [
  { name: 'Flutter', group: 'mobile' },
  { name: 'Dart', group: 'mobile' },
  { name: 'Python', group: 'ai' },
  { name: 'PyTorch', group: 'ai' },
  { name: 'MediaPipe', group: 'ai' },
  { name: 'ONNX', group: 'ai' },
  { name: 'ASP.NET Core', group: 'backend' },
  { name: 'C#', group: 'backend' },
  { name: 'PHP', group: 'backend' },
  { name: 'SQL Server', group: 'backend' },
  { name: 'React', group: 'web' },
  { name: 'JavaScript', group: 'web' },
  { name: 'Three.js', group: 'web' },
  { name: 'HTML', group: 'web' },
  { name: 'CSS', group: 'web' },
  { name: 'Git', group: 'tools' },
  { name: 'GitHub', group: 'tools' },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'eemaa',
    index: '01',
    title: {
      en: 'Eemaa Smart Platform',
      ar: 'منصة إيماء الذكية',
    },
    subtitle: {
      en: 'AI & Computer Vision Sign Language Accessibility Platform',
      ar: 'منصة ذكية للدمج الرقمي والتواصل بلغة الإشارة عبر الذكاء الاصطناعي',
    },
    tagline: {
      en: 'AI · Computer Vision · Accessibility',
      ar: 'ذكاء اصطناعي · رؤية حاسوبية · وصول رقمي',
    },
    category: 'ai',
    categoryLabel: {
      en: 'AI & Vision',
      ar: 'الذكاء والرؤية الحاسوبية',
    },
    statusLabel: {
      en: 'AI & Accessibility',
      ar: 'ذكاء اصطناعي ودمج رقمي',
    },
    role: {
      en: 'Software Architecture, Mobile Engineering, AI & Computer Vision Integration',
      ar: 'هندسة البرمجيات، تطوير التطبيق، ودمج نماذج الذكاء الاصطناعي والرؤية الحاسوبية',
    },
    overview: {
      en: 'Eemaa (إيماء) is a smart digital inclusion platform engineered to bridge communication between deaf and hearing individuals using deep learning, computer vision, and cross-platform software architecture.',
      ar: '«إيماء» منصة ذكية للدمج الرقمي صُممت لتسهيل التواصل المباشر بين الصم والناطقين باستخدام التعلم العميق، والرؤية الحاسوبية، وهندسة تطبيقات متعددة المنصات.',
    },
    challenge: {
      en: 'Bridging real-time sign language recognition with Arabic text and speech synthesis requires low-latency landmark extraction, efficient model inference via ONNX, and accessible interface flows for everyday communication.',
      ar: 'يتطلب الربط الفوري بين التعرف على لغة الإشارة وتحويلها إلى نص وصوت عربي دقة عالية في تتبع معالم اليد، وتشغيلاً سريعاً لنماذج الاستدلال عبر ONNX، وتجربة استخدام ميسّرة للتواصل اليومي.',
    },
    architectureSummary: {
      en: 'Built with a Flutter cross-platform client communicating with an ASP.NET Core backend and SQL Server data layer, paired with a Python, PyTorch, MediaPipe, and ONNX computer vision inference pipeline and interactive 3D signing avatar concepts.',
      ar: 'بُنيت المنصة بتطبيق Flutter متعدد المنصات متصل بخدمات ASP.NET Core وقاعدة بيانات SQL Server، إلى جانب مسار رؤية حاسوبية يعتمد على Python وPyTorch وMediaPipe وONNX ونموذج تجسيد ثلاثي الأبعاد للغة الإشارة.',
    },
    features: [
      {
        en: 'Real-time sign language recognition powered by PyTorch & MediaPipe landmarks',
        ar: 'التعرف الفوري على لغة الإشارة بالاعتماد على PyTorch ومعالم MediaPipe',
      },
      {
        en: 'Arabic text and speech conversion for two-way accessible communication',
        ar: 'التحويل المتبادل بين لغة الإشارة والنص والصوت باللغة العربية',
      },
      {
        en: 'Interactive sign language learning modules and guided practice',
        ar: 'وحدات تعليمية تفاعلية لتعلّم لغة الإشارة والتدرب عليها',
      },
      {
        en: '3D signing avatar pipeline for visual sign expression',
        ar: 'شخصية ثلاثية الأبعاد (3D Avatar) لتمثيل إشارات التواصل بصرياً',
      },
      {
        en: 'Digital accessibility-first interface and video communication support',
        ar: 'واجهة مصممة وفق معايير الوصول الرقمي مع دعم التواصل المرئي',
      },
    ],
    technologies: [
      'Flutter',
      'ASP.NET Core',
      'Python',
      'PyTorch',
      'MediaPipe',
      'ONNX',
      'SQL Server',
      'Computer Vision',
    ],
    image: IMAGES.eemaa,
    secondaryImages: [IMAGES.cybersecurity, IMAGES.digitalMakers],
    accentTint: 'rgba(20, 99, 56, 0.14)',
    highlights: [
      {
        title: { en: 'Computer Vision Pipeline', ar: 'مسار الرؤية الحاسوبية' },
        description: {
          en: 'Hand and pose landmark tracking via MediaPipe coupled with PyTorch deep learning models exported to ONNX for efficient execution.',
          ar: 'استخراج معالم اليد والحركة عبر MediaPipe وربطها بنماذج تعلم عميق مطورة بـ PyTorch ومُصدّرة بصيغة ONNX لتسريع الاستدلال.',
        },
      },
      {
        title: { en: 'Enterprise Backend & Storage', ar: 'بنية خلفية وقاعدة بيانات متكاملة' },
        description: {
          en: 'Structured ASP.NET Core APIs backed by SQL Server to manage user journeys, learning modules, and communication sessions.',
          ar: 'واجهات برمجية منظمة عبر ASP.NET Core مرتبطة بقاعدة بيانات SQL Server لإدارة الجلسات والمحتوى التعليمي والمستخدمين.',
        },
      },
    ],
  },
  {
    slug: 'sakan',
    index: '02',
    title: {
      en: 'SAKAN Real Estate System',
      ar: 'نظام سكن العقاري',
    },
    subtitle: {
      en: 'Real Estate Management & Digital Services Platform',
      ar: 'منصة متكاملة لإدارة العقارات والخدمات الرقمية',
    },
    tagline: {
      en: 'Flutter · PHP · REST APIs',
      ar: 'Flutter · PHP · واجهات REST API',
    },
    category: 'fullstack',
    categoryLabel: {
      en: 'Full-Stack',
      ar: 'أنظمة متكاملة',
    },
    statusLabel: {
      en: 'Real Estate Platform',
      ar: 'منصة عقارية متكاملة',
    },
    role: {
      en: 'Mobile App Development, Backend REST APIs & Database Integration',
      ar: 'تطوير تطبيق الجوال، بناء واجهات REST API الخلفية، وتصميم وربط قاعدة البيانات',
    },
    overview: {
      en: 'SAKAN is a real estate management and digital services platform built to streamline property discovery, listings management, and structured client-to-owner workflows across mobile and backend services.',
      ar: '«سكن» نظام لإدارة العقارات والخدمات الرقمية يهدف إلى تنظيم عرض العقارات وإدارتها وتسهيل تدفق الطلبات والخدمات بين المستفيدين ومزودي العقارات بكفاءة وموثوقية.',
    },
    challenge: {
      en: 'Property systems require clean relational modeling, fast filtered search over multi-attribute listings, and reliable synchronization between mobile clients and server-side business rules.',
      ar: 'تحتاج الأنظمة العقارية إلى نمذجة علائقية دقيقة للبيانات، وتصفية سريعة للعقارات حسب المعايير المتعددة، ومزامنة موثوقة بين تطبيق الجوال وقواعد العمل في الخادم.',
    },
    architectureSummary: {
      en: 'Engineered with Flutter for a smooth cross-platform mobile experience, connected to custom PHP REST APIs and a relational database layer designed for clear query performance and maintainability.',
      ar: 'طُوّر التطبيق باستخدام Flutter لتقديم تجربة سلسة على مختلف الأجهزة، مع ربطه بواجهات REST API مبنية بلغة PHP وطبقة قاعدة بيانات علائقية منظمة وقابلة للتوسع.',
    },
    features: [
      {
        en: 'Structured real estate catalog with multi-criteria browsing and detail views',
        ar: 'فهرس عقاري منظم مع بحث وتصفية متعددة المعايير وصفحات تفاصيل واضحة',
      },
      {
        en: 'Custom PHP REST API layer handling listings, inquiries, and service records',
        ar: 'طبقة واجهات REST API مخصصة بلغة PHP لإدارة العروض والطلبات والخدمات',
      },
      {
        en: 'Normalized relational database integration for consistent property records',
        ar: 'تكامل محكم مع قاعدة بيانات علائقية لضمان سلامة وتناسق السجلات العقارية',
      },
      {
        en: 'Clean Arabic-ready mobile UI architecture focused on clarity and speed',
        ar: 'واجهة جوال نظيفة ومهيّأة بالكامل للعربية تركز على الوضوح وسرعة التصفح',
      },
    ],
    technologies: ['Flutter', 'PHP', 'REST APIs', 'Database Integration'],
    image: IMAGES.sakan,
    secondaryImages: [IMAGES.mari, IMAGES.eemaa],
    accentTint: 'rgba(130, 118, 92, 0.14)',
    highlights: [
      {
        title: { en: 'API & Data Layer Design', ar: 'تصميم واجهات الربط والبيانات' },
        description: {
          en: 'Clean request/response contracts in PHP with structured validation and database integration for property management flows.',
          ar: 'عقود اتصال منظمة في PHP مع تحقق دقيق من المدخلات وربط مباشر ومنظم بقاعدة البيانات.',
        },
      },
      {
        title: { en: 'Cross-Platform Mobile Client', ar: 'تطبيق جوال متعدد المنصات' },
        description: {
          en: 'Responsive Flutter presentation built for smooth navigation between property collections, detailed specs, and service actions.',
          ar: 'واجهة Flutter متجاوبة تضمن انتقالاً سلساً بين قوائم العقارات وتفاصيلها وطلبات الخدمة.',
        },
      },
    ],
  },
  {
    slug: 'mari-worker',
    index: '03',
    title: {
      en: 'Mari Worker',
      ar: 'تطبيق ماري ووركر',
    },
    subtitle: {
      en: 'Secure Flutter Workforce Management Application',
      ar: 'تطبيق جوال لإدارة العمال والمهام الميدانية بـ Flutter',
    },
    tagline: {
      en: 'Flutter · Riverpod · Biometric Auth',
      ar: 'Flutter · Riverpod · مصادقة حيوية',
    },
    category: 'mobile',
    categoryLabel: {
      en: 'Mobile App',
      ar: 'تطبيقات الجوال',
    },
    statusLabel: {
      en: 'Mobile Engineering',
      ar: 'هندسة تطبيقات الجوال',
    },
    role: {
      en: 'Flutter Engineer — State Management, Security Storage & Mobile Integrations',
      ar: 'مهندس Flutter — إدارة الحالة، التخزين الآمن، وتكامل مزايا الجهاز والواجهات البرمجية',
    },
    overview: {
      en: 'Mari Worker is a Flutter-based worker management application architected around predictable Riverpod state management, declarative GoRouter navigation, secure local token storage, biometric authentication, and mobile scanning.',
      ar: '«ماري ووركر» تطبيق لإدارة العمال والمهام مبني بـ Flutter وفق معمارية نظيفة تعتمد على Riverpod لإدارة الحالة، وGoRouter للتنقل، مع التخزين المشفّر والمصادقة الحيوية ومسح الرموز عبر الكاميرا.',
    },
    challenge: {
      en: 'Field workforce applications must remain responsive on diverse mobile devices while protecting session credentials, validating identity locally, and supporting rapid on-site QR/barcode scanning.',
      ar: 'تتطلب تطبيقات إدارة العمال الميدانيين استجابة عالية على مختلف الأجهزة مع حماية جلسات المستخدم وتخزين بيانات الاعتماد بأمان ودعم المسح السريع لرموز المهام في موقع العمل.',
    },
    architectureSummary: {
      en: 'Modular Dart and Flutter architecture using Riverpod providers for isolated state, GoRouter for guarded route transitions, Secure Storage + Local Authentication for credential protection, and Mobile Scanner integrated with REST APIs.',
      ar: 'بنية برمجية معيارية بـ Dart وFlutter تعتمد على Riverpod لعزل الحالة، وGoRouter لحماية المسارات، والتخزين الآمن مع المصادقة الحيوية المحلية، وماسح الرموز المربوط بواجهات REST API.',
    },
    features: [
      {
        en: 'Predictable modular state management with Flutter & Riverpod',
        ar: 'إدارة حالة دقيقة وقابلة للاختبار باستخدام Flutter وRiverpod',
      },
      {
        en: 'Declarative deep-linkable navigation with GoRouter',
        ar: 'نظام تنقل مرن ومُحكم المسارات عبر GoRouter',
      },
      {
        en: 'Encrypted credential persistence with Secure Storage & Local Authentication',
        ar: 'حماية بيانات الجلسة عبر Secure Storage والمصادقة الحيوية (Local Auth)',
      },
      {
        en: 'Integrated Mobile Scanner for rapid task and identity verification',
        ar: 'ماسح رموز مدمج (Mobile Scanner) للتحقق السريع من المهام والبيانات الميدانية',
      },
      {
        en: 'Clean REST API synchronization for live workforce workflows',
        ar: 'مزامنة موثوقة مع واجهات REST API لإدارة المهام وسير العمل',
      },
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Riverpod',
      'GoRouter',
      'Secure Storage',
      'Local Authentication',
      'Mobile Scanner',
      'REST API',
    ],
    image: IMAGES.mari,
    secondaryImages: [IMAGES.sakan, IMAGES.cybersecurity],
    accentTint: 'rgba(56, 86, 140, 0.14)',
    highlights: [
      {
        title: { en: 'Security-First Mobile Layer', ar: 'طبقة أمان متقدمة في الجوال' },
        description: {
          en: 'Combines encrypted local Secure Storage with native biometric Local Authentication to safeguard operational worker sessions.',
          ar: 'دمج التخزين المحلي المشفّر مع المصادقة الحيوية للجهاز لحماية حسابات وبيانات العاملين.',
        },
      },
      {
        title: { en: 'Scalable Flutter Architecture', ar: 'معمارية Flutter قابلة للتوسع' },
        description: {
          en: 'Clean separation between UI views, Riverpod state controllers, GoRouter navigation guards, and REST service repositories.',
          ar: 'فصل واضح بين طبقات الواجهة، وإدارة الحالة عبر Riverpod، وحراسة المسارات عبر GoRouter، ومستودعات الاتصال.',
        },
      },
    ],
  },
  {
    slug: 'digital-makers',
    index: '04',
    title: {
      en: 'Digital Intelligence Makers',
      ar: 'صُنّاع الذكاء الرقمي',
    },
    subtitle: {
      en: 'Digital Technology, AI & Software Solutions Identity',
      ar: 'هوية تقنية متخصصة في تطوير البرمجيات والذكاء الاصطناعي والحلول الرقمية',
    },
    tagline: {
      en: 'Software · Mobile · AI · UI/UX',
      ar: 'برمجيات · تطبيقات · ذكاء اصطناعي · UI/UX',
    },
    category: 'identity',
    categoryLabel: {
      en: 'Brand & Solutions',
      ar: 'هوية وحلول تقنية',
    },
    statusLabel: {
      en: 'Technology Initiative',
      ar: 'مبادرة وهوية تقنية',
    },
    role: {
      en: 'Founder Identity, Technical Direction, Software & AI Solutions Architecture',
      ar: 'التوجه التقني، هندسة البرمجيات وتطبيقات الذكاء الاصطناعي، وبناء الهوية الرقمية',
    },
    overview: {
      en: 'Digital Intelligence Makers (صُنّاع الذكاء الرقمي) is a dedicated digital technology identity centered on software engineering, cross-platform mobile apps, applied artificial intelligence, UI/UX execution, and end-to-end digital solutions.',
      ar: '«صُنّاع الذكاء الرقمي» هوية تقنية متكاملة تركز على تطوير البرمجيات وتطبيقات الهواتف الذكية وتوظيف الذكاء الاصطناعي وتصميم وتنفيذ واجهات المستخدم وتقديم الحلول التقنية الحديثة.',
    },
    challenge: {
      en: 'Unifying diverse disciplines—mobile engineering, AI systems, web development, and UI/UX design—under one coherent technical identity that communicates engineering rigor.',
      ar: 'توحيد مجالات تقنية متعددة—من هندسة التطبيقات والذكاء الاصطناعي إلى تصميم الواجهات والحلول الرقمية—تحت مظلة وهوية احترافية تعكس الدقة الهندسية وجودة التنفيذ.',
    },
    architectureSummary: {
      en: 'Structured around modular technology service pillars spanning Flutter & web product engineering, applied AI integration, disciplined UI/UX implementation, and security-conscious delivery.',
      ar: 'تعتمد الهوية على ركائز تقنية واضحة تشمل تطوير التطبيقات والويب، ودمج حلول الذكاء الاصطناعي، وتنفيذ واجهات UI/UX عالية الجودة، مع التزام بأفضل ممارسات الأمن البرمجي.',
    },
    features: [
      {
        en: 'End-to-end software development across mobile and web platforms',
        ar: 'تطوير برمجيات متكاملة لتطبيقات الجوال ومنصات الويب',
      },
      {
        en: 'Applied artificial intelligence and intelligent automation solutions',
        ar: 'حلول الذكاء الاصطناعي وتوظيف النماذج الذكية في المنتجات الرقمية',
      },
      {
        en: 'Precision UI/UX design implementation and bilingual RTL systems',
        ar: 'تصميم وتنفيذ واجهات وتجارب مستخدم احترافية مع دعم أصيل للعربية RTL',
      },
      {
        en: 'Comprehensive digital solutions and technical consulting services',
        ar: 'حلول رقمية متكاملة وخدمات تقنية مخصصة لاحتياجات الأعمال',
      },
    ],
    technologies: [
      'Flutter',
      'Python',
      'PyTorch',
      'React',
      'ASP.NET Core',
      'UI/UX',
      'AI Solutions',
    ],
    image: IMAGES.digitalMakers,
    secondaryImages: [IMAGES.eemaa, IMAGES.sakan],
    accentTint: 'rgba(130, 160, 20, 0.14)',
    highlights: [
      {
        title: { en: 'Unified Product Discipline', ar: 'منهجية منتج رقمي موحدة' },
        description: {
          en: 'Combines engineering architecture, AI capabilities, and refined visual craft into cohesive digital products.',
          ar: 'الجمع بين متانة الهندسة البرمجية وقدرات الذكاء الاصطناعي وأناقة التصميم البصري في منتج واحد متناسق.',
        },
      },
      {
        title: { en: 'Bilingual Digital Craft', ar: 'حرفية رقمية ثنائية اللغة' },
        description: {
          en: 'Built with deep sensitivity to Arabic-first digital experiences alongside international English engineering standards.',
          ar: 'تركيز خاص على بناء تجارب عربية أصيلة ومتكاملة بمستوى يواكب المعايير الهندسية العالمية.',
        },
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    slug: 'flutter-mobile',
    title: {
      en: 'Flutter & Mobile Apps',
      ar: 'تطبيقات الجوال وFlutter',
    },
    subtitle: {
      en: 'Cross-platform mobile engineering',
      ar: 'هندسة تطبيقات متعددة المنصات',
    },
    description: {
      en: 'Clean, maintainable Android & iOS applications built with Flutter, Dart, Riverpod, GoRouter, and secure local authentication.',
      ar: 'بناء تطبيقات أندرويد وiOS نظيفة وقابلة للتوسع باستخدام Flutter وDart وRiverpod وGoRouter والمصادقة الآمنة.',
    },
    detailedScope: {
      en: 'From architecture setup and responsive bilingual UI implementation to biometric security, device hardware integration, and REST API synchronization.',
      ar: 'بدءاً من تأسيس المعمارية وتنفيذ واجهات ثنائية اللغة متجاوبة، وصولاً إلى التخزين المشفّر وتكامل الماسح الضوئي والربط البرمجي الكامل.',
    },
    capabilities: [
      { en: 'Flutter & Dart', ar: 'Flutter وDart' },
      { en: 'Riverpod', ar: 'إدارة الحالة Riverpod' },
      { en: 'Biometrics & Scanner', ar: 'المصادقة والماسح' },
    ],
    deliverables: [
      { en: 'Clean modular Dart codebase', ar: 'شيفرة Dart معيارية ونظيفة' },
      { en: 'RTL & LTR responsive interfaces', ar: 'واجهات متجاوبة للعربية والإنجليزية' },
      { en: 'Encrypted local storage & API sync', ar: 'تخزين محلي آمن ومزامنة REST API' },
    ],
  },
  {
    index: '02',
    slug: 'ai-computer-vision',
    title: {
      en: 'AI & Computer Vision',
      ar: 'الذكاء الاصطناعي والرؤية الحاسوبية',
    },
    subtitle: {
      en: 'Machine learning · Deep learning · Inference',
      ar: 'تعلم آلي · تعلم عميق · تشغيل النماذج',
    },
    description: {
      en: 'Practical machine learning, deep learning, and computer vision pipelines engineered with Python, PyTorch, MediaPipe, and ONNX.',
      ar: 'تصميم وتطوير أنظمة التعلم الآلي والتعلم العميق والرؤية الحاسوبية باستخدام Python وPyTorch وMediaPipe وONNX.',
    },
    detailedScope: {
      en: 'End-to-end data preprocessing, model training in PyTorch, landmark extraction with MediaPipe, and optimized cross-platform deployment through ONNX.',
      ar: 'تجهيز البيانات وتدريب النماذج عبر PyTorch واستخراج المعالم البصرية بـ MediaPipe وتصديرها عبر ONNX لتشغيل سريع داخل التطبيقات.',
    },
    capabilities: [
      { en: 'Python & PyTorch', ar: 'Python وPyTorch' },
      { en: 'MediaPipe', ar: 'MediaPipe' },
      { en: 'ONNX Inference', ar: 'تشغيل ONNX' },
    ],
    deliverables: [
      { en: 'Trained vision & ML pipelines', ar: 'نماذج رؤية حاسوبية وتعلم عميق' },
      { en: 'ONNX runtime integration', ar: 'دمج نماذج ONNX في التطبيقات' },
      { en: 'Real-time landmark processing', ar: 'معالجة فورية للمعالم والحركة' },
    ],
    featuredTag: {
      en: 'PyTorch & ONNX',
      ar: 'PyTorch وONNX',
    },
  },
  {
    index: '03',
    slug: 'web-backend',
    title: {
      en: 'Web & Backend Systems',
      ar: 'الويب والأنظمة الخلفية',
    },
    subtitle: {
      en: 'ASP.NET Core · PHP · React · REST APIs',
      ar: 'ASP.NET Core · PHP · React · واجهات API',
    },
    description: {
      en: 'Reliable web interfaces and structured server-side APIs engineered with ASP.NET Core, C#, PHP, JavaScript, and React.',
      ar: 'تطوير منصات ويب حديثة وواجهات برمجية خلفية مستقرة باستخدام ASP.NET Core وC# وPHP وJavaScript وReact.',
    },
    detailedScope: {
      en: 'Building full-stack web applications and clean RESTful services that power both web portals and mobile clients with consistent data contracts.',
      ar: 'تطوير تطبيقات ويب متكاملة وخدمات RESTful دقيقة تخدم بوابات الويب وتطبيقات الجوال بعقود بيانات واضحة وموحدة.',
    },
    capabilities: [
      { en: 'ASP.NET Core & C#', ar: 'ASP.NET Core وC#' },
      { en: 'PHP & REST APIs', ar: 'PHP وREST APIs' },
      { en: 'React & Three.js', ar: 'React وThree.js' },
    ],
    deliverables: [
      { en: 'Structured REST API architecture', ar: 'معمارية واجهات REST API منظمة' },
      { en: 'Modern React web frontends', ar: 'واجهات ويب حديثة بـ React' },
      { en: '3D interactive web components', ar: 'عناصر ويب تفاعلية بـ Three.js' },
    ],
  },
  {
    index: '04',
    slug: 'application-security',
    title: {
      en: 'Application & Web Security',
      ar: 'أمن التطبيقات والويب',
    },
    subtitle: {
      en: 'Hardening · Vulnerability assessment',
      ar: 'تحصين الأنظمة · فحص الثغرات',
    },
    description: {
      en: 'Security-first engineering focused on protecting web platforms, APIs, authentication layers, and mobile apps against real-world threats.',
      ar: 'هندسة برمجية تضع الأمان أولاً لحماية تطبيقات الويب وواجهات البرمجة وطبقات المصادقة وتطبيقات الجوال.',
    },
    detailedScope: {
      en: 'Reviewing authentication flows, input validation, data storage protection, API authorization boundaries, and web security controls across the stack.',
      ar: 'مراجعة مسارات المصادقة والتحقق من المدخلات وتأمين تخزين البيانات وصلاحيات الواجهات البرمجية وضوابط أمن الويب.',
    },
    capabilities: [
      { en: 'App Security', ar: 'أمن التطبيقات' },
      { en: 'Web Security', ar: 'أمن الويب' },
      { en: 'Secure Storage', ar: 'تأمين البيانات' },
    ],
    deliverables: [
      { en: 'Security architecture review', ar: 'مراجعة معمارية أمنية' },
      { en: 'Auth & API hardening checklist', ar: 'تحصين المصادقة وواجهات API' },
      { en: 'Remediation guidance', ar: 'توصيات ومعالجات أمنية عملية' },
    ],
    featuredTag: {
      en: 'Security by design',
      ar: 'أمان مدمج بالتصميم',
    },
  },
  {
    index: '05',
    slug: 'reverse-engineering-forensics',
    title: {
      en: 'Android Reverse Engineering & Forensics',
      ar: 'الهندسة العكسية للأندرويد والتحقيق الرقمي',
    },
    subtitle: {
      en: 'Mobile analysis · Digital forensics',
      ar: 'تحليل تطبيقات أندرويد · التحقيق الجنائي الرقمي',
    },
    description: {
      en: 'Deep technical inspection of Android application internals, static/dynamic behavior analysis, and digital forensics fundamentals.',
      ar: 'تحليل تقني معمّق لبنية تطبيقات أندرويد ودراسة سلوكها الثابت والديناميكي وتطبيق مبادئ التحقيق الجنائي الرقمي.',
    },
    detailedScope: {
      en: 'Examining APK structures, permissions, client-side protections, and artifact traces to strengthen mobile resilience and investigative readiness.',
      ar: 'فحص بنية حزم أندرويد والصلاحيات وطبقات الحماية البرمجية والآثار الرقمية لتعزيز حصانة التطبيقات وجاهزية الفحص.',
    },
    capabilities: [
      { en: 'Android Reverse Eng.', ar: 'الهندسة العكسية لأندرويد' },
      { en: 'Digital Forensics', ar: 'التحقيق الرقمي' },
      { en: 'APK Analysis', ar: 'تحليل الحزم' },
    ],
    deliverables: [
      { en: 'Mobile attack-surface findings', ar: 'تحديد نقاط التعرض في تطبيقات الجوال' },
      { en: 'Client-side protection hardening', ar: 'تعزيز حماية الشيفرة والبيانات' },
      { en: 'Structured technical documentation', ar: 'توثيق تقني منظم للنتائج' },
    ],
  },
  {
    index: '06',
    slug: 'architecture-databases',
    title: {
      en: 'Software Architecture & Databases',
      ar: 'هندسة البرمجيات وقواعد البيانات',
    },
    subtitle: {
      en: 'Clean architecture · SQL Server · API integration',
      ar: 'معمارية نظيفة · SQL Server · تكامل الأنظمة',
    },
    description: {
      en: 'Thoughtful system design, normalized relational schemas in SQL Server, and clean boundaries that keep codebases scalable.',
      ar: 'تصميم أنظمة برمجية متينة، وهيكلة قواعد بيانات علائقية دقيقة بـ SQL Server، وتكامل سلس بين الطبقات.',
    },
    detailedScope: {
      en: 'Structuring domain layers, relational database models, indexing strategies, and version-controlled Git/GitHub engineering workflows.',
      ar: 'تنظيم طبقات النظام ونمذجة الجداول والعلاقات وبناء سير عمل برمجي منضبط عبر Git وGitHub.',
    },
    capabilities: [
      { en: 'Software Architecture', ar: 'معمارية البرمجيات' },
      { en: 'SQL Server', ar: 'SQL Server' },
      { en: 'Git & GitHub', ar: 'Git وGitHub' },
    ],
    deliverables: [
      { en: 'Relational schema & ER design', ar: 'تصميم مخططات قواعد البيانات' },
      { en: 'Layered codebase structure', ar: 'هيكلة برمجية قابلة للصيانة' },
      { en: 'API integration specifications', ar: 'توثيق وتكامل الواجهات البرمجية' },
    ],
  },
  {
    index: '07',
    slug: 'ui-ux-implementation',
    title: {
      en: 'UI/UX Implementation',
      ar: 'تنفيذ واجهات وتجارب المستخدم',
    },
    subtitle: {
      en: 'Bilingual RTL · Responsive precision',
      ar: 'تجارب عربية RTL · دقة بصرية متجاوبة',
    },
    description: {
      en: 'Translating refined product designs into responsive, accessible, bilingual Arabic/English interfaces across mobile and web.',
      ar: 'تحويل التصاميم الرقمية الراقية إلى واجهات تفاعلية متجاوبة تدعم العربية والإنجليزية بدقة بصرية عالية.',
    },
    detailedScope: {
      en: 'Attention to Arabic typography, logical RTL layouts, smooth micro-interactions, and accessible semantic markup on both Flutter and React.',
      ar: 'عناية فائقة بالخطوط العربية وهندسة الاتجاه المنطقي RTL والحركات التفاعلية الدقيقة في كل من Flutter والويب.',
    },
    capabilities: [
      { en: 'UI/UX Implementation', ar: 'تنفيذ UI/UX' },
      { en: 'Native Arabic RTL', ar: 'دعم RTL أصيل' },
      { en: 'HTML · CSS · React', ar: 'HTML · CSS · React' },
    ],
    deliverables: [
      { en: 'Design-faithful frontend components', ar: 'مكونات واجهة مطابقة للتصميم' },
      { en: 'Complete RTL/LTR parity', ar: 'توافق كامل بين العربية والإنجليزية' },
      { en: 'Mobile & desktop responsiveness', ar: 'استجابة سلسة لكل المقاسات' },
    ],
  },
  {
    index: '08',
    slug: 'digital-solutions',
    title: {
      en: 'Digital Intelligence Makers',
      ar: 'حلول صُنّاع الذكاء الرقمي',
    },
    subtitle: {
      en: 'Integrated software & AI product solutions',
      ar: 'حلول تقنية وبرمجية ذكية متكاملة',
    },
    description: {
      en: 'Cohesive digital product delivery uniting software engineering, mobile applications, artificial intelligence, and UI/UX craft.',
      ar: 'تنفيذ منتجات وحلول رقمية متكاملة تجمع بين هندسة البرمجيات وتطبيقات الجوال والذكاء الاصطناعي وتصميم الواجهات.',
    },
    detailedScope: {
      en: 'From scoping an initial technical architecture to building functional prototypes, intelligent modules, and production-ready applications.',
      ar: 'من صياغة التصور التقني الأولي وحتى بناء النماذج التفاعلية والوحدات الذكية والتطبيقات الجاهزة للاستخدام.',
    },
    capabilities: [
      { en: 'Digital Solutions', ar: 'حلول رقمية' },
      { en: 'Technical Consulting', ar: 'استشارات تقنية' },
      { en: 'Product Delivery', ar: 'تسليم متكامل' },
    ],
    deliverables: [
      { en: 'Technical roadmap & architecture', ar: 'خارطة طريق ومعمارية تقنية' },
      { en: 'Integrated mobile/web/AI build', ar: 'بناء متكامل للويب والجوال والذكاء' },
      { en: 'Clear handover documentation', ar: 'توثيق واضح لمرحلة التسليم' },
    ],
  },
];

export const BUILD_TYPES = [
  { en: 'Mobile Apps', ar: 'تطبيقات الجوال' },
  { en: 'AI & Vision Systems', ar: 'أنظمة الذكاء والرؤية' },
  { en: 'Web Platforms', ar: 'منصات الويب' },
  { en: 'REST APIs & Databases', ar: 'واجهات API وقواعد البيانات' },
  { en: 'Security Reviews', ar: 'المراجعات الأمنية' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: { en: 'Discovery & Scope', ar: 'الفهم وتحليل المتطلبات' },
    description: {
      en: 'Clarifying goals, user needs, and technical boundaries before writing code.',
      ar: 'تحديد الأهداف واحتياجات المستخدمين والمتطلبات التقنية بوضوح قبل التنفيذ.',
    },
    iconKey: 'idea',
  },
  {
    index: '02',
    title: { en: 'Architecture & UX', ar: 'المعمارية وتجربة المستخدم' },
    description: {
      en: 'Designing relational schemas, clean app layers, and intuitive RTL/LTR flows.',
      ar: 'تصميم هيكلة النظام وقواعد البيانات ومسارات الاستخدام الواضحة.',
    },
    iconKey: 'architecture',
  },
  {
    index: '03',
    title: { en: 'Core Engineering', ar: 'الهندسة والتطوير الأساسي' },
    description: {
      en: 'Building responsive Flutter apps, web frontends, and structured backend APIs.',
      ar: 'تطوير تطبيقات Flutter وواجهات الويب والأنظمة الخلفية بشيفرة نظيفة ومنظمة.',
    },
    iconKey: 'code',
  },
  {
    index: '04',
    title: { en: 'AI & Integration', ar: 'الذكاء الاصطناعي والتكامل' },
    description: {
      en: 'Integrating PyTorch, MediaPipe, ONNX models, and third-party services smoothly.',
      ar: 'دمج نماذج الرؤية الحاسوبية والتعلم العميق عبر PyTorch وONNX والخدمات المساندة.',
    },
    iconKey: 'ai',
  },
  {
    index: '05',
    title: { en: 'Security & Verification', ar: 'الأمان والتحقق الشامل' },
    description: {
      en: 'Hardening authentication, storage, API endpoints, and cross-device stability.',
      ar: 'تحصين المصادقة والتخزين والواجهات البرمجية والتحقق من الأداء عبر الأجهزة.',
    },
    iconKey: 'security',
  },
  {
    index: '06',
    title: { en: 'Launch & Handover', ar: 'الإطلاق والتسليم المنظم' },
    description: {
      en: 'Delivering a documented, maintainable product ready for real users.',
      ar: 'تسليم منتج موثّق وقابل للصيانة والتطوير وجاهز للعمل الفعلي.',
    },
    iconKey: 'launch',
  },
];

export const ENGINEERING_PILLARS: PillarItem[] = [
  {
    id: 'ai-accessibility',
    label: {
      en: 'AI & Inclusion',
      ar: 'الذكاء والدمج الرقمي',
    },
    roleLine: {
      en: 'COMPUTER VISION · PYTORCH · MEDIAPIPE · ONNX',
      ar: 'الرؤية الحاسوبية · PYTORCH · MEDIAPIPE · ONNX',
    },
    quote: {
      en: 'Applied artificial intelligence matters most when it removes real barriers—combining PyTorch, MediaPipe, and ONNX into accessible everyday software like Eemaa.',
      ar: 'تتجلى القيمة الحقيقية للذكاء الاصطناعي حين يزيل الحواجز الواقعية—عبر توظيف PyTorch وMediaPipe وONNX في منصات عملية ميسّرة مثل إيماء.',
    },
    linkedProjectSlug: 'eemaa',
    linkedProjectLabel: {
      en: 'Explore Eemaa case study',
      ar: 'استعرض دراسة حالة إيماء',
    },
  },
  {
    id: 'mobile-architecture',
    label: {
      en: 'Mobile Craft',
      ar: 'هندسة تطبيقات الجوال',
    },
    roleLine: {
      en: 'FLUTTER · DART · RIVERPOD · GOROUTER · REST API',
      ar: 'FLUTTER · DART · RIVERPOD · GOROUTER · REST API',
    },
    quote: {
      en: 'Maintainable cross-platform apps rely on disciplined state architecture, clean API boundaries, and hardware-backed security from the very first commit.',
      ar: 'تقوم تطبيقات الجوال الموثوقة على معمارية واضحة لإدارة الحالة، وعقود API منضبطة، وحماية محكمة للبيانات منذ السطر البرمجي الأول.',
    },
    linkedProjectSlug: 'mari-worker',
    linkedProjectLabel: {
      en: 'Explore Mari Worker case study',
      ar: 'استعرض دراسة حالة ماري ووركر',
    },
  },
  {
    id: 'security-by-design',
    label: {
      en: 'Security by Design',
      ar: 'الأمان كأصل هندسي',
    },
    roleLine: {
      en: 'APP SECURITY · WEB SECURITY · ANDROID REVERSE ENG. · FORENSICS',
      ar: 'أمن التطبيقات · أمن الويب · الهندسة العكسية · التحقيق الرقمي',
    },
    quote: {
      en: 'Security is never an afterthought. Understanding reverse engineering, digital forensics, and web threats directly shapes how I architect safer software.',
      ar: 'الأمن السيبراني ليس طبقة تجميلية بعد الإطلاق؛ بل إن فهم الهندسة العكسية والتحقيق الرقمي وأمن الويب يوجّه طريقة تصميمي للأنظمة الآمنة.',
    },
    linkedProjectSlug: 'sakan',
    linkedProjectLabel: {
      en: 'Explore SAKAN system',
      ar: 'استعرض نظام سكن العقاري',
    },
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    index: '01',
    question: {
      en: 'What types of projects do you specialize in?',
      ar: 'ما أنواع المشاريع التي تتخصص في بنائها؟',
    },
    answer: {
      en: 'I focus on cross-platform Flutter mobile apps, AI and computer vision systems (Python, PyTorch, MediaPipe, ONNX), backend & web platforms (ASP.NET Core, PHP, React, SQL Server), and application security.',
      ar: 'أتخصص في تطوير تطبيقات الجوال بـ Flutter، وبناء أنظمة الذكاء الاصطناعي والرؤية الحاسوبية (Python وPyTorch وMediaPipe وONNX)، ومنصات الويب والأنظمة الخلفية (ASP.NET Core وPHP وReact وSQL Server)، إلى جانب أمن التطبيقات.',
    },
  },
  {
    index: '02',
    question: {
      en: 'Can you build complete bilingual Arabic RTL & English products?',
      ar: 'هل تبني تطبيقات ومواقع ثنائية اللغة تدعم العربية RTL بشكل كامل؟',
    },
    answer: {
      en: 'Yes. Both mobile (Flutter) and web interfaces are architected with true logical RTL layouts, native Arabic typography, mirrored directional flows, and seamless language switching.',
      ar: 'نعم، أصمم وأبني واجهات الجوال والويب بدعم RTL أصيل يعتمد على الخصائص المنطقية، والخطوط العربية الاحترافية، وعكس التدفقات والاتجاهات البصرية بدقة دون ترجمة سطحية.',
    },
  },
  {
    index: '03',
    question: {
      en: 'How do you incorporate cybersecurity into software development?',
      ar: 'كيف تدمج الأمن السيبراني ضمن عملية تطوير البرمجيات؟',
    },
    answer: {
      en: 'Security is built into every stage: encrypted local storage and biometric auth on mobile, validated API inputs and parameterized database queries on the backend, and threat-aware architecture reviews.',
      ar: 'يُدمج الأمان في كل مرحلة: من التخزين المحلي المشفّر والمصادقة الحيوية في الجوال، إلى التحقق الصارم من المدخلات وتأمين الاستعلامات وواجهات البرمجة في الخادم، ومراجعة المعمارية ضد نقاط الضعف.',
    },
  },
  {
    index: '04',
    question: {
      en: 'Do you work on AI model integration inside mobile or web apps?',
      ar: 'هل تقوم بدمج نماذج الذكاء الاصطناعي داخل تطبيقات الجوال والويب؟',
    },
    answer: {
      en: 'Yes. From training and optimizing computer vision models in PyTorch and MediaPipe to exporting them via ONNX or serving them through structured ASP.NET Core / Python APIs.',
      ar: 'نعم، بدءاً من تدريب نماذج الرؤية الحاسوبية بـ PyTorch وMediaPipe وحتى تحسينها وتصديرها عبر ONNX أو ربطها بالتطبيقات عبر واجهات ASP.NET Core وPython.',
    },
  },
  {
    index: '05',
    question: {
      en: 'How do we start working together on a project?',
      ar: 'كيف نبدأ العمل معاً على مشروع جديد؟',
    },
    answer: {
      en: 'Share your project scope through the contact form or schedule an introductory consultation. We align on requirements, architecture, and clear milestones before development begins.',
      ar: 'يمكنك إرسال تفاصيل مشروعك عبر نموذج التواصل أو اختيار موعد لجلسة تعارف تقنية، لنناقش الأهداف والمعمارية المقترحة وخطوات التنفيذ بوضوح قبل البدء.',
    },
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    index: '01',
    question: {
      en: 'Is the initial technical consultation free?',
      ar: 'هل الجلسة الاستشارية الأولية مجانية؟',
    },
    answer: {
      en: 'Yes. The initial discussion is free and without obligation—it helps us evaluate scope, technical feasibility, and the right architecture for your idea.',
      ar: 'نعم، جلسة التعارف والمناقشة الأولية مجانية تماماً وبدون أي التزام، وهدفها تقييم فكرة المشروع وتحديد النطاق والمعمارية الأنسب.',
    },
  },
  {
    index: '02',
    question: {
      en: 'What happens after I submit the project inquiry form?',
      ar: 'ماذا يحدث بعد إرسال نموذج تفاصيل المشروع؟',
    },
    answer: {
      en: 'I review your project details, technical requirements, and preferred contact channel, then follow up with clarifying questions or a proposed next step.',
      ar: 'أراجع تفاصيل مشروعك ومتطلباته التقنية ووسيلة التواصل التي فضّلتها، ثم أتواصل معك للرد ومناقشة الخطوات العملية التالية.',
    },
  },
  {
    index: '03',
    question: {
      en: 'Do you collaborate remotely with teams and individuals worldwide?',
      ar: 'هل تتعاون عن بُعد مع أفراد وفرق من مختلف الدول؟',
    },
    answer: {
      en: 'Yes. I collaborate remotely across time zones in both Arabic and English, with clear GitHub workflows and regular milestone updates.',
      ar: 'نعم، أتعاون عن بُعد مع عملاء وفرق من مختلف الدول باللغتين العربية والإنجليزية، مع تنظيم واضح لسير العمل عبر GitHub وتحديثات دورية.',
    },
  },
];

export const EXPERTISE_AREAS = {
  mobile: {
    title: { en: 'Mobile & Cross-Platform', ar: 'تطوير تطبيقات الجوال' },
    items: [
      { en: 'Flutter Development', ar: 'تطوير تطبيقات Flutter' },
      { en: 'Cross-Platform Mobile Applications', ar: 'تطبيقات متعددة المنصات' },
      { en: 'Riverpod & GoRouter Architecture', ar: 'معمارية Riverpod وGoRouter' },
      { en: 'Secure Storage & Biometrics', ar: 'التخزين الآمن والمصادقة الحيوية' },
    ],
  },
  ai: {
    title: { en: 'AI & Computer Vision', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية' },
    items: [
      { en: 'Python Programming', ar: 'البرمجة بلغة Python' },
      { en: 'Artificial Intelligence & Machine Learning', ar: 'الذكاء الاصطناعي وتعلّم الآلة' },
      { en: 'Deep Learning & PyTorch', ar: 'التعلّم العميق وPyTorch' },
      { en: 'Computer Vision, MediaPipe & ONNX', ar: 'الرؤية الحاسوبية وMediaPipe وONNX' },
    ],
  },
  security: {
    title: { en: 'Cybersecurity & Forensics', ar: 'الأمن السيبراني والتحقيق الرقمي' },
    items: [
      { en: 'Application Security', ar: 'أمن التطبيقات' },
      { en: 'Web Security', ar: 'أمن الويب' },
      { en: 'Android Reverse Engineering', ar: 'الهندسة العكسية لتطبيقات أندرويد' },
      { en: 'Digital Forensics', ar: 'التحقيق الجنائي الرقمي' },
    ],
  },
  web: {
    title: { en: 'Web, Backend & Architecture', ar: 'الويب والأنظمة الخلفية والمعمارية' },
    items: [
      { en: 'Web Development (React, JS, HTML, CSS)', ar: 'تطوير الويب (React وJS وHTML وCSS)' },
      { en: 'ASP.NET Core (C#) & PHP Backend', ar: 'الأنظمة الخلفية (ASP.NET Core وC# وPHP)' },
      { en: 'Software Architecture & API Integration', ar: 'هندسة البرمجيات وتكامل الواجهات API' },
      { en: 'Database Design (SQL Server) & UI/UX', ar: 'تصميم قواعد البيانات (SQL Server) وتنفيذ UI/UX' },
    ],
  },
};

export interface EducationMilestone {
  index: string;
  stage: { en: string; ar: string };
  institution: { en: string; ar: string };
  location: { en: string; ar: string };
  focus: { en: string; ar: string };
  description: { en: string; ar: string };
  highlights: Array<{ en: string; ar: string }>;
}

export const EDUCATION_JOURNEY: EducationMilestone[] = [
  {
    index: '01',
    stage: {
      en: 'Secondary Education',
      ar: 'المرحلة الثانوية',
    },
    institution: {
      en: 'High School Track',
      ar: 'التعليم الثانوي العام',
    },
    location: {
      en: 'Yemen',
      ar: 'اليمن',
    },
    focus: {
      en: 'Foundations in Mathematics, Logic & Computing',
      ar: 'التأسيس العلمي في الرياضيات والمنطق والحاسوب',
    },
    description: {
      en: 'Completed secondary education with a strong analytical focus on mathematics, problem-solving, and early hands-on exploration of programming and computer systems.',
      ar: 'أتممت المرحلة الثانوية بتركيز علمي وتحليلي قوي على الرياضيات وحل المشكلات، مع بداية شغفي العملي بالبرمجة وأنظمة الحاسوب.',
    },
    highlights: [
      { en: 'Analytical & Mathematical Foundations', ar: 'تأسيس علمي ورياضي متين' },
      { en: 'Early Programming Exploration', ar: 'بدايات عملية في البرمجة والمنطق' },
    ],
  },
  {
    index: '02',
    stage: {
      en: 'University Education',
      ar: 'المرحلة الجامعية',
    },
    institution: {
      en: "Al-Hikma University — Sana'a",
      ar: 'جامعة الحكمة — صنعاء',
    },
    location: {
      en: "Sana'a, Yemen",
      ar: 'صنعاء، اليمن',
    },
    focus: {
      en: 'Software Engineering, Information Technology & Cybersecurity',
      ar: 'هندسة البرمجيات وتقنية المعلومات والأمن السيبراني',
    },
    description: {
      en: "Pursued higher academic education at Al-Hikma University in Sana'a, building rigorous foundations in software architecture, databases, networking, artificial intelligence, and information security while translating academic theory into real-world engineering systems.",
      ar: 'انتقلت بعد الثانوية إلى الدراسة الجامعية في جامعة الحكمة بمدينة صنعاء، حيث بنيت أساساً أكاديمياً وهندسياً راسخاً في هندسة البرمجيات، وقواعد البيانات، والشبكات، والذكاء الاصطناعي، وأمن المعلومات، مع تطبيق المعرفة الجامعية في مشاريع برمجية وأمنية حقيقية.',
    },
    highlights: [
      { en: 'Software Architecture & Databases (SQL Server)', ar: 'هندسة البرمجيات وقواعد البيانات (SQL Server)' },
      { en: 'AI, Computer Vision & Applied Graduation Projects', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية والمشاريع التطبيقية' },
      { en: 'Application Security, Reverse Engineering & Forensics', ar: 'أمن التطبيقات والهندسة العكسية والتحقيق الرقمي' },
    ],
  },
];


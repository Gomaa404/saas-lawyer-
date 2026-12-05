export type PricingPlanKey = "free" | "essential" | "professional" | "enterprise";
export type BillingCycle = "monthly" | "annual";

export const ANNUAL_DISCOUNT_RATE = 0.2;

export function getCyclePricing(monthlyPrice: number, cycle: BillingCycle) {
  const effectiveMonthly =
    cycle === "annual"
      ? Math.round(monthlyPrice * (1 - ANNUAL_DISCOUNT_RATE))
      : monthlyPrice;
  const annualTotal = effectiveMonthly * 12;
  const annualSavings = monthlyPrice * 12 - annualTotal;
  return {
    monthlyPrice,
    effectiveMonthly,
    annualTotal,
    annualSavings,
  };
}

export type FeatureCellValue =
  | { type: "included" }
  | { type: "excluded" }
  | { type: "text"; ar: string; en: string };

export interface ComparisonFeatureRow {
  id: string;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  values: Record<PricingPlanKey, FeatureCellValue>;
}

export interface ComparisonCategory {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  rows: ComparisonFeatureRow[];
}

export interface PricingFaqItem {
  id: string;
  qAr: string;
  qEn: string;
  aAr: string;
  aEn: string;
}

export const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  {
    id: "matters-hearings",
    titleAr: "إدارة القضايا والجلسات",
    titleEn: "Matters & Hearings Management",
    subtitleAr: "الأدوات الأساسية لتنظيم القضايا والمواعيد القضائية اليومية",
    subtitleEn: "Core workflows to track active cases and court schedules",
    rows: [
      {
        id: "active-matters-limit",
        labelAr: "عدد القضايا النشطة",
        labelEn: "Active matters limit",
        descAr: "الحد الأقصى للقضايا المفتوحة والمتابعة داخل مساحة المكتب في نفس الوقت.",
        descEn: "Maximum concurrent open matters tracked inside the firm workspace.",
        values: {
          free: { type: "text", ar: "قضية واحدة", en: "1 matter" },
          essential: { type: "text", ar: "حتى 50 قضية", en: "Up to 50 matters" },
          professional: { type: "text", ar: "حتى 200 قضية", en: "Up to 200 matters" },
          enterprise: { type: "text", ar: "غير محدود", en: "Unlimited" },
        },
      },
      {
        id: "hearings-calendar",
        labelAr: "جدول الجلسات والمواعيد",
        labelEn: "Hearings & court schedule",
        descAr: "متابعة مواعيد الجلسات القادمة وربط كل جلسة بملف القضية والدائرة.",
        descEn: "Link upcoming court hearings directly to matters and court circuits.",
        values: {
          free: { type: "included" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "hijri-gregorian-clock",
        labelAr: "التقويم الهجري والميلادي وتوقيت الجلسات",
        labelEn: "Hijri & Gregorian calendar sync",
        descAr: "عرض فوري للتاريخ الهجري والميلادي مع توقيت الجلسات ومؤشرات الحضور.",
        descEn: "Integrated dual Hijri & Gregorian dates alongside hearing clocks.",
        values: {
          free: { type: "included" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "advanced-filters",
        labelAr: "البحث الفوري والفلاتر المتقدمة",
        labelEn: "Instant search & multi-filters",
        descAr: "تصفية القضايا حسب الحالة، الأولوية، التصنيف القانوني، أو المحامي المسؤول.",
        descEn: "Filter cases by status, priority, legal category, or assigned lawyer.",
        values: {
          free: { type: "text", ar: "بحث أساسي", en: "Basic search" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "matters-trash-restore",
        labelAr: "أرشفة القضايا وسلة المهملات",
        labelEn: "Case archive & trash recovery",
        descAr: "نقل القضايا المنتهية أو المؤرشفة وإمكانية استعادتها دون فقدان البيانات.",
        descEn: "Safely archive or trash matters with one-click restoration.",
        values: {
          free: { type: "excluded" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
    ],
  },
  {
    id: "docs-clients",
    titleAr: "المستندات وسجل الموكلين",
    titleEn: "Documents & Client Directory",
    subtitleAr: "حفظ العقود والمذكرات وتنظيم ملفات الموكلين وربطها بالقضايا",
    subtitleEn: "Organize briefs, contracts, and client profiles linked to matters",
    rows: [
      {
        id: "documents-limit",
        labelAr: "أرشيف المستندات والملفات",
        labelEn: "Document archive capacity",
        descAr: "رفع وحفظ العقود والمذكرات ومرفقات الجلسات ضمن ملف كل قضية.",
        descEn: "Store contracts, pleadings, and attachments inside each matter file.",
        values: {
          free: { type: "text", ar: "حتى 10 ملفات", en: "Up to 10 files" },
          essential: { type: "text", ar: "حتى 150 ملفًا", en: "Up to 150 files" },
          professional: { type: "text", ar: "حتى 600 ملف", en: "Up to 600 files" },
          enterprise: { type: "text", ar: "غير محدود", en: "Unlimited" },
        },
      },
      {
        id: "clients-directory",
        labelAr: "دليل الموكلين وسجل القضايا",
        labelEn: "Client directory & history",
        descAr: "ملف مستقل لكل موكل يجمع كافة قضاياه وحالته النشطة.",
        descEn: "Dedicated profile for every client with linked matter history.",
        values: {
          free: { type: "text", ar: "حتى 5 موكلين", en: "Up to 5 clients" },
          essential: { type: "text", ar: "حتى 50 موكلًا", en: "Up to 50 clients" },
          professional: { type: "text", ar: "حتى 200 موكل", en: "Up to 200 clients" },
          enterprise: { type: "text", ar: "غير محدود", en: "Unlimited" },
        },
      },
      {
        id: "document-review-workflow",
        labelAr: "حالات اعتماد ومراجعة المستندات",
        labelEn: "Document review & approval flow",
        descAr: "تمييز الملفات التي بانتظار المراجعة عن المستندات المعتمدة والمشتركة.",
        descEn: "Distinguish drafts awaiting review from approved case documents.",
        values: {
          free: { type: "excluded" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "client-download-control",
        labelAr: "التحكم بصلاحية تنزيل المستندات",
        labelEn: "Shared document download controls",
        descAr: "ضبط السماح أو التقييد الافتراضي لتنزيل المستندات المشتركة داخل المكتب.",
        descEn: "Configure firm-wide defaults for shared document downloads.",
        values: {
          free: { type: "excluded" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
    ],
  },
  {
    id: "team-governance",
    titleAr: "فريق العمل والصلاحيات والهوية",
    titleEn: "Team, Permissions & Firm Branding",
    subtitleAr: "توزيع الأدوار بين المحامين والموظفين وتخصيص هوية مكتبك",
    subtitleEn: "Manage attorneys, staff permissions, and custom firm identity",
    rows: [
      {
        id: "team-seats",
        labelAr: "مقاعد المحامين وفريق العمل",
        labelEn: "Attorney & staff seats",
        descAr: "عدد المستخدمين المسموح بدعوتهم وإدارة أدوارهم داخل المكتب.",
        descEn: "Number of lawyers and staff members you can invite to your workspace.",
        values: {
          free: { type: "text", ar: "مستخدم واحد", en: "1 user" },
          essential: { type: "text", ar: "3 مقاعد", en: "3 seats" },
          professional: { type: "text", ar: "12 مقعدًا", en: "12 seats" },
          enterprise: { type: "text", ar: "حسب الاتفاق", en: "Custom seats" },
        },
      },
      {
        id: "lawyer-workspace",
        labelAr: "صفحة المحامي المستقلة",
        labelEn: "Dedicated lawyer workspace",
        descAr: "مساحة مركّزة لكل محامٍ لمتابعة قضاياه وجلساته وموكليه ومستنداته مباشرة.",
        descEn: "Focused attorney portal displaying assigned matters, hearings, and files.",
        values: {
          free: { type: "excluded" },
          essential: { type: "excluded" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "staff-and-members-guard",
        labelAr: "إدارة الأعضاء وحماية الحسابات",
        labelEn: "Member management & protection",
        descAr: "حماية الحسابات المرتبطة بقضايا مفتوحة ومنع الإزالة الخاطئة قبل تسليم الملفات.",
        descEn: "Prevent accidental removal of attorneys who still hold active matters.",
        values: {
          free: { type: "excluded" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "granular-permissions",
        labelAr: "صلاحيات الموظفين والموكلين",
        labelEn: "Role & staff permissions",
        descAr: "تحكم دقيق في صلاحيات تحديث الجلسات والوصول إلى المستندات.",
        descEn: "Control scheduling staff hearing updates and access boundaries.",
        values: {
          free: { type: "text", ar: "أساسي", en: "Basic" },
          essential: { type: "text", ar: "قياسي", en: "Standard" },
          professional: { type: "text", ar: "متقدم", en: "Advanced" },
          enterprise: { type: "text", ar: "مخصص بالكامل", en: "Fully custom" },
        },
      },
      {
        id: "custom-firm-branding",
        labelAr: "تخصيص شعار ولون هوية المكتب",
        labelEn: "Custom firm logo & accent theme",
        descAr: "ارفع شعار مكتبك واختر لون الهوية المخصص ليعمل داخل مساحة عملك.",
        descEn: "Upload your firm logo and customize the workspace accent palette.",
        values: {
          free: { type: "excluded" },
          essential: { type: "excluded" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
    ],
  },
  {
    id: "analytics-support",
    titleAr: "الإحصائيات والفوترة والدعم الفني",
    titleEn: "Analytics, Billing & Support",
    subtitleAr: "متابعة مؤشرات الإنجاز، الفواتير، وخدمات الإعداد والدعم",
    subtitleEn: "Track KPIs, billing clarity, onboarding, and customer care",
    rows: [
      {
        id: "analytics-dashboard",
        labelAr: "لوحة الإحصائيات والرسوم البيانية",
        labelEn: "Interactive analytics & KPIs",
        descAr: "نسب توزيع القضايا حسب الحالة والتصنيف القانوني وعبء العمل على المحامين.",
        descEn: "Visual breakdown of case statuses, categories, and attorney caseload.",
        values: {
          free: { type: "text", ar: "مؤشرات أساسية", en: "Core KPIs" },
          essential: { type: "text", ar: "لوحة قياسية", en: "Standard charts" },
          professional: { type: "text", ar: "تقارير كاملة", en: "Full analytics" },
          enterprise: { type: "text", ar: "تقارير مخصصة", en: "Custom reporting" },
        },
      },
      {
        id: "billing-quota-monitor",
        labelAr: "متابعة السعة والاشتراك الفورية",
        labelEn: "Live plan quota & billing hub",
        descAr: "متابعة الحدود المتبقية للقضايا والمقاعد والمستندات من الشريط العلوي.",
        descEn: "Monitor remaining matters, seats, and document quotas in real time.",
        values: {
          free: { type: "included" },
          essential: { type: "included" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "data-migration-assistance",
        labelAr: "المساعدة في نقل بيانات المكتب (Excel)",
        labelEn: "Data migration onboarding (Excel)",
        descAr: "دعم مختص لنقل سجلات القضايا والموكلين الحالية عند تأسيس حساب المكتب.",
        descEn: "Guided import of existing firm matters and client records.",
        values: {
          free: { type: "excluded" },
          essential: { type: "excluded" },
          professional: { type: "included" },
          enterprise: { type: "included" },
        },
      },
      {
        id: "support-sla",
        labelAr: "الدعم الفني وسرعة الاستجابة",
        labelEn: "Support & response SLA",
        descAr: "قنوات التواصل مع فريق خدمة العملاء وزمن الرد المعتمد.",
        descEn: "Customer care channels and guaranteed response time.",
        values: {
          free: { type: "text", ar: "دليل التشغيل", en: "Knowledge guide" },
          essential: { type: "text", ar: "تذاكر خلال 24 ساعة", en: "24h ticket support" },
          professional: { type: "text", ar: "أولوية خلال ساعتين", en: "2h priority SLA" },
          enterprise: { type: "text", ar: "مدير حساب وSLA مخصص", en: "Dedicated manager & SLA" },
        },
      },
    ],
  },
];

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    id: "faq-start-free",
    qAr: "هل أحتاج إلى بطاقة ائتمان للبدء؟",
    qEn: "Do I need a credit card to get started?",
    aAr: "لا، يمكنك إنشاء مساحة مكتبك على الباقة المجانية والبدء فورًا دون إدخال أي بيانات دفع، ثم الترقية في أي وقت من داخل قسم الاشتراك والفوترة.",
    aEn: "No. You can create your firm workspace on the Free plan immediately without a card and upgrade anytime from Billing.",
  },
  {
    id: "faq-billing-cycle",
    qAr: "ما الفرق بين الاشتراك الشهري والسنوي؟",
    qEn: "What is the difference between monthly and annual billing?",
    aAr: "الاشتراك الشهري يمنحك مرونة كاملة دون التزام طويل، بينما الاشتراك السنوي يمنح مكتبك خصمًا بنسبة 20% على التكلفة الشهرية للباقة الأساسية والاحترافية.",
    aEn: "Monthly billing gives full flexibility with no long-term lock-in, while annual billing saves 20% across Essential and Professional plans.",
  },
  {
    id: "faq-upgrade",
    qAr: "هل يمكنني الترقية أو تعديل الباقة مع توسع المكتب؟",
    qEn: "Can we upgrade our plan as our firm grows?",
    aAr: "نعم، تبقى جميع ملفات القضايا والجلسات والمستندات كما هي دون أي توقف عند الترقية من الباقة المجانية أو الأساسية إلى الاحترافية أو المؤسسات.",
    aEn: "Yes. All existing matters, hearings, and documents stay intact with zero downtime when upgrading to a higher tier.",
  },
  {
    id: "faq-isolation",
    qAr: "هل بيانات مكتبنا وموكلينا معزولة وآمنة؟",
    qEn: "Are our law firm records isolated and confidential?",
    aAr: "نعم، يعمل كل مكتب محاماة في مساحة عمل مستقلة ومعزولة مع تحكم كامل لصاحب المكتب في أدوار المحامين والموظفين وصلاحيات تنزيل المستندات.",
    aEn: "Yes. Every law firm operates inside an isolated workspace with strict owner-managed permissions for attorneys, staff, and clients.",
  },
  {
    id: "faq-enterprise",
    qAr: "متى أختار باقة المؤسسات والشركات؟",
    qEn: "When should we request an Enterprise quote?",
    aAr: "عندما يتجاوز فريقك 12 محاميًا أو تحتاج إلى مقاعد غير محدودة، صلاحيات مخصصة لعدة إدارات، أو اتفاقية مستوى خدمة وجلسات تدريب خاصة لفريق المكتب.",
    aEn: "Choose Enterprise when your practice needs more than 12 seats, unlimited matters, tailored role governance, or dedicated onboarding.",
  },
];

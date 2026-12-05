export type MatterStatus = "in_progress" | "scheduled" | "closed";
export type MatterCategory =
  | "commercial"
  | "labor"
  | "real_estate"
  | "administrative"
  | "corporate";
export type MatterPriority = "urgent" | "normal" | "low";

export interface MatterRecord {
  id: string;
  titleAr: string;
  titleEn: string;
  clientAr: string;
  clientEn: string;
  lawyerAr: string;
  lawyerEn: string;
  courtAr: string;
  courtEn: string;
  category: MatterCategory;
  priority: MatterPriority;
  status: MatterStatus;
  nextHearingDate?: string;
  notesAr?: string;
  hearingsCount: number;
  documentsCount: number;
  tasksCount: number;
  trashed?: boolean;
}

export interface HearingRecord {
  id: string;
  matterId: string;
  titleAr: string;
  titleEn: string;
  dateTime: string;
  courtAr: string;
  courtEn: string;
  status: "confirmed" | "awaiting_confirmation";
}

export interface DocumentRecord {
  id: string;
  matterId: string;
  titleAr: string;
  titleEn: string;
  meta: string;
  status: "in_review" | "shared";
}

export interface ClientDirectoryRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  kindAr: string;
  kindEn: string;
  mattersLabelAr: string;
  mattersLabelEn: string;
  status: "active" | "inactive";
}

export interface LawyerRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  roleTitleAr: string;
  roleTitleEn: string;
  badgeAr: string;
  badgeEn: string;
  mattersCount: number;
  isCurrentUser?: boolean;
  nextHearingAr?: string;
  nextHearingEn?: string;
  status?: "active" | "inactive";
}

export interface StaffRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  departmentAr: string;
  departmentEn: string;
  status: "active" | "invite_pending" | "inactive";
}

export interface MemberRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  protectionReason: "current_user" | "protected_admin" | "open_matters" | "eligible";
  openMattersCount?: number;
  scope: "firm" | "platform";
}

export interface AdminFirmRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  planKey: "essential" | "professional" | "free";
  status: "active" | "in_trial";
  seatsUsed: number;
  seatsTotal: number;
  daysUntilRenewal: number;
  client: {
    id: string;
    nameAr: string;
    nameEn: string;
    maskedEmail: string;
    downloadSharedDocuments: boolean;
    latestAuditAr: string;
    latestAuditEn: string;
  };
}

export const INITIAL_MATTERS: MatterRecord[] = [
  {
    id: "C-2418",
    titleAr: "نزاع عقد توريد",
    titleEn: "Supply agreement dispute",
    clientAr: "شركة مدار للتجارة",
    clientEn: "Madar Trading",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "المحكمة التجارية · الرياض",
    courtEn: "Commercial court · Riyadh",
    category: "commercial",
    priority: "urgent",
    status: "in_progress",
    hearingsCount: 2,
    documentsCount: 6,
    tasksCount: 3,
  },
  {
    id: "C-2417",
    titleAr: "مطالبة مالية",
    titleEn: "Financial claim",
    clientAr: "عبدالله الهاجري",
    clientEn: "Abdullah Al-Hajri",
    lawyerAr: "أحمد منصور",
    lawyerEn: "Ahmed Mansour",
    courtAr: "المحكمة العامة · الرياض",
    courtEn: "General court · Riyadh",
    category: "commercial",
    priority: "urgent",
    status: "scheduled",
    hearingsCount: 1,
    documentsCount: 4,
    tasksCount: 2,
  },
  {
    id: "C-2416",
    titleAr: "طلب تنفيذ سند",
    titleEn: "Promissory note enforcement",
    clientAr: "شركة الضفاف",
    clientEn: "Al-Difaf Co.",
    lawyerAr: "أحمد منصور",
    lawyerEn: "Ahmed Mansour",
    courtAr: "محكمة التنفيذ · جدة",
    courtEn: "Enforcement court · Jeddah",
    category: "commercial",
    priority: "normal",
    status: "in_progress",
    hearingsCount: 1,
    documentsCount: 5,
    tasksCount: 1,
  },
  {
    id: "C-2415",
    titleAr: "مراجعة اتفاقية شراكة",
    titleEn: "Partnership agreement review",
    clientAr: "مجموعة الأفق",
    clientEn: "Horizon Group",
    lawyerAr: "ريم ناصر",
    lawyerEn: "Reem Nasser",
    courtAr: "استشارات الشركات",
    courtEn: "Corporate advisory",
    category: "corporate",
    priority: "low",
    status: "closed",
    hearingsCount: 0,
    documentsCount: 7,
    tasksCount: 0,
  },
  {
    id: "C-2414",
    titleAr: "فسخ عقد توريد معدات",
    titleEn: "Equipment supply contract termination",
    clientAr: "مؤسسة البناء الحديث",
    clientEn: "Modern Build Est.",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "المحكمة التجارية · الدمام",
    courtEn: "Commercial court · Dammam",
    category: "commercial",
    priority: "urgent",
    status: "in_progress",
    hearingsCount: 2,
    documentsCount: 3,
    tasksCount: 2,
  },
  {
    id: "C-2413",
    titleAr: "تسوية نزاع عمالي",
    titleEn: "Labor dispute settlement",
    clientAr: "محمد العمري",
    clientEn: "Mohammed Al-Omari",
    lawyerAr: "ريم ناصر",
    lawyerEn: "Reem Nasser",
    courtAr: "المحكمة العمالية · الرياض",
    courtEn: "Labor court · Riyadh",
    category: "labor",
    priority: "normal",
    status: "scheduled",
    hearingsCount: 1,
    documentsCount: 4,
    tasksCount: 1,
  },
  {
    id: "C-2412",
    titleAr: "تسجيل علامة تجارية",
    titleEn: "Trademark registration filing",
    clientAr: "محمد العمري",
    clientEn: "Mohammed Al-Omari",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "الهيئة السعودية للملكية الفكرية",
    courtEn: "SAIP · Riyadh",
    category: "corporate",
    priority: "low",
    status: "closed",
    hearingsCount: 0,
    documentsCount: 5,
    tasksCount: 0,
  },
  {
    id: "C-2411",
    titleAr: "دعوى إخلاء عقار تجاري",
    titleEn: "Commercial lease eviction claim",
    clientAr: "شركة النماء العقارية",
    clientEn: "Al-Namaa Real Estate",
    lawyerAr: "خالد فهد",
    lawyerEn: "Khalid Fahad",
    courtAr: "المحكمة العامة · جدة",
    courtEn: "General court · Jeddah",
    category: "real_estate",
    priority: "urgent",
    status: "scheduled",
    hearingsCount: 2,
    documentsCount: 8,
    tasksCount: 3,
  },
  {
    id: "C-2410",
    titleAr: "تأسيس شركة مساهمة مبسطة",
    titleEn: "Simplified JSC incorporation",
    clientAr: "شركة مدار للتجارة",
    clientEn: "Madar Trading",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "وزارة التجارة · الرياض",
    courtEn: "Ministry of Commerce · Riyadh",
    category: "corporate",
    priority: "normal",
    status: "in_progress",
    hearingsCount: 0,
    documentsCount: 9,
    tasksCount: 4,
  },
  {
    id: "C-2409",
    titleAr: "اعتراض على قرار إداري",
    titleEn: "Administrative decision appeal",
    clientAr: "مؤسسة البناء الحديث",
    clientEn: "Modern Build Est.",
    lawyerAr: "أحمد منصور",
    lawyerEn: "Ahmed Mansour",
    courtAr: "ديوان المظالم · الرياض",
    courtEn: "Board of Grievances · Riyadh",
    category: "administrative",
    priority: "urgent",
    status: "in_progress",
    hearingsCount: 3,
    documentsCount: 6,
    tasksCount: 2,
  },
  {
    id: "C-2408",
    titleAr: "مطالبة مستحقات نهاية خدمة",
    titleEn: "End-of-service benefit claim",
    clientAr: "طارق السبيعي",
    clientEn: "Tariq Al-Subaie",
    lawyerAr: "ريم ناصر",
    lawyerEn: "Reem Nasser",
    courtAr: "المحكمة العمالية · الدمام",
    courtEn: "Labor court · Dammam",
    category: "labor",
    priority: "normal",
    status: "scheduled",
    hearingsCount: 1,
    documentsCount: 3,
    tasksCount: 1,
  },
  {
    id: "C-2407",
    titleAr: "منازعة عقد مقاولة",
    titleEn: "Contracting agreement dispute",
    clientAr: "مجموعة الأفق",
    clientEn: "Horizon Group",
    lawyerAr: "خالد فهد",
    lawyerEn: "Khalid Fahad",
    courtAr: "المحكمة التجارية · الرياض",
    courtEn: "Commercial court · Riyadh",
    category: "real_estate",
    priority: "normal",
    status: "in_progress",
    hearingsCount: 2,
    documentsCount: 11,
    tasksCount: 5,
  },
  {
    id: "C-2406",
    titleAr: "حوكمة لائحة العمل الداخلية",
    titleEn: "Internal labor bylaws governance",
    clientAr: "شركة الضفاف",
    clientEn: "Al-Difaf Co.",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "وزارة الموارد البشرية",
    courtEn: "MHRSD · Riyadh",
    category: "labor",
    priority: "low",
    status: "closed",
    hearingsCount: 0,
    documentsCount: 4,
    tasksCount: 0,
  },
  {
    id: "C-2405",
    titleAr: "تظلم من غرامة بلدية",
    titleEn: "Municipal fine grievance",
    clientAr: "شركة النماء العقارية",
    clientEn: "Al-Namaa Real Estate",
    lawyerAr: "أحمد منصور",
    lawyerEn: "Ahmed Mansour",
    courtAr: "المحكمة الإدارية · جدة",
    courtEn: "Administrative court · Jeddah",
    category: "administrative",
    priority: "normal",
    status: "scheduled",
    hearingsCount: 1,
    documentsCount: 5,
    tasksCount: 2,
  },
  {
    id: "C-2404",
    titleAr: "تحكيم خلاف مساهمين",
    titleEn: "Shareholders dispute arbitration",
    clientAr: "شركة مدار للتجارة",
    clientEn: "Madar Trading",
    lawyerAr: "سارة الرشيد",
    lawyerEn: "Sara Al-Rashid",
    courtAr: "المركز السعودي للتحكيم",
    courtEn: "SCCA · Riyadh",
    category: "corporate",
    priority: "urgent",
    status: "in_progress",
    hearingsCount: 3,
    documentsCount: 14,
    tasksCount: 4,
  },
  {
    id: "C-2403",
    titleAr: "توثيق رهونات عقارية",
    titleEn: "Real estate mortgage notarization",
    clientAr: "عبدالله الهاجري",
    clientEn: "Abdullah Al-Hajri",
    lawyerAr: "خالد فهد",
    lawyerEn: "Khalid Fahad",
    courtAr: "كتابة العدل · الرياض",
    courtEn: "Notary Public · Riyadh",
    category: "real_estate",
    priority: "low",
    status: "closed",
    hearingsCount: 0,
    documentsCount: 6,
    tasksCount: 0,
  },
];

export const INITIAL_HEARINGS: HearingRecord[] = [
  {
    id: "H-103",
    matterId: "C-2418",
    titleAr: "نزاع عقد توريد",
    titleEn: "Supply agreement dispute",
    dateTime: "24 Oct · 10:30",
    courtAr: "المحكمة التجارية · الرياض",
    courtEn: "Commercial court · Riyadh",
    status: "confirmed",
  },
  {
    id: "H-104",
    matterId: "C-2417",
    titleAr: "مطالبة مالية",
    titleEn: "Financial claim",
    dateTime: "27 Oct · 09:00",
    courtAr: "المحكمة العامة · الرياض",
    courtEn: "General court · Riyadh",
    status: "confirmed",
  },
  {
    id: "H-105",
    matterId: "C-2413",
    titleAr: "جلسة مراجعة",
    titleEn: "Review hearing",
    dateTime: "29 Oct · 14:00",
    courtAr: "المحكمة العمالية · الرياض",
    courtEn: "Labor court · Riyadh",
    status: "awaiting_confirmation",
  },
  {
    id: "H-106",
    matterId: "C-2416",
    titleAr: "توثيق وكالة شركاء",
    titleEn: "Partner POA filing",
    dateTime: "30 Oct · 11:00",
    courtAr: "كتابة العدل · الرياض",
    courtEn: "Notary office · Riyadh",
    status: "confirmed",
  },
  {
    id: "H-107",
    matterId: "C-2415",
    titleAr: "جلسة مرافعة تمهيدية",
    titleEn: "Preliminary pleading",
    dateTime: "01 Nov · 09:30",
    courtAr: "المحكمة التجارية · جدة",
    courtEn: "Commercial court · Jeddah",
    status: "confirmed",
  },
  {
    id: "H-108",
    matterId: "C-2414",
    titleAr: "تقييم التزام مالي",
    titleEn: "Financial review session",
    dateTime: "03 Nov · 13:15",
    courtAr: "دائرة الاستئناف · الرياض",
    courtEn: "Appeals circuit · Riyadh",
    status: "awaiting_confirmation",
  },
  {
    id: "H-109",
    matterId: "C-2412",
    titleAr: "سماع أقوال الشهود",
    titleEn: "Witness testimony",
    dateTime: "05 Nov · 10:00",
    courtAr: "المحكمة العامة · الدمام",
    courtEn: "General court · Dammam",
    status: "confirmed",
  },
  {
    id: "H-110",
    matterId: "C-2411",
    titleAr: "تبادل مذكرات الرد",
    titleEn: "Memo exchange session",
    dateTime: "07 Nov · 11:45",
    courtAr: "المحكمة التجارية · الرياض",
    courtEn: "Commercial court · Riyadh",
    status: "awaiting_confirmation",
  },
  {
    id: "H-111",
    matterId: "C-2410",
    titleAr: "جلسة تسوية ودية",
    titleEn: "Mediation hearing",
    dateTime: "10 Nov · 12:30",
    courtAr: "مركز المصالحة · الرياض",
    courtEn: "Reconciliation center · Riyadh",
    status: "confirmed",
  },
  {
    id: "H-112",
    matterId: "C-2409",
    titleAr: "فحص مستندات عمالية",
    titleEn: "Labor records review",
    dateTime: "12 Nov · 09:15",
    courtAr: "المحكمة العمالية · جدة",
    courtEn: "Labor court · Jeddah",
    status: "confirmed",
  },
  {
    id: "H-113",
    matterId: "C-2408",
    titleAr: "متابعة تنفيذ حكم",
    titleEn: "Judgment enforcement",
    dateTime: "15 Nov · 10:30",
    courtAr: "محكمة التنفيذ · الرياض",
    courtEn: "Enforcement court · Riyadh",
    status: "awaiting_confirmation",
  },
  {
    id: "H-114",
    matterId: "C-2407",
    titleAr: "النطق بالحكم النهائي",
    titleEn: "Final verdict session",
    dateTime: "18 Nov · 11:00",
    courtAr: "المحكمة التجارية · الرياض",
    courtEn: "Commercial court · Riyadh",
    status: "confirmed",
  },
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: "D-062",
    matterId: "C-2418",
    titleAr: "مذكرة جلسة",
    titleEn: "Hearing brief",
    meta: "PDF · 1.4 MB",
    status: "in_review",
  },
  {
    id: "D-058",
    matterId: "C-2418",
    titleAr: "عقد التوريد",
    titleEn: "Supply agreement",
    meta: "PDF · 860 KB",
    status: "shared",
  },
  {
    id: "D-052",
    matterId: "C-2418",
    titleAr: "إشعار الجلسة",
    titleEn: "Hearing notice",
    meta: "PDF · 410 KB",
    status: "shared",
  },
  {
    id: "D-051",
    matterId: "C-2417",
    titleAr: "لائحة مطالبة مالية",
    titleEn: "Financial claim brief",
    meta: "PDF · 1.1 MB",
    status: "shared",
  },
  {
    id: "D-050",
    matterId: "C-2416",
    titleAr: "عقد تأسيس الشركة",
    titleEn: "Articles of association",
    meta: "DOCX · 720 KB",
    status: "in_review",
  },
  {
    id: "D-049",
    matterId: "C-2415",
    titleAr: "ملخص المرافعة الأولى",
    titleEn: "First pleading summary",
    meta: "PDF · 940 KB",
    status: "shared",
  },
  {
    id: "D-048",
    matterId: "C-2414",
    titleAr: "جدول الالتزامات",
    titleEn: "Obligations schedule",
    meta: "PDF · 520 KB",
    status: "shared",
  },
  {
    id: "D-047",
    matterId: "C-2413",
    titleAr: "اتفاقية تسوية عمالية",
    titleEn: "Labor settlement draft",
    meta: "DOCX · 610 KB",
    status: "in_review",
  },
  {
    id: "D-046",
    matterId: "C-2412",
    titleAr: "محضر شهادة",
    titleEn: "Witness transcript",
    meta: "PDF · 1.8 MB",
    status: "shared",
  },
  {
    id: "D-045",
    matterId: "C-2411",
    titleAr: "مذكرة الرد النهائية",
    titleEn: "Final reply memo",
    meta: "PDF · 1.2 MB",
    status: "shared",
  },
  {
    id: "D-044",
    matterId: "C-2410",
    titleAr: "تقرير الخبير المحاسبي",
    titleEn: "Accounting expert report",
    meta: "PDF · 2.4 MB",
    status: "in_review",
  },
  {
    id: "D-043",
    matterId: "C-2409",
    titleAr: "سند التنفيذ الرسمي",
    titleEn: "Official enforcement deed",
    meta: "PDF · 490 KB",
    status: "shared",
  },
];

export const INITIAL_CLIENTS: ClientDirectoryRecord[] = [
  {
    id: "CL-014",
    nameAr: "شركة مدار للتجارة",
    nameEn: "Madar Trading",
    kindAr: "شركة · 3 قضايا",
    kindEn: "Organization · 3 matters",
    mattersLabelAr: "3 قضايا",
    mattersLabelEn: "3 matters",
    status: "active",
  },
  {
    id: "CL-015",
    nameAr: "محمد العمري",
    nameEn: "Mohammed Al-Omari",
    kindAr: "فرد · قضيتان",
    kindEn: "Individual · 2 matters",
    mattersLabelAr: "قضيتان",
    mattersLabelEn: "2 matters",
    status: "active",
  },
  {
    id: "CL-016",
    nameAr: "مجموعة الأفق",
    nameEn: "Horizon Group",
    kindAr: "شركة · قضيتان",
    kindEn: "Organization · 2 matters",
    mattersLabelAr: "قضيتان",
    mattersLabelEn: "2 matters",
    status: "inactive",
  },
  {
    id: "CL-013",
    nameAr: "شركة روافد اللوجستية",
    nameEn: "Rawafid Logistics",
    kindAr: "شركة · 4 قضايا",
    kindEn: "Organization · 4 matters",
    mattersLabelAr: "4 قضايا",
    mattersLabelEn: "4 matters",
    status: "active",
  },
  {
    id: "CL-012",
    nameAr: "فهد العتيبي",
    nameEn: "Fahad Al-Otaibi",
    kindAr: "فرد · قضية واحدة",
    kindEn: "Individual · 1 matter",
    mattersLabelAr: "قضية واحدة",
    mattersLabelEn: "1 matter",
    status: "active",
  },
  {
    id: "CL-011",
    nameAr: "مؤسسة البنيان العمراني",
    nameEn: "Al-Bunyan Contracting",
    kindAr: "مؤسسة · 3 قضايا",
    kindEn: "Establishment · 3 matters",
    mattersLabelAr: "3 قضايا",
    mattersLabelEn: "3 matters",
    status: "active",
  },
  {
    id: "CL-010",
    nameAr: "ندى السبيعي",
    nameEn: "Nada Al-Subaie",
    kindAr: "فرد · قضية واحدة",
    kindEn: "Individual · 1 matter",
    mattersLabelAr: "قضية واحدة",
    mattersLabelEn: "1 matter",
    status: "active",
  },
  {
    id: "CL-009",
    nameAr: "دار الإتقان للاستثمار",
    nameEn: "Itqan Investment",
    kindAr: "شركة · قضيتان",
    kindEn: "Organization · 2 matters",
    mattersLabelAr: "قضيتان",
    mattersLabelEn: "2 matters",
    status: "inactive",
  },
  {
    id: "CL-008",
    nameAr: "فيصل الدوسري",
    nameEn: "Faisal Al-Dosari",
    kindAr: "فرد · قضية واحدة",
    kindEn: "Individual · 1 matter",
    mattersLabelAr: "قضية واحدة",
    mattersLabelEn: "1 matter",
    status: "active",
  },
  {
    id: "CL-007",
    nameAr: "شركة النخبة الغذائية",
    nameEn: "Elite Foods Co.",
    kindAr: "شركة · قضيتان",
    kindEn: "Organization · 2 matters",
    mattersLabelAr: "قضيتان",
    mattersLabelEn: "2 matters",
    status: "active",
  },
  {
    id: "CL-006",
    nameAr: "سلمان الشهري",
    nameEn: "Salman Al-Shehri",
    kindAr: "فرد · قضية واحدة",
    kindEn: "Individual · 1 matter",
    mattersLabelAr: "قضية واحدة",
    mattersLabelEn: "1 matter",
    status: "active",
  },
  {
    id: "CL-005",
    nameAr: "مجموعة الخليج الطبية",
    nameEn: "Gulf Medical Group",
    kindAr: "شركة · 3 قضايا",
    kindEn: "Organization · 3 matters",
    mattersLabelAr: "3 قضايا",
    mattersLabelEn: "3 matters",
    status: "active",
  },
];

export const INITIAL_LAWYERS: LawyerRecord[] = [
  {
    id: "L-006",
    nameAr: "سارة الرشيد",
    nameEn: "Sara Al-Rashid",
    roleTitleAr: "مالكة المكتب · محامية",
    roleTitleEn: "Firm owner · Attorney",
    badgeAr: "شريك",
    badgeEn: "Partner",
    mattersCount: 4,
    isCurrentUser: true,
    nextHearingAr: "24 أكتوبر · 10:30 صباحًا · المحكمة التجارية",
    nextHearingEn: "24 Oct · 10:30 AM · Commercial court",
    status: "active",
  },
  {
    id: "L-004",
    nameAr: "أحمد منصور",
    nameEn: "Ahmed Mansour",
    roleTitleAr: "محامٍ",
    roleTitleEn: "Attorney",
    badgeAr: "محامٍ",
    badgeEn: "Lawyer",
    mattersCount: 3,
    nextHearingAr: "27 أكتوبر · 09:00 صباحًا · المحكمة العامة",
    nextHearingEn: "27 Oct · 09:00 AM · General court",
    status: "active",
  },
  {
    id: "L-002",
    nameAr: "ريم ناصر",
    nameEn: "Reem Nasser",
    roleTitleAr: "محامية",
    roleTitleEn: "Attorney",
    badgeAr: "محامية",
    badgeEn: "Lawyer",
    mattersCount: 3,
    nextHearingAr: "29 أكتوبر · 02:00 مساءً · المحكمة العمالية",
    nextHearingEn: "29 Oct · 02:00 PM · Labor court",
    status: "active",
  },
];

export const INITIAL_STAFF: StaffRecord[] = [
  {
    id: "ST-011",
    nameAr: "نور سليم",
    nameEn: "Nour Selim",
    departmentAr: "تنسيق الجلسات",
    departmentEn: "Scheduling",
    status: "active",
  },
  {
    id: "ST-010",
    nameAr: "هنا محمود",
    nameEn: "Hana Mahmoud",
    departmentAr: "إدارة الملفات",
    departmentEn: "Records",
    status: "active",
  },
  {
    id: "ST-009",
    nameAr: "علي فؤاد",
    nameEn: "Ali Fouad",
    departmentAr: "مساندة إدارية",
    departmentEn: "Operations",
    status: "invite_pending",
  },
  {
    id: "ST-008",
    nameAr: "مها الغامدي",
    nameEn: "Maha Al-Ghamdi",
    departmentAr: "الأرشيف الرقمي",
    departmentEn: "Digital archive",
    status: "active",
  },
  {
    id: "ST-007",
    nameAr: "طلال الزهراني",
    nameEn: "Talal Al-Zahrani",
    departmentAr: "تنسيق الجلسات",
    departmentEn: "Scheduling",
    status: "active",
  },
  {
    id: "ST-006",
    nameAr: "ليان الحازمي",
    nameEn: "Layan Al-Hazmi",
    departmentAr: "استقبال الموكلين",
    departmentEn: "Client desk",
    status: "active",
  },
  {
    id: "ST-005",
    nameAr: "ماجد القحطاني",
    nameEn: "Majed Al-Qahtani",
    departmentAr: "المتابعة الإدارية",
    departmentEn: "Administration",
    status: "active",
  },
  {
    id: "ST-004",
    nameAr: "دانا الشمري",
    nameEn: "Dana Al-Shammari",
    departmentAr: "إدارة الملفات",
    departmentEn: "Records",
    status: "invite_pending",
  },
  {
    id: "ST-003",
    nameAr: "ياسر الحربي",
    nameEn: "Yasser Al-Harbi",
    departmentAr: "الفوترة والحسابات",
    departmentEn: "Billing support",
    status: "active",
  },
  {
    id: "ST-002",
    nameAr: "سلمى المطيري",
    nameEn: "Salma Al-Mutairi",
    departmentAr: "التواصل القضائي",
    departmentEn: "Court liaison",
    status: "active",
  },
  {
    id: "ST-001",
    nameAr: "عادل السالم",
    nameEn: "Adel Al-Salem",
    departmentAr: "دعم العمليات",
    departmentEn: "Operations support",
    status: "active",
  },
];

export const INITIAL_FIRM_MEMBERS: MemberRecord[] = [
  {
    id: "L-006",
    nameAr: "سارة الرشيد",
    nameEn: "Sara Al-Rashid",
    roleAr: "مالكة المكتب · محامية",
    roleEn: "Firm owner · Attorney",
    protectionReason: "current_user",
    scope: "firm",
  },
  {
    id: "ADM-001",
    nameAr: "خالد فهد",
    nameEn: "Khalid Fahad",
    roleAr: "مسؤول المكتب",
    roleEn: "Firm admin",
    protectionReason: "protected_admin",
    scope: "firm",
  },
  {
    id: "L-004",
    nameAr: "أحمد منصور",
    nameEn: "Ahmed Mansour",
    roleAr: "محامٍ · 3 قضايا مفتوحة",
    roleEn: "Attorney · 3 open matters",
    protectionReason: "open_matters",
    openMattersCount: 3,
    scope: "firm",
  },
  {
    id: "ST-011",
    nameAr: "نور سليم",
    nameEn: "Nour Selim",
    roleAr: "تنسيق الجلسات",
    roleEn: "Hearing scheduling",
    protectionReason: "eligible",
    scope: "firm",
  },
];

export const INITIAL_PLATFORM_MEMBERS: MemberRecord[] = [
  {
    id: "PLT-001",
    nameAr: "عمر حسن",
    nameEn: "Omar Hassan",
    roleAr: "مشرف المنصة",
    roleEn: "Platform admin",
    protectionReason: "current_user",
    scope: "platform",
  },
  {
    id: "PLT-002",
    nameAr: "ليلى سالم",
    nameEn: "Layla Salem",
    roleAr: "مشرفة المنصة",
    roleEn: "Platform admin",
    protectionReason: "protected_admin",
    scope: "platform",
  },
  {
    id: "PLT-003",
    nameAr: "ندى منصور",
    nameEn: "Nada Mansour",
    roleAr: "دعم المنصة",
    roleEn: "Platform support",
    protectionReason: "eligible",
    scope: "platform",
  },
];

export const INITIAL_ADMIN_FIRMS: AdminFirmRecord[] = [
  {
    id: "FIR-0104",
    nameAr: "مكتب الرشيد للمحاماة",
    nameEn: "Al-Rashid Law Firm",
    planKey: "professional",
    status: "active",
    seatsUsed: 10,
    seatsTotal: 12,
    daysUntilRenewal: 37,
    client: {
      id: "CL-014",
      nameAr: "شركة مدار للتجارة",
      nameEn: "Madar Trading",
      maskedEmail: "m•••@example.com",
      downloadSharedDocuments: true,
      latestAuditAr: "لا توجد تغييرات في هذه التجربة بعد",
      latestAuditEn: "No changes in this demo yet",
    },
  },
  {
    id: "FIR-0103",
    nameAr: "مكتب المنارة القانوني",
    nameEn: "Al-Manara Legal",
    planKey: "essential",
    status: "in_trial",
    seatsUsed: 2,
    seatsTotal: 3,
    daysUntilRenewal: 14,
    client: {
      id: "CL-021",
      nameAr: "شركة النخبة القابضة",
      nameEn: "Nukhba Holding",
      maskedEmail: "n•••@example.com",
      downloadSharedDocuments: true,
      latestAuditAr: "لا توجد تغييرات في هذه التجربة بعد",
      latestAuditEn: "No changes in this demo yet",
    },
  },
  {
    id: "FIR-0102",
    nameAr: "شركة سند القانونية",
    nameEn: "Sanad Legal",
    planKey: "professional",
    status: "active",
    seatsUsed: 8,
    seatsTotal: 12,
    daysUntilRenewal: 22,
    client: {
      id: "CL-033",
      nameAr: "مجموعة العمران",
      nameEn: "Al-Omran Group",
      maskedEmail: "o•••@example.com",
      downloadSharedDocuments: false,
      latestAuditAr: "إيقاف التنزيل مفعّل في هذا النطاق",
      latestAuditEn: "Downloads disabled for this scope",
    },
  },
];

export const MONTHS_AR = ["مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر"];
export const MONTHS_EN = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
export const WEEKS_AR = ["أ1", "أ2", "أ3", "أ4", "أ5", "أ6"];
export const WEEKS_EN = ["W1", "W2", "W3", "W4", "W5", "W6"];

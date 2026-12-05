import type React from "react";
import {
  ActivityIcon,
  BarChart3Icon,
  Building2Icon,
  CreditCardIcon,
  FileSpreadsheetIcon,
  HeadphonesIcon,
  HomeIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TagIcon,
  UsersIcon,
} from "lucide-react";

export type AdminTabId =
  | "overview"
  | "firms"
  | "plans"
  | "subscriptions"
  | "billing"
  | "permissions"
  | "members"
  | "analytics"
  | "tickets"
  | "audit"
  | "settings";

export interface AdminPageTabSpec {
  id: AdminTabId;
  navId: string;
  labelAr: string;
  labelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: React.ComponentType<{ className?: string }>;
  dedicatedHref?: string;
}

/**
 * Central registry for all Admin Console page tabs.
 * Add new admin page tabs here and plug their view panel into AdminConsoleWorkspace.
 */
export const ADMIN_PAGE_TABS: AdminPageTabSpec[] = [
  {
    id: "overview",
    navId: "admin-overview",
    labelAr: "الرئيسية",
    labelEn: "Overview",
    descriptionAr: "مؤشرات المنصة، الرسوم البيانية، وآخر المكاتب المسجلة.",
    descriptionEn: "Platform KPIs, growth trends, and recent firm registrations.",
    icon: HomeIcon,
  },
  {
    id: "firms",
    navId: "admin-firms",
    labelAr: "مكاتب المحاماة",
    labelEn: "Law Firms",
    descriptionAr: "استعراض المكاتب المسجلة، الباقات، وإدارة صلاحية العملاء.",
    descriptionEn: "Browse registered firms, active tiers, and client access rules.",
    icon: Building2Icon,
    dedicatedHref: "/admin/firms",
  },
  {
    id: "plans",
    navId: "admin-plans",
    labelAr: "الباقات والتسعير",
    labelEn: "Plans & Pricing",
    descriptionAr: "إدارة الأسعار المنشورة ومراجعة التعديلات قبل النشر العام.",
    descriptionEn: "Manage published pricing tiers and review draft updates.",
    icon: TagIcon,
    dedicatedHref: "/admin/plans",
  },
  {
    id: "subscriptions",
    navId: "admin-subscriptions",
    labelAr: "الاشتراكات والطلبات",
    labelEn: "Subscriptions",
    descriptionAr: "متابعة الاشتراكات النشطة، التجارب، وطلبات العروض المخصصة.",
    descriptionEn: "Track active subscriptions, trial expirations, and quote requests.",
    icon: FileSpreadsheetIcon,
  },
  {
    id: "billing",
    navId: "admin-billing",
    labelAr: "الفواتير والتحصيل",
    labelEn: "Billing & Revenue",
    descriptionAr: "ملخص الإيرادات الشهرية وسجل فواتير مكاتب المحاماة.",
    descriptionEn: "Monthly recurring revenue overview and firm invoice ledger.",
    icon: CreditCardIcon,
  },
  {
    id: "permissions",
    navId: "admin-permissions",
    labelAr: "صلاحيات المنصة",
    labelEn: "Permissions",
    descriptionAr: "ضبط صلاحيات فريق المنصة وفصل الوصول الحساس للمكاتب.",
    descriptionEn: "Control internal staff permissions and tenant isolation rules.",
    icon: ShieldCheckIcon,
    dedicatedHref: "/admin/permissions",
  },
  {
    id: "members",
    navId: "admin-members",
    labelAr: "أعضاء المنصة",
    labelEn: "Platform Team",
    descriptionAr: "إدارة أعضاء فريق المنصة والحسابات المحمية من الحذف.",
    descriptionEn: "Manage platform staff members and protected administrator accounts.",
    icon: UsersIcon,
    dedicatedHref: "/admin/members",
  },
  {
    id: "analytics",
    navId: "admin-analytics",
    labelAr: "التقارير والتحليلات",
    labelEn: "Analytics",
    descriptionAr: "تحليلات الترقية من التجربة، استهلاك المقاعد، ومؤشرات النمو.",
    descriptionEn: "Trial conversion funnels, seat utilization, and growth reports.",
    icon: BarChart3Icon,
  },
  {
    id: "tickets",
    navId: "admin-tickets",
    labelAr: "تذاكر الدعم",
    labelEn: "Support Queue",
    descriptionAr: "متابعة طلبات الدعم الفني وخدمة العملاء الواردة من المكاتب.",
    descriptionEn: "Review and resolve incoming support tickets from law firms.",
    icon: HeadphonesIcon,
  },
  {
    id: "audit",
    navId: "admin-audit",
    labelAr: "سجل النشاط والرقابة",
    labelEn: "Audit Log",
    descriptionAr: "سجل تاريخي لتعديلات الأسعار، الصلاحيات، وحالة المكاتب.",
    descriptionEn: "Chronological log of pricing updates, permissions, and tenant actions.",
    icon: ActivityIcon,
  },
  {
    id: "settings",
    navId: "admin-settings",
    labelAr: "إعدادات المنصة",
    labelEn: "Platform Settings",
    descriptionAr: "إعدادات التجربة المجانية، الإشعارات، وضوابط الأمان العامة.",
    descriptionEn: "Configure trial duration, alert policies, and security defaults.",
    icon: SettingsIcon,
  },
];

export function isValidAdminTab(tab: string | null): tab is AdminTabId {
  return ADMIN_PAGE_TABS.some((item) => item.id === tab);
}

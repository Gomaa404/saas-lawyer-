import { z } from "zod";

export type Locale = "ar" | "en";

const msg = (locale: Locale, ar: string, en: string) =>
  locale === "ar" ? ar : en;

export function createSignInSchema(locale: Locale) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, msg(locale, "البريد الإلكتروني مطلوب", "Email address is required"))
      .email(
        msg(
          locale,
          "أدخل بريدًا إلكترونيًا صحيحًا (مثال: name@example.com)",
          "Enter a valid email address (e.g. name@example.com)"
        )
      ),
    password: z
      .string()
      .min(1, msg(locale, "كلمة المرور مطلوبة", "Password is required"))
      .min(
        8,
        msg(
          locale,
          "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
          "Password must be at least 8 characters"
        )
      ),
  });
}

export function createRecoverySchema(locale: Locale) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, msg(locale, "البريد الإلكتروني مطلوب", "Email address is required"))
      .email(
        msg(
          locale,
          "أدخل بريدًا إلكترونيًا صحيحًا",
          "Enter a valid email address"
        )
      ),
  });
}

export function createAccountSetupSchema(locale: Locale) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, msg(locale, "الاسم يجب أن لا يقل عن حرفين", "Name must be at least 2 characters"))
      .max(80, msg(locale, "الاسم طويل جدًا", "Name is too long")),
    workEmail: z
      .string()
      .trim()
      .min(1, msg(locale, "البريد المهني مطلوب", "Work email is required"))
      .email(
        msg(
          locale,
          "أدخل بريدًا مهنيًا صحيحًا",
          "Enter a valid work email address"
        )
      ),
  });
}

export const TEAM_SIZE_OPTIONS = ["1", "2–12", "13–25", "25+"] as const;

export function createFirmSchema(locale: Locale) {
  return z.object({
    firmName: z
      .string()
      .trim()
      .min(
        3,
        msg(
          locale,
          "اسم المكتب يجب أن يكون 3 أحرف على الأقل",
          "Firm name must be at least 3 characters"
        )
      )
      .max(100, msg(locale, "اسم المكتب طويل جدًا", "Firm name is too long")),
    city: z
      .string()
      .trim()
      .min(
        2,
        msg(
          locale,
          "مدينة المكتب مطلوبة (حرفان على الأقل)",
          "City is required (at least 2 characters)"
        )
      )
      .max(60, msg(locale, "اسم المدينة طويل جدًا", "City name is too long")),
    teamSize: z.enum(TEAM_SIZE_OPTIONS, {
      message: msg(locale, "اختر حجم الفريق", "Select a team size"),
    }),
  });
}

export const SEAT_RANGE_OPTIONS = ["10–25", "25+", "50+", "100+"] as const;

export function createCustomQuoteSchema(locale: Locale) {
  return z.object({
    firmName: z
      .string()
      .trim()
      .min(
        3,
        msg(
          locale,
          "اسم المكتب يجب أن يكون 3 أحرف على الأقل",
          "Firm name must be at least 3 characters"
        )
      )
      .max(100, msg(locale, "اسم المكتب طويل جدًا", "Firm name is too long")),
    contactEmail: z
      .string()
      .trim()
      .min(1, msg(locale, "البريد الإلكتروني للتواصل مطلوب", "Contact email is required"))
      .email(msg(locale, "أدخل بريدًا إلكترونيًا صحيحًا", "Enter a valid contact email")),
    expectedSeats: z.enum(SEAT_RANGE_OPTIONS, {
      message: msg(locale, "اختر عدد المقاعد المتوقعة", "Select expected seats"),
    }),
    firmNeeds: z
      .string()
      .trim()
      .min(
        10,
        msg(
          locale,
          "وضح احتياج المكتب (10 أحرف على الأقل)",
          "Describe your firm's needs (at least 10 characters)"
        )
      )
      .max(
        500,
        msg(
          locale,
          "الوصف يجب ألا يتجاوز 500 حرف",
          "Description must not exceed 500 characters"
        )
      ),
  });
}

export function createEditPriceSchema(locale: Locale) {
  return z.object({
    planId: z.enum(["essential", "professional"]),
    proposedPrice: z.coerce
      .number({
        message: msg(locale, "أدخل رقمًا صحيحًا للسعر", "Enter a valid numeric price"),
      })
      .int(msg(locale, "السعر يجب أن يكون عددًا صحيحًا بالريال", "Price must be a whole SAR amount"))
      .min(
        49,
        msg(
          locale,
          "السعر المقترح يجب ألا يقل عن 49 ر.س",
          "Proposed price must be at least SAR 49"
        )
      )
      .max(
        9999,
        msg(
          locale,
          "السعر المقترح يجب ألا يتجاوز 9999 ر.س",
          "Proposed price must not exceed SAR 9,999"
        )
      ),
  });
}

export function createChangePasswordSchema(locale: Locale) {
  return z
    .object({
      currentPassword: z
        .string()
        .min(
          1,
          msg(
            locale,
            "كلمة المرور الحالية مطلوبة",
            "Current password is required"
          )
        )
        .min(
          8,
          msg(
            locale,
            "كلمة المرور الحالية 8 أحرف على الأقل",
            "Current password must be at least 8 characters"
          )
        ),
      newPassword: z
        .string()
        .min(
          8,
          msg(
            locale,
            "كلمة المرور الجديدة 8 أحرف على الأقل",
            "New password must be at least 8 characters"
          )
        )
        .regex(
          /(?=.*[A-Za-z])(?=.*\d)/,
          msg(
            locale,
            "يجب أن تحتوي كلمة المرور الجديدة على حرف ورقم واحد على الأقل",
            "New password must include at least one letter and one number"
          )
        ),
      confirmPassword: z
        .string()
        .min(
          1,
          msg(
            locale,
            "تأكيد كلمة المرور الجديدة مطلوب",
            "Confirming your new password is required"
          )
        ),
    })
    .refine((data) => data.newPassword !== data.currentPassword, {
      path: ["newPassword"],
      message: msg(
        locale,
        "كلمة المرور الجديدة يجب أن تختلف عن الحالية",
        "New password must differ from current password"
      ),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      path: ["confirmPassword"],
      message: msg(
        locale,
        "كلمتا المرور غير متطابقتين",
        "Passwords do not match"
      ),
    });
}

export const MATTER_CATEGORY_OPTIONS = [
  "commercial",
  "labor",
  "real_estate",
  "administrative",
  "corporate",
] as const;

export const MATTER_PRIORITY_OPTIONS = ["urgent", "normal", "low"] as const;

export function createMatterSchema(locale: Locale) {
  return z.object({
    titleAr: z
      .string()
      .trim()
      .min(
        3,
        msg(
          locale,
          "عنوان القضية يجب أن يكون 3 أحرف على الأقل",
          "Matter title must be at least 3 characters"
        )
      )
      .max(120, msg(locale, "عنوان القضية طويل جدًا", "Matter title is too long")),
    clientNameAr: z
      .string()
      .trim()
      .min(
        2,
        msg(
          locale,
          "اسم الموكل مطلوب (حرفان على الأقل)",
          "Client name is required (min 2 chars)"
        )
      ),
    lawyerNameAr: z
      .string()
      .trim()
      .min(
        2,
        msg(
          locale,
          "اختر المحامي المسؤول عن القضية",
          "Assigned lawyer is required"
        )
      ),
    courtAr: z
      .string()
      .trim()
      .min(
        2,
        msg(
          locale,
          "المحكمة أو الجهة مطلوبة",
          "Court or authority is required"
        )
      ),
    category: z.enum(MATTER_CATEGORY_OPTIONS, {
      message: msg(locale, "اختر تصنيف القضية", "Select matter category"),
    }),
    priority: z.enum(MATTER_PRIORITY_OPTIONS, {
      message: msg(locale, "اختر أولوية القضية", "Select priority"),
    }),
    status: z.enum(["in_progress", "scheduled", "closed"], {
      message: msg(locale, "اختر حالة القضية", "Select matter status"),
    }),
    nextHearingDate: z.string().trim().optional(),
    notesAr: z.string().trim().max(400).optional(),
  });
}

export function createBrandingSchema(locale: Locale) {
  return z.object({
    accent: z.enum(["teal", "indigo"], {
      message: msg(locale, "اختر هوية المكتب", "Select firm identity"),
    }),
    displayName: z
      .string()
      .trim()
      .min(3, msg(locale, "اسم العرض يجب أن يكون 3 أحرف على الأقل", "Display name must be at least 3 characters"))
      .max(80, msg(locale, "الاسم طويل جدًا", "Display name is too long")),
  });
}

export function createHearingSchema(locale: Locale) {
  return z.object({
    matterId: z
      .string()
      .trim()
      .min(1, msg(locale, "اختر القضية المرتبطة بالجلسة", "Select the linked matter")),
    titleAr: z
      .string()
      .trim()
      .min(3, msg(locale, "عنوان الجلسة يجب أن يكون 3 أحرف على الأقل", "Hearing title must be at least 3 characters")),
    dateTime: z
      .string()
      .trim()
      .min(3, msg(locale, "أدخل موعد الجلسة (مثال: 30 Oct · 11:00)", "Enter hearing date & time")),
    courtAr: z
      .string()
      .trim()
      .min(2, msg(locale, "اسم المحكمة مطلوب", "Court name is required")),
    status: z.enum(["confirmed", "awaiting_confirmation"]),
  });
}

export function createDocumentSchema(locale: Locale) {
  return z.object({
    matterId: z
      .string()
      .trim()
      .min(1, msg(locale, "اختر القضية المرتبطة بالمستند", "Select the linked matter")),
    titleAr: z
      .string()
      .trim()
      .min(3, msg(locale, "اسم المستند يجب أن يكون 3 أحرف على الأقل", "Document title must be at least 3 characters")),
    meta: z
      .string()
      .trim()
      .min(3, msg(locale, "أدخل نوع وحجم الملف (مثال: PDF · 1.2 MB)", "Enter file type and size")),
    status: z.enum(["in_review", "shared"]),
  });
}

export function createInvoiceSchema(locale: Locale) {
  return z.object({
    clientId: z
      .string()
      .trim()
      .min(
        1,
        msg(locale, "اختر الموكل المرتبط بالفاتورة", "Select the invoice client")
      ),
    matterId: z
      .string()
      .trim()
      .min(
        1,
        msg(locale, "اختر القضية المرتبطة بالفاتورة", "Select the linked matter")
      ),
    amount: z.coerce
      .number({
        message: msg(locale, "أدخل مبلغ الفاتورة كرقم صحيح", "Enter a valid invoice amount"),
      })
      .int(msg(locale, "المبلغ يجب أن يكون عددًا صحيحًا بالريال", "Amount must be a whole SAR value"))
      .min(
        100,
        msg(locale, "الحد الأدنى لقيمة الفاتورة 100 ر.س", "Minimum invoice amount is SAR 100")
      )
      .max(
        1000000,
        msg(locale, "قيمة الفاتورة كبيرة جدًا", "Invoice amount is too large")
      ),
  });
}

export function createClientSchema(locale: Locale) {
  return z.object({
    nameAr: z
      .string()
      .trim()
      .min(2, msg(locale, "اسم الموكل يجب أن لا يقل عن حرفين", "Client name must be at least 2 characters")),
    kind: z.enum(["company", "individual"], {
      message: msg(locale, "اختر نوع الموكل", "Select client type"),
    }),
    status: z.enum(["active", "inactive"]),
  });
}

export function createLawyerSchema(locale: Locale) {
  return z.object({
    nameAr: z
      .string()
      .trim()
      .min(2, msg(locale, "اسم المحامي يجب أن لا يقل عن حرفين", "Lawyer name must be at least 2 characters")),
    roleTitleAr: z
      .string()
      .trim()
      .min(2, msg(locale, "المسمى الوظيفي مطلوب", "Role title is required")),
    badgeAr: z
      .string()
      .trim()
      .min(2, msg(locale, "الصفة المهنية مطلوبة", "Badge / rank is required")),
    mattersCount: z.coerce
      .number({
        message: msg(locale, "أدخل عدد القضايا كرقم صحيح", "Enter a valid number of matters"),
      })
      .int()
      .min(0, msg(locale, "عدد القضايا لا يمكن أن يكون سالبًا", "Matters count cannot be negative"))
      .max(999),
    nextHearingAr: z.string().trim().optional(),
    status: z.enum(["active", "inactive"]),
  });
}

export function createStaffSchema(locale: Locale) {
  return z.object({
    nameAr: z
      .string()
      .trim()
      .min(2, msg(locale, "اسم الموظف يجب أن لا يقل عن حرفين", "Staff name must be at least 2 characters")),
    departmentAr: z
      .string()
      .trim()
      .min(2, msg(locale, "القسم أو التخصص مطلوب", "Department or role is required")),
    status: z.enum(["active", "invite_pending", "inactive"]),
  });
}

/* ==========================================================================
   Support tickets
   ========================================================================== */

export const TICKET_CATEGORY_OPTIONS = [
  "technical",
  "billing",
  "onboarding",
  "account",
  "matters",
  "other",
] as const;

export const TICKET_PRIORITY_OPTIONS = ["urgent", "high", "normal", "low"] as const;

export const TICKET_STATUS_OPTIONS = [
  "open",
  "in_progress",
  "resolved",
  "closed",
] as const;

export type TicketCategoryValue = (typeof TICKET_CATEGORY_OPTIONS)[number];
export type TicketPriorityValue = (typeof TICKET_PRIORITY_OPTIONS)[number];
export type TicketStatusValue = (typeof TICKET_STATUS_OPTIONS)[number];

/**
 * Accepts Saudi mobile numbers written as 05XXXXXXXX, 5XXXXXXXX,
 * +9665XXXXXXXX or 009665XXXXXXXX. Empty values are allowed because most
 * firm forms treat the phone as optional.
 */
export function isValidSaudiPhone(value: string): boolean {
  const normalized = value.replace(/[\s-]/g, "");
  return /^(?:(?:\+?966)|0)?5\d{8}$/.test(normalized);
}

export function createTicketSchema(locale: Locale) {
  return z.object({
    subject: z
      .string()
      .trim()
      .min(
        5,
        msg(
          locale,
          "عنوان التذكرة يجب أن يكون 5 أحرف على الأقل",
          "Ticket subject must be at least 5 characters"
        )
      )
      .max(
        120,
        msg(locale, "عنوان التذكرة يجب ألا يتجاوز 120 حرفًا", "Ticket subject must not exceed 120 characters")
      ),
    description: z
      .string()
      .trim()
      .min(
        20,
        msg(
          locale,
          "اشرح المشكلة بتفاصيل كافية (20 حرفًا على الأقل)",
          "Describe the issue in enough detail (at least 20 characters)"
        )
      )
      .max(
        2000,
        msg(locale, "الوصف طويل جدًا (2000 حرف كحد أقصى)", "Description is too long (max 2000 characters)")
      ),
    category: z.enum(TICKET_CATEGORY_OPTIONS, {
      message: msg(locale, "اختر تصنيف التذكرة", "Select a ticket category"),
    }),
    priority: z.enum(TICKET_PRIORITY_OPTIONS, {
      message: msg(locale, "اختر أولوية التذكرة", "Select ticket priority"),
    }),
  });
}

export function createPublicTicketSchema(locale: Locale) {
  return createTicketSchema(locale).extend({
    fullName: z
      .string()
      .trim()
      .min(
        2,
        msg(locale, "الاسم الكامل مطلوب (حرفان على الأقل)", "Full name is required (min 2 characters)")
      )
      .max(80, msg(locale, "الاسم طويل جدًا", "Name is too long")),
    email: z
      .string()
      .trim()
      .min(1, msg(locale, "البريد الإلكتروني مطلوب", "Email address is required"))
      .email(msg(locale, "أدخل بريدًا إلكترونيًا صحيحًا", "Enter a valid email address")),
    firmName: z
      .string()
      .trim()
      .min(2, msg(locale, "اسم المكتب أو الجهة مطلوب", "Firm or organization name is required"))
      .max(120, msg(locale, "اسم المكتب طويل جدًا", "Firm name is too long")),
    phone: z
      .string()
      .trim()
      .max(20, msg(locale, "رقم الجوال طويل جدًا", "Phone number is too long"))
      .refine((value) => !value || isValidSaudiPhone(value), {
        message: msg(
          locale,
          "أدخل رقم جوال سعودي صحيح (مثال: 05XXXXXXXX)",
          "Enter a valid Saudi mobile number (e.g. 05XXXXXXXX)"
        ),
      })
      .optional()
      .or(z.literal("")),
  });
}

export function createTicketReplySchema(locale: Locale) {
  return z.object({
    body: z
      .string()
      .trim()
      .min(
        2,
        msg(locale, "اكتب نص الرد قبل الإرسال", "Write a reply before sending")
      )
      .max(
        1500,
        msg(locale, "الرد طويل جدًا (1500 حرف كحد أقصى)", "Reply is too long (max 1500 characters)")
      ),
  });
}

/* ==========================================================================
   Subscriptions
   ========================================================================== */

export const SUBSCRIPTION_CYCLE_OPTIONS = ["monthly", "annual"] as const;

export function createRenewSubscriptionSchema(locale: Locale) {
  return z.object({
    cycle: z.enum(SUBSCRIPTION_CYCLE_OPTIONS, {
      message: msg(locale, "اختر دورة الفوترة", "Select a billing cycle"),
    }),
    seats: z.coerce
      .number({
        message: msg(locale, "أدخل عدد المقاعد كرقم صحيح", "Enter a valid seat count"),
      })
      .int(msg(locale, "عدد المقاعد يجب أن يكون عددًا صحيحًا", "Seats must be a whole number"))
      .min(1, msg(locale, "عدد المقاعد يجب أن يكون 1 على الأقل", "At least 1 seat is required"))
      .max(500, msg(locale, "عدد المقاعد كبير جدًا", "Seat count is too large")),
    note: z
      .string()
      .trim()
      .max(300, msg(locale, "الملاحظة طويلة جدًا", "Note is too long"))
      .optional(),
  });
}

export function createUpgradeSubscriptionSchema(locale: Locale) {
  return z.object({
    planKey: z.enum(["essential", "professional"], {
      message: msg(locale, "اختر الباقة الجديدة", "Select the new plan"),
    }),
    cycle: z.enum(SUBSCRIPTION_CYCLE_OPTIONS, {
      message: msg(locale, "اختر دورة الفوترة", "Select a billing cycle"),
    }),
    seats: z.coerce
      .number({
        message: msg(locale, "أدخل عدد المقاعد كرقم صحيح", "Enter a valid seat count"),
      })
      .int(msg(locale, "عدد المقاعد يجب أن يكون عددًا صحيحًا", "Seats must be a whole number"))
      .min(1, msg(locale, "عدد المقاعد يجب أن يكون 1 على الأقل", "At least 1 seat is required"))
      .max(500, msg(locale, "عدد المقاعد كبير جدًا", "Seat count is too large")),
  });
}

export function createCancelSubscriptionSchema(locale: Locale) {
  return z.object({
    reason: z
      .string()
      .trim()
      .min(
        10,
        msg(
          locale,
          "وضح سبب الإلغاء (10 أحرف على الأقل)",
          "Tell us why you are cancelling (at least 10 characters)"
        )
      )
      .max(
        500,
        msg(locale, "السبب طويل جدًا (500 حرف كحد أقصى)", "Reason is too long (max 500 characters)")
      ),
  });
}

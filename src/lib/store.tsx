"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  AdminFirmRecord,
  ClientDirectoryRecord,
  DocumentRecord,
  HearingRecord,
  INITIAL_ADMIN_FIRMS,
  INITIAL_CLIENTS,
  INITIAL_DOCUMENTS,
  INITIAL_FIRM_MEMBERS,
  INITIAL_HEARINGS,
  INITIAL_LAWYERS,
  INITIAL_MATTERS,
  INITIAL_PLATFORM_MEMBERS,
  INITIAL_STAFF,
  INITIAL_TICKETS,
  LawyerRecord,
  MatterRecord,
  MemberRecord,
  StaffRecord,
  TicketCategory,
  TicketMessageRecord,
  TicketPriority,
  TicketRecord,
  TicketStatus,
} from "./demo-data";
import { Locale } from "./schemas";
import {
  addSubscriptionCycle,
  daysUntilDate,
  TICKET_STATUS_LABELS,
} from "./tickets";

export type UserRole = "firm" | "admin" | "lawyer";
export type FirmPlanKey = "free" | "essential" | "professional" | "custom";
export type FirmAccent = "teal" | "indigo";

export interface AppState {
  locale: Locale;
  sidebarOpen: boolean;
  activeRole: UserRole;
  signedInEmail: string;
  ownerName: string;
  firmProfile: {
    id: string;
    nameAr: string;
    nameEn: string;
    city: string;
    teamSize: string;
    accent: FirmAccent;
    customLogoName: string | null;
    customLogoDataUrl: string | null;
    plan: FirmPlanKey;
    customQuoteStatus: "none" | "submitted";
    customQuoteSeats?: string;
    customQuoteNeeds?: string;
  };
  publishedPrices: {
    essential: number;
    professional: number;
  };
  draftPriceEdit: {
    planId: "essential" | "professional";
    proposedPrice: number;
  };
  firmPermissions: {
    clientDownloadDefault: boolean;
    staffUpdateHearings: boolean;
  };
  platformPermissions: {
    supportViewReports: boolean;
  };
  matters: MatterRecord[];
  hearings: HearingRecord[];
  documents: DocumentRecord[];
  clients: typeof INITIAL_CLIENTS;
  lawyers: typeof INITIAL_LAWYERS;
  staff: typeof INITIAL_STAFF;
  firmMembers: MemberRecord[];
  platformMembers: MemberRecord[];
  adminFirms: AdminFirmRecord[];
  tickets: TicketRecord[];
  selectedAdminFirmId: string;
  activeLawyerId: string;
}

export interface CreateTicketInput {
  firmId?: string;
  firmNameAr: string;
  firmNameEn: string;
  requesterName: string;
  requesterEmail: string;
  requesterPhone?: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
}

export interface CreateTicketReplyInput {
  authorRole: "firm" | "admin";
  authorNameAr: string;
  authorNameEn: string;
  bodyAr: string;
  bodyEn: string;
}

const DEFAULT_STATE: AppState = {
  locale: "ar",
  sidebarOpen: true,
  activeRole: "firm",
  signedInEmail: "owner@example.com",
  ownerName: "سارة الرشيد",
  firmProfile: {
    id: "FIR-0104",
    nameAr: "مكتب الرشيد للمحاماة",
    nameEn: "Al-Rashid Law Firm",
    city: "الرياض",
    teamSize: "2–12",
    accent: "teal",
    customLogoName: null,
    customLogoDataUrl: null,
    plan: "professional",
    customQuoteStatus: "none",
  },
  publishedPrices: {
    essential: 149,
    professional: 329,
  },
  draftPriceEdit: {
    planId: "professional",
    proposedPrice: 379,
  },
  firmPermissions: {
    clientDownloadDefault: true,
    staffUpdateHearings: false,
  },
  platformPermissions: {
    supportViewReports: false,
  },
  matters: INITIAL_MATTERS,
  hearings: INITIAL_HEARINGS,
  documents: INITIAL_DOCUMENTS,
  clients: INITIAL_CLIENTS,
  lawyers: INITIAL_LAWYERS,
  staff: INITIAL_STAFF,
  firmMembers: INITIAL_FIRM_MEMBERS,
  platformMembers: INITIAL_PLATFORM_MEMBERS,
  adminFirms: INITIAL_ADMIN_FIRMS,
  tickets: INITIAL_TICKETS,
  selectedAdminFirmId: "FIR-0104",
  activeLawyerId: "L-006",
};

function nextTicketId(tickets: TicketRecord[]): string {
  const max = tickets.reduce((highest, ticket) => {
    const numeric = Number.parseInt(ticket.id.replace(/\D/g, ""), 10);
    return Number.isFinite(numeric) ? Math.max(highest, numeric) : highest;
  }, 4000);
  return `TK-${max + 1}`;
}

function systemTicketMessage(
  ticket: TicketRecord,
  bodyAr: string,
  bodyEn: string
): TicketMessageRecord {
  return {
    id: `MSG-${ticket.id}-${Date.now()}`,
    authorNameAr: "النظام",
    authorNameEn: "System",
    authorRole: "system",
    bodyAr,
    bodyEn,
    createdAt: new Date().toISOString(),
  };
}

const LEGACY_THREE_SEED_IDS = {
  hearings: new Set(["H-103", "H-104", "H-105"]),
  documents: new Set(["D-062", "D-058", "D-052"]),
  clients: new Set(["CL-014", "CL-015", "CL-016"]),
  staff: new Set(["ST-011", "ST-010", "ST-009"]),
};

function hasUntouchedLegacySeed<T extends { id: string }>(
  items: T[] | undefined,
  legacyIds: Set<string>
): boolean {
  return (
    Array.isArray(items) &&
    items.length === legacyIds.size &&
    items.every((item) => legacyIds.has(item.id))
  );
}

const STORAGE_KEY = "jam3tak_v03_state";

interface StoreContextValue {
  state: AppState;
  hydrated: boolean;
  toggleSidebarOpen: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
  setRole: (role: UserRole, email?: string) => void;
  updateOnboardingAccount: (name: string, email: string) => void;
  updateOnboardingFirm: (firmName: string, city: string, teamSize: string) => void;
  activatePlan: (plan: FirmPlanKey) => void;
  submitCustomQuote: (seats: string, needs: string) => void;
  saveFirmBranding: (accent: FirmAccent, displayName: string, logoName?: string | null, logoDataUrl?: string | null) => void;
  toggleFirmPermission: (key: "clientDownloadDefault" | "staffUpdateHearings") => void;
  togglePlatformPermission: () => void;
  setDraftPrice: (planId: "essential" | "professional", price: number) => void;
  publishDraftPrice: () => void;
  selectAdminFirm: (firmId: string) => void;
  updateFirmClientDownload: (firmId: string, allowed: boolean) => void;
  recordClientResetRequest: (firmId: string) => void;
  removeMember: (scope: "firm" | "platform", memberId: string) => { ok: boolean; error?: string };
  moveMatterToTrash: (matterId: string) => void;
  restoreMatterFromTrash: (matterId: string) => void;
  addMatter: (matter: MatterRecord) => void;
  updateMatter: (matterId: string, patch: Partial<MatterRecord>) => void;
  deleteMatterPermanently: (matterId: string) => void;
  confirmHearing: (hearingId: string) => void;
  toggleHearingStatus: (hearingId: string) => void;
  addHearing: (hearing: HearingRecord) => void;
  updateHearing: (hearingId: string, patch: Partial<HearingRecord>) => void;
  deleteHearing: (hearingId: string) => void;
  addDocument: (document: DocumentRecord) => void;
  updateDocument: (documentId: string, patch: Partial<DocumentRecord>) => void;
  deleteDocument: (documentId: string) => void;
  toggleDocumentStatus: (documentId: string) => void;
  addClient: (client: ClientDirectoryRecord) => void;
  updateClient: (clientId: string, patch: Partial<ClientDirectoryRecord>) => void;
  deleteClient: (clientId: string) => void;
  toggleClientActive: (clientId: string) => void;
  addLawyer: (lawyer: LawyerRecord) => void;
  updateLawyer: (lawyerId: string, patch: Partial<LawyerRecord>) => void;
  deleteLawyer: (lawyerId: string) => void;
  toggleLawyerActive: (lawyerId: string) => void;
  addStaff: (staff: StaffRecord) => void;
  updateStaff: (staffId: string, patch: Partial<StaffRecord>) => void;
  deleteStaff: (staffId: string) => void;
  toggleStaffActive: (staffId: string) => void;
  setActiveLawyerId: (lawyerId: string) => void;
  createTicket: (input: CreateTicketInput) => TicketRecord;
  assignTicket: (ticketId: string, assigneeId: string | null) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  replyToTicket: (ticketId: string, input: CreateTicketReplyInput) => void;
  renewSubscription: (
    firmId: string,
    cycle: "monthly" | "annual",
    seats: number
  ) => void;
  changeSubscriptionPlan: (
    firmId: string,
    planKey: "essential" | "professional",
    cycle: "monthly" | "annual",
    seats: number
  ) => void;
  cancelSubscription: (firmId: string, reason: string) => void;
  resetDemoState: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<AppState> & {
            activeRole?: string;
            clients?: Array<{ status?: string } & ClientDirectoryRecord>;
          };
          const normalizedRole: UserRole =
            parsed.activeRole === "admin"
              ? "admin"
              : parsed.activeRole === "lawyer"
              ? "lawyer"
              : "firm";
          const normalizedClients = Array.isArray(parsed.clients)
            ? parsed.clients.map((c) => ({
                ...c,
                status:
                  c.status === "inactive" ? ("inactive" as const) : ("active" as const),
              }))
            : undefined;
          const normalizedAdminFirms = Array.isArray(parsed.adminFirms)
            ? parsed.adminFirms.map((firm, index) => {
                const fallback =
                  INITIAL_ADMIN_FIRMS.find((item) => item.id === firm.id) ??
                  INITIAL_ADMIN_FIRMS[index % INITIAL_ADMIN_FIRMS.length];
                return {
                  ...fallback,
                  ...firm,
                  billingCycle: firm.billingCycle ?? fallback.billingCycle,
                  subscriptionStartDate:
                    firm.subscriptionStartDate ?? fallback.subscriptionStartDate,
                  subscriptionEndDate:
                    firm.subscriptionEndDate ?? fallback.subscriptionEndDate,
                  subscriptionStatus:
                    firm.subscriptionStatus ?? fallback.subscriptionStatus,
                };
              })
            : undefined;
          setState((prev) => ({
            ...prev,
            ...parsed,
            activeRole: normalizedRole,
            ...(normalizedClients ? { clients: normalizedClients } : {}),
            ...(normalizedAdminFirms ? { adminFirms: normalizedAdminFirms } : {}),
            ...(Array.isArray(parsed.tickets) ? { tickets: parsed.tickets } : {}),
            ...(hasUntouchedLegacySeed(parsed.hearings, LEGACY_THREE_SEED_IDS.hearings)
              ? { hearings: INITIAL_HEARINGS }
              : {}),
            ...(hasUntouchedLegacySeed(parsed.documents, LEGACY_THREE_SEED_IDS.documents)
              ? { documents: INITIAL_DOCUMENTS }
              : {}),
            ...(hasUntouchedLegacySeed(parsed.clients, LEGACY_THREE_SEED_IDS.clients)
              ? { clients: INITIAL_CLIENTS }
              : {}),
            ...(hasUntouchedLegacySeed(parsed.staff, LEGACY_THREE_SEED_IDS.staff)
              ? { staff: INITIAL_STAFF }
              : {}),
          }));
        }
      } catch {
        // Ignore storage read errors
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  // Keep <html lang> and <html dir> synchronized with active locale
  useEffect(() => {
    const html = document.documentElement;
    html.lang = state.locale;
    html.dir = state.locale === "ar" ? "rtl" : "ltr";
  }, [state.locale]);

  const toggleSidebarOpen = useCallback(() => {
    setState((prev) => ({
      ...prev,
      sidebarOpen: !prev.sidebarOpen,
    }));
  }, []);

  const setSidebarOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, sidebarOpen: open }));
  }, []);

  const toggleLocale = useCallback(() => {
    setState((prev) => ({
      ...prev,
      locale: prev.locale === "ar" ? "en" : "ar",
    }));
  }, []);

  const setLocale = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  }, []);

  const setRole = useCallback((role: UserRole, email?: string) => {
    setState((prev) => ({
      ...prev,
      activeRole: role,
      signedInEmail: email ?? prev.signedInEmail,
    }));
  }, []);

  const updateOnboardingAccount = useCallback((name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      ownerName: name,
      signedInEmail: email,
    }));
  }, []);

  const updateOnboardingFirm = useCallback((firmName: string, city: string, teamSize: string) => {
    setState((prev) => ({
      ...prev,
      firmProfile: {
        ...prev.firmProfile,
        nameAr: firmName,
        nameEn: firmName,
        city,
        teamSize,
      },
    }));
  }, []);

  const activatePlan = useCallback((plan: FirmPlanKey) => {
    setState((prev) => ({
      ...prev,
      firmProfile: {
        ...prev.firmProfile,
        plan,
      },
    }));
  }, []);

  const submitCustomQuote = useCallback((seats: string, needs: string) => {
    setState((prev) => ({
      ...prev,
      firmProfile: {
        ...prev.firmProfile,
        customQuoteStatus: "submitted",
        customQuoteSeats: seats,
        customQuoteNeeds: needs,
      },
    }));
  }, []);

  const saveFirmBranding = useCallback(
    (accent: FirmAccent, displayName: string, logoName?: string | null, logoDataUrl?: string | null) => {
      setState((prev) => ({
        ...prev,
        firmProfile: {
          ...prev.firmProfile,
          accent,
          nameAr: prev.locale === "ar" ? displayName : prev.firmProfile.nameAr,
          nameEn: prev.locale === "en" ? displayName : prev.firmProfile.nameEn,
          customLogoName: logoName !== undefined ? logoName : prev.firmProfile.customLogoName,
          customLogoDataUrl: logoDataUrl !== undefined ? logoDataUrl : prev.firmProfile.customLogoDataUrl,
        },
      }));
    },
    []
  );

  const toggleFirmPermission = useCallback(
    (key: "clientDownloadDefault" | "staffUpdateHearings") => {
      setState((prev) => ({
        ...prev,
        firmPermissions: {
          ...prev.firmPermissions,
          [key]: !prev.firmPermissions[key],
        },
      }));
    },
    []
  );

  const togglePlatformPermission = useCallback(() => {
    setState((prev) => ({
      ...prev,
      platformPermissions: {
        supportViewReports: !prev.platformPermissions.supportViewReports,
      },
    }));
  }, []);

  const setDraftPrice = useCallback((planId: "essential" | "professional", price: number) => {
    setState((prev) => ({
      ...prev,
      draftPriceEdit: { planId, proposedPrice: price },
    }));
  }, []);

  const publishDraftPrice = useCallback(() => {
    setState((prev) => ({
      ...prev,
      publishedPrices: {
        ...prev.publishedPrices,
        [prev.draftPriceEdit.planId]: prev.draftPriceEdit.proposedPrice,
      },
    }));
  }, []);

  const selectAdminFirm = useCallback((firmId: string) => {
    setState((prev) => ({ ...prev, selectedAdminFirmId: firmId }));
  }, []);

  const updateFirmClientDownload = useCallback((firmId: string, allowed: boolean) => {
    setState((prev) => ({
      ...prev,
      adminFirms: prev.adminFirms.map((f) =>
        f.id === firmId
          ? {
              ...f,
              client: {
                ...f.client,
                downloadSharedDocuments: allowed,
                latestAuditAr: allowed
                  ? "تم السماح بتنزيل المستندات المشتركة"
                  : "تم إيقاف تنزيل المستندات المشتركة",
                latestAuditEn: allowed
                  ? "Shared document downloads allowed"
                  : "Shared document downloads blocked",
              },
            }
          : f
      ),
    }));
  }, []);

  const recordClientResetRequest = useCallback((firmId: string) => {
    setState((prev) => ({
      ...prev,
      adminFirms: prev.adminFirms.map((f) =>
        f.id === firmId
          ? {
              ...f,
              client: {
                ...f.client,
                latestAuditAr: "تم تسجيل طلب إعادة تعيين كلمة المرور",
                latestAuditEn: "Password reset request recorded",
              },
            }
          : f
      ),
    }));
  }, []);

  const removeMember = useCallback(
    (scope: "firm" | "platform", memberId: string) => {
      const list = scope === "firm" ? state.firmMembers : state.platformMembers;
      const target = list.find((m) => m.id === memberId);
      if (!target) return { ok: false, error: "Member not found" };
      if (target.protectionReason !== "eligible") {
        return {
          ok: false,
          error:
            state.locale === "ar"
              ? "هذا الحساب محمي ولا يمكن إزالته"
              : "This account is protected and cannot be removed",
        };
      }
      setState((prev) => ({
        ...prev,
        firmMembers:
          scope === "firm"
            ? prev.firmMembers.filter((m) => m.id !== memberId)
            : prev.firmMembers,
        platformMembers:
          scope === "platform"
            ? prev.platformMembers.filter((m) => m.id !== memberId)
            : prev.platformMembers,
      }));
      return { ok: true };
    },
    [state.firmMembers, state.platformMembers, state.locale]
  );

  const moveMatterToTrash = useCallback((matterId: string) => {
    setState((prev) => ({
      ...prev,
      matters: prev.matters.map((m) =>
        m.id === matterId ? { ...m, trashed: true } : m
      ),
    }));
  }, []);

  const restoreMatterFromTrash = useCallback((matterId: string) => {
    setState((prev) => ({
      ...prev,
      matters: prev.matters.map((m) =>
        m.id === matterId ? { ...m, trashed: false } : m
      ),
    }));
  }, []);

  const addMatter = useCallback((matter: MatterRecord) => {
    setState((prev) => ({
      ...prev,
      matters: [matter, ...prev.matters],
    }));
  }, []);

  const updateMatter = useCallback(
    (matterId: string, patch: Partial<MatterRecord>) => {
      setState((prev) => ({
        ...prev,
        matters: prev.matters.map((m) =>
          m.id === matterId ? { ...m, ...patch } : m
        ),
      }));
    },
    []
  );

  const deleteMatterPermanently = useCallback((matterId: string) => {
    setState((prev) => ({
      ...prev,
      matters: prev.matters.filter((m) => m.id !== matterId),
    }));
  }, []);

  const confirmHearing = useCallback((hearingId: string) => {
    setState((prev) => ({
      ...prev,
      hearings: prev.hearings.map((h) =>
        h.id === hearingId ? { ...h, status: "confirmed" } : h
      ),
    }));
  }, []);

  const toggleHearingStatus = useCallback((hearingId: string) => {
    setState((prev) => ({
      ...prev,
      hearings: prev.hearings.map((h) =>
        h.id === hearingId
          ? {
              ...h,
              status:
                h.status === "confirmed"
                  ? "awaiting_confirmation"
                  : "confirmed",
            }
          : h
      ),
    }));
  }, []);

  const addHearing = useCallback((hearing: HearingRecord) => {
    setState((prev) => ({
      ...prev,
      hearings: [hearing, ...prev.hearings],
    }));
  }, []);

  const updateHearing = useCallback(
    (hearingId: string, patch: Partial<HearingRecord>) => {
      setState((prev) => ({
        ...prev,
        hearings: prev.hearings.map((h) =>
          h.id === hearingId ? { ...h, ...patch } : h
        ),
      }));
    },
    []
  );

  const deleteHearing = useCallback((hearingId: string) => {
    setState((prev) => ({
      ...prev,
      hearings: prev.hearings.filter((h) => h.id !== hearingId),
    }));
  }, []);

  const addDocument = useCallback((document: DocumentRecord) => {
    setState((prev) => ({
      ...prev,
      documents: [document, ...prev.documents],
    }));
  }, []);

  const updateDocument = useCallback(
    (documentId: string, patch: Partial<DocumentRecord>) => {
      setState((prev) => ({
        ...prev,
        documents: prev.documents.map((d) =>
          d.id === documentId ? { ...d, ...patch } : d
        ),
      }));
    },
    []
  );

  const deleteDocument = useCallback((documentId: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((d) => d.id !== documentId),
    }));
  }, []);

  const toggleDocumentStatus = useCallback((documentId: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === documentId
          ? { ...d, status: d.status === "shared" ? "in_review" : "shared" }
          : d
      ),
    }));
  }, []);

  const addClient = useCallback((client: ClientDirectoryRecord) => {
    setState((prev) => ({
      ...prev,
      clients: [client, ...prev.clients],
    }));
  }, []);

  const updateClient = useCallback(
    (clientId: string, patch: Partial<ClientDirectoryRecord>) => {
      setState((prev) => ({
        ...prev,
        clients: prev.clients.map((c) =>
          c.id === clientId ? { ...c, ...patch } : c
        ),
      }));
    },
    []
  );

  const deleteClient = useCallback((clientId: string) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.filter((c) => c.id !== clientId),
    }));
  }, []);

  const toggleClientActive = useCallback((clientId: string) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) =>
        c.id === clientId
          ? { ...c, status: c.status === "inactive" ? "active" : "inactive" }
          : c
      ),
    }));
  }, []);

  const addLawyer = useCallback((lawyer: LawyerRecord) => {
    setState((prev) => ({
      ...prev,
      lawyers: [{ ...lawyer, status: lawyer.status ?? "active" }, ...prev.lawyers],
    }));
  }, []);

  const updateLawyer = useCallback(
    (lawyerId: string, patch: Partial<LawyerRecord>) => {
      setState((prev) => ({
        ...prev,
        lawyers: prev.lawyers.map((l) =>
          l.id === lawyerId ? { ...l, ...patch } : l
        ),
      }));
    },
    []
  );

  const deleteLawyer = useCallback((lawyerId: string) => {
    setState((prev) => ({
      ...prev,
      lawyers: prev.lawyers.filter((l) => l.id !== lawyerId || l.isCurrentUser),
    }));
  }, []);

  const toggleLawyerActive = useCallback((lawyerId: string) => {
    setState((prev) => ({
      ...prev,
      lawyers: prev.lawyers.map((l) => {
        if (l.id !== lawyerId || l.isCurrentUser) return l;
        const current = l.status ?? "active";
        return { ...l, status: current === "active" ? "inactive" : "active" };
      }),
    }));
  }, []);

  const addStaff = useCallback((staffItem: StaffRecord) => {
    setState((prev) => ({
      ...prev,
      staff: [staffItem, ...prev.staff],
    }));
  }, []);

  const updateStaff = useCallback(
    (staffId: string, patch: Partial<StaffRecord>) => {
      setState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId ? { ...s, ...patch } : s
        ),
      }));
    },
    []
  );

  const deleteStaff = useCallback((staffId: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.filter((s) => s.id !== staffId),
    }));
  }, []);

  const toggleStaffActive = useCallback((staffId: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.map((s) =>
        s.id === staffId
          ? { ...s, status: s.status === "inactive" ? "active" : "inactive" }
          : s
      ),
    }));
  }, []);

  const setActiveLawyerId = useCallback((lawyerId: string) => {
    setState((prev) => ({ ...prev, activeLawyerId: lawyerId }));
  }, []);

  const createTicket = useCallback(
    (input: CreateTicketInput) => {
      const now = new Date().toISOString();
      const id = nextTicketId(state.tickets);
      const record: TicketRecord = {
        id,
        firmId: input.firmId,
        firmNameAr: input.firmNameAr,
        firmNameEn: input.firmNameEn,
        requesterName: input.requesterName,
        requesterEmail: input.requesterEmail,
        requesterPhone: input.requesterPhone || undefined,
        subjectAr: input.subject,
        subjectEn: input.subject,
        descriptionAr: input.description,
        descriptionEn: input.description,
        category: input.category,
        priority: input.priority,
        status: "open",
        assigneeId: null,
        createdAt: now,
        updatedAt: now,
        messages: [
          {
            id: `MSG-${id}-1`,
            authorNameAr: input.requesterName,
            authorNameEn: input.requesterName,
            authorRole: "firm",
            bodyAr: input.description,
            bodyEn: input.description,
            createdAt: now,
          },
        ],
      };
      setState((prev) => ({
        ...prev,
        tickets: [record, ...prev.tickets],
      }));
      return record;
    },
    [state.tickets]
  );

  const assignTicket = useCallback(
    (ticketId: string, assigneeId: string | null) => {
      setState((prev) => {
        const member = assigneeId
          ? prev.platformMembers.find((item) => item.id === assigneeId)
          : null;
        return {
          ...prev,
          tickets: prev.tickets.map((ticket) => {
            if (ticket.id !== ticketId) return ticket;
            const now = new Date().toISOString();
            const message = systemTicketMessage(
              ticket,
              member
                ? `تم إسناد التذكرة إلى ${member.nameAr}.`
                : "تم إلغاء إسناد التذكرة.",
              member
                ? `Ticket assigned to ${member.nameEn}.`
                : "Ticket assignment cleared."
            );
            return {
              ...ticket,
              assigneeId: member?.id ?? null,
              assigneeNameAr: member?.nameAr,
              assigneeNameEn: member?.nameEn,
              updatedAt: now,
              messages: [...ticket.messages, message],
            };
          }),
        };
      });
    },
    []
  );

  const updateTicketStatus = useCallback(
    (ticketId: string, status: TicketStatus) => {
      setState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((ticket) => {
          if (ticket.id !== ticketId || ticket.status === status) return ticket;
          const now = new Date().toISOString();
          const labels = TICKET_STATUS_LABELS[status];
          const message = systemTicketMessage(
            ticket,
            `تم تغيير حالة التذكرة إلى «${labels.ar}».`,
            `Ticket status changed to ${labels.en}.`
          );
          return {
            ...ticket,
            status,
            updatedAt: now,
            messages: [...ticket.messages, message],
          };
        }),
      }));
    },
    []
  );

  const replyToTicket = useCallback(
    (ticketId: string, input: CreateTicketReplyInput) => {
      setState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((ticket) => {
          if (ticket.id !== ticketId) return ticket;
          const now = new Date().toISOString();
          return {
            ...ticket,
            updatedAt: now,
            messages: [
              ...ticket.messages,
              {
                id: `MSG-${ticket.id}-${Date.now()}`,
                authorNameAr: input.authorNameAr,
                authorNameEn: input.authorNameEn,
                authorRole: input.authorRole,
                bodyAr: input.bodyAr,
                bodyEn: input.bodyEn,
                createdAt: now,
              },
            ],
          };
        }),
      }));
    },
    []
  );

  const renewSubscription = useCallback(
    (firmId: string, cycle: "monthly" | "annual", seats: number) => {
      setState((prev) => ({
        ...prev,
        adminFirms: prev.adminFirms.map((firm) => {
          if (firm.id !== firmId) return firm;
          const startDate = new Date().toISOString().slice(0, 10);
          const endDate = addSubscriptionCycle(startDate, cycle);
          return {
            ...firm,
            billingCycle: cycle,
            seatsTotal: Math.max(seats, firm.seatsUsed),
            subscriptionStartDate: startDate,
            subscriptionEndDate: endDate,
            subscriptionStatus: "active",
            status: "active",
            daysUntilRenewal: daysUntilDate(endDate),
            cancelReason: undefined,
          };
        }),
      }));
    },
    []
  );

  const changeSubscriptionPlan = useCallback(
    (
      firmId: string,
      planKey: "essential" | "professional",
      cycle: "monthly" | "annual",
      seats: number
    ) => {
      setState((prev) => ({
        ...prev,
        adminFirms: prev.adminFirms.map((firm) => {
          if (firm.id !== firmId) return firm;
          const startDate = new Date().toISOString().slice(0, 10);
          const endDate = addSubscriptionCycle(startDate, cycle);
          return {
            ...firm,
            planKey,
            billingCycle: cycle,
            seatsTotal: Math.max(seats, firm.seatsUsed),
            subscriptionStartDate: startDate,
            subscriptionEndDate: endDate,
            subscriptionStatus: "active",
            status: "active",
            daysUntilRenewal: daysUntilDate(endDate),
            cancelReason: undefined,
          };
        }),
      }));
    },
    []
  );

  const cancelSubscription = useCallback((firmId: string, reason: string) => {
    setState((prev) => ({
      ...prev,
      adminFirms: prev.adminFirms.map((firm) =>
        firm.id === firmId
          ? {
              ...firm,
              subscriptionStatus: "cancelled",
              cancelReason: reason,
            }
          : firm
      ),
    }));
  }, []);

  const resetDemoState = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        state,
        hydrated,
        toggleSidebarOpen,
        setSidebarOpen,
        toggleLocale,
        setLocale,
        setRole,
        updateOnboardingAccount,
        updateOnboardingFirm,
        activatePlan,
        submitCustomQuote,
        saveFirmBranding,
        toggleFirmPermission,
        togglePlatformPermission,
        setDraftPrice,
        publishDraftPrice,
        selectAdminFirm,
        updateFirmClientDownload,
        recordClientResetRequest,
        removeMember,
        moveMatterToTrash,
        restoreMatterFromTrash,
        addMatter,
        updateMatter,
        deleteMatterPermanently,
        confirmHearing,
        toggleHearingStatus,
        addHearing,
        updateHearing,
        deleteHearing,
        addDocument,
        updateDocument,
        deleteDocument,
        toggleDocumentStatus,
        addClient,
        updateClient,
        deleteClient,
        toggleClientActive,
        addLawyer,
        updateLawyer,
        deleteLawyer,
        toggleLawyerActive,
        addStaff,
        updateStaff,
        deleteStaff,
        toggleStaffActive,
        setActiveLawyerId,
        createTicket,
        assignTicket,
        updateTicketStatus,
        replyToTicket,
        renewSubscription,
        changeSubscriptionPlan,
        cancelSubscription,
        resetDemoState,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useAppStore must be used inside AppStoreProvider");
  return ctx;
}

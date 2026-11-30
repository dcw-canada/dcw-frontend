"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Handshake,
  ClipboardList,
  Package,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../lib/api";
import type { AdminTab } from "./AdminSidebar";

type DashboardStats = {
  quotes: { total: number; new: number; inReview: number; quoted: number };
  partners: { total: number; new: number; approved: number; negotiation: number };
  inquiries: { total: number; new: number };
  bookings: { total: number; pending: number; confirmed: number };
};

type RecentItem = {
  id: string;
  type: "quote" | "partner" | "inquiry" | "booking";
  label: string;
  sub: string;
  time: string;
};

interface Props {
  onNavigate: (tab: AdminTab) => void;
}

const typeMeta: Record<
  RecentItem["type"],
  { icon: any; color: string; bg: string; tab: AdminTab }
> = {
  quote: {
    icon: FileText,
    color: "text-[#f05a28]",
    bg: "bg-[#f05a28]/10",
    tab: "quotes",
  },
  partner: {
    icon: Handshake,
    color: "text-purple-600",
    bg: "bg-purple-100",
    tab: "partners",
  },
  inquiry: {
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-100",
    tab: "forms",
  },
  booking: {
    icon: Package,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
    tab: "bookings",
  },
};

/**
 * Normalizes any API response shape into an array.
 * Handles: bare array, { data: [...] }, { quotes: [...] },
 * { items: [...] }, { results: [...] }, { bookings: [...] }, etc.
 */
function toArray(res: any): any[] {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.quotes)) return res.quotes;
  if (Array.isArray(res.partners)) return res.partners;
  if (Array.isArray(res.inquiries)) return res.inquiries;
  if (Array.isArray(res.contactInquiries)) return res.contactInquiries;
  if (Array.isArray(res.bookings)) return res.bookings;
  if (Array.isArray(res.items)) return res.items;
  if (Array.isArray(res.results)) return res.results;
  if (Array.isArray(res.records)) return res.records;
  if (Array.isArray(res.docs)) return res.docs;

  // Last resort: if it's an object, scan its values for the first array
  if (typeof res === "object") {
    for (const key of Object.keys(res)) {
      if (Array.isArray((res as any)[key])) return (res as any)[key];
    }
  }
  return [];
}

export default function DashboardOverview({ onNavigate }: Props) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [quotesRes, partnersRes, inquiriesRes, bookingsRes] =
        await Promise.allSettled([
          api.get("/quotes"),
          api.get("/partners"),
          api.get("/contact-inquiries"),
          api.get("/bookings"),
        ]);

      const quotes = toArray(
        quotesRes.status === "fulfilled" ? quotesRes.value.data : null
      );
      const partners = toArray(
        partnersRes.status === "fulfilled" ? partnersRes.value.data : null
      );
      const inquiries = toArray(
        inquiriesRes.status === "fulfilled" ? inquiriesRes.value.data : null
      );
      const bookings = toArray(
        bookingsRes.status === "fulfilled" ? bookingsRes.value.data : null
      );

      const countBy = (arr: any[], key: string, val: string) =>
        Array.isArray(arr)
          ? arr.filter((x) => x && x[key] === val).length
          : 0;

      setStats({
        quotes: {
          total: quotes.length,
          new: countBy(quotes, "status", "new"),
          inReview: countBy(quotes, "status", "in-review"),
          quoted: countBy(quotes, "status", "quoted"),
        },
        partners: {
          total: partners.length,
          new: countBy(partners, "status", "new"),
          approved: countBy(partners, "status", "approved"),
          negotiation: countBy(partners, "status", "in-negotiation"),
        },
        inquiries: {
          total: inquiries.length,
          new: countBy(inquiries, "status", "new"),
        },
        bookings: {
          total: bookings.length,
          pending: countBy(bookings, "status", "pending"),
          confirmed: countBy(bookings, "status", "confirmed"),
        },
      });

      const feed: RecentItem[] = [
        ...quotes.slice(0, 3).map((q: any) => ({
          id: q._id ?? q.id,
          type: "quote" as const,
          label: `Quote · ${q.name || "Unnamed"}`,
          sub: `${q.originCountry ?? "—"} → ${q.destinationCity ?? "—"}`,
          time: q.createdAt,
        })),
        ...partners.slice(0, 3).map((p: any) => ({
          id: p._id ?? p.id,
          type: "partner" as const,
          label: `Partner · ${p.companyName || "Unnamed"}`,
          sub: `${p.businessType ?? "—"} · ${p.headquartersCountry ?? "—"}`,
          time: p.createdAt,
        })),
        ...inquiries.slice(0, 3).map((i: any) => ({
          id: i._id ?? i.id,
          type: "inquiry" as const,
          label: `Inquiry · ${i.name ?? i.email ?? "Unknown"}`,
          sub: i.subject ?? i.message?.slice(0, 40) ?? "Contact form",
          time: i.createdAt,
        })),
        ...bookings.slice(0, 3).map((b: any) => ({
          id: b._id ?? b.id,
          type: "booking" as const,
          label: `Booking · ${b.trackingId ?? b._id?.slice(-6) ?? "—"}`,
          sub: `${b.origin ?? "India"} → ${b.destination ?? "Canada"}`,
          time: b.createdAt,
        })),
      ]
        .filter((x) => x.time && x.id)
        .sort(
          (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
        )
        .slice(0, 6);

      setRecent(feed);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const statCards = [
    {
      key: "quotes",
      label: "Quote Requests",
      icon: FileText,
      tab: "quotes" as AdminTab,
      accent: "text-[#f05a28]",
      bg: "bg-[#f05a28]/10",
      total: stats?.quotes.total ?? 0,
      detail: `${stats?.quotes.new ?? 0} new · ${stats?.quotes.inReview ?? 0} in review`,
    },
    {
      key: "bookings",
      label: "Shipment Bookings",
      icon: Package,
      tab: "bookings" as AdminTab,
      accent: "text-emerald-600",
      bg: "bg-emerald-100",
      total: stats?.bookings.total ?? 0,
      detail: `${stats?.bookings.pending ?? 0} pending · ${stats?.bookings.confirmed ?? 0} confirmed`,
    },
    {
      key: "partners",
      label: "Partner Applications",
      icon: Handshake,
      tab: "partners" as AdminTab,
      accent: "text-purple-600",
      bg: "bg-purple-100",
      total: stats?.partners.total ?? 0,
      detail: `${stats?.partners.new ?? 0} new · ${stats?.partners.approved ?? 0} approved`,
    },
    {
      key: "inquiries",
      label: "Contact Inquiries",
      icon: ClipboardList,
      tab: "forms" as AdminTab,
      accent: "text-blue-600",
      bg: "bg-blue-100",
      total: stats?.inquiries.total ?? 0,
      detail: `${stats?.inquiries.new ?? 0} new messages`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-white p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
        <div className="flex items-center justify-between pb-6 border-b border-[#d5dcdb]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
              <TrendingUp size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#0b2f3a]">
                Dashboard Overview
              </h2>
              <p className="text-xs text-[#51626a] mt-0.5">
                Live snapshot of every activity across the DCW platform
              </p>
            </div>
          </div>
          <button
            onClick={loadAll}
            disabled={loading}
            className="bg-[#0b2f3a] hover:bg-[#14434f] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.key}
                onClick={() => onNavigate(card.tab)}
                type="button"
                className="text-left p-5 rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/40 hover:bg-white hover:border-[#f05a28]/40 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${card.bg} ${card.accent}`}>
                    <Icon size={18} />
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-[#d5dcdb] group-hover:text-[#f05a28] group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div className="text-3xl font-black text-[#0b2f3a]">
                  {loading ? "—" : card.total}
                </div>
                <div className="text-xs font-bold text-[#0b2f3a] mt-1">
                  {card.label}
                </div>
                <div className="text-[11px] text-[#51626a] mt-0.5">
                  {loading ? "Loading…" : card.detail}
                </div>
              </button>
            );
          })}
        </div>

        {/* Status breakdown strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">
            <Clock size={18} className="text-blue-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-blue-700">
                {loading
                  ? "—"
                  : (stats?.quotes.new ?? 0) +
                    (stats?.partners.new ?? 0) +
                    (stats?.inquiries.new ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-blue-700/80 uppercase tracking-wide">
                Pending New Items
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
            <AlertCircle size={18} className="text-amber-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-amber-700">
                {loading
                  ? "—"
                  : (stats?.quotes.inReview ?? 0) +
                    (stats?.partners.negotiation ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-amber-700/80 uppercase tracking-wide">
                In Progress / Review
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <div>
              <div className="text-lg font-black text-emerald-700">
                {loading
                  ? "—"
                  : (stats?.quotes.quoted ?? 0) +
                    (stats?.partners.approved ?? 0) +
                    (stats?.bookings.confirmed ?? 0)}
              </div>
              <div className="text-[11px] font-bold text-emerald-700/80 uppercase tracking-wide">
                Completed / Approved
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
        <div className="flex items-center justify-between pb-6 border-b border-[#d5dcdb]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
              <Clock size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#0b2f3a]">
                Recent Activity
              </h2>
              <p className="text-xs text-[#51626a] mt-0.5">
                Latest submissions from all public forms
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#51626a]">
            Loading recent activity…
          </div>
        ) : recent.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#51626a]">
            No activity yet. New submissions will appear here automatically.
          </div>
        ) : (
          <div className="divide-y divide-[#d5dcdb] mt-2">
            {recent.map((item) => {
              const meta = typeMeta[item.type];
              const Icon = meta.icon;
              return (
                <button
                  key={`${item.type}-${item.id}`}
                  onClick={() => onNavigate(meta.tab)}
                  type="button"
                  className="w-full flex items-center gap-4 py-3.5 text-left hover:bg-[#eef1f0]/50 rounded-lg px-2 transition"
                >
                  <div
                    className={`w-9 h-9 rounded-lg ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm text-[#0b2f3a] truncate">
                      {item.label}
                    </div>
                    <div className="text-xs text-[#51626a] truncate">
                      {item.sub}
                    </div>
                  </div>
                  <div className="text-[11px] text-[#51626a] whitespace-nowrap shrink-0">
                    {new Date(item.time).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <ChevronRight size={14} className="text-[#d5dcdb] shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
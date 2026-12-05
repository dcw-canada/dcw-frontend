"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar, { AdminTab } from "../../components/AdminSidebar";
import QuotesTable from "../../components/QuotesTable";
import PartnersTable from "../../components/PartnersTable";
import ContactInquiriesTable from "../../components/ContactInquiriesTable";
import RateSheetUploader from "../../components/RateSheetUploader";
import BookingsTable from "../../components/BookingsTable";
import BlogManager from "../../components/BlogManager";
import DashboardOverview from "../../components/DashboardOverview";
import SettingsPanel from "../../components/SettingsPanel";
import InvoicesPanel from "../../components/InvoicesPanel";
import {
  LayoutDashboard,
  Boxes,
  ClipboardList,
  FileText,
  Handshake,
  Tag,
  Newspaper,
  Settings,
  Plus,
  FolderOpen,
  FileSpreadsheet,
  Package,
  Receipt,
  Menu,
} from "lucide-react";
import { toast } from "react-toastify";

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("adminAuth");
      if (!auth) router.replace("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") localStorage.removeItem("adminAuth");
    toast.info("Signed out of Admin Portal.");
    router.replace("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-[#eef1f0] text-[#0b2f3a] font-sans antialiased overflow-x-hidden">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col min-h-screen lg:h-screen lg:overflow-hidden">
        <header className="min-h-[64px] sm:h-20 bg-white border-b border-[#d5dcdb] px-4 sm:px-8 py-3 flex items-center justify-between gap-3 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-lg border border-[#d5dcdb] text-[#0b2f3a] hover:bg-[#eef1f0] shrink-0"
            >
              <Menu size={18} />
            </button>
            <span className="hidden sm:inline-block text-xs font-black uppercase tracking-widest text-[#f05a28] bg-[#f05a28]/10 px-2.5 py-1 rounded-md shrink-0">
              DCW System
            </span>
            <h1 className="text-lg sm:text-xl font-black text-[#0b2f3a] tracking-tight capitalize truncate">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#1f8a5b]/10 text-[#1f8a5b] border border-[#1f8a5b]/20">
              <span className="w-2 h-2 rounded-full bg-[#1f8a5b] animate-pulse"></span>
              <span className="hidden sm:inline">Admin Session Active</span>
              <span className="sm:hidden">Active</span>
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            {/* DASHBOARD */}
            {activeTab === "dashboard" && (
              <DashboardOverview onNavigate={setActiveTab} />
            )}

            {/* SERVICES */}
            {activeTab === "services" && (
              <div className="space-y-6">
                <div className="bg-white p-5 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#d5dcdb]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                        <Boxes size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-[#0b2f3a]">
                          Services
                        </h2>
                        <p className="text-xs text-[#51626a] mt-0.5">
                          Manage services offered on the platform
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toast.info("Service catalog editor coming soon.")
                      }
                      className="bg-[#f05a28] hover:bg-[#c2410c] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
                    >
                      <Plus size={15} /> Add Service
                    </button>
                  </div>

                  <div className="py-20 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#eef1f0] text-[#51626a] flex items-center justify-center mb-4 border border-[#d5dcdb]">
                      <Boxes size={30} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0b2f3a]">
                      Services Management
                    </h3>
                    <p className="text-sm text-[#51626a] mt-1 max-w-md">
                      Manage, edit, and organize all logistics and warehousing
                      services listed on your website.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* FORMS – Contact Inquiries */}
            {activeTab === "forms" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center justify-between pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                        <ClipboardList size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-[#0b2f3a]">
                          Contact Inquiries
                        </h2>
                        <p className="text-xs text-[#51626a] mt-0.5">
                          Shipment inquiries submitted from the public contact
                          form
                        </p>
                      </div>
                    </div>
                  </div>

                  <ContactInquiriesTable />
                </div>
              </div>
            )}

            {/* QUOTES */}
            {activeTab === "quotes" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-[#0b2f3a]">
                        Quotes
                      </h2>
                      <p className="text-xs text-[#51626a] mt-0.5">
                        Shipment quote requests submitted from the public site
                      </p>
                    </div>
                  </div>
                  <QuotesTable />
                </div>
              </div>
            )}

            {/* BOOKINGS */}
            {activeTab === "bookings" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                      <Package size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-[#0b2f3a]">
                        Shipment Bookings
                      </h2>
                      <p className="text-xs text-[#51626a] mt-0.5">
                        All India to Canada shipments booked via the public
                        portal
                      </p>
                    </div>
                  </div>
                  <BookingsTable />
                </div>
              </div>
            )}

            {/* INVOICES */}
            {activeTab === "invoices" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                      <Receipt size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-[#0b2f3a]">
                        Invoices
                      </h2>
                      <p className="text-xs text-[#51626a] mt-0.5">
                        Download invoices for confirmed shipments only
                      </p>
                    </div>
                  </div>
                  <InvoicesPanel />
                </div>
              </div>
            )}

            {/* PARTNERS */}
            {activeTab === "partners" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                      <Handshake size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-[#0b2f3a]">
                        Partners
                      </h2>
                      <p className="text-xs text-[#51626a] mt-0.5">
                        B2B shipping partnership applications from the public
                        site
                      </p>
                    </div>
                  </div>
                  <PartnersTable />
                </div>
              </div>
            )}

            {/* OFFERS */}
            {activeTab === "offers" && (
              <div className="space-y-6">
                <div className="bg-white p-5 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#d5dcdb]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                        <Tag size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-[#0b2f3a]">
                          Offers
                        </h2>
                        <p className="text-xs text-[#51626a] mt-0.5">
                          Promotions, special freight rates, and seasonal
                          discounts
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toast.info("Promotional offers builder coming soon.")
                      }
                      className="bg-[#f05a28] hover:bg-[#c2410c] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
                    >
                      <Plus size={15} /> Create Offer
                    </button>
                  </div>

                  <div className="py-20 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#eef1f0] text-[#51626a] flex items-center justify-center mb-4 border border-[#d5dcdb]">
                      <Tag size={30} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0b2f3a]">
                      Promotional Offers
                    </h3>
                    <p className="text-sm text-[#51626a] mt-1 max-w-md">
                      Configure custom discount banners, seasonal specials, or
                      customized freight deals.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* RATE SHEET */}
            {activeTab === "rates" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb] mb-6">
                    <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
                      <FileSpreadsheet size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-[#0b2f3a]">
                        Rate Sheet
                      </h2>
                      <p className="text-xs text-[#51626a] mt-0.5">
                        Upload the Excel rate sheet — old data is replaced
                        automatically
                      </p>
                    </div>
                  </div>
                  <RateSheetUploader />
                </div>
              </div>
            )}

            {/* BLOGS */}
            {activeTab === "blogs" && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
                  <BlogManager />
                </div>
              </div>
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && <SettingsPanel />}
          </div>
        </main>
      </div>
    </div>
  );
}

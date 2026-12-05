import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  AlertTriangle,
  Biohazard,
  Coins,
  ShieldBan,
  BatteryCharging,
  Scale,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "Prohibited & Banned Items | Strict Compliance Notice | DCW Solutions",
  description:
    "Strict compliance notice and complete list of prohibited and banned commodities not permitted for shipping, courier handling, or cargo import via DCW Solutions.",
};

const prohibitedCategories = [
  {
    title: "Hazardous & Biological Commodities",
    icon: Biohazard,
    badgeColor: "bg-red-50 text-red-700 border-red-200",
    iconColor: "text-red-600 bg-red-100/70",
    items: [
      "Live animals and plants",
      "Corpses, cremated, or disinterred remains",
      "Radioactive material",
      "All IATA restricted items and dangerous goods",
      "Dry ice (including that used for packaging)",
      "Liquids & semi-liquids",
    ],
  },
  {
    title: "Financial & High-Value Assets",
    icon: Coins,
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    iconColor: "text-amber-600 bg-amber-100/70",
    items: [
      "Currency",
      "Money (coins, paper money, and negotiable instruments)",
      "Bullion",
      "Precious & semi-precious items",
      "Philately items",
    ],
  },
  {
    title: "Illegal, Regulated & Weapons",
    icon: ShieldBan,
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
    iconColor: "text-rose-600 bg-rose-100/70",
    items: [
      "Drugs and narcotics",
      "Firearms, parts thereof, and ammunition",
      "Pornography",
      "Gambling devices: lottery tickets and gambling devices where prohibited by law",
      "Indian postal articles",
    ],
  },
  {
    title: "Electronics & Perishables",
    icon: BatteryCharging,
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    iconColor: "text-blue-600 bg-blue-100/70",
    items: [
      "Electronic and electrical products and spare parts with battery source",
      "Foodstuffs/perishables (food and beverages requiring refrigeration or environmental control)",
    ],
  },
  {
    title: "Operational & Statutory Restrictions",
    icon: Scale,
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
    iconColor: "text-purple-600 bg-purple-100/70",
    items: [
      "Commodities banned by law at any given time without prior notice",
      "Any shipment likely to cause delay or damage to equipment, personnel, or other shipments",
      "Any shipment that may require the carrier to obtain a license for its transportation",
      "Any item whose carriage is prohibited by any law, statute, or regulation of the country of origin, destination, or transit",
    ],
  },
];

export default function ProhibitedItemsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f5f7f6] min-h-screen">
        {/* Header Banner */}
        <section className="bg-gradient-to-b from-[#0b2f3a] to-[#14434f] text-white pt-16 pb-20 border-b border-white/10">
          <div className="wrap max-w-7xl">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-[#ffd100] hover:text-white transition-colors inline-flex items-center gap-1.5 mb-6"
            >
              ← Back to Home
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-4xl reveal-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/20 border border-red-400/30 text-red-200 text-xs font-bold uppercase tracking-wider mb-4">
                  <AlertTriangle size={14} className="text-red-400" />
                  Strict Compliance Notice
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
                  Prohibited &amp; Banned Items
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-[#d5dcdb] mt-4 leading-relaxed">
                  To comply with international safety laws, aviation standards, and carrier regulations, the following commodities are strictly prohibited from being shipped across our logistics network.
                </p>
              </div>

              <div className="w-full lg:max-w-sm shrink-0 bg-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/15 reveal-right delay-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-[#ffd100] text-[#0b2f3a] flex items-center justify-center font-black text-base">
                    !
                  </div>
                  <strong className="text-white text-base font-bold">100% Zero Tolerance</strong>
                </div>
                <p className="text-xs sm:text-sm text-[#d5dcdb] leading-relaxed">
                  Non-declared or disguised prohibited goods will be confiscated by regulatory authorities, with immediate liability and statutory penalties applied.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-14 sm:py-20">
          <div className="wrap max-w-7xl">
            {/* Regulatory overview banner */}
            <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#d5dcdb] shadow-sm mb-10 sm:mb-12 reveal">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#f05a28]/10 text-[#f05a28] flex items-center justify-center shrink-0 mt-0.5">
                  <FileText size={26} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0b2f3a] mb-2">
                    Aviation Safety, CBSA &amp; Carrier Statutory Guidelines
                  </h2>
                  <p className="text-sm sm:text-base text-[#51626a] leading-relaxed">
                    All air freight, courier imports, and cross-border shipments handled through DCW Solutions Inc. and partner carriers are subject to strict inspection protocols under Canada Border Services Agency (CBSA), Transport Canada, ICAO, and IATA Dangerous Goods Regulations. Shippers are legally responsible for ensuring shipments do not contain any banned materials.
                  </p>
                </div>
              </div>
            </div>

            {/* Prohibited Categories Grid */}
            <div className="space-y-8">
              {prohibitedCategories.map((cat, idx) => {
                const IconComponent = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className={`bg-white rounded-2xl border border-[#d5dcdb] shadow-sm overflow-hidden hover:border-[#f05a28]/40 transition-colors reveal delay-${Math.min(300, ((idx % 3) + 1) * 100)}`}
                  >
                    <div className="p-6 sm:p-7 border-b border-[#eef1f0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/60">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${cat.iconColor}`}
                        >
                          <IconComponent size={24} />
                        </div>
                        <div>
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#51626a]">
                            Category 0{idx + 1}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black text-[#0b2f3a] tracking-tight">
                            {cat.title}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-bold px-3.5 py-1.5 rounded-full border self-start sm:self-auto ${cat.badgeColor}`}
                      >
                        Strictly Prohibited
                      </span>
                    </div>

                    <div className="p-6 sm:p-8">
                      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {cat.items.map((item, itemIdx) => (
                          <li
                            key={itemIdx}
                            className="flex items-start gap-3 p-4 rounded-xl bg-[#f8faf9] border border-[#eef1f0] text-sm font-semibold text-[#0b2f3a] leading-snug"
                          >
                            <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Assistance Card */}
            <div className="mt-12 bg-gradient-to-br from-[#0b2f3a] to-[#14434f] rounded-2xl p-8 sm:p-12 text-white shadow-lg border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8 reveal-scale">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#ffd100] block mb-2">
                  Unsure About Your Commodity?
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                  Check with Our Customs &amp; Operations Team
                </h3>
                <p className="text-sm sm:text-base text-[#d5dcdb] leading-relaxed">
                  Certain commercial commodities or dual-use items may qualify under specialized import declarations or require specific CFIA / Health Canada clearance permits. Consult us before shipping.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
                <Link
                  href="/#contact"
                  className="button button--primary inline-flex items-center justify-center gap-2 px-7 py-3.5 font-bold text-sm"
                >
                  <PhoneCall size={16} />
                  <span>Contact Operations</span>
                </Link>
                <Link
                  href="/request-a-quote"
                  className="button button--secondary inline-flex items-center justify-center gap-2 px-7 py-3.5 font-bold bg-white text-[#0b2f3a] hover:bg-white/90 text-sm"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import {
  Calculator,
  PackageSearch,
  Handshake,
  PhoneCall,
  ArrowUpRight,
  Package,
  Plane,
  FileCheck2,
  Warehouse,
  Truck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    name: "Courier Import Handling",
    description:
      "End-to-end handling for international courier imports — from airline arrival and bonded transfer to clearance coordination and sorting for last-mile handover.",
    tags: ["India & Pakistan origins", "API data feeds", "No volume maximum"],
    icon: Package,
    image: "/images/delivery-man.jpg",
  },
  {
    name: "Cargo Import Handling",
    description:
      "Commercial cargo imports cleared and moved onward through YYZ and YVR, with deconsolidation and sorting for onward distribution.",
    tags: ["YYZ & YVR", "Deconsolidation", "No min or max"],
    icon: Plane,
    image: "/images/services/cargo-handling.jpg",
  },
  {
    name: "Customs Clearance Coordination",
    description:
      "Clearance coordinated through our customs brokerage partner for courier shipments, commercial cargo and e-commerce orders — typically 24–48 hours, subject to customs.",
    tags: ["Courier & cargo", "E-commerce", "Restricted goods advice"],
    icon: FileCheck2,
    image: "/images/services/customs-clearance.webp",
  },
  {
    name: "Warehousing (Vancouver & Toronto)",
    description:
      "Bonded (third-party) and non-bonded storage with labelling, repacking, sorting and palletizing. First 3 days free, then storage charges apply.",
    tags: ["Bonded storage", "Pick & pack", "Vancouver & Toronto"],
    icon: Warehouse,
    image: "/images/services/warehousing.jpg",
  },
  {
    name: "Last-Mile Delivery",
    description:
      "Canada-wide last-mile delivery through UPS, with tracking numbers shared. Lower rates and customized solutions compared to booking direct.",
    tags: ["UPS partner", "Canada-wide", "1–5 business days"],
    icon: Truck,
    image: "/images/services/last-mile-delivery.webp",
  },
  {
    name: "India → Canada Door-to-Door",
    description:
      "Complete door-to-door courier and air cargo with pickup anywhere in India, customs clearance coordination, and nationwide delivery across Canada via UPS.",
    tags: ["Pickup anywhere in India", "CBSA customs cleared", "Canada-wide via UPS"],
    icon: Sparkles,
    highlight: true,
    href: "/india-to-canada",
    image: "/images/services/india-canada.webp",
  },
];

export default function ServicesSection() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="quick-actions" aria-label="Quick actions">
            <Link className="quick-action group reveal delay-100" href="/request-a-quote">
              <div className="flex items-center justify-between">
                <div className="quick-action__icon">
                  <Calculator size={24} aria-hidden="true" />
                </div>
                <div className="quick-action__arrow">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </div>
              <div className="quick-action__content">
                <strong>Request a quote</strong>
                <span>Pricing tailored to your shipment</span>
              </div>
            </Link>

            <Link className="quick-action group reveal delay-200" href="/track-shipment">
              <div className="flex items-center justify-between">
                <div className="quick-action__icon">
                  <PackageSearch size={24} aria-hidden="true" />
                </div>
                <div className="quick-action__arrow">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </div>
              <div className="quick-action__content">
                <strong>Track a shipment</strong>
                <span>Ask our team for an update</span>
              </div>
            </Link>

            <Link className="quick-action group reveal delay-300" href="/become-a-shipping-partner">
              <div className="flex items-center justify-between">
                <div className="quick-action__icon">
                  <Handshake size={24} aria-hidden="true" />
                </div>
                <div className="quick-action__arrow">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </div>
              <div className="quick-action__content">
                <strong>Become a shipping partner</strong>
                <span>For international courier companies</span>
              </div>
            </Link>

            <Link className="quick-action group reveal delay-400" href="/book-a-call">
              <div className="flex items-center justify-between">
                <div className="quick-action__icon">
                  <PhoneCall size={24} aria-hidden="true" />
                </div>
                <div className="quick-action__arrow">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </div>
              </div>
              <div className="quick-action__content">
                <strong>Book a call</strong>
                <span>Talk to our operations team</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="wrap">
          <div className="section-heading reveal">
            <div>
              <h2>What we do</h2>
              <p>
                Use one service, or let us coordinate the whole import from
                arrival to delivery.
              </p>
            </div>
            <a className="button button--outline" href="#contact">
              Talk to our team
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 xl:gap-10 pt-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isIndiaLane = Boolean(service.highlight);

              return (
                <div
                  key={service.name}
                  className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between reveal delay-${Math.min(
                    500,
                    (index + 1) * 100
                  )} ${
                    isIndiaLane
                      ? "bg-gradient-to-br from-[#0b2f3a] to-[#14434f] text-white border-[#f05a28]/40 shadow-lg hover:shadow-xl hover:-translate-y-1"
                      : "bg-white text-[#0b2f3a] border-[#d5dcdb] hover:border-[#f05a28]/40 hover:shadow-lg hover:-translate-y-1"
                  }`}
                >
                  <div>
                    {/* Card Image Banner */}
                    <div className="relative w-full h-48 sm:h-56 lg:h-60 overflow-hidden bg-slate-100">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                      {isIndiaLane && (
                        <div className="absolute top-3.5 right-3.5 z-10">
                          <span className="text-[10px] font-black uppercase tracking-wider bg-[#f05a28] text-white px-2.5 py-1 rounded-full shadow-md">
                            Flagship Route
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 sm:p-7 pb-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isIndiaLane
                              ? "bg-white/10 text-[#ffd100]"
                              : "bg-[#0b2f3a]/5 text-[#f05a28]"
                          }`}
                        >
                          <Icon size={22} />
                        </div>
                        <h3
                          className={`text-xl font-black leading-snug tracking-tight ${
                            isIndiaLane ? "text-white" : "text-[#0b2f3a]"
                          }`}
                        >
                          {service.name}
                        </h3>
                      </div>

                      <p
                        className={`text-sm leading-relaxed mb-4 ${
                          isIndiaLane ? "text-[#d5dcdb]" : "text-[#51626a]"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-dashed border-current/15">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            isIndiaLane
                              ? "bg-white/10 text-white/90 border border-white/15"
                              : "bg-[#eef1f0] text-[#51626a] border border-[#d5dcdb]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {service.href && (
                      <div className="mt-4 pt-2">
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffd100] hover:text-white transition-colors"
                        >
                          <span>Learn more about India to Canada</span>
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

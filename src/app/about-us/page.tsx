import Link from "next/link";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  ShieldCheck,
  Building2,
  Truck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  Eye,
  Handshake,
  Headphones,
  Globe,
  Package,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "About Us | DCW Solutions Inc.",
  description:
    "Learn about DCW Solutions Inc., your Canadian logistics gateway for courier and cargo handling, customs clearance coordination, warehousing, and nationwide delivery.",
};

export default function AboutUsPage() {
  const coreValues = [
    {
      title: "Reliability",
      desc: "Handle every shipment with care, proactive tracking, and total accountability from arrival notice to handover.",
      icon: ShieldCheck,
    },
    {
      title: "Transparency",
      desc: "Communicate clearly about pricing structures, customs documentation requirements, and shipment progress.",
      icon: Eye,
    },
    {
      title: "Compliance",
      desc: "Uphold applicable Canadian customs and shipping requirements through verified customs brokerage partnerships.",
      icon: CheckCircle2,
    },
    {
      title: "Responsiveness",
      desc: "Provide timely support, fast turnaround times, and practical solutions tailored to each partner's volume.",
      icon: Headphones,
    },
    {
      title: "Partnership",
      desc: "Build lasting relationships that support our shipping partners' and commercial importers' long-term business growth.",
      icon: Handshake,
    },
  ];

  const whoWeServe = [
    {
      title: "International Courier Companies & Freight Forwarders",
      desc: "A reliable destination partner in Canada. We provide inbound handling, terminal recovery, customs clearance coordination, bag sorting, and direct handover into national delivery networks like UPS.",
      badge: "B2B Logistics Partners",
    },
    {
      title: "Canadian Businesses & Commercial Importers",
      desc: "Straightforward, end-to-end import solutions for recurring commercial freight, palletized shipments, and e-commerce consolidations, with warehousing and distribution support in Vancouver and Toronto.",
      badge: "Commercial Importers",
    },
    {
      title: "Individual & Family Shippers",
      desc: "Simple, friendly assistance for personal shipments and door-to-door courier services from India to Canada—with clear guidance on pickup, documentation, and home delivery.",
      badge: "Door-to-Door Courier",
    },
  ];

  const operationsGallery = [
    {
      title: "Cross-Docking & Distribution Bay",
      caption: "High-throughput warehouse floor with direct loading dock access for truck loading and inbound recovery.",
      image: "/images/about/warehouse-dock-floor.webp",
    },
    {
      title: "Palletization & Sorting Line",
      caption: "Consolidations shrink-wrapped, labelled, and staged for carrier handover and domestic express dispatch.",
      image: "/images/about/warehouse-pallet-sorting.webp",
    },
    {
      title: "Bulk Stacks & High-Volume Storage",
      caption: "Secure segregated cargo storage with barcoded tracking for international courier manifests.",
      image: "/images/about/warehouse-storage-stacks.webp",
    },
    {
      title: "Parcel Manifest Staging",
      caption: "Individual parcels and courier boxes sorted by destination province for fast domestic last-mile delivery.",
      image: "/images/about/warehouse-parcels-pallet.webp",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="section section--paper">
        <div className="wrap max-w-6xl py-8">
          {/* Header & Introduction */}
          <div className="mb-14 text-center max-w-3xl mx-auto reveal">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28] bg-[#f05a28]/10 px-3 py-1 rounded-full">
              About DCW Solutions Inc.
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] tracking-tight mt-3">
              Delivery · Clearance · Warehousing
            </h1>
            <p className="text-[#51626a] text-base sm:text-lg mt-4 leading-relaxed">
              DCW was founded to make international courier and cargo movements into Canada easier to manage. We help address fragmented logistics arrangements by coordinating arrival handling, customs clearance through a brokerage partner, warehousing, and final delivery—giving customers a more connected process and clearer communication.
            </p>
          </div>

          {/* Growth & Milestones Stat Callout */}
          <div className="bg-[#0b2f3a] text-white rounded-3xl p-8 sm:p-10 mb-16 shadow-xl relative overflow-hidden reveal-scale">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#ffd100_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#ffd100]">
                  Proven Track Record
                </span>
                <h2 className="text-2xl sm:text-3xl font-black mt-2 text-white">
                  100k+ Shipments Successfully Processed to Date
                </h2>
                <p className="text-[#d5dcdb] text-sm mt-3 leading-relaxed">
                  Through dependable service and responsive operational support, DCW has rapidly scaled from handling initial courier consolidations to offering dedicated warehousing facilities in Vancouver and Toronto with nationwide Canadian delivery.
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl border border-white/10 text-center">
                <div className="text-4xl sm:text-5xl font-black text-[#ffd100]">100k+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mt-2">
                  Shipments Processed
                </div>
                <div className="text-[11px] text-[#d5dcdb] mt-1">Coast-to-Coast across Canada</div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Statements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#eef1f0] p-8 rounded-3xl border border-[#d5dcdb] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                  Our Purpose
                </span>
                <h3 className="text-2xl font-black text-[#0b2f3a] mt-2">Our Mission</h3>
                <p className="text-[#14434f] text-base mt-3 leading-relaxed font-medium">
                  &ldquo;To simplify international shipping through reliable courier and cargo handling, coordinated customs clearance, warehousing, and delivery services backed by responsive support.&rdquo;
                </p>
              </div>
            </div>

            <div className="bg-[#eef1f0] p-8 rounded-3xl border border-[#d5dcdb] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1f8a5b]">
                  Our Outlook
                </span>
                <h3 className="text-2xl font-black text-[#0b2f3a] mt-2">Our Vision</h3>
                <p className="text-[#14434f] text-base mt-3 leading-relaxed font-medium">
                  &ldquo;To become the trusted Canadian logistics partner connecting international shipping businesses and customers with destinations across Canada.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* What We Do & Operational Story with Team Photo */}
          <div className="bg-white rounded-3xl border border-[#d5dcdb] overflow-hidden shadow-sm mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-6 flex flex-col justify-between">
                <div>
                  <div className="border-b border-[#d5dcdb] pb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                      Integrated Canadian Gateway
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0b2f3a] mt-2">
                      One Operational Point of Contact
                    </h2>
                  </div>
                  <p className="text-[#14434f] text-base leading-relaxed mt-5">
                    DCW Solutions Inc. provides courier and cargo handling, freight forwarding, customs clearance coordination, warehousing, and last-mile delivery in Canada. We specialize in international courier imports, supporting shipping partners and businesses from arrival through final delivery.
                  </p>
                  <p className="text-[#14434f] text-base leading-relaxed mt-3">
                    We bring shipment handling, customs brokerage coordination, warehousing, and final delivery together under one roof. Our deep experience with time-sensitive courier imports, close working relationship with a licensed customs brokerage partner, and direct agreements with major delivery carriers such as UPS help keep consignments moving smoothly through arrival, sorting, and delivery.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0b2f3a] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#ffd100] block mb-0.5">
                      🇮🇳➔🇨🇦 Active Service Lane
                    </span>
                    <strong className="text-white text-base">
                      Door-to-Door Courier &amp; Cargo from India to Canada
                    </strong>
                    <p className="text-xs text-[#d5dcdb] mt-1">
                      We provide doorstep pickup across all Indian states, CBSA customs clearance coordination, and coast-to-coast delivery via UPS.
                    </p>
                  </div>
                  <Link
                    href="/india-to-canada"
                    className="shrink-0 bg-[#f05a28] hover:bg-[#c2410c] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              {/* Dedicated Operations Photo Banner */}
              <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-slate-100 border-t lg:border-t-0 lg:border-l border-[#d5dcdb]">
                <Image
                  src="/images/about/operations-team.webp"
                  alt="DCW Operations Center in Richmond BC"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                  <div className="inline-block bg-[#f05a28] text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded mb-1">
                    On-Site Dispatch
                  </div>
                  <div className="text-sm font-bold text-white">Operations &amp; Manifest Control</div>
                  <div className="text-xs text-[#d5dcdb]">Direct oversight of arrivals, sorting, and carrier release.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Facilities & Physical Locations with Building Photos */}
          <div className="bg-white rounded-3xl border border-[#d5dcdb] p-8 sm:p-10 shadow-sm mb-16">
            <div className="flex items-center gap-3 pb-6 border-b border-[#d5dcdb]">
              <div className="p-3 bg-[#0b2f3a] text-[#ffd100] rounded-xl shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-[#0b2f3a]">Our Facilities &amp; Hubs</h2>
                <p className="text-xs sm:text-sm text-[#51626a]">Vancouver (YVR) and Toronto (YYZ) operations serving all Canadian provinces</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {/* Vancouver Hub Card */}
              <div className="rounded-2xl bg-[#eef1f0]/70 border border-[#d5dcdb] overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-56 bg-slate-200">
                    <Image
                      src="/images/about/facility-exterior-6086.webp"
                      alt="DCW Vancouver Facility Exterior at 6086 Russ Baker Way"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-3 right-3 z-10">
                      <span className="text-xs font-bold bg-[#1f8a5b] text-white px-3 py-1 rounded-full shadow-sm">
                        Open for Walk-Ins
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-[#0b2f3a]">Vancouver Facility (YVR)</h3>
                    <div className="text-sm font-semibold text-[#14434f] mt-1">
                      115-6086 Russ Baker Way, Richmond, BC V7B 1B4
                    </div>
                    <p className="text-xs text-[#51626a] mt-3 leading-relaxed">
                      Strategically located minutes from Vancouver International Airport (YVR) and major container terminals. Purpose-built for cross-docking, palletization, sorting, and direct walk-in customer receiving.
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#d5dcdb]">
                    <div className="relative h-28 rounded-xl overflow-hidden border border-[#d5dcdb]">
                      <Image
                        src="/images/about/richmond-entrance.webp"
                        alt="Richmond Facility Reception & Walk-In Unit 115"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                      <div className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Unit 115 Entrance
                      </div>
                    </div>
                    <div className="relative h-28 rounded-xl overflow-hidden border border-[#d5dcdb]">
                      <Image
                        src="/images/about/fleet-truck.webp"
                        alt="DCW Last-Mile Delivery Fleet Truck"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                      <div className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Express Fleet
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Toronto Hub Card */}
              <div className="rounded-2xl bg-[#eef1f0]/70 border border-[#d5dcdb] overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-56 bg-slate-200">
                    <Image
                      src="/images/about/warehouse-dock-floor.webp"
                      alt="DCW High-Capacity Warehouse & Dock Floor"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-3 right-3 z-10">
                      <span className="text-xs font-bold bg-[#f05a28] text-white px-3 py-1 rounded-full shadow-sm">
                        Operational Hub
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-[#0b2f3a]">Toronto Facility (YYZ)</h3>
                    <div className="text-sm font-semibold text-[#14434f] mt-1">
                      Greater Toronto Area, Ontario (Serving YYZ)
                    </div>
                    <p className="text-xs text-[#51626a] mt-3 leading-relaxed">
                      Our Eastern distribution node coordinating air cargo deconsolidation, freight transfers, high-capacity bonded sorting, and regional injection into domestic express delivery networks.
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="p-4 rounded-xl bg-white border border-[#d5dcdb] text-xs text-[#51626a] space-y-1">
                    <div className="font-bold text-[#0b2f3a] flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-[#1f8a5b]" />
                      <span>Direct Airside &amp; Ground Linehaul Transfers</span>
                    </div>
                    <p>Same-day cargo pickup from Toronto Pearson terminals with immediate sorting and pallet consolidation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inside Our Operations (Warehouse Gallery) */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                Inside Our Facilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0b2f3a] mt-2">
                Operational Excellence in Action
              </h2>
              <p className="text-sm text-[#51626a] mt-2">
                Real glimpse into our daily freight sorting, pallet storage, and secure customs staging bays.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {operationsGallery.map((item) => (
                <div
                  key={item.title}
                  className="group bg-white rounded-2xl border border-[#d5dcdb] overflow-hidden shadow-sm hover:border-[#f05a28]/40 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-[#0b2f3a] leading-snug mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#51626a] leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Who We Work With */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                Tailored Solutions
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0b2f3a] mt-2">
                Who We Work With
              </h2>
              <p className="text-sm text-[#51626a] mt-2">
                Approachable, clear, and tailored support adapted to your exact logistics requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {whoWeServe.map((item) => (
                <div key={item.title} className="bg-white p-7 rounded-3xl border border-[#d5dcdb] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#f05a28] bg-[#f05a28]/10 px-2.5 py-1 rounded-md">
                      {item.badge}
                    </span>
                    <h3 className="text-lg font-bold text-[#0b2f3a] mt-4 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#51626a] mt-3 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                Guiding Principles
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0b2f3a] mt-2">
                Our Core Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreValues.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="bg-[#eef1f0] p-6 rounded-2xl border border-[#d5dcdb] flex flex-col">
                    <div className="w-10 h-10 rounded-xl bg-[#0b2f3a] text-[#ffd100] flex items-center justify-center mb-4 shrink-0 shadow-sm">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-bold text-base text-[#0b2f3a]">{v.title}</h3>
                    <p className="text-xs sm:text-sm text-[#51626a] mt-2 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-gradient-to-r from-[#0b2f3a] to-[#14434f] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Looking for reliable Canadian logistics support?
              </h3>
              <p className="text-[#d5dcdb] text-sm mt-2 max-w-xl leading-relaxed">
                Whether you are an international courier company, freight forwarder, or commercial importer, connect with our operations team today for tailored rates and dependable service.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/request-a-quote"
                className="bg-[#f05a28] hover:bg-[#c2410c] text-white px-6 py-3.5 rounded-xl font-bold text-sm transition shadow-md flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/book-a-call"
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition border border-white/20"
              >
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

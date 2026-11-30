import Link from "next/link";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "About Us | DCW Solutions Inc. — Delivery · Clearance · Warehousing",
  description:
    "DCW Solutions Inc. handles international courier and cargo imports into Canada: arrival handling, customs clearance coordination, warehousing in Vancouver and Toronto, and last-mile delivery.",
};

export default function AboutUsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#1B2430]">
        {/* ============================================================== */}
        {/* 1. HERO SECTION                                                */}
        {/* ============================================================== */}
        <section className="relative min-h-[560px] sm:min-h-[620px] flex items-end text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/about/hero-building.webp"
              alt="DCW Solutions facility at 6086 Russ Baker Way, Richmond, BC, near Vancouver International Airport"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            {/* Rich dark teal overlay for crystal-clear readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b2f3a]/95 via-[#0b2f3a]/85 to-[#0b2f3a]/50" />
          </div>

          <div className="wrap max-w-7xl w-full relative z-10 pt-28 pb-20 sm:pb-24">
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold tracking-wide mb-6 text-white shadow-xs">
              Delivery · Clearance · Warehousing
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight max-w-4xl">
              Connecting the world<br />to Canada.
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-[#e3eaf2] max-w-3xl mt-5 mb-8 leading-relaxed">
              DCW Solutions Inc. makes international courier and cargo imports simple: we receive your shipments, coordinate customs clearance, store them, and deliver them across Canada.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/request-a-quote"
                className="inline-block bg-[#f05a28] hover:bg-[#d94817] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-200 shadow-[0_6px_20px_rgba(240,90,40,0.35)] hover:-translate-y-0.5"
              >
                Request a quote
              </Link>
              <Link
                href="/book-a-call"
                className="inline-block border-2 border-white/80 hover:bg-white/15 text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
              >
                Book a call
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. STATS SECTION (Wide 4-column floating card)                  */}
        {/* ============================================================== */}
        <section className="relative z-20 -mt-12 sm:-mt-14">
          <div className="wrap max-w-7xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl shadow-[0_18px_50px_rgba(11,47,58,0.12)] border border-[#E3E7EC] overflow-hidden">
              <div className="p-6 sm:p-8 border-r border-b lg:border-b-0 border-[#E3E7EC]">
                <b className="block text-3xl sm:text-4xl md:text-5xl font-black text-[#0b2f3a] leading-tight">27k+</b>
                <span className="text-[#51626a] text-sm sm:text-base mt-1 block">shipments coordinated in year one</span>
              </div>
              <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E3E7EC]">
                <b className="block text-3xl sm:text-4xl md:text-5xl font-black text-[#0b2f3a] leading-tight">2</b>
                <span className="text-[#51626a] text-sm sm:text-base mt-1 block">facilities: Vancouver (YVR) and Toronto (YYZ)</span>
              </div>
              <div className="p-6 sm:p-8 border-r border-[#E3E7EC]">
                <b className="block text-3xl sm:text-4xl md:text-5xl font-black text-[#0b2f3a] leading-tight">Coast to coast</b>
                <span className="text-[#51626a] text-sm sm:text-base mt-1 block">delivery across Canada with UPS</span>
              </div>
              <div className="p-6 sm:p-8">
                <b className="block text-3xl sm:text-4xl md:text-5xl font-black text-[#0b2f3a] leading-tight">1</b>
                <span className="text-[#51626a] text-sm sm:text-base mt-1 block">point of contact from arrival to doorstep</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. OUR STORY SECTION                                           */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-28">
          <div className="wrap max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(11,47,58,0.16)]">
                  <Image
                    src="/images/about/pallets-bags.webp"
                    alt="Palletized cartons and bagged courier consolidations in the DCW warehouse, Richmond"
                    width={800}
                    height={560}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="absolute -left-3 sm:-left-4 bottom-6 sm:bottom-8 bg-[#f05a28] text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(240,90,40,0.4)]">
                  Richmond, BC · next to YVR
                </div>
              </div>

              <div className="lg:col-span-6">
                <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-3">
                  Our story
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] leading-tight mb-6">
                  27,000+ shipments in our first year
                </h2>
                <div className="space-y-5 text-[#51626a] text-base sm:text-lg leading-relaxed">
                  <p>
                    DCW Solutions was founded to fix a simple problem: getting an international shipment into Canada meant dealing with a courier, a customs broker, a warehouse and a delivery company, all separately.
                  </p>
                  <p>
                    We brought those steps under one roof. We started with courier consolidations and grew into dedicated warehousing in Vancouver and Toronto, with delivery to every province.
                  </p>
                  <p>
                    Today courier companies, freight forwarders, importers and families rely on one DCW team to move their shipments from arrival to doorstep.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. MISSION / VISION                                            */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-24 bg-[#F6F8FA] border-y border-[#E3E7EC]">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
              What drives us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-10">
              Mission and vision
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E3E7EC] rounded-2xl p-8 sm:p-12 shadow-sm hover:border-[#f05a28]/40 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-[#FDF1E6] flex items-center justify-center mb-6 text-[#f05a28]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" fill="#f05a28" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-[#0b2f3a] mb-3">Our mission</h3>
                <p className="text-[#51626a] text-base sm:text-lg leading-relaxed">
                  To simplify international shipping into Canada through reliable handling, coordinated customs clearance, secure warehousing, on-time delivery and support that answers when you call.
                </p>
              </div>

              <div className="bg-white border border-[#E3E7EC] rounded-2xl p-8 sm:p-12 shadow-sm hover:border-[#f05a28]/40 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-[#FDF1E6] flex items-center justify-center mb-6 text-[#f05a28]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-[#0b2f3a] mb-3">Our vision</h3>
                <p className="text-[#51626a] text-base sm:text-lg leading-relaxed">
                  To be the Canadian logistics partner international shippers trust most, connecting senders around the world with customers in every corner of Canada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. FACILITY GALLERY (Expansive, Wide Grid)                      */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-28">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
              Inside DCW
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-3">
              A real facility, open for walk-ins
            </h2>
            <p className="text-lg sm:text-xl text-[#51626a] max-w-3xl leading-relaxed mb-12">
              Our Richmond gateway sits minutes from Vancouver International Airport and its bonded terminals. Here&apos;s where your shipments are received, sorted and sent on.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[250px]">
              {/* Full-width panoramic banner */}
              <figure className="relative overflow-hidden rounded-2xl group sm:col-span-2 lg:col-span-4 row-span-2 shadow-sm">
                <Image
                  src="/images/about/pallets.webp"
                  alt="Rows of wrapped, palletized import shipments in the DCW warehouse"
                  fill
                  className="object-cover object-[center_30%] group-hover:scale-[1.02] transition-transform duration-500"
                  sizes="(max-width: 1400px) 100vw, 1400px"
                />
                <figcaption className="absolute left-5 bottom-5 bg-[#0b2f3a]/90 text-white text-sm font-semibold px-4 py-2 rounded-full backdrop-blur-md shadow-md">
                  Receiving &amp; palletization
                </figcaption>
              </figure>

              {/* Loading dock */}
              <figure className="relative overflow-hidden rounded-2xl group row-span-2 shadow-sm">
                <Image
                  src="/images/about/loading-dock.webp"
                  alt="Shipments staged on the warehouse floor next to the open loading dock"
                  fill
                  className="object-cover object-[30%_center] group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <figcaption className="absolute left-4 bottom-4 bg-[#0b2f3a]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md">
                  Loading dock
                </figcaption>
              </figure>

              {/* Ready to ship */}
              <figure className="relative overflow-hidden rounded-2xl group row-span-2 shadow-sm">
                <Image
                  src="/images/about/pallets-close.webp"
                  alt="A wrapped pallet of cartons ready for dispatch"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <figcaption className="absolute left-4 bottom-4 bg-[#0b2f3a]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md">
                  Ready to ship
                </figcaption>
              </figure>

              {/* Dispatch */}
              <figure className="relative overflow-hidden rounded-2xl group row-span-2 shadow-sm">
                <Image
                  src="/images/about/truck-unit-115.webp"
                  alt="DCW delivery truck at the Unit 115 dock door"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <figcaption className="absolute left-4 bottom-4 bg-[#0b2f3a]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md">
                  Dispatch
                </figcaption>
              </figure>

              {/* Operations desk */}
              <figure className="relative overflow-hidden rounded-2xl group row-span-2 shadow-sm">
                <Image
                  src="/images/about/operations-desk.webp"
                  alt="DCW team member processing shipments at the operations desk"
                  fill
                  className="object-cover object-[30%_center] group-hover:scale-[1.03] transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <figcaption className="absolute left-4 bottom-4 bg-[#0b2f3a]/90 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md">
                  Operations desk
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. INTEGRATED GATEWAY SERVICES (DCW Deep Teal Background)       */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-28 bg-[#0b2f3a] text-white" id="services">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#ffd100] mb-2">
              One integrated gateway
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Everything after your shipment lands
            </h2>
            <p className="text-lg sm:text-xl text-[#d5dcdb] max-w-3xl leading-relaxed mb-12">
              One operational point of contact, with direct agreements with carriers such as UPS and close relationships with licensed customs brokers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">01</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Courier &amp; cargo handling</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  We receive inbound courier consolidations and cargo, then check, sort and stage them.
                </p>
              </div>

              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">02</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Freight forwarding</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  We coordinate the move from origin to our Canadian gateways.
                </p>
              </div>

              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">03</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Customs coordination</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  We prepare paperwork and work with our brokerage partner so shipments clear CBSA without surprises.
                </p>
              </div>

              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">04</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Warehousing</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  Secure storage, cross-docking and palletization in Vancouver and Toronto.
                </p>
              </div>

              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">05</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Last-mile delivery</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  Hand-off to UPS and partner networks for delivery to homes and businesses across Canada.
                </p>
              </div>

              <div className="bg-[#14434f] border border-white/10 rounded-2xl p-8 hover:border-[#ffd100]/40 transition-colors">
                <span className="text-[#f05a28] font-black text-base block mb-2">06</span>
                <h3 className="text-white text-xl font-bold mb-2.5">Responsive support</h3>
                <p className="text-[#d5dcdb] text-base leading-relaxed">
                  A real person who knows your shipment, by phone, email or WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 7. FEATURED LANE: INDIA TO CANADA                              */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-28">
          <div className="wrap max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#FDF1E6] border border-[#f2d3b6] shadow-sm">
              <div className="lg:col-span-7 p-8 sm:p-14 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
                    Featured lane
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-5 leading-tight">
                    India ➔ Canada, door to door
                  </h2>

                  <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#0b2f3a] my-6 flex-wrap">
                    <span className="bg-white border border-[#f2d3b6] px-4 py-2 rounded-full shadow-xs whitespace-nowrap">
                      Pickup in India
                    </span>
                    <i className="w-8 sm:w-14 h-0.5 border-t-2 border-dashed border-[#f05a28]" />
                    <span className="bg-white border border-[#f2d3b6] px-4 py-2 rounded-full shadow-xs whitespace-nowrap">
                      CBSA clearance
                    </span>
                    <i className="w-8 sm:w-14 h-0.5 border-t-2 border-dashed border-[#f05a28]" />
                    <span className="bg-white border border-[#f2d3b6] px-4 py-2 rounded-full shadow-xs whitespace-nowrap">
                      Delivered in Canada
                    </span>
                  </div>

                  <p className="text-[#51626a] text-base sm:text-lg leading-relaxed mb-8">
                    We collect from across India, coordinate customs clearance in Canada and deliver through UPS to any province. One quote, one contact, from start to finish.
                  </p>
                </div>

                <div>
                  <Link
                    href="/india-to-canada"
                    className="inline-block bg-[#0b2f3a] hover:bg-[#14434f] text-white font-bold text-base px-8 py-4 rounded-full transition-all shadow-md hover:-translate-y-0.5"
                  >
                    Learn more &amp; contact us →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full">
                <Image
                  src="/images/about/entrance.webp"
                  alt="Entrance to DCW Solutions, Unit 115-6086 Russ Baker Way, Richmond"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 8. WHO WE SERVE                                                */}
        {/* ============================================================== */}
        <section className="pb-20 sm:pb-28">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
              Who we work with
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-12">
              Built for three kinds of shippers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white border border-[#E3E7EC] rounded-2xl p-8 sm:p-9 shadow-sm hover:border-[#f05a28]/40 transition-colors">
                <h3 className="text-xl sm:text-2xl font-black text-[#0b2f3a] mb-3 leading-snug">
                  Courier companies &amp; freight forwarders
                </h3>
                <p className="text-[#51626a] text-base mb-5 font-medium">Your Canadian handling partner.</p>
                <ul className="space-y-3 text-[#51626a] text-sm sm:text-base list-disc pl-5">
                  <li>Inbound arrival handling</li>
                  <li>Sorting and consolidation</li>
                  <li>Hand-over to delivery networks</li>
                </ul>
              </div>

              <div className="bg-white border border-[#E3E7EC] rounded-2xl p-8 sm:p-9 shadow-sm hover:border-[#f05a28]/40 transition-colors">
                <h3 className="text-xl sm:text-2xl font-black text-[#0b2f3a] mb-3 leading-snug">
                  Canadian commercial importers
                </h3>
                <p className="text-[#51626a] text-base mb-5 font-medium">Steady freight, handled the same way every time.</p>
                <ul className="space-y-3 text-[#51626a] text-sm sm:text-base list-disc pl-5">
                  <li>Palletized and e-commerce freight</li>
                  <li>Recurring shipments</li>
                  <li>Warehousing in Vancouver and Toronto</li>
                </ul>
              </div>

              <div className="bg-white border border-[#E3E7EC] rounded-2xl p-8 sm:p-9 shadow-sm hover:border-[#f05a28]/40 transition-colors">
                <h3 className="text-xl sm:text-2xl font-black text-[#0b2f3a] mb-3 leading-snug">
                  Individuals &amp; families
                </h3>
                <p className="text-[#51626a] text-base mb-5 font-medium">Personal shipments, without the paperwork stress.</p>
                <ul className="space-y-3 text-[#51626a] text-sm sm:text-base list-disc pl-5">
                  <li>Pickup from the sender</li>
                  <li>Documentation guidance</li>
                  <li>Delivery to your home</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 9. CORE VALUES                                                 */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-24 bg-[#F6F8FA] border-y border-[#E3E7EC]">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
              Core values
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-12">
              How we work
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="bg-white rounded-2xl p-7 border border-[#E3E7EC] border-t-4 border-t-[#f05a28] shadow-sm">
                <h3 className="text-lg font-black text-[#0b2f3a] mb-2.5">Reliability</h3>
                <p className="text-[#51626a] text-sm sm:text-base leading-relaxed">We do what we say, when we say it.</p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-[#E3E7EC] border-t-4 border-t-[#f05a28] shadow-sm">
                <h3 className="text-lg font-black text-[#0b2f3a] mb-2.5">Transparency</h3>
                <p className="text-[#51626a] text-sm sm:text-base leading-relaxed">Clear quotes, clear status, no hidden steps.</p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-[#E3E7EC] border-t-4 border-t-[#f05a28] shadow-sm">
                <h3 className="text-lg font-black text-[#0b2f3a] mb-2.5">Compliance</h3>
                <p className="text-[#51626a] text-sm sm:text-base leading-relaxed">Every shipment handled to Canadian customs rules.</p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-[#E3E7EC] border-t-4 border-t-[#f05a28] shadow-sm">
                <h3 className="text-lg font-black text-[#0b2f3a] mb-2.5">Responsiveness</h3>
                <p className="text-[#51626a] text-sm sm:text-base leading-relaxed">Fast answers from people who know your file.</p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-[#E3E7EC] border-t-4 border-t-[#f05a28] shadow-sm">
                <h3 className="text-lg font-black text-[#0b2f3a] mb-2.5">Partnership</h3>
                <p className="text-[#51626a] text-sm sm:text-base leading-relaxed">We grow when our partners grow.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 10. FACILITIES                                                 */}
        {/* ============================================================== */}
        <section className="py-20 sm:py-28">
          <div className="wrap max-w-7xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#f05a28] mb-2">
              Where we operate
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b2f3a] mb-12">
              Two gateways, one network
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Vancouver Gateway */}
              <div className="bg-white border border-[#E3E7EC] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-[320px]">
                    <Image
                      src="/images/about/hero-building.webp"
                      alt="DCW Vancouver facility building in Richmond, BC"
                      fill
                      className="object-cover object-[70%_center]"
                      sizes="(max-width: 768px) 100vw, 650px"
                    />
                  </div>
                  <div className="p-8">
                    <span className="inline-block bg-[#0b2f3a] text-white font-extrabold text-xs px-3 py-1 rounded-md mb-3">
                      YVR
                    </span>
                    <h3 className="text-2xl font-black text-[#0b2f3a] mb-3">
                      Vancouver gateway, open for walk-ins
                    </h3>
                    <p className="text-[#51626a] text-base leading-relaxed mb-5">
                      115-6086 Russ Baker Way, Richmond, BC V7B 1B4. Near the airport and bonded terminals.
                    </p>
                    <ul className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-[#0b2f3a]">
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Cross-docking</li>
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Palletization</li>
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Sorting</li>
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Receiving</li>
                    </ul>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=115-6086+Russ+Baker+Way+Richmond+BC+V7B+1B4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#f05a28] hover:text-[#c2410c] transition-colors"
                  >
                    <span>Get directions →</span>
                  </a>
                </div>
              </div>

              {/* Toronto Hub */}
              <div className="bg-white border border-[#E3E7EC] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-full h-[320px] bg-gradient-to-br from-[#0b2f3a] to-[#14434f] flex flex-col items-center justify-center text-center p-8 text-[#d5dcdb]">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#ffd100] mb-4">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    </div>
                    <span className="font-bold text-lg text-white">Toronto facility photo</span>
                    <span className="text-sm text-[#d5dcdb] mt-1">(add when available)</span>
                  </div>

                  <div className="p-8">
                    <span className="inline-block bg-[#0b2f3a] text-white font-extrabold text-xs px-3 py-1 rounded-md mb-3">
                      YYZ
                    </span>
                    <h3 className="text-2xl font-black text-[#0b2f3a] mb-3">Toronto hub</h3>
                    <p className="text-[#51626a] text-base leading-relaxed mb-5">
                      Our operational hub in the Greater Toronto Area and the eastern distribution point of the DCW network.
                    </p>
                    <ul className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-[#0b2f3a]">
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Warehousing</li>
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Distribution</li>
                      <li className="bg-[#F6F8FA] border border-[#E3E7EC] rounded-full px-4 py-1.5">Last-mile delivery</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 11. CLOSING CALL-TO-ACTION (High-contrast DCW teal overlay)    */}
        {/* ============================================================== */}
        <section className="relative text-white py-28 sm:py-36 overflow-hidden text-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/about/pallets.webp"
              alt="DCW Logistics Pallet Storage"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            {/* Solid, deep teal backdrop with subtle gradient so text and buttons pop with zero washout */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2f3a] via-[#0b2f3a]/92 to-[#0b2f3a]/88" />
          </div>

          <div className="wrap max-w-4xl relative z-10">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5 tracking-tight">
              Looking for reliable Canadian logistics support?
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-[#d5dde7] leading-relaxed mb-10 max-w-2xl mx-auto">
              Tell us what you&apos;re shipping and where it&apos;s going. We&apos;ll reply with a quote and a clear plan.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/request-a-quote"
                className="bg-[#f05a28] hover:bg-[#d94817] text-white font-bold text-base sm:text-lg px-9 py-4 rounded-full transition-all shadow-[0_8px_25px_rgba(240,90,40,0.4)] hover:-translate-y-0.5"
              >
                Request a quote
              </Link>
              <Link
                href="/book-a-call"
                className="border-2 border-white/80 hover:bg-white/15 text-white font-bold text-base sm:text-lg px-9 py-4 rounded-full transition-all hover:-translate-y-0.5"
              >
                Book a call
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

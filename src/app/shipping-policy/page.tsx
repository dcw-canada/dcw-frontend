import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Shipping Policy | DCW Solutions Inc.",
  description:
    "DCW Solutions shipping policy for India to Canada shipments: booking and pickup, transit times, Canadian customs (CBSA), prohibited items, warehousing in Vancouver and Toronto, and claims.",
};

const TOC_ITEMS = [
  { href: "#1-about-this-policy", label: "About this policy" },
  { href: "#2-booking-pickup-and-packing", label: "Booking, pickup and packing" },
  {
    href: "#3-transit-times-and-delivery-in-canada",
    label: "Transit times and delivery in Canada",
  },
  {
    href: "#4-customs-duties-and-taxes-in-canada",
    label: "Customs, duties and taxes in Canada",
  },
  {
    href: "#5-prohibited-and-restricted-items",
    label: "Prohibited and restricted items",
  },
  {
    href: "#6-warehousing-storage-and-unclaimed-shipments",
    label: "Warehousing, storage and unclaimed shipments",
  },
  {
    href: "#7-delays-loss-damage-and-claims",
    label: "Delays, loss, damage and claims",
  },
  {
    href: "#8-charges-privacy-and-contact",
    label: "Charges, privacy and contact",
  },
];

export default function ShippingPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="section--paper pt-6 pb-16">
        <div className="wrap">
          {/* Header */}
          <div className="mb-8 pb-6 border-b border-[#d5dcdb]">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider text-[#f05a28] hover:underline inline-block mb-3"
            >
              ← Back to Home
            </Link>

            <div className="rounded-2xl overflow-hidden border border-[#d5dcdb] shadow-sm mb-6 bg-[#0b2f3a] reveal-scale">
              <img
                src="/images/shipping-policy/01-hero-shipping-policy.svg"
                alt="DCW Solutions Shipping Policy: India to Canada, customs, warehousing and delivery"
                className="w-full h-auto block"
                width={1600}
                height={480}
              />
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[#0b2f3a] tracking-tight">
              Shipping Policy
            </h1>
            <p className="text-sm text-[#51626a] mt-2 font-medium">
              Effective Date: December 2026 · DCW Solutions Inc.
            </p>
          </div>

          {/* Table of Contents */}
          <nav
            aria-label="On this page"
            className="bg-white border border-[#d5dcdb] border-l-4 border-l-[#f05a28] rounded-xl p-5 sm:p-6 mb-10 shadow-sm reveal"
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0b2f3a] mb-3">
              On this page
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5 list-decimal list-inside text-sm font-medium text-[#14434f]">
              {TOC_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#0b2f3a] hover:text-[#f05a28] hover:underline transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Policy Sections */}
          <div className="space-y-10 text-[#14434f] leading-relaxed text-[16px]">
            {/* 1. About this policy */}
            <section id="1-about-this-policy" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-2 border-t border-[#d5dcdb]">
                1. About this policy
              </h2>
              <p className="mb-4">
                This Shipping Policy explains how DCW Solutions Inc. (&ldquo;DCW&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles shipments from India to Canada and within Canada. It applies to every booking made through our website, by phone, email or WhatsApp, or with our team. By booking a shipment or paying for our services, you agree to this policy, our{" "}
                <Link
                  href="/terms-and-conditions"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                and our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                Our services
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a] mb-5">
                <li>Pickup from your supplier or address in India</li>
                <li>
                  International air and sea freight from India to Canada, through our carrier partners
                </li>
                <li>
                  Customs clearance coordination in Canada, through our licensed customs brokerage partner
                </li>
                <li>Bonded and non-bonded warehousing in Vancouver and Toronto</li>
                <li>
                  Delivery across Canada via UPS and other Canadian delivery partners
                </li>
              </ul>

              <figure className="my-6 rounded-xl overflow-hidden border border-[#d5dcdb] bg-[#eef1f0]">
                <img
                  src="/images/shipping-policy/02-shipment-journey.svg"
                  alt="How your shipment moves with DCW: pickup in India, international freight, customs coordination, warehousing in Vancouver or Toronto, and delivery across Canada"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </figure>

              <p>
                <strong className="text-[#0b2f3a]">Our role.</strong> DCW arranges and coordinates your shipment. The physical transport is performed by airlines, shipping lines and delivery companies we contract with, and customs entries are filed by a licensed customs broker. Each of these partners works under its own terms and limits of liability, which also apply to your shipment.
              </p>
            </section>

            {/* 2. Booking, pickup and packing */}
            <section id="2-booking-pickup-and-packing" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                2. Booking, pickup and packing
              </h2>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Booking.</strong> To book, contact us through our{" "}
                <Link
                  href="/book-a-call"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Contact Us
                </Link>{" "}
                page, by email or by WhatsApp. We need:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a] mb-4">
                <li>
                  Full sender (shipper) and receiver (consignee) names, addresses, phone numbers and email addresses
                </li>
                <li>
                  An accurate description of every item, its quantity and its value
                </li>
                <li>A commercial invoice and packing list for business shipments</li>
                <li>
                  The importer&rsquo;s Canadian business number (BN) and import-export (RM) account, where the shipment is imported by a business
                </li>
              </ul>
              <p className="mb-3">
                A booking is confirmed once we send you a written confirmation and the agreed charges are paid or approved on account. A tracking number is shared once the shipment is dispatched.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Pickup in India.</strong> Pickups are scheduled after the booking is confirmed and the shipping documents are ready, usually within 2–3 business days in serviceable areas. Someone must be available to hand over the goods during the agreed pickup window. If a pickup fails because no one is available, the address is wrong or the goods are not ready, a re-pickup fee may apply.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Packing and labelling.</strong> Goods must be packed in strong cartons or crates suitable for international transport, cushioned and fully sealed. Fragile, liquid or high-value goods need extra protection. We can arrange professional packing for an added fee upon request. DCW and its partners are not responsible for damage caused by inadequate packing by the shipper.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Weight and dimensions.</strong> Charges are based on the greater of the actual weight and the volumetric (dimensional) weight, using the divisor set by the carrier. If the weight or size measured at our facility or the carrier&rsquo;s is higher than declared, we will bill the difference, and the shipment may be held until it is paid.
              </p>
            </section>

            {/* 3. Transit times and delivery in Canada */}
            <section
              id="3-transit-times-and-delivery-in-canada"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                3. Transit times and delivery in Canada
              </h2>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Estimated transit times</strong>{" "}
                (from pickup in India to delivery in Canada):
              </p>

              <div className="overflow-x-auto rounded-xl border border-[#d5dcdb] bg-white mb-4 shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0b2f3a] text-white">
                      <th className="py-3 px-4 font-bold">Service</th>
                      <th className="py-3 px-4 font-bold">Estimated time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d5dcdb]">
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Air courier / express
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        4–7 business days
                      </td>
                    </tr>
                    <tr className="bg-[#eef1f0]/60">
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Air freight
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        7–10 business days
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Sea freight (LCL / FCL)
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">4–8 weeks</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mb-3">
                These times are estimates, not guarantees. They depend on the pickup location, flight or vessel space, customs inspection in India and Canada, weather, holidays and carrier schedules.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Delivery.</strong> After customs release, shipments are delivered across Canada via UPS and other Canadian delivery partners, or can be collected from our Vancouver or Toronto warehouse by appointment. Deliveries are made to the address on the booking; changes after dispatch may cost extra and add time.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Failed delivery.</strong> Our delivery partners normally make 2–3 delivery attempts. If delivery fails because the address is wrong, no one is available, or duties and taxes are unpaid, the shipment is returned to our warehouse, where storage charges apply (section 6). Redelivery is charged at the current rate.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Inspect on delivery.</strong> Please check the outside of every package before signing. Note any visible damage on the delivery record and take photos.
              </p>
            </section>

            {/* 4. Customs, duties and taxes in Canada */}
            <section
              id="4-customs-duties-and-taxes-in-canada"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                4. Customs, duties and taxes in Canada
              </h2>
              <p className="mb-3">
                Every shipment entering Canada is subject to Canada Border Services Agency (CBSA) review and may be inspected, held or refused.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Who pays.</strong> Unless we agree otherwise in writing, the importer (receiver) pays all Canadian duties, GST/HST, provincial taxes where applicable, and customs and brokerage fees. DCW will tell you the expected amounts where it can, but the final amounts are set by the CBSA.
              </p>
              <p className="mb-5">
                <strong className="text-[#0b2f3a]">Business (commercial) imports.</strong> Goods imported for sale, resale or business use are commercial goods. To import them, a business needs a CBSA Assessment and Revenue Management (CARM) Client Portal account, a 9-digit business number (BN9) and an import-export (RM) program account. The importer of record named on the customs declaration is legally responsible for the duties and taxes owed, including any amounts the CBSA assesses after the goods are released. Our customs brokerage partner can file entries for you once you authorize them in the CARM Client Portal.
              </p>

              <figure className="my-6 rounded-xl overflow-hidden border border-[#d5dcdb] bg-white">
                <img
                  src="/images/shipping-policy/03-customs-documents.svg"
                  alt="Documents for Canadian customs: commercial invoice, packing list, importer BN/RM number, and any permits, licences or certificates"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </figure>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                Documents you must provide
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a] mb-4">
                <li>
                  Commercial invoice showing the seller, buyer, a clear description of each item, quantity, value and currency
                </li>
                <li>Packing list</li>
                <li>Importer&rsquo;s BN/RM number (business imports)</li>
                <li>
                  Any permits, licences or certificates the goods need (for example, a Safe Food for Canadians licence for certain commercial food imports)
                </li>
              </ul>
              <p className="mb-3">
                You are responsible for the accuracy of every declaration. Under-declared values, wrong descriptions or missing paperwork can cause delays, penalties or seizure, and any resulting charges are payable by the shipper or importer.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Customs delays and refusals.</strong> DCW and its partners are not responsible for delays, holds, inspections, seizures or refusals by the CBSA or any other government agency. If goods are refused, seized or returned because duties are unpaid or documents are missing, the related storage, return and disposal costs are payable by the shipper or importer.
              </p>
            </section>

            {/* 5. Prohibited and restricted items */}
            <section
              id="5-prohibited-and-restricted-items"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                5. Prohibited and restricted items
              </h2>

              <figure className="my-6 rounded-xl overflow-hidden border border-[#d5dcdb] bg-white">
                <img
                  src="/images/shipping-policy/04-prohibited-items.svg"
                  alt="Items DCW does not ship: weapons, narcotics, explosives and fireworks, cash and loose gems, standalone lithium batteries, perishables without cold chain, counterfeit goods, obscene material and hate propaganda"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </figure>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                We do not ship
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a] mb-4">
                <li>
                  Items prohibited from import into Canada, including weapons and prohibited devices, obscene material and hate propaganda, narcotics and illegal drugs, and counterfeit goods or coins
                </li>
                <li>
                  Explosives, fireworks and other dangerous goods not accepted by our carriers
                </li>
                <li>Cash, currency, negotiable instruments and loose precious stones</li>
                <li>
                  Standalone lithium batteries (batteries packed in or with equipment only as the carrier allows)
                </li>
                <li>
                  Perishable goods without an agreed temperature-controlled arrangement
                </li>
              </ul>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Restricted items</strong> can be shipped only when the importer has the required permits, licences or certificates and the carrier accepts them. Examples include certain foods, plants, seeds and animal products; health products and prescription drugs; tobacco and vaping products; alcohol; cosmetics; and goods on Canada&rsquo;s Import Control List. Tell us about these items before booking.
              </p>
              <p>
                This list is a summary, not the full law. The importer is responsible for checking the CBSA&rsquo;s import requirements for its goods. If prohibited or undeclared restricted goods are found, we may cancel the shipment, hold it, or hand it to the authorities, and no refund will be given. The shipper is liable for any fines, penalties and disposal costs.
              </p>
            </section>

            {/* 6. Warehousing, storage and unclaimed shipments */}
            <section
              id="6-warehousing-storage-and-unclaimed-shipments"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                6. Warehousing, storage and unclaimed shipments
              </h2>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Storage.</strong> Shipments held at our Vancouver or Toronto warehouse, whether awaiting customs release, payment, delivery instructions or collection, are stored free for 3 calendar days after arrival. After that, standard daily storage rates apply per pallet or carton.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Bonded storage.</strong> Goods in a bonded warehouse stay under CBSA control until duties and taxes are paid or the goods are exported. They cannot be released until the importer or its broker completes customs accounting.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Unclaimed and abandoned shipments.</strong> If a shipment is not collected, paid for or given delivery instructions within 30 days of arrival, we will contact the shipper and importer in writing. If there is still no response 14 days after that notice, the shipment may be treated as abandoned and returned to the shipper at the shipper&rsquo;s cost, or disposed of in line with applicable law, and outstanding charges remain payable.
              </p>
            </section>

            {/* 7. Delays, loss, damage and claims */}
            <section
              id="7-delays-loss-damage-and-claims"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                7. Delays, loss, damage and claims
              </h2>
              <p className="mb-5">
                <strong className="text-[#0b2f3a]">Delays.</strong> We are not liable for delays or losses caused by events outside our reasonable control, including customs or other government action, weather, natural disasters, strikes, airline or vessel delays, pandemics, war and civil unrest.
              </p>

              <figure className="my-6 rounded-xl overflow-hidden border border-[#d5dcdb] bg-[#eef1f0]">
                <img
                  src="/images/shipping-policy/05-claims-timeline.svg"
                  alt="When to report a problem: visible damage within 48 hours, concealed damage within 5 business days, lost shipment within 14 days of the estimated delivery date"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </figure>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                Reporting a problem
              </h3>
              <div className="overflow-x-auto rounded-xl border border-[#d5dcdb] bg-white mb-4 shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0b2f3a] text-white">
                      <th className="py-3 px-4 font-bold">Issue</th>
                      <th className="py-3 px-4 font-bold">Report to us within</th>
                      <th className="py-3 px-4 font-bold">What to send</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d5dcdb]">
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Visible damage or shortage
                      </td>
                      <td className="py-3 px-4 text-[#51626a] whitespace-nowrap">
                        48 hours of delivery
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Delivery record with the damage noted, photos of the packaging and contents; keep all packing
                      </td>
                    </tr>
                    <tr className="bg-[#eef1f0]/60">
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Concealed damage
                      </td>
                      <td className="py-3 px-4 text-[#51626a] whitespace-nowrap">
                        5 business days of delivery
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Photos or unboxing video, commercial invoice
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#0b2f3a]">
                        Lost shipment
                      </td>
                      <td className="py-3 px-4 text-[#51626a] whitespace-nowrap">
                        14 days after the estimated delivery date
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Booking and tracking details, commercial invoice
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mb-3">
                Send claims in writing to{" "}
                <a
                  href="mailto:info@dcwsolution.ca"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  info@dcwsolution.ca
                </a>
                . We will pass them to the responsible carrier or partner and keep you updated. Please do not throw away damaged goods or packaging until the claim is settled.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Limits of liability.</strong> Our liability, and that of our partners, is limited to the amounts set by the carrier&rsquo;s terms and by applicable law and international conventions (for example, the Montreal Convention for international air cargo), unless you buy cargo insurance. DCW is not liable for indirect or consequential losses such as lost profit or lost sales. Nothing in this policy limits rights you have under applicable consumer protection laws.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Insurance.</strong> We strongly recommend cargo insurance for valuable shipments. We can arrange it on request before dispatch.
              </p>
            </section>

            {/* 8. Charges, privacy and contact */}
            <section id="8-charges-privacy-and-contact" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                8. Charges, privacy and contact
              </h2>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Quotes and charges.</strong> Quotes are given on request through our{" "}
                <Link
                  href="/book-a-call"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Contact Us
                </Link>{" "}
                page and are in Canadian dollars (CAD) unless stated otherwise. GST/HST and any provincial sales tax on our services are added where applicable. Quotes may change if the weight, size, contents, route or customs requirements differ from what was declared. Extra charges may apply for remote-area delivery, fuel surcharges, special handling, re-delivery, storage, and customs examinations ordered by the CBSA. Refunds and cancellations are covered by our{" "}
                <Link
                  href="/refund-cancellation-policy"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Tracking.</strong> We share tracking details once your shipment is dispatched and keep you updated by email or WhatsApp at key stages.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Privacy.</strong> We collect and share the personal information on your booking only as needed to move your shipment, for example with carriers, customs brokers and the CBSA. See our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                for details.
              </p>
              <p className="mb-6">
                <strong className="text-[#0b2f3a]">Changes to this policy.</strong> We may update this policy from time to time. The version on this page on the date of your booking applies to that shipment.
              </p>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-3">
                Contact us
              </h3>
              <div className="p-5 sm:p-6 bg-[#eef1f0] rounded-xl border border-[#d5dcdb] text-sm space-y-1.5">
                <div className="font-bold text-[#0b2f3a] text-base">
                  DCW Solutions Inc.
                </div>
                <div>
                  Email:{" "}
                  <a
                    href="mailto:info@dcwsolution.ca"
                    className="text-[#f05a28] font-semibold hover:underline"
                  >
                    info@dcwsolution.ca
                  </a>
                </div>
                <div>
                  Phone:{" "}
                  <a
                    href="tel:+16046094168"
                    className="text-[#0b2f3a] font-semibold hover:underline"
                  >
                    (604) 609-4168
                  </a>
                </div>
                <div className="text-[#14434f]">
                  Warehouses: 115-6086 Russ Baker Way, Richmond, BC V7B 1B4 (Vancouver YVR) and Toronto, ON (YYZ)
                </div>
                <div className="text-[#51626a]">
                  Hours: Monday–Friday, 08:00 – 18:00 PST
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

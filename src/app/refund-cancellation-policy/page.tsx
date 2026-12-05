import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Refund & Cancellation Policy | DCW Solutions Inc.",
  description:
    "DCW Solutions refund and cancellation policy: when you can cancel an India to Canada shipment, what is refunded, duties and taxes paid to the CBSA, and how to request a refund.",
};

const TOC_ITEMS = [
  { href: "#1-about-this-policy", label: "About this policy" },
  { href: "#2-cancelling-a-booking", label: "Cancelling a booking" },
  { href: "#3-refunds", label: "Refunds" },
  {
    href: "#4-when-dcw-cancels-and-service-problems",
    label: "When DCW cancels, and service problems",
  },
  {
    href: "#5-how-to-request-a-cancellation-or-refund",
    label: "How to request a cancellation or refund",
  },
];

export default function RefundCancellationPolicyPage() {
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
                src="/images/refund-policy/01-hero-refund-policy.svg"
                alt="DCW Solutions Refund and Cancellation Policy"
                className="w-full h-auto block"
                width={1600}
                height={480}
              />
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[#0b2f3a] tracking-tight">
              Refund &amp; Cancellation Policy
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
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 list-decimal list-inside text-sm font-medium text-[#14434f]">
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
              <p className="mb-3">
                This Refund &amp; Cancellation Policy explains when you can cancel a shipment booked with DCW Solutions Inc. (&ldquo;DCW&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), what you get back, and how refunds are paid. It applies to all bookings for pickup in India, international freight, customs clearance coordination, warehousing and delivery in Canada.
              </p>
              <p>
                It works together with our{" "}
                <Link
                  href="/shipping-policy"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Shipping Policy
                </Link>{" "}
                (which covers delays, loss, damage and claims), our{" "}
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
                . All amounts are in Canadian dollars (CAD) unless stated otherwise. Nothing in this policy limits any rights you have under the consumer protection laws of your province.
              </p>
            </section>

            {/* 2. Cancelling a booking */}
            <section id="2-cancelling-a-booking" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                2. Cancelling a booking
              </h2>
              <p className="mb-4">
                You can cancel a booking at any time by contacting us in writing (section 5). What you get back depends on how far your shipment has moved, because some costs are paid to our partners as soon as each step happens.
              </p>

              <figure className="my-6 rounded-xl overflow-hidden border border-[#d5dcdb] bg-[#eef1f0]">
                <img
                  src="/images/refund-policy/02-cancellation-stages.svg"
                  alt="What you get back if you cancel: full refund less fees before collection, partial refund after collection in India, no cancellation after dispatch or arrival in Canada"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </figure>

              <div className="overflow-x-auto rounded-xl border border-[#d5dcdb] bg-white mb-5 shadow-sm">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0b2f3a] text-white">
                      <th className="py-3 px-4 font-bold">When you cancel</th>
                      <th className="py-3 px-4 font-bold">What you get back</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d5dcdb]">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#0b2f3a] sm:whitespace-nowrap">
                        Before pickup is scheduled
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Full refund of the amount paid, less an applicable booking and administrative fee
                      </td>
                    </tr>
                    <tr className="bg-[#eef1f0]/60">
                      <td className="py-3 px-4 font-semibold text-[#0b2f3a] sm:whitespace-nowrap">
                        After pickup is scheduled, before goods are collected
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Full refund, less the booking/administrative fee and any applicable pickup cancellation fee
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#0b2f3a] sm:whitespace-nowrap">
                        After goods are collected, before dispatch from India
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        Refund of the international freight and Canadian charges. Pickup, packing, storage and Indian export paperwork already done are not refunded. Goods are returned to the sender&rsquo;s address in India at the sender&rsquo;s cost, or held for collection
                      </td>
                    </tr>
                    <tr className="bg-[#eef1f0]/60">
                      <td className="py-3 px-4 font-semibold text-[#0b2f3a] sm:whitespace-nowrap">
                        After dispatch from India (in transit)
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        The booking cannot be cancelled. We will try to stop or redirect the shipment on request; any extra freight, storage and return charges are payable
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#0b2f3a] sm:whitespace-nowrap">
                        After arrival in Canada
                      </td>
                      <td className="py-3 px-4 text-[#51626a]">
                        The booking cannot be cancelled. Return to India, re-export or redirection can be arranged as a new service at current rates
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Changes instead of cancelling.</strong> Changing the delivery address, delivery date or service level is often cheaper than cancelling. Ask us before cancelling; changes after dispatch may cost extra.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Warehousing and storage contracts.</strong> Ongoing warehousing can be ended with 30 days&rsquo; written notice. Storage already used is charged in full, and goods must be collected or delivered before the notice period ends.
              </p>
            </section>

            {/* 3. Refunds */}
            <section id="3-refunds" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                3. Refunds
              </h2>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                Not refundable once the work is done or the cost is paid to a third party
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a] mb-4">
                <li>Pickup, packing and handling already completed</li>
                <li>Freight already paid to an airline, shipping line or courier</li>
                <li>Customs brokerage fees for entries already filed</li>
                <li>Storage already used, and re-delivery or return charges</li>
                <li>
                  Fees for permits, inspections or examinations ordered by the CBSA or another government agency
                </li>
                <li>
                  Charges caused by incorrect or incomplete information from the shipper or importer
                </li>
              </ul>

              <p className="mb-5">
                <strong className="text-[#0b2f3a]">Duties and taxes paid to the CBSA.</strong> Canadian duties, GST/HST and provincial taxes are collected by the Canada Border Services Agency (CBSA), not by DCW, so only the CBSA can refund them. For business (commercial) imports, the importer or its customs broker asks for a refund by filing an adjustment to the customs accounting declaration in the CARM Client Portal. For personal (non-commercial) goods, the request is made on CBSA Form B2G (Informal Adjustment Request). Our customs brokerage partner can help prepare the request (brokerage service fees may apply). Refund decisions and timelines are set by the CBSA.
              </p>

              <h3 className="text-base sm:text-lg font-bold text-[#0b2f3a] mb-2">
                How refunds are paid
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[#51626a]">
                <li>Approved refunds are paid within 10 business days of approval</li>
                <li>
                  Refunds go back to the original payment method; card refunds may take a few more days to show on your statement
                </li>
                <li>
                  Refunds are made in CAD. If you paid in another currency, the amount may differ because of exchange rates and bank fees, which we do not control
                </li>
                <li>
                  GST/HST charged on our own services is refunded in proportion to the amount refunded
                </li>
                <li>
                  If you owe DCW other amounts, we may deduct them from the refund and will show this on your refund statement
                </li>
              </ul>
            </section>

            {/* 4. When DCW cancels, and service problems */}
            <section
              id="4-when-dcw-cancels-and-service-problems"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                4. When DCW cancels, and service problems
              </h2>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">If we cancel before pickup</strong> because we cannot provide the service (for example, the pickup area is not serviceable or no carrier space is available), you get a full refund, including the admin fee.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">We may cancel or hold a shipment without refund</strong> if it contains prohibited or undeclared restricted items, if the declaration is false or incomplete, or if charges stay unpaid. Costs already incurred, fines and disposal or return charges remain payable, as set out in our{" "}
                <Link
                  href="/shipping-policy"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Shipping Policy
                </Link>
                .
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Delays.</strong> Transit times are estimates, so delays are not refunded, including delays caused by customs, weather, carriers or holidays. If a service with a written guaranteed delivery date is offered and missed solely through our own fault, we will refund the difference between that service and the standard service.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Lost or damaged shipments</strong> are handled as claims under section 7 of our{" "}
                <Link
                  href="/shipping-policy#7-delays-loss-damage-and-claims"
                  className="text-[#f05a28] font-semibold hover:underline"
                >
                  Shipping Policy
                </Link>
                , not as refunds. Please report them within the time limits listed there.
              </p>
              <p>
                <strong className="text-[#0b2f3a]">Service not provided.</strong> If we charge you for a service we did not provide, for example packing or storage that did not happen, we will refund that charge in full.
              </p>
            </section>

            {/* 5. How to request a cancellation or refund */}
            <section
              id="5-how-to-request-a-cancellation-or-refund"
              className="scroll-mt-24"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b2f3a] mb-3 pt-4 border-t border-[#d5dcdb]">
                5. How to request a cancellation or refund
              </h2>
              <ol className="list-decimal pl-6 space-y-2 text-[#51626a] mb-4">
                <li>
                  Email{" "}
                  <a
                    href="mailto:info@dcwsolution.ca"
                    className="text-[#f05a28] font-semibold hover:underline"
                  >
                    info@dcwsolution.ca
                  </a>{" "}
                  with the subject &ldquo;Cancellation&rdquo; or &ldquo;Refund request&rdquo; and your booking or tracking number.
                </li>
                <li>
                  Tell us the reason and, for refunds, which charges you are asking about.
                </li>
                <li>
                  We confirm receipt within 2 business days and send a written decision within 10 business days, showing any amounts deducted.
                </li>
                <li>Approved refunds are paid as set out in section 3.</li>
              </ol>

              <p className="mb-3">
                A cancellation takes effect when we confirm it in writing, not when your message is sent, so please contact us as early as possible.
              </p>
              <p className="mb-3">
                <strong className="text-[#0b2f3a]">Disagreements.</strong> If you disagree with a decision, reply to our decision email and a manager will review it within 10 business days. You can also contact your card issuer or your provincial consumer protection office.
              </p>
              <p className="mb-6">
                <strong className="text-[#0b2f3a]">Changes to this policy.</strong> We may update this policy from time to time. The version on this page on the date of your booking applies to that booking.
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

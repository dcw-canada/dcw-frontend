"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import InteractiveAbstractBg from "../../components/InteractiveAbstractBg";
import {
  CreditCard,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Phone,
  Mail,
  FileCheck2,
  ArrowRight,
  Receipt,
} from "lucide-react";
import { toast } from "react-toastify";

export default function MakePaymentPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    shipmentNumber: "",
    amount: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const parsedAmount = Number.parseFloat(formData.amount);
  const hasValidAmount = !Number.isNaN(parsedAmount) && parsedAmount > 0;
  const formattedAmount = hasValidAmount ? parsedAmount.toFixed(2) : "0.00";

  const handleAmountChange = (value: string) => {
    // Allow digits and at most one decimal point with up to 2 decimal places
    const cleaned = value.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) return;
    if (parts[1] && parts[1].length > 2) return;
    setFormData((prev) => ({ ...prev, amount: cleaned }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.shipmentNumber.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!hasValidAmount) {
      toast.error("Please enter a valid duty and tax amount in CAD.");
      return;
    }

    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const refCode = `DCW-PAY-${Date.now().toString().slice(-6)}`;
      setSubmittedRef(refCode);
      toast.success("Payment details submitted successfully.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      shipmentNumber: "",
      amount: "",
    });
    setSubmittedRef(null);
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#eef1f0] min-h-screen">
        {/* Top Navy Header Strip */}
        <section className="bg-[#0b2f3a] text-white border-b border-white/10">
          <div className="wrap py-8 sm:py-14">
            <div className="max-w-3xl reveal">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#ffd100] mb-4">
                <Lock size={13} />
                <span>Secure Customs &amp; Duty Settlement</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Duty and Tax Payment
              </h1>
              <p className="text-[#d5dcdb] text-sm sm:text-base mt-3 leading-relaxed max-w-2xl">
                Settle your Canadian customs duties, GST/HST, and clearance charges online in Canadian Dollars (CAD) to ensure prompt release and last-mile dispatch.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="relative overflow-hidden">
          <InteractiveAbstractBg variant="light" />
          <div className="wrap relative z-10 py-8 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left Column: Payment Form Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl border border-[#d5dcdb] shadow-sm p-5 sm:p-10 reveal-left">
              {submittedRef ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#1f8a5b]/10 text-[#1f8a5b] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={34} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#1f8a5b]">
                      Payment Request Recorded
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0b2f3a] mt-1">
                      Thank you, {formData.firstName}
                    </h2>
                    <p className="text-sm text-[#51626a] mt-2 max-w-md mx-auto">
                      Your duty and tax payment submission has been logged. A confirmation and receipt link will be sent to{" "}
                      <strong className="text-[#0b2f3a]">{formData.email}</strong>.
                    </p>
                  </div>

                  <div className="bg-[#eef1f0] rounded-2xl border border-[#d5dcdb] p-5 text-left max-w-md mx-auto space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#51626a]">Reference</span>
                      <span className="font-bold text-[#0b2f3a]">{submittedRef}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#51626a]">Payer</span>
                      <span className="font-semibold text-[#0b2f3a]">
                        {formData.firstName} {formData.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#51626a]">Shipment Number</span>
                      <span className="font-semibold text-[#0b2f3a]">
                        {formData.shipmentNumber}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-[#d5dcdb] flex justify-between gap-4 items-center">
                      <span className="font-bold text-[#0b2f3a]">Amount (CAD)</span>
                      <span className="text-lg font-black text-[#f05a28]">
                        C$ {formattedAmount}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="bg-[#0b2f3a] hover:bg-[#14434f] text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer"
                    >
                      Make Another Payment
                    </button>
                    <Link
                      href="/track-shipment"
                      className="bg-[#eef1f0] hover:bg-[#d5dcdb] text-[#0b2f3a] px-6 py-3 rounded-xl font-bold text-sm border border-[#d5dcdb] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Track Shipment</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-[#d5dcdb]">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#f05a28]">
                        Online Settlement
                      </span>
                      <h2 className="text-2xl font-black text-[#0b2f3a] mt-1">
                        Payment Details
                      </h2>
                      <p className="text-xs sm:text-sm text-[#51626a] mt-1">
                        Fields marked with <span className="text-[#f05a28] font-bold">*</span> are required.
                      </p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-[#0b2f3a]/5 text-[#0b2f3a] flex items-center justify-center shrink-0">
                      <CreditCard size={22} />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* First & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="payment-first-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0b2f3a] mb-2"
                        >
                          First name <span className="text-[#f05a28]">*</span>
                        </label>
                        <input
                          id="payment-first-name"
                          type="text"
                          required
                          autoComplete="given-name"
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              firstName: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/50 focus:bg-white px-4 py-3 text-sm font-medium text-[#0b2f3a] placeholder:text-[#51626a]/60 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/30 focus:border-[#f05a28] transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="payment-last-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0b2f3a] mb-2"
                        >
                          Last name <span className="text-[#f05a28]">*</span>
                        </label>
                        <input
                          id="payment-last-name"
                          type="text"
                          required
                          autoComplete="family-name"
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              lastName: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/50 focus:bg-white px-4 py-3 text-sm font-medium text-[#0b2f3a] placeholder:text-[#51626a]/60 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/30 focus:border-[#f05a28] transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="payment-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0b2f3a] mb-2"
                      >
                        Email <span className="text-[#f05a28]">*</span>
                      </label>
                      <input
                        id="payment-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/50 focus:bg-white px-4 py-3 text-sm font-medium text-[#0b2f3a] placeholder:text-[#51626a]/60 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/30 focus:border-[#f05a28] transition-all"
                      />
                    </div>

                    {/* Shipment Number */}
                    <div>
                      <label
                        htmlFor="payment-shipment-number"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0b2f3a] mb-2"
                      >
                        Shipment Number <span className="text-[#f05a28]">*</span>
                      </label>
                      <input
                        id="payment-shipment-number"
                        type="text"
                        required
                        placeholder="e.g. 123456789 or AWB / Tracking Number"
                        value={formData.shipmentNumber}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            shipmentNumber: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/50 focus:bg-white px-4 py-3 text-sm font-medium text-[#0b2f3a] placeholder:text-[#51626a]/60 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/30 focus:border-[#f05a28] transition-all"
                      />
                    </div>

                    {/* Duty and Tax Amount */}
                    <div>
                      <label
                        htmlFor="payment-amount"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0b2f3a] mb-2"
                      >
                        Enter your duty and tax amount{" "}
                        <span className="text-[#f05a28]">*</span>
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-4 text-sm font-black text-[#0b2f3a] select-none">
                          C$
                        </span>
                        <input
                          id="payment-amount"
                          type="text"
                          inputMode="decimal"
                          required
                          placeholder="100.00"
                          value={formData.amount}
                          onChange={(e) => handleAmountChange(e.target.value)}
                          className="w-full rounded-xl border border-[#d5dcdb] bg-[#eef1f0]/50 focus:bg-white pl-12 pr-16 py-3 text-sm font-bold text-[#0b2f3a] placeholder:text-[#51626a]/60 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/30 focus:border-[#f05a28] transition-all"
                        />
                        <span className="absolute right-4 text-xs font-bold uppercase tracking-wider text-[#51626a] select-none">
                          CAD
                        </span>
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-[#f05a28] hover:bg-[#c2410c] disabled:opacity-60 text-white py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base shadow-md hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Lock size={16} />
                        <span>{submitting ? "Processing..." : "Pay now"}</span>
                      </button>
                      <p className="text-[11px] text-[#51626a] text-center mt-3">
                        By submitting, you confirm the shipment details above and agree to our{" "}
                        <Link
                          href="/terms-and-conditions"
                          className="text-[#0b2f3a] font-semibold hover:underline"
                        >
                          Terms &amp; Conditions
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy-policy"
                          className="text-[#0b2f3a] font-semibold hover:underline"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Right Column: Payment Summary & Trust Info */}
            <aside className="lg:col-span-5 space-y-6 reveal-right delay-100">
              {/* Live Summary Card */}
              <div className="bg-[#0b2f3a] text-white rounded-3xl p-6 sm:p-8 shadow-md">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#ffd100]">
                    Payment Summary
                  </span>
                  <Receipt size={18} className="text-[#ffd100]" />
                </div>

                <div className="space-y-3 py-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d5dcdb]">Shipment Number</span>
                    <span className="font-bold text-white truncate max-w-[180px]">
                      {formData.shipmentNumber.trim() || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d5dcdb]">Receipt Email</span>
                    <span className="font-semibold text-white truncate max-w-[200px]">
                      {formData.email.trim() || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#d5dcdb]">Currency</span>
                    <span className="font-semibold text-white">CAD (C$)</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-bold text-[#d5dcdb]">
                    Total Duty &amp; Tax
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-[#ffd100]">
                    C$ {formattedAmount}
                  </span>
                </div>
              </div>

              {/* Verification & Support Card */}
              <div className="bg-white rounded-3xl border border-[#d5dcdb] p-6 sm:p-8 space-y-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#1f8a5b]/10 text-[#1f8a5b] shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#0b2f3a]">
                      CBSA &amp; Customs Clearance
                    </h3>
                    <p className="text-xs sm:text-sm text-[#51626a] mt-1 leading-relaxed">
                      Payments are applied directly toward your shipment&rsquo;s Canadian customs duties, GST/HST, and brokerage release fees.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[#f05a28]/10 text-[#f05a28] shrink-0">
                    <FileCheck2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#0b2f3a]">
                      Prompt Dispatch After Settlement
                    </h3>
                    <p className="text-xs sm:text-sm text-[#51626a] mt-1 leading-relaxed">
                      Once duty and tax charges are confirmed, your shipment is released from our Vancouver (YVR) or Toronto (YYZ) hub for final-mile delivery.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#d5dcdb] space-y-2 text-xs sm:text-sm">
                  <p className="font-bold text-[#0b2f3a]">
                    Need help verifying your duty amount?
                  </p>
                  <div className="flex flex-wrap gap-4 text-[#51626a]">
                    <a
                      href="tel:+16046094168"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0b2f3a] hover:text-[#f05a28] transition-colors"
                    >
                      <Phone size={14} className="text-[#f05a28]" />
                      <span>(604) 609-4168</span>
                    </a>
                    <a
                      href="mailto:info@dcwsolution.ca"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0b2f3a] hover:text-[#f05a28] transition-colors"
                    >
                      <Mail size={14} className="text-[#f05a28]" />
                      <span>info@dcwsolution.ca</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

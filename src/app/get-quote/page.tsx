"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  Loader2,
  PackageCheck,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Weight,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import api from "@/lib/api";
import { toast } from "react-toastify";

const INDIAN_STATES = [
  { value: "PB", label: "Punjab" },
  { value: "HR", label: "Haryana" },
  { value: "RJ", label: "Rajasthan" },
  { value: "GJ", label: "Gujarat" },
  { value: "BOM", label: "Maharashtra (Mumbai)" },
  { value: "UP", label: "Uttar Pradesh" },
  { value: "DL", label: "Delhi" },
  { value: "KA", label: "Karnataka" },
  { value: "TN", label: "Tamil Nadu" },
  { value: "TS", label: "Telangana" },
  { value: "WB", label: "West Bengal" },
  { value: "KL", label: "Kerala" },
  { value: "AP", label: "Andhra Pradesh" },
  { value: "MP", label: "Madhya Pradesh" },
  { value: "OTHER", label: "Other (Rest of India)" },
];

export default function GetQuotePage() {
  const [weight, setWeight] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);
    if (!weight || Number(weight) <= 0) {
      const msg = "Please enter a valid weight.";
      toast.error(msg);
      return setError(msg);
    }
    if (!state) {
      const msg = "Please select the origin state.";
      toast.error(msg);
      return setError(msg);
    }

    setLoading(true);
    try {
      const { data } = await api.post("/rates/calculate", {
        weight: Number(weight),
        state,
      });
      if (data.success) {
        setResult(data.data);
        toast.success("Instant shipping quote calculated!");
      }
    } catch (err: any) {
      const msg = err.response?.data?.error || "Failed to calculate rate.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const formatCAD = (amount: number) =>
    new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
    }).format(amount);

  return (
    <div className="min-h-screen bg-[#eef1f0] text-[#0b2f3a] font-[Archivo] flex flex-col antialiased">
      <Navbar />

      <section className="relative bg-[#0b2f3a] overflow-hidden min-h-[180px] sm:min-h-[220px] flex items-center py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl w-full mx-auto flex flex-col relative z-10 gap-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-white/50">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white">Get a Quote</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#ffd100] bg-white/10 px-3 py-1 rounded-full mb-2">
                <Sparkles size={13} /> India ➔ Canada Lane
              </span>
              <h1 className="text-2xl sm:text-[32px] md:text-[44px] font-black text-white leading-tight">
                India to Canada Shipping Rates
              </h1>
            </div>

            <Link
              href="/india-to-canada"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-2.5 rounded-xl transition"
            >
              <span>View Dedicated India Service Page</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 shadow-sm border border-[#d5dcdb] flex flex-col reveal-left">
            <div className="mb-6">
              <div className="border border-[#f05a28]/50 text-[#f05a28] bg-[#f05a28]/10 rounded-full px-4 py-1 text-[11px] font-black w-fit mb-4">
                Instant Rate Estimator
              </div>
              <h2 className="text-3xl font-black text-[#0b2f3a]">
                Calculate your shipment
              </h2>
              <p className="text-xs text-[#51626a] mt-1.5">
                Calculate indicative door-to-door courier charges from India to
                destinations across Canada.
              </p>
            </div>

            <form onSubmit={handleCalculate} className="flex flex-col gap-5">
              <div>
                <label className="text-[11px] font-bold text-[#51626a] uppercase ml-1 mb-1 block">
                  Origin State (India)
                </label>
                <div className="relative">
                  <MapPin
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#51626a]"
                  />
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-white text-[#0b2f3a] text-sm font-medium rounded-xl pl-10 pr-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/20 focus:border-[#f05a28] appearance-none border border-[#d5dcdb] hover:border-[#b0bcba] cursor-pointer transition-all duration-200"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#51626a] pointer-events-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#51626a] uppercase ml-1 mb-1 block">
                  Shipment Weight (KG)
                </label>
                <div className="relative">
                  <Weight
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#51626a]"
                  />
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 5.5"
                    className="w-full bg-white text-[#0b2f3a] text-sm font-medium rounded-xl pl-10 pr-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/20 focus:border-[#f05a28] border border-[#d5dcdb] hover:border-[#b0bcba] transition-all duration-200"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group bg-[#f05a28] hover:bg-[#c2410c] disabled:opacity-60 text-white font-bold text-sm py-4 px-6 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md hover:shadow-orange-500/25 flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />{" "}
                    Calculating...
                  </>
                ) : (
                  <>
                    Calculate Rate <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 reveal-right">
            {!result && !loading && (
              <div className="bg-white rounded-2xl sm:rounded-[2rem] p-8 sm:p-14 flex flex-col items-center justify-center text-center gap-4 flex-1 shadow-sm border border-[#d5dcdb]">
                <PackageCheck size={56} className="text-[#d5dcdb]" />
                <div>
                  <p className="text-[#0b2f3a] font-bold text-lg">
                    Ready to calculate
                  </p>
                  <p className="text-[#51626a] text-sm mt-1 max-w-sm">
                    Select your state and enter the weight to see instant bulk
                    shipping rates to Canada.
                  </p>
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-white rounded-2xl sm:rounded-[2rem] p-8 sm:p-14 flex flex-col items-center justify-center gap-4 flex-1 shadow-sm border border-[#d5dcdb]">
                <Loader2 size={44} className="text-[#f05a28] animate-spin" />
                <p className="text-[#51626a] text-sm font-medium">
                  Fetching live rates from database...
                </p>
              </div>
            )}

            {result && (
              <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="bg-white rounded-2xl sm:rounded-[2rem] border-2 border-[#f05a28] p-5 sm:p-8 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#f05a28]/10 rounded-bl-full -z-10 opacity-50" />
                  <div className="flex items-center gap-2 mb-6">
                    <CheckCircle2 size={20} className="text-[#f05a28]" />
                    <h3 className="font-black text-[#0b2f3a] text-lg">
                      Quote Calculated Successfully
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-[#eef1f0] p-4 rounded-xl transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] text-[#51626a] uppercase font-bold mb-1">
                        Origin Zone
                      </p>
                      <p className="font-bold text-[#0b2f3a]">{result.zone}</p>
                    </div>
                    <div className="bg-[#eef1f0] p-4 rounded-xl transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] text-[#51626a] uppercase font-bold mb-1">
                        Weight Slab
                      </p>
                      <p className="font-bold text-[#0b2f3a]">
                        {result.slabLabel}
                      </p>
                    </div>
                    <div className="bg-[#eef1f0] p-4 rounded-xl transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] text-[#51626a] uppercase font-bold mb-1">
                        Rate / KG
                      </p>
                      <p className="font-bold text-[#0b2f3a]">
                        {formatCAD(result.pricePerKg)}
                      </p>
                    </div>
                    <div className="bg-[#eef1f0] p-4 rounded-xl transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] text-[#51626a] uppercase font-bold mb-1">
                        Transit Time
                      </p>
                      <p className="font-bold text-[#0b2f3a] text-sm">
                        {result.transitTime.split(" ").slice(0, 3).join(" ")}...
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0b2f3a] p-6 rounded-2xl">
                    <div>
                      <p className="text-white/60 text-xs font-semibold mb-1 uppercase tracking-wider">
                        Total Estimated Cost
                      </p>
                      <p className="text-3xl font-black text-white">
                        {formatCAD(result.totalPrice)}
                      </p>
                      <p className="text-white/50 text-xs mt-1">
                        For {result.weight} KG shipping to Canada
                      </p>
                    </div>

                    {/* ONLY CTA for India-to-Canada shipment quotations is "Contact Us" */}
                    <Link
                      href="/india-to-canada#contact"
                      className="group shrink-0 bg-[#f05a28] hover:bg-[#c2410c] text-white font-black text-sm py-3.5 px-8 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 shadow-md hover:shadow-orange-500/25 w-full md:w-auto justify-center"
                    >
                      Contact Us <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </Link>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#51626a]">
                    <ShieldCheck size={16} className="text-[#1f8a5b] shrink-0" />
                    <span>
                      For India-to-Canada shipment quotations, our team verifies
                      packaging, commodity clearance, and schedules pickup via
                      Contact Us.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

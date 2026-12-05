"use client";

import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Loader2,
  Receipt,
  Printer,
  Eye,
  X,
  CheckCircle2,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../lib/api";

interface Booking {
  id?: string;
  _id?: string;
  awbNo: string;
  shipper: any;
  receiver: any;
  boxes: any[];
  rateDetails: any;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
  paidAt?: string;
  dueDate?: string;
}

const DCW = {
  name: "DCWSolutions Inc.",
  fullAddress: "115-6086 RUSS BAKER WAY, RICHMOND BC V7B1B4, CANADA",
  gst: "123456789 RT0001",
  email: "info@dcwsolutions.ca",
  website: "www.dcwsolutions.ca",
  logo: "/images/logo-icon.svg",
};

const formatMoney = (n: number | undefined) => `CA$${(n ?? 0).toFixed(2)}`;

const formatDate = (iso: string | undefined) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const totalBoxes = (b: Booking) =>
  (b.boxes || []).reduce((sum, box) => sum + Number(box.quantity ?? 1), 0);

export default function InvoicesPanel() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState<Booking | null>(null);

  const fetchBookings = async (showToast = false) => {
    setLoading(true);
    try {
      const { data } = await api.get("/bookings");
      const list = Array.isArray(data)
        ? data
        : data.bookings || data.data || [];
      setBookings(list.filter((b: Booking) => b.status === "CONFIRMED"));
      if (showToast) {
        toast.success("Confirmed bookings refreshed.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load confirmed bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filtered = bookings.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.awbNo?.toLowerCase().includes(q) ||
      b.shipper?.shipperName?.toLowerCase().includes(q) ||
      b.receiver?.receiverName?.toLowerCase().includes(q)
    );
  });

  const printInvoice = (b: Booking) => {
    const html = buildInvoiceHTML(b);
    const win = window.open("", "_blank", "width=900,height=1100");
    if (!win) {
      toast.error(
        "Pop-up blocked. Please allow pop-ups to download the invoice.",
      );
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    toast.info(`Opening printable invoice for ${b.awbNo}...`);
    win.onload = () => {
      setTimeout(() => {
        win.focus();
        win.print();
      }, 300);
    };
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51626a]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AWB, Shipper, Receiver..."
            className="pl-8 pr-3 py-2 rounded-lg border border-[#d5dcdb] text-sm w-72 focus:outline-none focus:ring-2 focus:ring-[#f05a28]/20 focus:border-[#f05a28]"
          />
        </div>
        <button
          onClick={() => fetchBookings(true)}
          className="px-3 py-2 bg-[#eef1f0] hover:bg-[#d5dcdb] rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
        <span className="text-sm text-[#51626a] ml-auto">
          {filtered.length} confirmed booking
          {filtered.length === 1 ? "" : "s"} ready for invoice
        </span>
      </div>

      {/* Table */}
      <div className="border border-[#d5dcdb] rounded-xl overflow-hidden bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-[#51626a]">
            <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-[#51626a]">
            <Receipt className="w-10 h-10 mx-auto mb-2 opacity-40" />
            <div className="font-semibold">No confirmed bookings yet.</div>
            <div className="text-xs mt-1">
              Invoices only appear once a booking is marked{" "}
              <span className="font-mono font-bold">CONFIRMED</span> from the
              Bookings tab.
            </div>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-[#eef1f0] text-[#0b2f3a] text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">AWB / Date</th>
                <th className="text-left px-4 py-3">Bill To</th>
                <th className="text-left px-4 py-3">Ship To</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const id = b.id || b._id || b.awbNo;
                return (
                  <tr
                    key={id}
                    className="border-t border-[#d5dcdb]/60 hover:bg-[#eef1f0]/50"
                  >
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-[#f05a28]">
                        {b.awbNo}
                      </div>
                      <div className="text-xs text-[#51626a] mt-0.5">
                        {formatDate(b.createdAt)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#0b2f3a]">
                        {b.shipper?.shipperName}
                      </div>
                      <div className="text-xs text-[#51626a]">
                        {b.shipper?.shipperCity}, {b.shipper?.shipperState}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#0b2f3a]">
                        {b.receiver?.receiverName}
                      </div>
                      <div className="text-xs text-[#51626a]">
                        {b.receiver?.receiverCity}, {b.receiver?.receiverState}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[#0b2f3a]">
                      {formatMoney(b.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> CONFIRMED
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => setPreview(b)}
                        className="text-xs font-semibold text-[#0b2f3a] hover:text-[#f05a28] mr-3 inline-flex items-center gap-1"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4 inline" />
                      </button>
                      <button
                        onClick={() => printInvoice(b)}
                        className="text-xs font-bold bg-[#f05a28] hover:bg-[#c2410c] text-white px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition"
                        title="Download / Print Invoice"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-[#0b2f3a]/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-[850px] shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#d5dcdb] sticky top-0 bg-white z-10">
              <h2 className="font-bold text-[#0b2f3a]">
                Invoice Preview —{" "}
                <span className="text-[#f05a28] font-mono">
                  {preview.awbNo}
                </span>
              </h2>
              <button
                onClick={() => setPreview(null)}
                className="text-[#51626a] hover:text-[#0b2f3a]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-0 bg-white">
              <div
                className="bg-white mx-auto"
                dangerouslySetInnerHTML={{
                  __html: buildInvoiceBodyHTML(preview),
                }}
              />
            </div>

            <div className="px-6 py-4 border-t border-[#d5dcdb] flex justify-end gap-2 bg-white rounded-b-2xl">
              <button
                onClick={() => setPreview(null)}
                className="px-4 py-2 bg-[#eef1f0] rounded-lg text-sm font-semibold hover:bg-[#d5dcdb]"
              >
                Close
              </button>
              <button
                onClick={() => printInvoice(preview)}
                className="px-4 py-2 bg-[#f05a28] hover:bg-[#c2410c] text-white rounded-lg text-sm font-bold flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Download / Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================================================================== */
/* INVOICE HTML BUILDERS                                                */
/* ==================================================================== */

function buildInvoiceBodyHTML(b: Booking): string {
  const boxes = b.boxes || [];
  const totalWeight = boxes.reduce(
    (sum, box) => sum + Number(box.weightKg ?? 0),
    0,
  );
  const qty = totalBoxes(b) || 1;
  const amount = b.totalAmount ?? 0;

  // Package details table rows
  const packageRows = boxes.length
    ? boxes
        .map(
          (box: any, i: number) => `
      <tr style="border-bottom:1px solid #f3f4f6;page-break-inside:avoid;">
        <td style="padding:10px 16px;font-size:12px;color:#0b2f3a;">Box #${i + 1}</td>
        <td style="padding:10px 16px;font-size:12px;color:#0b2f3a;">${box.weightKg ?? "—"} kg</td>
        <td style="padding:10px 16px;font-size:12px;color:#0b2f3a;">${box.lengthCm ?? "—"} × ${box.widthCm ?? "—"} × ${box.heightCm ?? "—"}</td>
        <td style="padding:10px 16px;font-size:12px;color:#0b2f3a;">Air Freight</td>
      </tr>`,
        )
        .join("")
    : `<tr><td colspan="4" style="padding:10px 16px;font-size:12px;color:#51626a;">No package details available.</td></tr>`;

  // Main item description row
  const mainItemDetails = boxes.length
    ? boxes
        .map(
          (box: any, i: number) =>
            `<div style="font-size:11px;color:#51626a;margin-top:4px;">${box.quantity ?? 1} Box | ${box.weightKg ?? "—"} kg ${
              box.lengthCm
                ? `| ${box.lengthCm} × ${box.widthCm} × ${box.heightCm} cm`
                : ""
            } | AWB: ${b.awbNo}</div>`,
        )
        .join("")
    : `<div style="font-size:11px;color:#51626a;margin-top:4px;">1 Box | ${totalWeight} kg | AWB: ${b.awbNo}</div>`;

  return `
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;color:#0b2f3a;background:#ffffff;width:100%;display:flex;flex-direction:column;flex:1;line-height:1.4;text-align:left;">

      <!-- 1. TOP DARK HEADER -->
      <div style="background:#1a2536;min-height:88px;padding:22px 40px;display:flex;justify-content:space-between;align-items:center;gap:24px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${DCW.logo}" alt="DCW" style="display:block;flex-shrink:0;width:44px;height:44px;object-fit:contain;background:#fff;border-radius:6px;padding:5px;box-sizing:border-box;" />
          <div style="font-size:22px;line-height:1;font-weight:900;color:#ffffff;letter-spacing:-0.02em;white-space:nowrap;">DCW<span style="font-weight:400;">Solutions Inc.</span></div>
        </div>
        <div style="font-size:26px;line-height:1;font-weight:900;color:#f05a28;letter-spacing:0.04em;">INVOICE</div>
      </div>

      <!-- 2. SUB-HEADER -->
      <div style="padding:20px 40px;display:flex;justify-content:space-between;align-items:flex-start;gap:32px;border-bottom:2px solid #f05a28;">
        <div style="flex:1;min-width:0;font-size:11px;color:#51626a;line-height:1.8;">
          <div>${DCW.fullAddress}</div>
          <div>GST/HST No.: ${DCW.gst}</div>
          <div>${DCW.email} | ${DCW.website}</div>
        </div>
        <div style="flex-shrink:0;font-size:11px;text-align:right;line-height:1.8;white-space:nowrap;">
          <div><span style="font-weight:800;color:#1a2536;">Invoice #</span> <span style="font-family:'Courier New',monospace;font-weight:700;">${b.awbNo}</span></div>
          <div><span style="color:#51626a;">Date:</span> ${formatDate(b.createdAt)}</div>
          <div><span style="color:#51626a;">Due Date:</span> ${formatDate(
            b.dueDate ||
              new Date(
                new Date(b.createdAt).getTime() + 30 * 24 * 60 * 60 * 1000,
              ).toISOString(),
          )}</div>
          <div><span style="color:#51626a;">Paid On:</span> ${formatDate(b.paidAt || b.createdAt)}</div>
        </div>
      </div>

      <!-- 3. FROM / BILL TO -->
      <div style="padding:24px 40px;display:flex;justify-content:space-between;align-items:flex-start;gap:40px;">
        <div style="flex:1;min-width:0;">
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">FROM</div>
          <div style="font-size:13px;font-weight:800;color:#1a2536;">${DCW.name.toUpperCase()}</div>
          <div style="font-size:12px;color:#51626a;line-height:1.6;margin-top:4px;">
            115-6086 Russ Baker Way<br/>
            Richmond, BC V7B 1B4<br/>
            Canada
          </div>
        </div>
        <div style="flex:1;min-width:0;text-align:right;overflow-wrap:break-word;">
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">BILL TO</div>
          <div style="font-size:13px;font-weight:800;color:#1a2536;">${b.shipper?.shipperName ?? "Customer"}</div>
          <div style="font-size:12px;color:#51626a;line-height:1.6;margin-top:4px;">
            ${b.shipper?.shipperAddress ?? "—"}<br/>
            ${b.shipper?.shipperCity ? b.shipper.shipperCity + ", " + b.shipper.shipperState + ", India" : ""}<br/>
            Phone: ${b.shipper?.shipperPhone ?? "—"}
          </div>
        </div>
      </div>

      <!-- 4. AWB STRIP -->
      <div style="margin:0 40px;background:#f8fafc;border-radius:8px;padding:16px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:20px;">
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">AWB NO.</div>
          <div style="font-size:13px;font-weight:900;color:#1a2536;font-family:'Courier New',monospace;margin-top:6px;">${b.awbNo}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">SHIP DATE</div>
          <div style="font-size:13px;font-weight:700;color:#1a2536;margin-top:6px;">${formatDate(b.createdAt)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">SHIP TO</div>
          <div style="font-size:13px;font-weight:700;color:#1a2536;margin-top:6px;">${b.receiver?.receiverCity ?? "—"}, Canada</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">AMOUNT PAID</div>
          <div style="font-size:15px;font-weight:900;color:#1f8a5b;margin-top:5px;white-space:nowrap;">${formatMoney(amount)}</div>
        </div>
      </div>

      <!-- 5. ITEM TABLE -->
      <div style="padding:24px 40px 12px;">
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="background:#1a2536;color:#ffffff;">
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;">Item Description</th>
              <th style="text-align:center;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:60px;">Qty</th>
              <th style="text-align:right;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:120px;white-space:nowrap;">Rate (CAD)</th>
              <th style="text-align:right;padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.05em;width:120px;white-space:nowrap;">Amount (CAD)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom:1px solid #e5e7eb;">
              <td style="padding:14px 16px;font-size:12px;color:#1a2536;vertical-align:top;">
                <div style="font-weight:700;margin-bottom:2px;">India to Canada — Door to Door Shipping</div>
                ${mainItemDetails}
              </td>
              <td style="padding:14px 16px;font-size:12px;color:#1a2536;text-align:center;vertical-align:top;">${qty}</td>
              <td style="padding:14px 16px;font-size:12px;color:#1a2536;text-align:right;vertical-align:top;white-space:nowrap;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
              <td style="padding:14px 16px;font-size:12px;color:#1a2536;text-align:right;vertical-align:top;white-space:nowrap;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 6. TOTALS BLOCK -->
      <div style="padding:0 40px;display:flex;justify-content:flex-end;page-break-inside:avoid;">
        <table style="border-collapse:collapse;min-width:320px;font-size:12px;">
          <tr>
            <td style="padding:6px 16px;color:#51626a;">Subtotal</td>
            <td style="padding:6px 16px;text-align:right;white-space:nowrap;color:#1a2536;font-family:'Courier New',monospace;">${formatMoney(amount)}</td>
          </tr>
          <tr>
            <td style="padding:6px 16px;color:#51626a;">GST (0% — Export Service)</td>
            <td style="padding:6px 16px;text-align:right;white-space:nowrap;color:#1a2536;font-family:'Courier New',monospace;">CA$0.00</td>
          </tr>
          <tr>
            <td style="padding:6px 16px 10px;color:#51626a;">HST / PST</td>
            <td style="padding:6px 16px 10px;text-align:right;white-space:nowrap;color:#1a2536;font-family:'Courier New',monospace;">CA$0.00</td>
          </tr>
          <tr style="background:#ecfdf5;border-top:2px solid #1a2536;">
            <td style="padding:10px 16px;font-weight:800;color:#1a2536;">Amount Paid (${formatDate(b.paidAt || b.createdAt)})</td>
            <td style="padding:10px 16px;text-align:right;white-space:nowrap;font-weight:800;color:#1a2536;font-family:'Courier New',monospace;">− ${formatMoney(amount)}</td>
          </tr>
          <tr style="background:#ecfdf5;">
            <td style="padding:10px 16px;font-weight:900;color:#1a2536;text-transform:uppercase;">BALANCE DUE</td>
            <td style="padding:10px 16px;text-align:right;white-space:nowrap;font-weight:900;color:#1f8a5b;font-family:'Courier New',monospace;font-size:13px;">CA$0.00</td>
          </tr>
        </table>
      </div>

      <!-- 7. PACKAGE DETAILS -->
      <div style="padding:24px 40px;flex:1;">
        <div style="font-size:12px;font-weight:900;color:#1a2536;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:12px;">PACKAGE DETAILS</div>
        <table style="width:100%;border-collapse:collapse;background:#ffffff;table-layout:fixed;">
          <thead>
            <tr style="background:#f8fafc;border-bottom:1px solid #e5e7eb;">
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#1a2536;">Box #</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#1a2536;">Weight</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#1a2536;">Dimensions (cm)</th>
              <th style="text-align:left;padding:10px 16px;font-size:11px;font-weight:700;color:#1a2536;">Service</th>
            </tr>
          </thead>
          <tbody>
            ${packageRows}
          </tbody>
        </table>
      </div>

      <!-- 8. FOOTER -->
      <div style="background:#1a2536;padding:16px 40px;display:flex;justify-content:space-between;align-items:center;gap:24px;margin-top:auto;page-break-inside:avoid;">
        <div style="font-size:10px;color:#a1a1aa;">
          DCW Solutions Inc. · 115-6086 Russ Baker Way, Richmond BC V7B1B4, Canada · GST/HST: ${DCW.gst}
        </div>
        <div style="font-size:10px;color:#a1a1aa;white-space:nowrap;">
          Page 1 of 1
        </div>
      </div>

    </div>
  `;
}

function buildInvoiceHTML(b: Booking): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice ${b.awbNo}</title>
  <style>
    /* Always portrait; fills A4 or Letter edge to edge */
    @page { size: portrait; margin: 0; }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    html, body { margin: 0; padding: 0; background: #ffffff; }

    /* Full page; footer stays at the bottom */
    .invoice-page {
      width: 100%;
      min-height: calc((100vh - 2px) / var(--zoom, 1)); /* footer at bottom */
      display: flex;
      flex-direction: column;
    }
  </style>
</head>
<body>
  <div class="invoice-page">
    ${buildInvoiceBodyHTML(b)}
  </div>
  <script>
    // Keep the invoice on one page: shrink it only if it is too tall
    (function () {
      var page = document.querySelector(".invoice-page");
      page.style.width = "794px"; // A4 width
      page.style.minHeight = "0";
      var zoom = Math.min(1, 1030 / page.scrollHeight); // fits Letter height
      page.style.width = "";
      page.style.minHeight = "";
      page.style.setProperty("--zoom", zoom);
      page.style.zoom = zoom;
    })();
  </script>
</body>
</html>`;
}
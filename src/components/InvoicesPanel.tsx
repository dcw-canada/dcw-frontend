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
}

const DCW = {
  name: "DCW SOLUTIONS INC",
  address: "115-6086 RUSS BAKER WAY",
  city: "RICHMOND BC V7B1B4",
  logo: "/images/logo-icon.svg",
};

const formatMoney = (n: number | undefined) => `US$${(n ?? 0).toFixed(2)}`;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

const totalBoxes = (b: Booking) =>
  (b.boxes || []).reduce((sum, box) => sum + Number(box.quantity ?? 1), 0);

export default function InvoicesPanel() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/bookings");
      const list = Array.isArray(data)
        ? data
        : data.bookings || data.data || [];
      setBookings(list.filter((b: Booking) => b.status === "CONFIRMED"));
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
    const win = window.open("", "_blank", "width=900,height=1000");
    if (!win) {
      toast.error(
        "Pop-up blocked. Please allow pop-ups to download the invoice.",
      );
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.onload = () => {
      setTimeout(() => {
        win.focus();
        win.print();
      }, 300);
    };
  };

  return (
    <div className="space-y-4">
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
          onClick={fetchBookings}
          className="px-3 py-2 bg-[#eef1f0] hover:bg-[#d5dcdb] rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
        <span className="text-sm text-[#51626a] ml-auto">
          {filtered.length} confirmed booking
          {filtered.length === 1 ? "" : "s"} ready for invoice
        </span>
      </div>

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

      {preview && (
        <div className="fixed inset-0 z-50 bg-[#0b2f3a]/60 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl">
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

            <div className="p-6 bg-[#eef1f0]">
              <div
                className="bg-white shadow-lg mx-auto"
                style={{ maxWidth: "800px" }}
                dangerouslySetInnerHTML={{
                  __html: buildInvoiceBodyHTML(preview),
                }}
              />
            </div>

            <div className="px-6 py-4 border-t border-[#d5dcdb] flex justify-end gap-2">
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
  const rate = b.totalAmount ?? 0;

  const itemsRows = `
    <tr>
      <td style="padding:14px 12px;border-bottom:1px solid #e5e7eb;color:#0b2f3a;">India to Canada Door to Door</td>
      <td style="padding:14px 12px;border-bottom:1px solid #e5e7eb;color:#0b2f3a;text-align:center;">${qty}</td>
      <td style="padding:14px 12px;border-bottom:1px solid #e5e7eb;color:#0b2f3a;text-align:right;font-family:'Courier New',monospace;">${formatMoney(rate)}</td>
      <td style="padding:14px 12px;border-bottom:1px solid #e5e7eb;color:#0b2f3a;text-align:right;font-family:'Courier New',monospace;font-weight:600;">${formatMoney(rate * qty)}</td>
    </tr>`;

  const boxDetails = boxes.length
    ? `
    <div style="margin-top:24px;">
      <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">Package Details</div>
      <table style="width:100%;border-collapse:collapse;font-size:12px;color:#0b2f3a;">
        <thead>
          <tr style="background:#eef1f0;">
            <th style="text-align:left;padding:6px 8px;border:1px solid #d5dcdb;">Box #</th>
            <th style="text-align:right;padding:6px 8px;border:1px solid #d5dcdb;">Weight</th>
            <th style="text-align:right;padding:6px 8px;border:1px solid #d5dcdb;">Dimensions</th>
          </tr>
        </thead>
        <tbody>
          ${boxes
            .map(
              (box: any, i: number) => `
            <tr>
              <td style="padding:6px 8px;border:1px solid #d5dcdb;font-weight:600;">Box #${i + 1}</td>
              <td style="padding:6px 8px;border:1px solid #d5dcdb;text-align:right;">${box.weightKg ?? "—"} kg</td>
              <td style="padding:6px 8px;border:1px solid #d5dcdb;text-align:right;">${box.lengthCm ?? "—"} × ${box.widthCm ?? "—"} × ${box.heightCm ?? "—"} cm</td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>`
    : "";

  return `
    <div style="padding:48px 56px;font-family:'Helvetica Neue',Arial,sans-serif;color:#0b2f3a;background:#ffffff;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #0b2f3a;padding-bottom:24px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <img src="${DCW.logo}" alt="DCW" style="width:52px;height:52px;object-fit:contain;" />
          <div>
            <div style="font-size:22px;font-weight:900;letter-spacing:-0.02em;color:#0b2f3a;">DCW</div>
            <div style="font-size:14px;font-weight:600;color:#51626a;">Solutions Inc.</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:32px;font-weight:900;color:#f05a28;letter-spacing:0.02em;">INVOICE</div>
          <div style="font-size:13px;font-family:'Courier New',monospace;color:#0b2f3a;font-weight:700;margin-top:2px;"># ${b.awbNo}</div>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;margin-top:28px;">
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:6px;">From</div>
          <div style="font-size:14px;font-weight:800;color:#0b2f3a;">${DCW.name}</div>
          <div style="font-size:12px;color:#51626a;line-height:1.5;">${DCW.address}<br/>${DCW.city}</div>
        </div>
        <div style="text-align:right;min-width:260px;">
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:6px;">Bill To</div>
          <div style="font-size:14px;font-weight:800;color:#0b2f3a;">${b.shipper?.shipperName ?? "Customer"}</div>
          <div style="font-size:12px;color:#51626a;line-height:1.5;">
            ${b.shipper?.shipperAddress ?? ""}
            ${b.shipper?.shipperCity ? "<br/>" + b.shipper.shipperCity + (b.shipper.shipperState ? ", " + b.shipper.shipperState : "") : ""}
            ${b.shipper?.shipperPhone ? "<br/>" + b.shipper.shipperPhone : ""}
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;margin-top:28px;background:#eef1f0;padding:16px 20px;border-radius:10px;">
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">Date</div>
          <div style="font-size:13px;font-weight:700;color:#0b2f3a;margin-top:3px;">${formatDate(b.createdAt)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">AWB No</div>
          <div style="font-size:13px;font-weight:700;color:#0b2f3a;font-family:'Courier New',monospace;margin-top:3px;">${b.awbNo}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">Ship To</div>
          <div style="font-size:13px;font-weight:700;color:#0b2f3a;margin-top:3px;">${b.receiver?.receiverCity ?? "—"}, Canada</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;font-weight:800;color:#51626a;letter-spacing:0.1em;text-transform:uppercase;">Balance Due</div>
          <div style="font-size:18px;font-weight:900;color:#f05a28;margin-top:1px;">${formatMoney(b.totalAmount)}</div>
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-top:28px;">
        <thead>
          <tr style="background:#0b2f3a;">
            <th style="text-align:left;padding:10px 12px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">Item</th>
            <th style="text-align:center;padding:10px 12px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">Qty</th>
            <th style="text-align:right;padding:10px 12px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">Rate</th>
            <th style="text-align:right;padding:10px 12px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
          <tr>
            <td colspan="3" style="padding:14px 12px;text-align:right;font-weight:800;color:#0b2f3a;">Total:</td>
            <td style="padding:14px 12px;text-align:right;font-family:'Courier New',monospace;font-weight:900;color:#f05a28;font-size:16px;">${formatMoney(b.totalAmount)}</td>
          </tr>
        </tbody>
      </table>

      ${boxDetails}

      <div style="margin-top:48px;padding-top:16px;border-top:1px solid #d5dcdb;font-size:11px;color:#51626a;text-align:center;">
        Thank you for choosing DCW Solutions Inc. · ${DCW.address}, ${DCW.city}
        ${totalWeight > 0 ? `· Total weight: ${totalWeight.toFixed(2)} kg` : ""}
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
    * { box-sizing: border-box; }
    body { margin: 0; padding: 0; background: #ffffff; }
    @media print {
      @page { size: A4; margin: 0; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>${buildInvoiceBodyHTML(b)}</body>
</html>`;
}

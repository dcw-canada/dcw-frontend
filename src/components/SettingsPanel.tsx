"use client";

import { useEffect, useState } from "react";
import {
  User,
  Lock,
  Save,
  Loader2,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";
import api from "../lib/api";

export default function SettingsPanel() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentUsername, setCurrentUsername] = useState("");
  const [initialized, setInitialized] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  const [newUsername, setNewUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const loadCredentials = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/credentials");
      if (data.success) {
        setCurrentUsername(data.username || "admin");
        setInitialized(Boolean(data.initialized));
        setUpdatedAt(data.updatedAt || null);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load admin credentials.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCredentials();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword) {
      toast.error("Enter your current password to confirm changes.");
      return;
    }
    const wantsUsernameChange =
      newUsername.trim() && newUsername.trim() !== currentUsername;
    const wantsPasswordChange = Boolean(newPassword);

    if (!wantsUsernameChange && !wantsPasswordChange) {
      toast.info("Nothing to update. Change the username or password first.");
      return;
    }
    if (wantsPasswordChange) {
      if (newPassword.length < 6) {
        toast.error("New password must be at least 6 characters.");
        return;
      }
      if (newPassword !== confirmPassword) {
        toast.error("New password and confirm password do not match.");
        return;
      }
    }

    setSaving(true);
    try {
      const payload: Record<string, string> = { currentPassword };
      if (wantsUsernameChange) payload.newUsername = newUsername.trim();
      if (wantsPasswordChange) payload.newPassword = newPassword;

      const { data } = await api.put("/admin/credentials", payload);
      if (data.success) {
        toast.success(data.message || "Credentials updated successfully.");
        // Clear sensitive inputs
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setNewUsername("");
        // If username changed, update local session copy
        if (wantsUsernameChange) {
          if (typeof window !== "undefined") {
            localStorage.setItem(
              "adminAuth",
              data.username || newUsername.trim(),
            );
          }
        }
        await loadCredentials();
      }
    } catch (err: any) {
      console.error(err);
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Failed to update credentials.";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-white p-8 rounded-2xl border border-[#d5dcdb] shadow-sm">
        <div className="flex items-center justify-between pb-6 border-b border-[#d5dcdb]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#0b2f3a] text-white rounded-xl shadow-sm">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#0b2f3a]">
                Admin Credentials
              </h2>
              <p className="text-xs text-[#51626a] mt-0.5">
                Update your login username and password for the DCW admin panel
              </p>
            </div>
          </div>
          <button
            onClick={loadCredentials}
            disabled={loading}
            className="bg-[#0b2f3a] hover:bg-[#14434f] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="py-16 flex items-center justify-center text-sm text-[#51626a]">
            <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading
            credentials…
          </div>
        ) : (
          <>
            {/* Current status banner */}
            <div
              className={`mt-6 flex items-start gap-3 px-4 py-3 rounded-xl border ${
                initialized
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-amber-50 border-amber-200 text-amber-800"
              }`}
            >
              {initialized ? (
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
              )}
              <div className="text-xs">
                {initialized ? (
                  <>
                    <div className="font-bold">
                      Currently signed in as{" "}
                      <span className="font-mono">{currentUsername}</span>
                    </div>
                    {updatedAt && (
                      <div className="mt-0.5 opacity-80">
                        Last updated {new Date(updatedAt).toLocaleString()}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="font-bold">First-time setup</div>
                    <div className="mt-0.5 opacity-80">
                      No custom credentials saved yet. Confirm using the default
                      current password{" "}
                      <code className="font-mono bg-amber-100 px-1 rounded">
                        admin123
                      </code>{" "}
                      (or your{" "}
                      <code className="font-mono bg-amber-100 px-1 rounded">
                        ADMIN_PASSWORD
                      </code>{" "}
                      env value), then set a new username/password below.
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="mt-6 space-y-6">
              {/* Username section */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14434f] mb-2">
                  <User size={14} /> Username
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <div className="text-[11px] text-[#51626a] font-semibold mb-1">
                      Current username
                    </div>
                    <input
                      type="text"
                      value={currentUsername}
                      disabled
                      className="w-full text-sm p-3 rounded-lg border border-[#d5dcdb] bg-[#eef1f0] text-[#51626a] cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#51626a] font-semibold mb-1">
                      New username (leave blank to keep)
                    </div>
                    <input
                      type="text"
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      placeholder="Enter new username"
                      autoComplete="off"
                      className="w-full text-sm p-3 rounded-lg border border-[#d5dcdb] focus:outline-none focus:ring-2 focus:ring-[#f05a28] bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Password section */}
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14434f] mb-2">
                  <Lock size={14} /> Password
                </label>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <div className="text-[11px] text-[#51626a] font-semibold mb-1">
                      New password
                    </div>
                    <div className="relative">
                      <input
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        autoComplete="new-password"
                        className="w-full text-sm p-3 pr-10 rounded-lg border border-[#d5dcdb] focus:outline-none focus:ring-2 focus:ring-[#f05a28] bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#51626a] hover:text-[#0b2f3a]"
                        tabIndex={-1}
                      >
                        {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#51626a] font-semibold mb-1">
                      Confirm new password
                    </div>
                    <div className="relative">
                      <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        autoComplete="new-password"
                        className="w-full text-sm p-3 pr-10 rounded-lg border border-[#d5dcdb] focus:outline-none focus:ring-2 focus:ring-[#f05a28] bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#51626a] hover:text-[#0b2f3a]"
                        tabIndex={-1}
                      >
                        {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#51626a] font-semibold mb-1">
                      Current password (required to save)
                    </div>
                    <div className="relative">
                      <input
                        type={showCurrent ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                        autoComplete="current-password"
                        className="w-full text-sm p-3 pr-10 rounded-lg border border-[#d5dcdb] focus:outline-none focus:ring-2 focus:ring-[#f05a28] bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#51626a] hover:text-[#0b2f3a]"
                        tabIndex={-1}
                      >
                        {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#d5dcdb]">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#f05a28] hover:bg-[#c2410c] disabled:opacity-50 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shadow-md flex items-center gap-2"
                >
                  {saving ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Save size={16} />
                  )}
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNewUsername("");
                    setNewPassword("");
                    setConfirmPassword("");
                    setCurrentPassword("");
                  }}
                  disabled={saving}
                  className="bg-[#eef1f0] hover:bg-[#d5dcdb] disabled:opacity-50 text-[#0b2f3a] text-sm font-bold px-4 py-2.5 rounded-xl transition"
                >
                  Reset Form
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

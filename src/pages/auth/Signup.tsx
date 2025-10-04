import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { http } from "../../lib/http/client";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<"company_admin" | "employee">("company_admin");
  const [companyCode, setCompanyCode] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!name.trim()) { setErr("נא להזין שם מלא"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setErr("נא להזין אימייל תקין"); return; }
    if (pwd.length < 8) { setErr("סיסמה חייבת 8+ תווים"); return; }
    if (pwd !== confirm) { setErr("הסיסמאות אינן תואמות"); return; }

    try {
      setBusy(true);
      await http.post("/api/auth/signup", {
        name, email, password: pwd, role,
        companyCode: role === "employee" ? companyCode || undefined : undefined
      });
      navigate("/login", { replace: true });
    } catch (e: any) {
      setErr(e?.response?.data?.message || e?.message || "שגיאה בהרשמה");
    } finally { setBusy(false); }
  }

  return (
    <div dir="rtl" className="min-h-[100dvh] bg-white text-slate-900">
      {/* לוגו SlipWell */}
      <div className="max-w-[1280px] mx-auto px-6 py-6 flex justify-end">
        <div className="flex items-center gap-3 text-emerald-900 font-bold">
          <span className="inline-block w-8 h-8 rounded-xl bg-emerald-600" />
          <span>SlipWell</span>
        </div>
      </div>

      <main className="max-w-[880px] mx-auto px-6 md:px-0 pb-16">
        <h1 className="text-[40px] md:text-[44px] font-extrabold text-slate-800 text-center mt-2">
          פתיחת חשבון
        </h1>
        <p className="text-sm text-slate-600 text-center mt-2">
          מנהל חברה או עובד? מלא/י פרטים ונצא לדרך
        </p>

        <form onSubmit={onSubmit} noValidate className="w-full max-w-[560px] mx-auto mt-10">
          {/* שם */}
          <label htmlFor="name" className="block text-sm font-semibold mb-2">שם מלא *</label>
          <div className="border-b border-slate-300 focus-within:border-slate-700 transition">
            <input id="name" className="w-full h-12 outline-none bg-transparent px-1"
                   placeholder="ישראל ישראלי" value={name} onChange={e=>setName(e.target.value)} />
          </div>

          {/* אימייל */}
          <div className="mt-8">
            <label htmlFor="email" className="block text-sm font-semibold mb-2">אימייל *</label>
            <div className="border-b border-slate-300 focus-within:border-slate-700 transition">
              <input id="email" type="email" autoComplete="email"
                     className="w-full h-12 outline-none bg-transparent px-1"
                     placeholder="name@company.com" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
          </div>

          {/* סיסמה */}
          <div className="mt-8">
            <label htmlFor="pwd" className="block text-sm font-semibold mb-2">סיסמה *</label>
            <div className="relative border-b border-slate-300 focus-within:border-slate-700 transition">
              <input id="pwd" type={showPwd ? "text" : "password"} minLength={8}
                     autoComplete="new-password"
                     className="w-full h-12 outline-none bg-transparent pr-10"
                     placeholder="••••••••" value={pwd} onChange={e=>setPwd(e.target.value)} />
              <button type="button" className="absolute inset-y-0 right-0 px-2"
                      aria-label={showPwd ? "הסתר סיסמה" : "הצג סיסמה"}
                      onClick={()=>setShowPwd(s=>!s)}>👁️</button>
            </div>
          </div>

          {/* אימות סיסמה */}
          <div className="mt-8">
            <label htmlFor="confirm" className="block text-sm font-semibold mb-2">אימות סיסמה *</label>
            <div className="relative border-b border-slate-300 focus-within:border-slate-700 transition">
              <input id="confirm" type={showConfirm ? "text" : "password"} minLength={8}
                     autoComplete="new-password"
                     className="w-full h-12 outline-none bg-transparent pr-10"
                     placeholder="••••••••" value={confirm} onChange={e=>setConfirm(e.target.value)} />
              <button type="button" className="absolute inset-y-0 right-0 px-2"
                      aria-label={showConfirm ? "הסתר סיסמה" : "הצג סיסמה"}
                      onClick={()=>setShowConfirm(s=>!s)}>👁️</button>
            </div>
          </div>

          {/* סוג משתמש */}
          <div className="mt-8">
            <div className="block text-sm font-semibold mb-2">סוג משתמש *</div>
            <div className="flex gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input type="radio" name="role" value="company_admin"
                       checked={role==="company_admin"} onChange={()=>setRole("company_admin")} />
                מנהל חברה
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="role" value="employee"
                       checked={role==="employee"} onChange={()=>setRole("employee")} />
                עובד
              </label>
            </div>
          </div>

          {/* קוד חברה (לעובד) */}
          {role === "employee" && (
            <div className="mt-8">
              <label htmlFor="company" className="block text-sm font-semibold mb-2">קוד חברה</label>
              <div className="border-b border-slate-300 focus-within:border-slate-700 transition">
                <input id="company" className="w-full h-12 outline-none bg-transparent px-1"
                       placeholder="קוד שסיפק מנהל החברה"
                       value={companyCode} onChange={e=>setCompanyCode(e.target.value)} />
              </div>
            </div>
          )}

          {err && (
            <div className="mt-8 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
              {err}
            </div>
          )}

          <div className="mt-10">
            <button type="submit" disabled={busy}
              className="h-12 px-8 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 disabled:opacity-60">
              {busy ? "שולח…" : "הרשמה"}
            </button>
            <p className="text-sm text-slate-600 mt-4">
              כבר רשומים? <a href="/login" className="text-emerald-700 underline">להתחברות</a>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}

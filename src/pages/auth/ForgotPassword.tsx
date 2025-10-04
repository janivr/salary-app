import React, { useState } from "react";
import { http } from "../../lib/http/client";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!/\S+@\S+\.\S+/.test(email)) { setErr("נא להזין אימייל תקין"); return; }
    try {
      await http.post("/api/auth/forgot-password", { email });
      setSent(true);
    } catch (e: any) {
      setErr(e?.response?.data?.message || e?.message || "שגיאה בשליחת ההוראות");
    }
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

      <main className="max-w-[720px] mx-auto px-6 md:px-0 pb-16">
        <h1 className="text-[40px] md:text-[44px] font-extrabold text-slate-800 text-center mt-2">
          שחזור סיסמה
        </h1>

        {!sent ? (
          <form onSubmit={onSubmit} noValidate className="w-full max-w-[520px] mx-auto mt-10">
            <label htmlFor="email" className="block text-sm font-semibold mb-2">אימייל *</label>
            <div className="border-b border-slate-300 focus-within:border-slate-700 transition">
              <input id="email" type="email" autoComplete="email"
                     className="w-full h-12 outline-none bg-transparent px-1"
                     placeholder="name@company.com" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            {err && (
              <div className="mt-6 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                {err}
              </div>
            )}

            <div className="mt-8">
              <button type="submit"
                className="h-12 px-8 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700">
                שלח הוראות לאיפוס
              </button>
              <p className="text-sm text-slate-600 mt-4">
                נזכרת? <a href="/login" className="text-emerald-700 underline">חזור למסך ההתחברות</a>
              </p>
            </div>
          </form>
        ) : (
          <div className="w-full max-w-[520px] mx-auto mt-10 text-slate-700 text-[15px] leading-7">
            שלחנו אליך לינק לאיפוס סיסמה (אם האימייל קיים במערכת). בדוק/י תיבת דואר נכנס וספאם.
          </div>
        )}
      </main>
    </div>
  );
}

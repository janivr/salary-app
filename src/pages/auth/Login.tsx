import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const OAUTH_PATH = "/api/auth/google"; // שנה ל-/api/auth/<provider>

export default function Login() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr]   = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const { login } = useAuth();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!/\S+@\S+\.\S+/.test(email)) { setErr("נא להזין אימייל תקין"); return; }
    if (pwd.length < 8)              { setErr("סיסמה חייבת 8+ תווים"); return; }
    try {
      setBusy(true);
      await login(email, pwd);
      const to = (location.state as any)?.from || "/app";
      navigate(to, { replace: true });
    } catch (e: any) {
      setErr(e?.response?.data?.message || e?.message || "שגיאה בהתחברות");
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

      <main className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
        {/* צד שמאל – איור */}
        <aside className="hidden md:block bg-[#DFF4B8] rounded-tl-[18px] rounded-bl-[18px] mt-4 mb-12">
          <div className="h-[640px] flex items-center justify-center">
            <div className="w-[70%] h-[70%] rounded-[18px] border border-[#cfeaa4] border-dashed grid place-items-center text-emerald-900">
              אזור איור/תדמית (אופציונלי)
            </div>
          </div>
        </aside>

        {/* טופס */}
        <section className="px-6 md:px-16 mt-4 mb-12 flex flex-col items-center">
          <h1 className="text-[40px] md:text-[48px] font-extrabold text-slate-800 text-center mt-4">
            היי, שנתחבר?
          </h1>

          <form onSubmit={onSubmit} noValidate className="w-full max-w-[520px] mt-10">
            {/* אימייל */}
            <label htmlFor="email" className="text-sm font-semibold block mb-2">
              אימייל <span className="text-rose-500">*</span>
            </label>
            <div className="border-b border-slate-300 focus-within:border-slate-700 transition">
              <input
                id="email"
                type="email"
                autoComplete="username"
                placeholder="name@company.co"
                className="w-full h-12 outline-none bg-transparent px-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="text-xs text-slate-500 mt-2">כתובת המייל איתה נרשמת</div>

            {/* סיסמה */}
            <div className="mt-8">
              <label htmlFor="pwd" className="text-sm font-semibold block mb-2">
                סיסמה <span className="text-rose-500">*</span>
              </label>
              <div className="relative border-b border-slate-300 focus-within:border-slate-700 transition">
                <input
                  id="pwd"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full h-12 outline-none bg-transparent pr-10"
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  minLength={8}
                />
                {/* כפתור העין – בצד ימין */}
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 px-2 text-slate-700"
                  aria-label={show ? "הסתר סיסמה" : "הצג סיסמה"}
                  onClick={() => setShow((s) => !s)}
                >
                  👁️
                </button>
              </div>
              <a href="/forgot-password" className="text-sm text-slate-700 underline mt-2 inline-block">
                הסיסמה נשכחה?
              </a>
            </div>

            {err && (
              <div className="mt-6 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                {err}
              </div>
            )}

            {/* כפתורי פעולה */}
            <div className="mt-8 flex flex-col items-center gap-6">
              <button
                type="submit"
                disabled={busy}
                className="h-12 px-8 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 disabled:opacity-60"
              >
                {busy ? "מתחבר…" : "כניסה"}
              </button>

              <div className="w-full flex items-center gap-4 text-slate-400 text-sm">
                <span className="flex-1 h-px bg-slate-200" /> או <span className="flex-1 h-px bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => (window.location.href = OAUTH_PATH)}
                className="h-12 px-6 rounded-full border border-slate-300 bg-white font-semibold hover:bg-slate-50 inline-flex items-center gap-2"
              >
                <img
                  alt=""
                  className="w-5 h-5"
                  src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png"
                />
                כניסה מהירה עם Google
              </button>

              <p className="text-sm text-slate-600 mt-2">
                עדיין לא הצטרפת?{" "}
                <a className="text-emerald-700 underline" href="/signup">
                  פתח חשבון – 7–30 ימי ניסיון חינם
                </a>
              </p>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

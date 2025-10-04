
# Enterprise Login Starter (React + Vite + TS + Tailwind)

## Quick start
```bash
npm i
npm run dev
```
- Optional `.env` with `VITE_API_URL` to point at your API.

### Auth flow
- `POST /api/auth/login` → sets httpOnly cookie **or** returns `{ token }` (Bearer).
- OAuth button redirects to `/api/auth/google` (change provider path).
- Axios interceptors attach `Authorization` if token exists and redirect to `/login` on `401`.

### Pages & Guards
- `src/pages/auth/Login.tsx` – התחברות, ניתוב לאחר התחברות.
- `src/pages/auth/Signup.tsx` – הרשמה (מנהל חברה/עובד + קוד חברה).
- `src/pages/auth/ForgotPassword.tsx` – שחזור סיסמה (שליחת לינק).
- `src/components/auth/ProtectedRoute.tsx` – מגן התחברות.
- `src/components/auth/RequireRole.tsx` – שמירה לפי תפקידים (דוגמה ל-/admin).
- `src/hooks/useAuth.tsx` – הקשר זיהוי עם `user`/`roles` (מפוענח מ-JWT אם השרת לא מחזיר user).

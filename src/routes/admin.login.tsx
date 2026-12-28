import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { EmblemMark } from "@/components/site/Emblem";
import { Icon } from "@/components/site/Icon";
import { btnGold, inputCls, labelCls } from "@/components/site/ui";
import { DEMO_PASSWORD, DEMO_USERNAME, signIn, useAdminSession, useHydrated } from "@/lib/auth";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | Police Academy" }, { name: "robots", content: "noindex" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const session = useAdminSession();
  const hydrated = useHydrated();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated && session) void navigate({ to: "/admin", replace: true });
  }, [hydrated, session, navigate]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Enter both a username and a password.");
      return;
    }
    if (!signIn(username, password)) {
      setError("Incorrect username or password.");
      return;
    }
    setError("");
    void navigate({ to: "/admin" });
  };

  return (
    <div className="grid min-h-screen bg-navy text-offwhite lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src="/images/hero-campus.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative flex h-full flex-col justify-end p-14">
          <EmblemMark className="h-20 w-20" />
          <p className="mt-6 font-display text-5xl leading-tight">Discipline. Integrity. Service.</p>
          <p className="mt-4 max-w-md text-offwhite/75">Manage every part of the academy website from one place.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-soft">
            <Icon name="chevronLeft" className="h-4 w-4" /> Back to website
          </Link>
          <h1 className="mt-6 text-4xl">Admin Login</h1>
          <p className="mt-2 rounded-sm border border-gold/40 bg-navy-deep p-3 text-sm text-offwhite/80">
            Demo only: this sign-in runs entirely in your browser and does not protect real data.
          </p>
          <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 rounded-sm border border-gold/40 bg-offwhite p-7 text-charcoal shadow-elegant">
            <div>
              <label htmlFor="username" className={labelCls}>Username</label>
              <input id="username" autoComplete="username" className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div>
              <label htmlFor="password" className={labelCls}>Password</label>
              <div className="relative">
                <input id="password" type={show ? "text" : "password"} autoComplete="current-password" className={`${inputCls} pr-12`} value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow((s) => !s)} className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-navy/70 hover:text-navy cursor-pointer">
                  <Icon name={show ? "eyeOff" : "eye"} />
                </button>
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm font-semibold text-destructive">
                {error}
              </p>
            )}
            <button type="submit" className={`${btnGold} w-full`}>
              Sign In
            </button>
            <div className="rounded-sm border border-dashed border-gold-deep/60 bg-accent/60 p-4 text-sm">
              <p className="font-semibold text-navy">Demo credentials</p>
              <p className="mt-1">
                Username: <code className="font-semibold">{DEMO_USERNAME}</code>
              </p>
              <p>
                Password: <code className="font-semibold">{DEMO_PASSWORD}</code>
              </p>
              <button
                type="button"
                onClick={() => {
                  setUsername(DEMO_USERNAME);
                  setPassword(DEMO_PASSWORD);
                  setError("");
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-offwhite transition hover:bg-royal cursor-pointer"
              >
                <Icon name="check" className="h-4 w-4" /> Auto Fill Demo Credentials
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

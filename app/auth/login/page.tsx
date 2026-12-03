import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="auth-shell">
      <Link className="brand" href="/">AUTONOMOUS<span> BUSINESS</span></Link>
      <section className="auth-panel">
        <p className="eyebrow">YOUR WORKSPACE STARTS HERE</p>
        <h1>Welcome back.</h1>
        <p className="auth-copy">Sign in or create an account to start building your supervised AI business.</p>
        <LoginForm />
        <p className="auth-footnote">Your account is protected by Supabase Auth and cookie-based sessions.</p>
      </section>
    </main>
  );
}

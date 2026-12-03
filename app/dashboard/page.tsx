import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data.claims) {
    redirect("/auth/login");
  }

  const email =
    typeof data.claims.email === "string" ? data.claims.email : "your account";

  return (
    <main className="shell dashboard-shell">
      <nav className="nav">
        <a className="brand" href="/">AUTONOMOUS<span> BUSINESS</span></Link>
        <span className="status">AUTHENTICATED WORKSPACE</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">WORKSPACE ACCESS VERIFIED</p>
        <h1>Your business <em>starts here.</em></h1>
        <p className="intro">Signed in as {email}. Organization onboarding and agent orchestration are the next implementation steps.</p>
        <form action="/auth/signout" method="post">
          <button className="submit-button" type="submit">Sign out</button>
        </form>
      </section>
    </main>
  );
}

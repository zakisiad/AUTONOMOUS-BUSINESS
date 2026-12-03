import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type DashboardPageProps = {
  searchParams: Promise<{ error?: string; created?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data.claims) {
    redirect("/auth/login");
  }

  const [{ data: organizations, error: organizationsError }, params] = await Promise.all([
    supabase
      .from("organizations")
      .select("id, name, slug, created_at")
      .order("created_at", { ascending: false }),
    searchParams,
  ]);

  const email =
    typeof data.claims.email === "string" ? data.claims.email : "your account";

  return (
    <main className="shell dashboard-shell">
      <nav className="nav">
        <Link className="brand" href="/">AUTONOMOUS<span> BUSINESS</span></Link>
        <span className="status">AUTHENTICATED WORKSPACE</span>
      </nav>
      <section className="hero">
        <p className="eyebrow">WORKSPACE ACCESS VERIFIED</p>
        <h1>Your business <em>starts here.</em></h1>
        <p className="intro">Signed in as {email}. Create an organization to give your AI business a secure, isolated workspace.</p>
      </section>

      <section className="workspace-section" aria-labelledby="organizations-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACES</p>
            <h2 id="organizations-heading">Organizations</h2>
          </div>
          <span className="status">{organizations?.length ?? 0} WORKSPACES</span>
        </div>

        {params.created === "1" ? <p className="form-success" role="status">Organization created successfully.</p> : null}
        {params.error ? <p className="form-error" role="alert">We could not create or load the organization. Check the details and try again.</p> : null}
        {organizationsError ? <p className="form-error" role="alert">Your organizations could not be loaded. Check your database migration and access policies.</p> : null}

        {organizations && organizations.length > 0 ? (
          <div className="organization-list">
            {organizations.map((organization) => (
              <article className="organization-card" key={organization.id}>
                <div>
                  <h3>{organization.name}</h3>
                  <p>/{organization.slug}</p>
                </div>
                <span className="status">WORKSPACE</span>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">No organizations yet. Create your first workspace below.</p>
        )}

        <form className="organization-form" action="/dashboard/create" method="post">
          <h3>Create an organization</h3>
          <label htmlFor="organization-name">Business or organization name</label>
          <input id="organization-name" name="name" type="text" minLength={2} maxLength={80} required placeholder="e.g. Northstar Studio" />
          <label htmlFor="organization-slug">Workspace URL name (optional)</label>
          <input id="organization-slug" name="slug" type="text" maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="northstar-studio" />
          <button className="submit-button" type="submit">Create workspace</button>
        </form>
      </section>

      <form action="/auth/signout" method="post">
        <button className="secondary-button" type="submit">Sign out</button>
      </form>
    </main>
  );
}

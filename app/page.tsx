import Link from "next/link";
const capabilities = [
  {
    title: "A coordinated AI workforce",
    description: "Plan work with a CEO agent and delegate bounded tasks to specialist agents.",
  },
  {
    title: "Human control by design",
    description: "Review consequential actions before anything is sent, published, purchased, or deleted.",
  },
  {
    title: "Evidence and accountability",
    description: "Keep task history, source references, approvals, and usage visible in one workspace.",
  },
];

export default function HomePage() {
  return (
    <main className="shell">
      <nav className="nav">
        <Link className="brand" href="/">AUTONOMOUS<span> BUSINESS</span></Link>
        <span className="status">PRIVATE BETA FOUNDATION</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">YOUR BUSINESS. A SUPERVISED AI TEAM.</p>
        <h1>Turn your business goals into <em>real work.</em></h1>
        <p className="intro">
          Create a virtual business workspace, coordinate specialist AI agents,
          and stay in control of every important decision.
        </p>
        <div className="hero-note">
          <span className="pulse" />
          Foundation is being built — secure organizations and workflows come first.
        </div>
      </section>

      <section className="grid" aria-label="Platform principles">
        {capabilities.map((item, index) => (
          <article className="feature" key={item.title}>
            <span className="number">0{index + 1}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <footer>
        <span>Evidence before action.</span>
        <span>Human approval before consequential actions.</span>
      </footer>
    </main>
  );
}

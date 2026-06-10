// ─── Edit your details here ───────────────────────────────────────────────
const profile = {
  name: "Deeksha Seelam",
  role: "Software Developer",
  tagline:
    "I design and build clean, reliable web experiences — from idea to deployment.",
  skills: ["JavaScript", "React", "Next.js", "Node.js", "Python", "UI / UX"],
  links: {
    github: "https://github.com/DeekshaSeelam",
    linkedin: "https://www.linkedin.com/",
    email: "mailto:dseelam2008@gmail.com",
  },
};
// ──────────────────────────────────────────────────────────────────────────

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12.01c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm10 7.2L3.5 6h17L12 11.2ZM3 8.07V18h18V8.07l-8.4 5.13a1 1 0 0 1-1.2 0L3 8.07Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="screen">
      <section className="card">
        <p className="kicker">Hello, I&apos;m</p>
        <h1 className="name">{profile.name}</h1>
        <h2 className="role">{profile.role}</h2>
        <p className="tagline">{profile.tagline}</p>

        <ul className="skills">
          {profile.skills.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>

        <nav className="links" aria-label="Social links">
          <a
            className="link"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            className="link"
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a className="link" href={profile.links.email} aria-label="Email">
            <MailIcon />
          </a>
        </nav>
      </section>
    </main>
  );
}

import Link from "next/link";
import { ExperienceList } from "@/components/experience-list";
import { getAllPosts } from "@/lib/posts";
import type { PostMeta } from "@/lib/posts";
import { SITE_URL } from "@/lib/constants";

const socialLinks = [
  { label: "Email", href: "mailto:kerja@raisilham.com", icon: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" },
  { label: "GitHub", href: "https://github.com/raisilhamn", icon: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" },
  { label: "LinkedIn", href: "https://linkedin.com/in/raisilhamn", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  // { label: "Resume", href: "mailto:kerja@raisilham.com", icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" },
];

const skills = [
  "PHP", "Laravel", "Livewire", "Next.js", "React",
  "JavaScript", "TypeScript", "Python", "Flask", "TensorFlow",
  "PostgreSQL", "MySQL", "Jenkins", "Docker", "Git",
  "Vue", "Flutter", "TailwindCSS", "Metabase", "REST API",
];

const experiences = [
  {
    title: "IT Web Developer Specialist",
    company: "Adibayu Group",
    companyUrl: "https://adibayu.com",
    period: "jun 2026 – present",
    summary: "Leading web and Android products end to end, from pharmacy membership to field sales across 4,900 outlets.",
    details: [
      "Led apotek.roconal.com from requirements to production - a pharmacy membership and corporate-wellness platform with 40+ modules (onboarding, corporate benefits, health-check records, loyalty points, QR cards, RBAC, live chat) on Laravel 12, Inertia.js, React 19, and TypeScript",
      "Standardized the frontend on reusable custom hooks, shadcn/ui, React Hook Form, and Zod for one consistent form and validation pattern across every module",
      "Extended the platform to mobile with a Sanctum-secured REST API and a native Android app (Kotlin, Jetpack Compose, Hilt, Room, Retrofit) featuring offline-first caching, Google and biometric sign-in, medicine reminders, and Firebase push",
      "Delivered real-time pharmacist live chat on web and Android via Laravel Reverb (WebSockets) with queue positions, agent availability, and push fallback; moved imports and notifications to queued jobs monitored by Horizon and Pulse",
      "Established the release safety net: 180+ PHPUnit test classes, GitHub Actions CI on every push, and Deployer zero-downtime releases with one-click rollback, backed by Cloudflare R2 backups, Telegram alerts, and uptime monitoring",
      "Built and performance-tuned roconal.com e-commerce (cart, checkout, wishlist, reviews), eliminating N+1 and duplicate queries through eager loading, caching, and indexing, verified with load-testing scripts",
      "Owned sales.adibayu.com and its Android app end to end, digitizing field sales across 4,900 active outlets with planning, role-based outlet assignment, optimized Google Maps routes, and GPS- and shift-aware visit reporting",
    ],
    tags: ["Laravel", "React", "TypeScript", "Inertia.js", "Kotlin", "Jetpack Compose"],
  },
  {
    title: "Software Engineer",
    company: "SEVIMA",
    companyUrl: "https://sevima.com",
    period: "nov 2024 \u2013 may 2026",
    summary: "Full-stack development across an edtech ecosystem serving 500+ institutional clients.",
    details: [
      "Led the Alumni Tracer Study module (Next.js, Lumen) - shipped SSO, optimized API response times, and modernized the UI across 500+ institutions",
      "Developed SIMKERMA, a Laravel collaboration platform with public partner evaluations, bulk Excel import/export with duplicate detection, and automated error reporting",
      "Developed a career services platform within the SIAKAD Cloud ecosystem - job matching, profile management, and career recommendations for students and alumni",
      "Modernized an internal ATS (Laravel, Livewire) handling 10,000+ applicant records with a redesigned UI and streamlined hiring workflows",
      "Maintained the sevima.com WordPress site - custom theme development, redesigned Contact Us and eBook forms with custom WPForms styling, and a staging environment for safe testing and deployment",
      "Managed training.sevima.com - integrated payment gateways, automated email delivery, and digital certificate distribution",
      "Resolved 700+ tickets in an Agile team, shipping 86 features and 256 bug fixes",
    ],
    tags: ["Laravel", "PHP", "Next.js", "Livewire", "PostgreSQL", "Jenkins"],
  },
  {
    title: "Machine Learning Mentor",
    company: "Bangkit Academy",
    companyUrl: "https://bangkit.academy",
    period: "feb \u2013 jul 2024",
    summary: "Guided 25 students to 100% graduation at Google, GoTo, Traveloka's flagship tech program.",
    details: [
      "Delivered 19 technical consultation sessions and supported 14 instructor-led training sessions with an average rating of 4.85/5.00",
      "Partnered with instructors to moderate live sessions, facilitating technical Q&A for 100+ participants",
      "Monitored individual student progress with personalized coaching to ensure all project milestones were met",
    ],
    tags: ["Machine Learning", "TensorFlow", "Mentoring", "Python"],
  },
  {
    title: "IT Developer Intern",
    company: "PT. United Tractors Tbk",
    companyUrl: "https://unitedtractors.com",
    period: "aug \u2013 dec 2023",
    summary: "Selected from 11,582 applicants (0.8% acceptance rate) for the prestigious MSIB Batch 5 program.",
    details: [
      "Engineered a web-based Asset Tracking System for the CHCU Division using Laravel and Livewire, reducing manual tracking errors",
      "Developed an automated Notification Module for overdue assets and a Bulk Return feature streamlining high-volume inventory returns",
      "Architected an Audit Stock Opname module and enhanced dashboard analytics for precise inventory reporting",
    ],
    tags: ["Laravel", "Livewire", "MySQL", "PHP"],
  },
];

const projects = [
  {
    title: "Sunnah.fyi",
    description: "Islamic companion for Indonesia with location-based daily and monthly prayer times, Hijri dates, fasting-day markers, curated daily articles, and morning, evening, and post-prayer dhikr with saved progress. Live at sunnah.fyi.",
    href: "https://sunnah.fyi",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Catatan TWK",
    description: "Study notes site for the Indonesian civil service TWK (Tes Wawasan Kebangsaan) exam - 30+ pages covering Pancasila, UUD 1945, state institutions, and bela negara. Built with VitePress, installable as a PWA with offline reading and generated OG images. Live at note.raisilham.com.",
    href: "https://note.raisilham.com",
    tags: ["VitePress", "Vue", "PWA", "Markdown"],
  },
  {
    title: "KetikSKD",
    description: "Monkeytype-inspired typing test that uses SKD CPNS study material (TWK, TIU, TKP) as practice text - 44 topics, 25 to 200 word rounds, WPM and accuracy charts, missed-word review, saved progress per topic, and multiple themes. Built with Next.js as a static export. Live at skd.raisilham.com.",
    href: "https://skd.raisilham.com",
    tags: ["Next.js", "React", "JavaScript", "Markdown"],
  },
  {
    title: "Shortlink",
    description: "URL shortener with click analytics - public links expire in 7 days, signed-in users get permanent links with full analytics (clicks by country, referrer, daily chart), admin panel for moderation. Built with Next.js 16, Drizzle ORM, Turso, and NextAuth. Live at s.raisilham.com.",
    href: "https://github.com/raisilhamn/shortlink-next",
    tags: ["Next.js", "Drizzle", "Turso", "NextAuth"],
  },
  {
    title: "DISC Personality Test",
    description: "Full-stack Next.js app for 24-question DISC personality assessment in Indonesian. Users select most/least like statements, get Dominance-Influence-Steadiness-Compliance scores with career recommendations. Includes UUID-based result lookup.",
    href: "https://disc.raisilham.com",
    tags: ["Next.js", "Prisma", "Turso", "TypeScript"],
  },
  {
    title: "InstaApp",
    description: "Full-stack Instagram clone with Laravel + Inertia.js - user auth, posts, likes, comments, follows, explore feed, real-time notifications. Built with Laravel 11, Vue 3, Inertia.js, and Tailwind CSS.",
    href: "https://github.com/raisilhamn/sevima-instaapp",
    tags: ["PHP", "Laravel", "MySQL", "Vue.js", "Tailwind CSS", "Inertia.js"],
  },
  {
    title: "AutoEDA",
    description: "Automatic Exploratory Data Analysis web app - upload CSV, get comprehensive reports with dynamic visualizations, descriptive statistics, and quantitative analysis for continuous, categorical, and textual data.",
    href: "https://bit.ly/eda-rais",
    tags: ["Python", "Flask", "Dash", "Pandas"],
  },
  {
    title: "Agronify",
    description: "Deep learning model for crop disease classification - 8 distinct models using MobileNet achieving 98% accuracy with loss below 4%, enhancing agricultural diagnostics.",
    href: "https://bit.ly/agronify",
    tags: ["Python", "TensorFlow", "MobileNet", "CNN"],
  },
  {
    title: "AksaraKu",
    description: "Javanese script learning app - 2nd place winner at the 2018 National Kihajar Application Competition, Ministry of Education and Culture.",
    href: "https://bit.ly/ME18LOMP02",
    tags: ["Java", "Android", "UI/UX"],
  },
];

const education = [
  {
    degree: "S.Kom., Information Systems",
    school: "Universitas Airlangga",
    period: "2020 \u2013 2024",
    detail: "GPA 3.74/4.00, Cum Laude",
  },
  {
    degree: "Machine Learning Path",
    school: "Bangkit Academy (Google, GoTo, Traveloka)",
    period: "2023",
    detail: "TensorFlow Developer Certificate",
  },
];

const achievements = [
  { title: "P2MW Funding, Digital Business Category", detail: "Finalist", period: "aug 2023" },
  { title: "Speaker, HackFest Workshop on Flutter State Management", detail: "GDSC Unair", period: "mar 2023" },
  { title: "IDCamp Scholarship, Advanced Android Developer Track", detail: "Scholarship Recipient", period: "feb 2023" },
  { title: "IDCamp Scholarship, Intermediate Android Developer Track", detail: "Scholarship Recipient", period: "sep 2022" },
  { title: "Governor of DIY Achievement Award (Anugerah Prestasi)", detail: "Scholarship Recipient", period: "nov 2018", href: "https://bit.ly/penghargaan-rais" },
  { title: "National Kihajar Mobile Application Competition", detail: "2nd Place Winner", period: "oct 2018", href: "https://bit.ly/LAMK-rais" },
];

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);

  return <HomeContent posts={recentPosts} />;
}

function HomeContent({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="font-landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Rais Ilham Nustara",
            url: SITE_URL,
            email: "kerja@raisilham.com",
            jobTitle: "Software Engineer",
            worksFor: {
              "@type": "Organization",
              name: "Adibayu Group",
              url: "https://adibayu.com",
            },
            alumniOf: ["Universitas Airlangga", "Bangkit Academy"],
            knowsAbout: [
              "PHP", "Laravel", "Inertia.js", "Livewire", "React", "Next.js",
              "TypeScript", "Kotlin", "Jetpack Compose", "Android Development",
              "Laravel Reverb", "REST API", "PostgreSQL", "MySQL",
              "GitHub Actions", "Docker", "Python", "TensorFlow", "Machine Learning",
            ],
            sameAs: [
              "https://github.com/raisilhamn",
              "https://linkedin.com/in/raisilhamn",
            ],
          }),
        }}
      />
      {/* Hero */}
      <section className="mb-16">
        <p className="font-sans text-xs text-[var(--color-muted-2)] uppercase tracking-widest mb-3">
          Rais Ilham Nustara
        </p>
        <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight mb-4 leading-tight">
          Software Engineer.<br />
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-muted)] max-w-prose">
          Built systems used by 500+ institutions. Mentored 25 ML students to graduation at Bangkit Academy.
          Cum Laude graduate in Information Systems.
        </p>
        <div className="mt-5 flex gap-2">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-fg)] hover:border-[var(--color-border-hover)] transition-colors"
              aria-label={s.label}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                <path d={s.icon} />
              </svg>
            </a>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Experience
        </h2>
        <ExperienceList experiences={experiences} />
      </section>

      {/* Projects */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Projects
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5 no-underline text-[var(--color-fg)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-[var(--color-border-hover)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-fg)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-20" />

              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-[var(--color-muted-2)]">
                <span>{(i + 1).toString().padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-[var(--color-border)]" />
                {p.href.includes("github.com") && (
                  <span className="uppercase tracking-wider">Source</span>
                )}
                <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </div>

              <h3 className="font-sans text-base font-medium mb-1.5">{p.title}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{p.description}</p>

              <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[var(--color-border-hover)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-muted)] transition-colors duration-300 group-hover:border-[var(--color-fg)] group-hover:text-[var(--color-fg)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Education
        </h2>
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.degree} className="border-b border-[var(--color-border)] pb-4">
              <div className="flex items-start justify-between gap-4">
    <div className="font-landing">
                  <h3 className="font-sans text-sm font-medium">{e.degree}</h3>
                  <p className="text-xs text-[var(--color-muted)] mt-0.5">{e.school}</p>
                </div>
                <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">{e.period}</span>
              </div>
              <p className="text-xs text-[var(--color-muted-2)] mt-1 font-mono">{e.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s}
              className="rounded border border-[var(--color-border-hover)] bg-[var(--color-bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--color-fg)] hover:border-[var(--color-fg)] transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Certifications
        </h2>
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
            <div>
              <p className="text-sm font-medium font-sans">Junior Web Programmer</p>
              <p className="text-xs text-[var(--color-muted)]">BNSP - National Professional Certification Agency</p>
            </div>
            <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">2024 &ndash; 2027</span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
            <div>
              <p className="text-sm font-medium font-sans">Certified TensorFlow Developer</p>
              <p className="text-xs text-[var(--color-muted)]">TensorFlow - Computer Vision, NLP, CNN</p>
            </div>
            <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">2023 &ndash; 2026</span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
            <div>
              <p className="text-sm font-medium font-sans">TOEFL ITP</p>
              <p className="text-xs text-[var(--color-muted)]">Score 577 - Reading 65 (C1), Listening 62 (C1)</p>
            </div>
            <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">2026</span>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Achievements
        </h2>
        <div className="space-y-3">
          {achievements.map((a) => (
            <div key={a.title} className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
              <div>
                <p className="text-sm font-medium font-sans">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="text-[var(--color-fg)] hover:underline">
                      {a.title}
                    </a>
                  ) : (
                    a.title
                  )}
                </p>
                <p className="text-xs text-[var(--color-muted)]">{a.detail}</p>
              </div>
              <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">{a.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="mb-16">
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          <Link href="/blog" className="no-underline text-[var(--color-fg)] hover:underline">
            Recent Writings
          </Link>
        </h2>
        <div>
          {posts.length === 0 ? (
            <p className="text-sm text-[var(--color-muted)]">No posts yet.</p>
          ) : (
            posts.map((post, i) => (
              <div
                key={post.slug}
                className={`py-3.5 ${i < posts.length - 1 ? "border-b border-[var(--color-border)]" : ""}`}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex items-start justify-between gap-4 no-underline"
                >
                  <span className="text-sm font-medium text-[var(--color-fg)] group-hover:opacity-70 transition-opacity">
                    {post.title}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-muted-2)] shrink-0">
                    {post.date}
                  </span>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="font-sans text-sm font-semibold mb-6 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-fg)] inline-block" />
          Contact
        </h2>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          Open to roles in software engineering, full-stack development, and platform engineering.
          Want my CV? Email me at{" "}
          <a href="mailto:kerja@raisilham.com" className="text-[var(--color-link)] hover:underline">
            kerja@raisilham.com
          </a>{" "}
          or find me on{" "}
          <a href="https://linkedin.com/in/raisilhamn" target="_blank" rel="noopener noreferrer" className="text-[var(--color-link)] hover:underline">
            LinkedIn
          </a>.
        </p>
      </section>
    </div>
  );
}

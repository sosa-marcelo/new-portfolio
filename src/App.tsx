import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Github,
  Link as LinkIcon,
  Mail,
  FolderGit2,
  Archive,
  BookOpen,
  Search as SearchIcon,
  Sun,
  Moon,
} from "lucide-react";

/**
 * Personal Website (Front-End Only)
 * - Router via URL hash (#/, #/about, #/portfolio, #/blog)
 * - Home page keeps Hero + Highlighted (Portfolio & Blog)
 * - About, Portfolio, Blog pages live separately
 * - Mock data in memory; no API
 * - Dark mode toggle with localStorage persistence
 */

// =========================
// Mock Data (in-memory)
// =========================

const profile = {
  name: "Marcelo Sosa",
  title: "Software Developer",
  blurb: "Software developer. Passionate about problem-solving and learning",
  location: "Asunción, PY",
  links: {
    email: "mailto:sosamarcelo92@gmail.com",
    github: "https://github.com/sosa-marcelo",
    linkedin: "https://py.linkedin.com/in/sosamarcelo",
  },
  skills: ["Node", "Nest", "TypeScript", "PostgreSQL"],
};

const highlightedProjects = [
  {
    id: "proj-1",
    title: "Personal Blogging Platform API",
    description:
      "An Express + PostgreSQL backend for a personal blog platform. Features auth, CRUD posts, tags, and a metrics-friendly architecture.",
    tech: ["Node.js", "Express", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/sosa-marcelo/blog-api",
    demoUrl: "#",
  },
  {
    id: "proj-2",
    title: "Task Manager (Serverless)",
    description:
      "A serverless task manager API on AWS with Lambda, API Gateway, DynamoDB, and CloudWatch dashboards.",
    tech: ["AWS", "Lambda", "DynamoDB", "TypeScript"],
    githubUrl: "https://github.com/sosa-marcelo/serverless-tasker",
    demoUrl: "#",
  },
  {
    id: "proj-3",
    title: "Metrics Starter Kit",
    description:
      "Opinionated starter for Node services with logging, tracing, and dashboards. Ships with OpenTelemetry wiring and New Relic exporters.",
    tech: ["OpenTelemetry", "New Relic", "TypeScript"],
    githubUrl: "https://github.com/sosa-marcelo/metrics-starter",
    demoUrl: "#",
  },
];

const archivedProjects = [
  {
    id: "a-1",
    title: "CLI Budget Tracker",
    year: 2023,
    description:
      "Terminal-based expense tracker that outputs monthly summaries.",
    tech: ["Node.js"],
    githubUrl: "https://github.com/sosa-marcelo/cli-budget",
  },
  {
    id: "a-2",
    title: "URL Shortener",
    year: 2022,
    description: "Minimal URL shortener with Redis caching and rate limits.",
    tech: ["Node.js", "Redis", "Express"],
    githubUrl: "https://github.com/sosa-marcelo/url-shortener",
  },
  {
    id: "a-3",
    title: "Markdown Notes",
    year: 2021,
    description: "Local-first markdown notes viewer with tag-based search.",
    tech: ["Electron", "JavaScript"],
    githubUrl: "https://github.com/sosa-marcelo/md-notes",
  },
  {
    id: "a-4",
    title: "Anime Quotes API",
    year: 2020,
    description:
      "Public API that serves quotes and trivia from popular series.",
    tech: ["Node.js", "MongoDB"],
    githubUrl: "https://github.com/sosa-marcelo/anime-quotes-api",
  },
];

const blogPosts = [
  {
    id: "b-1",
    title: "From Junior to Impactful: Metrics I Watch",
    date: "2025-07-12",
    tags: ["career", "metrics"],
    excerpt:
      "What I measure weekly to ensure I'm moving toward reliability, speed, and clarity.",
    content: `# Metrics I Watch

When building services, I try to keep a *short* list of metrics visible at all times:

- Lead time for changes
- Deployment frequency
- Change failure rate
- MTTR (mean time to recovery)

The trick is to connect them to your day-to-day decisions...`,
  },
  {
    id: "b-2",
    title: "A Tiny Guide to Observability for Solo Projects",
    date: "2025-06-03",
    tags: ["observability", "backend"],
    excerpt:
      "You don't need a huge stack. Here's a pragmatic way to add logs, traces and dashboards.",
    content: `# Observability for Solo Projects

Start with structured logs, add traces where latency hides, and chart only what helps you decide...`,
  },
  {
    id: "b-3",
    title: "When to Reach for TypeScript",
    date: "2025-05-18",
    tags: ["typescript", "architecture"],
    excerpt:
      "My rule of thumb for typing new services and keeping friction low.",
    content: `# When TS Helps Most

TypeScript shines when your domain has complex data shapes and many contributors. For quick scripts...`,
  },
];

// =========================
// Theme (dark mode)
// =========================

type Theme = "light" | "dark";
function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
function applyTheme(t: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const body = document.body;
  if (t === "dark") {
    root.classList.add("dark");
    body.classList.add("dark");
    root.setAttribute("data-theme", "dark");
  } else {
    root.classList.remove("dark");
    body.classList.remove("dark");
    root.setAttribute("data-theme", "light");
  }
}
function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored =
        typeof localStorage !== "undefined"
          ? (localStorage.getItem("theme") as Theme | null)
          : null;
      return stored || getSystemTheme();
    } catch {
      return getSystemTheme();
    }
  });
  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  // Ensure initial application on mount (SSR-safe)
  useEffect(() => {
    applyTheme(theme);
  }, []);
  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return [theme, toggle];
}

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const isDark = theme === "dark";
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Toggle theme"
      className="rounded-full"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

// =========================
// UI helpers
// =========================

const sectionVariant = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-muted-foreground">
      {children}
    </span>
  );
}

function LinkIconButton({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: any;
}) {
  return (
    <Button asChild variant="outline" size="sm" className="gap-2">
      <a href={href} target="_blank" rel="noreferrer">
        <Icon className="h-4 w-4" /> {label}
      </a>
    </Button>
  );
}

// =========================
// Header / Nav
// =========================

const routes = {
  HOME: "#/",
  ABOUT: "#/about",
  PORTFOLIO: "#/portfolio",
  BLOG: "#/blog",
} as const;

function useHashRoute() {
  const [hash, setHash] = useState<string>(
    typeof window !== "undefined"
      ? window.location.hash || routes.HOME
      : routes.HOME
  );
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || routes.HOME);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return hash || routes.HOME;
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const current =
    typeof window !== "undefined"
      ? window.location.hash || routes.HOME
      : routes.HOME;
  const active = current === to;
  return (
    <a
      href={to}
      className={`px-3 py-2 text-sm ${
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href={routes.HOME} className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav className="hidden gap-1 md:flex">
          <NavLink to={routes.HOME}>Home</NavLink>
          <NavLink to={routes.ABOUT}>About</NavLink>
          <NavLink to={routes.PORTFOLIO}>Portfolio</NavLink>
          <NavLink to={routes.BLOG}>Blog</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

// =========================
// Typography helpers (normalized)
// =========================

const H1: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{children}</h1>
);
const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
);
const H3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-xl font-semibold">{children}</h3>
);

// =========================
// Sections & Pages
// =========================

function Hero() {
  return (
    <section id="home" className="mx-auto max-w-5xl px-4 py-14">
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.4 }}
        className="grid items-start gap-6"
      >
        <div>
          <H1>{profile.name}</H1>
          <p className="mt-2 text-base text-muted-foreground">
            {profile.title}
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            {profile.blurb} — based in {profile.location}.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <LinkIconButton
              href={profile.links.github}
              label="GitHub"
              icon={Github}
            />
            <LinkIconButton
              href={profile.links.linkedin}
              label="LinkedIn"
              icon={LinkIcon}
            />
            <LinkIconButton
              href={profile.links.email}
              label="Email"
              icon={Mail}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <motion.div variants={sectionVariant} initial="hidden" animate="show">
        <H1>About Me</H1>
        <p className="mt-4 max-w-3xl text-base text-muted-foreground">
          I'm a backend developer who loves clean architecture, good DX, and
          systems that are observable by default. I enjoy mentoring, writing,
          and shipping small, sharp tools that make teams faster.
        </p>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          <span className="truncate">{project.title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="text-sm text-muted-foreground">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1">
          {(project.tech ?? []).map((t: string) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </CardContent>
      <CardFooter className="mt-auto flex min-h-14 items-center gap-2">
        <LinkIconButton href={project.githubUrl} label="GitHub" icon={Github} />
        {project.demoUrl ? (
          <LinkIconButton href={project.demoUrl} label="Live" icon={LinkIcon} />
        ) : null}
      </CardFooter>
    </Card>
  );
}

function PortfolioHighlights() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="mb-3 flex items-center gap-2">
          <FolderGit2 className="h-5 w-5 text-muted-foreground" />
          <H2>Highlighted Projects</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {highlightedProjects.slice(0, 3).map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
        <div className="mt-4">
          <Button asChild variant="link" className="px-0">
            <a href={routes.PORTFOLIO}>View full portfolio →</a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

function PortfolioPage() {
  const [archiveQuery, setArchiveQuery] = useState("");
  const filteredArchive = useMemo(() => {
    const q = archiveQuery.toLowerCase().trim();
    if (!q) return archivedProjects;
    return archivedProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tech || []).some((t: string) => t.toLowerCase().includes(q)) ||
        String(p.year).includes(q)
    );
  }, [archiveQuery]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <motion.div variants={sectionVariant} initial="hidden" animate="show">
        <H1>Portfolio</H1>

        {/* Highlights */}
        <div className="mb-8 mt-6">
          <div className="mb-3 flex items-center gap-2">
            <FolderGit2 className="h-5 w-5 text-muted-foreground" />
            <H2>Highlighted Projects</H2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {highlightedProjects.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>

        {/* Archive */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Archive className="h-5 w-5 text-muted-foreground" />
              <H3>Archive</H3>
            </div>
            <div className="relative w-full max-w-xs">
              <SearchIcon className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={archiveQuery}
                onChange={(e) => setArchiveQuery(e.target.value)}
                placeholder="Search projects..."
                className="pl-8"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border">
            <div className="grid grid-cols-12 bg-muted/50 px-4 py-2 text-xs font-medium text-muted-foreground">
              <div className="col-span-5 md:col-span-6">Project</div>
              <div className="col-span-3 hidden md:block">Tech</div>
              <div className="col-span-2">Year</div>
              <div className="col-span-2 text-right">Links</div>
            </div>
            <ul className="divide-y">
              {filteredArchive.map((p) => (
                <li
                  key={p.id}
                  className="grid grid-cols-12 items-center px-4 py-3"
                >
                  <div className="col-span-5 md:col-span-6">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {p.description}
                    </div>
                  </div>
                  <div className="col-span-3 hidden md:block">
                    <div className="flex flex-wrap gap-1">
                      {(p.tech || []).map((t: string) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2 text-sm text-muted-foreground">
                    {p.year}
                  </div>
                  <div className="col-span-2 flex justify-end gap-2">
                    <LinkIconButton
                      href={p.githubUrl}
                      label="GitHub"
                      icon={Github}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function BlogHighlights() {
  const [selected, setSelected] = useState<any | null>(null);
  const top = useMemo(
    () =>
      [...blogPosts]
        .sort((a, b) => +new Date(b.date) - +new Date(a.date))
        .slice(0, 3),
    []
  );
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-muted-foreground" />
          <H2>Highlighted Posts</H2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {top.map((p) => (
            <Card key={p.id} className="flex h-full flex-col">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {p.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="text-xs text-muted-foreground">
                  {new Date(p.date).toLocaleDateString()}
                </div>
                <p className="text-sm text-muted-foreground">{p.excerpt}</p>
                <div className="mt-auto flex flex-wrap gap-1">
                  {p.tags.map((t: string) => (
                    <Badge key={t} variant="outline" className="rounded-full">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="mt-auto flex min-h-14 items-center gap-2">
                <Button
                  onClick={() => setSelected(p)}
                  variant="secondary"
                  className="gap-2"
                >
                  <BookOpen className="h-4 w-4" /> Read
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-4">
          <Button asChild variant="link" className="px-0">
            <a href={routes.BLOG}>View more posts →</a>
          </Button>
        </div>
      </motion.div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
          </DialogHeader>
          <article className="prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown>{selected?.content || ""}</ReactMarkdown>
          </article>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function BlogPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selected, setSelected] = useState<any | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogPosts.forEach((p) => p.tags.forEach((t: string) => tags.add(t)));
    return Array.from(tags).sort();
  }, []);

  const list = useMemo(() => {
    const q = query.toLowerCase().trim();
    return blogPosts
      .filter((p) => {
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q);
        const matchesTag = !activeTag || p.tags.includes(activeTag);
        return matchesQuery && matchesTag;
      })
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [query, activeTag]);

  const highlighted = useMemo(
    () =>
      [...blogPosts]
        .sort((a, b) => +new Date(b.date) - +new Date(a.date))
        .slice(0, 3),
    []
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <motion.div variants={sectionVariant} initial="hidden" animate="show">
        <H1>Blog</H1>

        {/* Highlights */}
        <div className="mb-8 mt-6">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-muted-foreground" />
            <H2>Highlighted Posts</H2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {highlighted.map((p) => (
              <Card key={p.id} className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    {p.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div className="text-xs text-muted-foreground">
                    {new Date(p.date).toLocaleDateString()}
                  </div>
                  <p className="text-sm text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-auto flex flex-wrap gap-1">
                    {p.tags.map((t: string) => (
                      <Badge key={t} variant="outline" className="rounded-full">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="mt-auto flex min-h-14 items-center gap-2">
                  <Button
                    onClick={() => setSelected(p)}
                    variant="secondary"
                    className="gap-2"
                  >
                    <BookOpen className="h-4 w-4" /> Read
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Tabs value={activeTag || "all"} className="w-full md:w-auto">
              <TabsList>
                <TabsTrigger value="all" onClick={() => setActiveTag(null)}>
                  All
                </TabsTrigger>
                {allTags.map((t) => (
                  <TabsTrigger
                    key={t}
                    value={t}
                    onClick={() => setActiveTag(t)}
                  >
                    {t}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div className="relative w-full max-w-xs">
            <SearchIcon className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts..."
              className="pl-8"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {list.map((p) => (
            <Card key={p.id} className="flex h-full flex-col">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {p.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="text-xs text-muted-foreground">
                  {new Date(p.date).toLocaleDateString()}
                </div>
                <p className="text-sm text-muted-foreground">{p.excerpt}</p>
                <div className="mt-auto flex flex-wrap gap-1">
                  {p.tags.map((t: string) => (
                    <Badge key={t} variant="outline" className="rounded-full">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="mt-auto flex min-h-14 items-center gap-2">
                <Button
                  onClick={() => setSelected(p)}
                  variant="secondary"
                  className="gap-2"
                >
                  <BookOpen className="h-4 w-4" /> Read
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selected?.title}</DialogTitle>
            </DialogHeader>
            <article className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{selected?.content || ""}</ReactMarkdown>
            </article>
          </DialogContent>
        </Dialog>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-sm text-muted-foreground md:flex-row md:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="flex items-center gap-3">
          <a href={routes.HOME} className="hover:text-foreground">
            Home
          </a>
          <a href={routes.ABOUT} className="hover:text-foreground">
            About
          </a>
          <a href={routes.PORTFOLIO} className="hover:text-foreground">
            Portfolio
          </a>
          <a href={routes.BLOG} className="hover:text-foreground">
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PersonalWebsite() {
  const route = useHashRoute();

  let content: React.ReactNode = null;
  if (route === routes.ABOUT) content = <AboutPage />;
  else if (route === routes.PORTFOLIO) content = <PortfolioPage />;
  else if (route === routes.BLOG) content = <BlogPage />;
  else
    content = (
      <>
        <Hero />
        <PortfolioHighlights />
        <BlogHighlights />
      </>
    );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <main>{content}</main>
      <Footer />
    </div>
  );
}

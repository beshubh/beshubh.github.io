import { useCallback, useEffect, useState } from "react";
import {
  Article,
  NotFound,
  RouteLink,
  WritingIndex,
  useProjects,
  useWritingIndex,
} from "./content/ContentViews.jsx";
import { experience } from "./content/manual.js";
import { story } from "./content/story.js";
import { hrefForView, viewFromSearch } from "./lib/routes.js";

const defaultSite = {
  name: "Shubham Kumar",
  email: "shubh@funlabs.systems",
  github: "https://github.com/beshubh",
  linkedin: "https://www.linkedin.com/in/shubham--sk/",
};

const pageNames = { home: "Home", writing: "Writing", post: "Writing", about: "Story", "not-found": "Not found" };

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

// The Block s mark: an s built from five blocks. The orange one is the newest write.
export function Mark({ className = "mark" }) {
  return (
    <svg className={className} viewBox="0 0 50 64" aria-hidden="true">
      <path d="M12 0h38v12H12zM0 15h18v8H0zM8 26h34v12H8zM0 52h38v12H0z" />
      <rect className="mark__new" x="32" y="41" width="18" height="8" />
    </svg>
  );
}

function SiteHeader({ view, onNavigate, site, theme, toggleTheme }) {
  const active = view.kind === "post" ? "writing" : view.kind;
  return (
    <header className="site-header">
      <RouteLink className="brand" view={{ kind: "home" }} onNavigate={onNavigate} aria-label="Shubham Kumar — home">
        <Mark /> shubham
      </RouteLink>
      <span className="conn" aria-hidden="true"><i /> connected · shubham@bengaluru</span>
      <nav className="site-nav" aria-label="Primary navigation">
        <RouteLink view={{ kind: "writing" }} onNavigate={onNavigate} aria-current={active === "writing" ? "page" : undefined}>writing</RouteLink>
        <RouteLink view={{ kind: "about" }} onNavigate={onNavigate} aria-current={active === "about" ? "page" : undefined}>story</RouteLink>
        <a href={site.github} rel="me">github</a>
        {site.x ? <a href={site.x} rel="me">x</a> : null}
        <a href={`mailto:${site.email}`}>mail</a>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>
    </header>
  );
}

// A query shown above each result, with SQL keywords picked out.
const keywords = new Set(["select", "from", "where", "order", "by", "desc"]);
function Query({ text }) {
  return (
    <p className="query">
      {text.split(/(\s+)/).map((word, index) =>
        keywords.has(word) ? <span key={index} className="query__kw">{word}</span> : word,
      )}
    </p>
  );
}

function Result({ query, head, rows, columns, id }) {
  return (
    <section className="result" id={id} aria-label={head.join(", ")}>
      <Query text={query} />
      <div className="result__scroll">
        <table className="result__table">
          <thead><tr>{head.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={row.className}>
                {row.cells.map((cell, index) => <td key={index} className={columns[index]}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="result__count">({rows.length} {rows.length === 1 ? "row" : "rows"})</p>
    </section>
  );
}

function HamiltonName() {
  return <span className="hamilton">HAMILTON<span>_DB</span></span>;
}

function Record({ site }) {
  const fields = [
    ["name", "Shubham Kumar"],
    ["was", "Principal Engineer, LimeChat (YC W21)"],
    ["now", <>building <a href="https://hamilton.funlabs.systems">hamilton_db</a></>],
    ["city", "Bengaluru"],
    ["email", <a href={`mailto:${site.email}`}>{site.email}</a>],
    ["status", <span className="live">open to roles</span>],
  ];
  return (
    <section className="hero">
      <h1 className="hero__query">
        <span className="hero__kw">select</span> * <span className="hero__kw">from</span> shubham;<span className="cursor" aria-hidden="true" />
      </h1>
      <p className="record__head" aria-hidden="true">-[ RECORD 1 ]</p>
      <dl className="record">
        {fields.map(([key, value]) => (
          <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function Projects() {
  const { status, projects } = useProjects();
  if (status !== "ready" || !projects.length) return null;
  return (
    <Result
      id="work"
      query="select name, what, stack from projects order by started desc;"
      head={["name", "what", "stack"]}
      columns={["cell-name", "", "cell-tag"]}
      rows={projects.map((project) => {
        const hamilton = project.name === "hamilton_db";
        return {
          className: hamilton ? "row-hamilton" : undefined,
          cells: [
            <a href={project.href}>{hamilton ? <HamiltonName /> : project.name}</a>,
            project.description,
            project.language,
          ],
        };
      })}
    />
  );
}

function LimeChat() {
  const limechat = experience[0];
  return (
    <Result
      query="select impact, what from limechat where years = '2021–2026';"
      head={["impact", "what"]}
      columns={["cell-impact", ""]}
      rows={limechat.highlights.map((highlight) => ({ cells: [highlight.result, highlight.text] }))}
    />
  );
}

function Posts({ onNavigate }) {
  const state = useWritingIndex();
  if (state.status !== "ready" || !state.value.length) return null;
  return (
    <Result
      query="select date, title from posts order by date desc;"
      head={["date", "title"]}
      columns={["cell-tag", ""]}
      rows={state.value.map((post) => ({
        cells: [
          <time dateTime={post.date}>{post.date ? post.date.slice(0, 7) : "NULL"}</time>,
          <RouteLink view={{ kind: "post", slug: post.slug }} onNavigate={onNavigate}>{post.title}</RouteLink>,
        ],
      }))}
    />
  );
}

function Home({ onNavigate, site }) {
  return (
    <>
      <Record site={site} />
      <Projects />
      <LimeChat />
      <Posts onNavigate={onNavigate} />
    </>
  );
}

// Story text: **bold** and [label](href). A relative ?post= or ?page= link stays in the app.
function Inline({ text, onNavigate }) {
  const parts = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) parts.push(<strong key={match.index}>{match[1]}</strong>);
    else if (match[3].startsWith("./?")) {
      parts.push(
        <RouteLink key={match.index} view={viewFromSearch(match[3].slice(1))} onNavigate={onNavigate}>{match[2]}</RouteLink>,
      );
    } else parts.push(<a key={match.index} href={match[3]}>{match[2]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Story({ onNavigate }) {
  const head = story.find((entry) => entry.lsn);
  return (
    <>
      <section className="wal-head">
        <h1>story.wal</h1>
        <p>$ waldump --reverse story.wal · newest record first</p>
      </section>
      <ol className="wal">
        {story.map((entry) =>
          entry.checkpoint ? (
            <li key={`ckpt-${entry.checkpoint}`} className="wal__checkpoint"><span>checkpoint · {entry.checkpoint}</span></li>
          ) : (
            <li key={entry.lsn} className={`wal__record${entry === head ? " wal__record--head" : ""}`}>
              <span className="wal__lsn">{entry.lsn}</span>
              <span className={`wal__op wal__op--${entry.op.toLowerCase()}`}>
                {entry.op}
                <time>{entry.at}</time>
              </span>
              <div className="wal__body">
                <h2>{entry.title}</h2>
                {entry.body.map((line) => <p key={line}><Inline text={line} onNavigate={onNavigate} /></p>)}
              </div>
            </li>
          ),
        )}
      </ol>
    </>
  );
}

function SiteFooter({ site }) {
  const links = [
    ["funlabs.systems", "https://funlabs.systems"],
    ["hamilton.funlabs.systems", "https://hamilton.funlabs.systems"],
    ["github", site.github],
    ["x", site.x],
    ["linkedin", site.linkedin],
    ["resume", site.resume],
  ].filter(([, href]) => href);
  return (
    <footer className="site-footer">
      <span className="site-footer__quit" aria-hidden="true">\q</span>
      <nav aria-label="Elsewhere">
        {links.map(([label, href]) => <a key={label} href={href} rel="me">{label}</a>)}
      </nav>
    </footer>
  );
}

function titleFor(view, articleTitle) {
  if (view.kind === "home") return "Software engineer";
  if (view.kind === "post") return articleTitle || "Writing";
  return pageNames[view.kind];
}

export default function App() {
  const [view, setView] = useState(() => viewFromSearch(globalThis.location.search));
  const [site, setSite] = useState(defaultSite);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [articleTitle, setArticleTitle] = useState("");

  const navigate = useCallback((nextView) => {
    globalThis.history.pushState({}, "", hrefForView(nextView));
    setView(nextView);
    globalThis.requestAnimationFrame(() => globalThis.scrollTo({ top: 0, behavior: "instant" }));
  }, []);

  useEffect(() => {
    function handlePopState() {
      setView(viewFromSearch(globalThis.location.search));
      globalThis.requestAnimationFrame(() => globalThis.scrollTo({ top: 0, behavior: "instant" }));
    }
    globalThis.addEventListener("popstate", handlePopState);
    return () => globalThis.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("./content/site.json", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : defaultSite))
      .then((loaded) => setSite({ ...defaultSite, ...loaded }))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      globalThis.localStorage.setItem("shubh-theme", next);
    } catch {
      // Storage can be unavailable (private windows); the theme still applies for this visit.
    }
  }

  useEffect(() => {
    document.title = `${titleFor(view, articleTitle)} — ${site.name}`;
  }, [articleTitle, site.name, view]);

  const onArticleMetadata = useCallback((metadata) => setArticleTitle(metadata.title), []);

  let content;
  if (view.kind === "home") content = <Home onNavigate={navigate} site={site} />;
  else if (view.kind === "writing") content = <WritingIndex onNavigate={navigate} />;
  else if (view.kind === "post") content = <Article slug={view.slug} onNavigate={navigate} onMetadata={onArticleMetadata} site={site} />;
  else if (view.kind === "about") content = <Story onNavigate={navigate} />;
  else content = <NotFound onNavigate={navigate} />;

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader view={view} onNavigate={navigate} site={site} theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" key={view.kind === "post" ? view.slug : view.kind}>
        {content}
      </main>
      <SiteFooter site={site} />
    </div>
  );
}

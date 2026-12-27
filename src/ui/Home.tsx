import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  CodeXml,
  FlaskConical,
  GitPullRequest,
  ListChecks,
  Menu,
  Search,
  X,
} from "lucide-react";
import { roles } from "../session";
import h from "./Home.module.css";

const profiles = {
  detective: {
    name: "Detective",
    icon: Search,
    subtitle: "Trace the bug",
    text: "Two notebooks disappeared when the shop reloaded. Can you find the first wrong turn?",
    task: "Find the event that emptied the cart.",
    action: "Start investigating",
  },
  tester: {
    name: "Tester",
    icon: ListChecks,
    subtitle: "Build a regression test",
    text: "The cart works until the page reloads. Which steps would catch the bug every time?",
    task: "Build a test that expects two notebooks.",
    action: "Build a test",
  },
  developer: {
    name: "Developer",
    icon: CodeXml,
    subtitle: "Fix the logic",
    text: "The shop saves each item, but the cart comes back empty. Can you repair the reload function?",
    task: "Edit the JavaScript and run the checks.",
    action: "Open the editor",
  },
  reviewer: {
    name: "Reviewer",
    icon: GitPullRequest,
    subtitle: "Check a patch",
    text: "A proposed fix brings one notebook back. What happens when a customer saved two?",
    task: "Run the patch and justify your verdict.",
    action: "Review a patch",
  },
};

const links = [
  ["Home", "#/"],
  ["Labs", "#/labs"],
  ["How it works", "#/how"],
  ["Contribute", "#/contribute"],
  ["FAQ", "#/faq"],
];

export function Header({ hash, resume }: { hash: string; resume?: string }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      className={h.header}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <nav
        aria-label="Main"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a className={h.brand} href="#/">
          <FlaskConical />
          BreakLab
        </a>
        <a
          className={h.start}
          href={resume ?? "#/lab/vanishing-cart/detective"}
        >
          {resume ? "Resume" : "Start a lab"}
        </a>
        <button
          ref={menu}
          className={h.toggle}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="site-links" className={h.links} data-open={open}>
          {links.map(([name, url]) => (
            <a
              key={url}
              href={url}
              aria-current={url === hash ? "page" : undefined}
            >
              {name}
            </a>
          ))}
          <a href="https://github.com/d1vyom/BreakLab">
            GitHub <ArrowUpRight />
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  const [index, select] = useState(0);
  const role = roles[index];
  const profile = profiles[role];
  const picture = "/roles/" + role + ".webp";
  const move = (delta: number) =>
    select((i) => (i + delta + roles.length) % roles.length);
  return (
    <section className={h.hero}>
      <div className={h.intro}>
        <h1>
          Learn to debug{" "}
          <br />
          <em>by fixing</em> <span>broken apps.</span>
        </h1>
        <p>Pick a role and follow a bug from report to repair.</p>
        <svg className={h.swoop} viewBox="0 0 155 155" aria-hidden="true">
          <path
            d="M150 8C60 -1 5 100 48 86C91 70 -13 42 19 148M5 132L20 149L25 127"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
        <i aria-hidden="true" />
      </div>
      <div className={h.explorer}>
        <div>
          <h2 id="explore">
            Explore roles <ChevronDown />
          </h2>
          <div className={h.options} role="tablist" aria-labelledby="explore">
            {roles.map((key, i) => {
              const { icon: Icon, name, subtitle } = profiles[key];
              return (
                <button
                  key={key}
                  id={"tab-" + key}
                  role="tab"
                  aria-controls="role-panel"
                  aria-selected={i === index}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => {
                    const dest = (
                      {
                        ArrowRight: i + 1,
                        ArrowLeft: i - 1,
                        ArrowUp: i - 1,
                        ArrowDown: i + 1,
                        Home: 0,
                        End: roles.length - 1,
                      } as Record<string, number>
                    )[e.key];
                    if (dest === undefined) return;
                    e.preventDefault();
                    const target = (dest + roles.length) % roles.length;
                    select(target);
                    document.getElementById("tab-" + roles[target])?.focus();
                  }}
                >
                  <span className={h.icon} data-role={key}>
                    <Icon />
                  </span>
                  <span>
                    {name}
                    <small>{subtitle}</small>
                  </span>
                  {i === index && <ChevronRight className={h.chevron} />}
                </button>
              );
            })}
          </div>
        </div>
        <div className={h.art}>
          <img
            key={role}
            src={picture}
            alt={
              "Illustration of the " + profile.name + " investigating the cart"
            }
            fetchPriority="high"
          />
          <div>
            <button aria-label="Previous role" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next role" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          role="tabpanel"
          id="role-panel"
          aria-labelledby={"tab-" + role}
          className={h.panel}
          aria-live="polite"
        >
          <div key={role}>
            <div className={h.bio}>
              <div data-role={role} className={h.avatar}>
                <img src={picture} alt="" />
              </div>
              <div>
                <h2>{profile.name}</h2>
                <p>{profile.text}</p>
              </div>
            </div>
            <div className={h.task}>
              <strong>Your first task</strong>
              {profile.task}
            </div>
            <a className={h.cta} href={"#/lab/vanishing-cart/" + role}>
              <span className={h.icon} data-role={role}>
                <profile.icon />
              </span>
              {profile.action}
              <ChevronRight className={h.chevron} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

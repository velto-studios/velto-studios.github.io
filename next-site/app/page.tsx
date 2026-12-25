import Link from "next/link";
import OptInForm from "@/components/OptInForm";
import CountUp from "@/components/CountUp";
import { COMPANY_EMAIL, WHATSAPP_URL } from "@/lib/site-config";

const PARTNERS = [
  "House of 30ML",
  "Thirty Milliliter Services",
  "Sirak Studios",
  "Joganmeera",
  "TenderWisdom",
  "IBINSIGHTS",
  "Admit Achievers",
  "WindowIT",
];

const STEPS = [
  {
    n: "01",
    title: "You tell us in one minute",
    body: "You answer budget, timeline, decision role and the problem in your own words. Our form scores fit automatically, and we reply within one working day.",
  },
  {
    n: "02",
    title: "We scope it in writing",
    body: "We hold one short call, and we send a fixed scope with price, dates and acceptance criteria. You approve that scope, or you walk away with it either way.",
  },
  {
    n: "03",
    title: "We build, and you approve each stage",
    body: "We build the milestone in testable stages. You check each stage against the scope, and you tell us what to fix before we move on.",
  },
  {
    n: "04",
    title: "You launch with a clean handover",
    body: "We hand you the working system, the tests and the handover note. You launch, and you ask us for maintenance only if you want it.",
  },
];

const GAME = {
  n: "01",
  name: "CHAURAHA, a browser game",
  body: "A first-person horror game set at a village crossroads after midnight. Free to play, runs in the browser, nothing to install. Built with three.js.",
  tag: "Play it now, free",
  href: "/chauraha/",
};

// Work a visitor cannot open. One line each, no screenshot: a playable game
// beside two things nobody can touch makes the playable one look like the exception.
const WORK_LINES = [
  {
    name: "Document Q&A assistant",
    body: "Answers questions from a business's own documents and cites the source for every answer.",
  },
  {
    name: "Browser-based map project",
    body: "A map workflow with the admin screens a team runs every day, in the browser, no install.",
  },
];

const SERVICES = [
  {
    title: "AI assistants & automation",
    body: "Assistants that answer from your documents with citations, and automations that finish the repeated steps your team still does by hand.",
    icon: "spark",
  },
  {
    title: "Websites & web apps",
    body: "Responsive sites and SaaS products in React and Next.js, shipped in milestones you can test rather than in one big reveal.",
    icon: "window",
  },
  {
    title: "Mobile apps",
    body: "A scoped mobile version of your product, built in stages you approve, from the requirements you already have.",
    icon: "phone",
  },
  {
    title: "Social media marketing & management",
    body: "Your content calendar, your posts and your monthly report, planned and drafted by us, approved by you, published through the official platform tools.",
    icon: "broadcast",
  },
  {
    title: "Video editing",
    body: "We cut the footage you already have: the pacing, the captions, the vertical versions for Reels, TikTok and Shorts, and one long recording turned into a set of clips.",
    icon: "video",
  },
  {
    title: "Integrations & dashboards",
    body: "Your tools connected end to end through their APIs, with the dashboards that show the numbers you run the business by.",
    icon: "chart",
  },
  {
    title: "Maintenance",
    body: "Fixes and small improvements after launch, through one named point of contact, with every request in writing.",
    icon: "shield",
  },
];

const STATS = [
  { n: 50, suffix: "+", l: "clients the founder has worked with" },
  { n: 8, suffix: "", l: "partners and teams" },
  { n: 2, suffix: "", l: "working demos" },
  { n: 1, suffix: "", l: "working day to reply" },
];

const FAQS = [
  {
    q: "What will my sprint cost?",
    a: "We state the fixed sprint price in the written scope, and you approve that scope before we start. We quote extra work before we do it, and we put the hourly rate for later work in the same scope. You see every number before you commit.",
  },
  {
    q: "How fast can we start?",
    a: "You send the one-minute form, and we reply within one working day. We then send a written scope with your start date, and you commit only after you approve that scope.",
  },
  {
    q: "Who owns the code and the data?",
    a: "You own both. We end every milestone with a documented handover: we list what we built, we explain how you run it, and we tell you where your data lives. We work under NDA before we review a sensitive brief.",
  },
  {
    q: "We are not technical. Can you still help?",
    a: "Yes, and most of our clients describe the outcome in plain words. We translate your words into a scoped milestone, and we give you acceptance criteria you can test yourself.",
  },
  {
    q: "Can you send a proposal before a call?",
    a: "Send us your brief through the one-minute form. We reply with a written scope you can judge on its merits, and you keep that scope either way. A priced proposal without your brief would only be a guess, and we do not ask you to pay for a guess.",
  },
  {
    q: "What if we are too small?",
    a: "Our smallest engagement is the fixed sprint. If you pick the lowest budget band on the form, the form tells you honestly that we are not the right fit yet. We would rather turn you away cleanly than sell you a diluted project.",
  },
];

function Icon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
        </svg>
      );
    case "window":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
          <path d="M11 18.5h2" />
        </svg>
      );
    case "broadcast":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.4" />
          <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 16.2a6 6 0 0 0 0-8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 19.1a10 10 0 0 0 0-14.2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20V4M4 20h16" />
          <path d="M8 16v-4M12.5 16V8M17 16v-6" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m10 9 5 3-5 3V9Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

function ContactBlock({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`contact-block${dark ? " on-dark" : ""}`}>
      <a href={`mailto:${COMPANY_EMAIL}`}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
        <span>{COMPANY_EMAIL}</span>
      </a>
      <a href={WHATSAPP_URL}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
          <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 0 0 4.72 1.2h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.5.05-.96.22-3.2-.7-2.7-1.1-4.4-3.9-4.53-4.08-.13-.18-1.08-1.45-1.08-2.77 0-1.31.69-1.96.93-2.23.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.59.45.21.51.72 1.77.78 1.9.06.13.1.28.02.45-.09.18-.13.28-.26.44-.13.15-.28.34-.4.46-.13.13-.27.28-.12.54.15.26.66 1.09 1.42 1.76.98.87 1.8 1.14 2.06 1.27.26.13.41.11.56-.07.15-.18.65-.76.82-1.02.18-.26.35-.21.59-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.66-.18 1.34Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
      <a href="https://www.instagram.com/velto_studios/" rel="me noopener" target="_blank">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.3" cy="6.8" r="1.15" fill="currentColor" stroke="none" />
        </svg>
        <span>Instagram</span>
      </a>
      <a href="https://github.com/velto-studios" rel="me noopener" target="_blank">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
          <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18v3.23c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
        </svg>
        <span>GitHub</span>
      </a>
    </div>
  );
}

/** The hero panel: a plain-language map of where an enquiry is lost. */
function LeakPanel() {
  return (
    <div className="hero-visual">
      <div className="panel">
        <div className="panel-head" aria-hidden="true">
          <i />
          <i />
          <i />
          <em>where enquiries go</em>
        </div>
        <div className="flow">
          <div className="node">
            <span>01</span>
            <strong>Enquiry arrives</strong>
            <i className="ok">landed</i>
          </div>
          <div className="link" aria-hidden="true" />
          <div className="node is-gap">
            <span>02</span>
            <strong>Nobody follows up</strong>
            <i className="bad">the gap</i>
          </div>
          <div className="link is-gap" aria-hidden="true" />
          <div className="node">
            <span>03</span>
            <strong>Booking lands</strong>
            <i className="ok">booked</i>
          </div>
        </div>
        <div className="panel-foot">
          <span>Found, priced and fixed</span>
          <b>one sprint</b>
        </div>
      </div>
      <span className="float-chip a">Written scope first</span>
      <span className="float-chip b">Reply in 1 working day</span>
    </div>
  );
}

/** Abstract interface illustration for a work panel. Not a client screenshot. */
function WorkShot({ kind }: { kind: "assistant" | "map" | "game" }) {
  if (kind === "game") {
    return (
      <div className="work-shot work-shot-game">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/chauraha.png"
          alt="CHAURAHA title screen: a village crossroads at night with the words A Velto Studios Game"
          width={1200}
          height={750}
          loading="lazy"
        />
      </div>
    );
  }
  if (kind === "assistant") {
    return (
      <div className="work-shot" aria-hidden="true">
        <div className="shot-bar">
          <i />
          <i />
          <i />
          <span>document assistant</span>
        </div>
        <div className="shot-body">
          <div className="bubble me">What is the notice period in the supplier contract?</div>
          <div className="bubble">
            The contract sets 30 days written notice, counted from the first working day after the
            letter is received.
            <span className="cite">cited · clause 12.3</span>
          </div>
          <div className="bubble me">And the renewal terms?</div>
          <div className="bubble">
            Auto-renewal for 12 months unless either side gives notice before the renewal date.
            <span className="cite">cited · clause 4.1</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="work-shot" aria-hidden="true">
      <div className="shot-bar">
        <i />
        <i />
        <i />
        <span>map workspace</span>
      </div>
      <div className="shot-body">
        <div className="map-grid">
          <span className="road" style={{ left: "12%", top: 0, width: 6, height: "100%" }} />
          <span className="road" style={{ left: 0, top: "38%", width: "100%", height: 5 }} />
          <span className="road" style={{ left: 0, top: "72%", width: "100%", height: 3 }} />
          <span className="road" style={{ left: "68%", top: 0, width: 4, height: "100%" }} />
          <span className="pin" style={{ left: "26%", top: "30%" }} />
          <span className="pin b" style={{ left: "58%", top: "56%" }} />
          <span className="pin" style={{ left: "78%", top: "22%" }} />
        </div>
        <div className="map-rows">
          <div className="map-row">
            <i />
            <em />
            <span>live</span>
          </div>
          <div className="map-row">
            <i />
            <em style={{ width: "78%" }} />
            <span>draft</span>
          </div>
          <div className="map-row">
            <i />
            <em style={{ width: "56%" }} />
            <span>draft</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Growth studio · Kanpur, India</p>
            <h1>
              <span className="hl">We find where you</span>
              <span className="mark">lose customers.</span>
              <span className="hl">Then we build the fix.</span>
            </h1>
            <p className="lede">
              Velto Studios is a growth studio that ships. We find the leak, the enquiry nobody
              answered or the follow-up nobody owns, then build the fix: a website, a web app, an AI
              assistant or an automation, delivered in one fixed-price sprint.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">
                Start your project
                <svg className="arw" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
                </svg>
              </Link>
              <a className="btn ghost" href="#work">
                See the work
              </a>
            </div>
            <ul className="chips">
              <li>Fixed-price sprint</li>
              <li>Written scope first</li>
              <li>Reply in one working day</li>
            </ul>
            <ContactBlock dark />
          </div>
          <LeakPanel />
        </div>
      </section>

      <section className="roster" aria-label="Partners and teams">
        <div className="container">
          <p className="roster-label">Partners and teams the founder has worked with</p>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {PARTNERS.map((p) => (
              <span key={p}>{p}</span>
            ))}
            {PARTNERS.map((p) => (
              <span key={`${p}-b`} aria-hidden="true">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="block leak" id="the-gap">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>01</b> The problem we are hired for
            </p>
            <h2 className="display">
              Most small businesses do not have a marketing problem. They have a leak.
            </h2>
            <p className="section-intro">
              You already paid to attract the customer. Then something in the business loses them: an
              enquiry nobody answered, a form that failed silently, a quote that took three days. None
              of it shows up in a marketing report, and all of it costs money you have already spent.
            </p>
          </div>
          <div className="leak-grid">
            <div className="leak-item">
              <span className="sig">01</span>
              <h3>Enquiries that go nowhere</h3>
              <p>
                Forms that fail, messages that sit unread, bookings that never reach a calendar. The
                customer assumes you did not want the work.
              </p>
            </div>
            <div className="leak-item">
              <span className="sig">02</span>
              <h3>Work that eats a person’s week</h3>
              <p>
                Quotes, invoices, follow-ups and reports done by hand, every week, by someone whose
                time is the most expensive in the business.
              </p>
            </div>
            <div className="leak-item">
              <span className="sig">03</span>
              <h3>Decisions made without numbers</h3>
              <p>
                Nobody can say where enquiries drop off or what a customer is worth, so every fix is a
                guess and every guess costs a quarter.
              </p>
            </div>
          </div>
          <p className="gap-close">
            Fixing that is engineering work, not campaign work. That is why the sprint starts with the
            leak and not with a service list.
          </p>
        </div>
      </section>

      <section className="block alt work" id="work">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>02</b> Selected work you can inspect
            </p>
            <h2 className="display">Built, running, and open to inspection.</h2>
            <p className="section-intro">
              We name clients and publish numbers only with written permission, so we show you the
              work itself. The game below runs in your browser right now. The rest we walk you
              through on your call.
            </p>
          </div>
          <div className="work-list">
            <article className="work-panel">
              <div className="work-body">
                <span className="work-n">{GAME.n}</span>
                <h3>{GAME.name}</h3>
                <p>{GAME.body}</p>
                <a className="btn work-play" href={GAME.href}>
                  Play CHAURAHA
                  <svg className="arw" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
                  </svg>
                </a>
                <span className="work-tag">{GAME.tag}</span>
              </div>
              <WorkShot kind="game" />
            </article>
          </div>
          <ul className="work-lines">
            {WORK_LINES.map((w) => (
              <li key={w.name}>
                <strong>{w.name}</strong> {w.body} <span>Walked through on your call.</span>
              </li>
            ))}
          </ul>
        </div>
      </section>


      <section className="block shops" id="shops">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>03</b> For businesses that take orders by message
            </p>
            <h2 className="display">
              If people have to message you to buy, everyone who does not message you is a sale you
              never saw.
            </h2>
            <p className="section-intro">
              A lot of the businesses we hear from take orders by phone, in the DMs, or through a form
              somebody has to sit and answer. It works, until it does not: whoever is on shift answers,
              the messages come in after closing, and the person who asked at nine at night buys
              somewhere else. We build the thing that takes the order without you.
            </p>
          </div>
          <div className="shops-grid">
            <div className="shop-card">
              <h3>An online shop that takes the money</h3>
              <p>
                Your products with photos and prices, card payment, delivery or collection, and one
                order list that tells you what to make, pack and post. Built so the person packing the
                box does not need you standing next to them.
              </p>
            </div>
            <div className="shop-card">
              <h3>A booking system that fills the diary</h3>
              <p>
                For tables, appointments and collection slots. Customers see what is actually free,
                they get a confirmation without you typing one, and a reminder goes out before the
                slot so the no-shows drop.
              </p>
            </div>
            <div className="shop-card">
              <h3>An assistant that answers the questions you answer all day</h3>
              <p>
                Opening hours, delivery charges, whether you have it in stock, where to park. It
                answers those, and it passes the real enquiries to you with the details already
                written down.
              </p>
            </div>
          </div>
          <div className="shops-proof">
            <p>
              You can see the work before you talk to anyone. <a href="/chauraha/">Play CHAURAHA in
              your browser</a>: it is ours, it runs on a phone, and nothing needs installing.
            </p>
            <div className="shops-actions">
              <Link className="btn" href="/contact">
                Tell us how you take orders now
                <svg className="arw" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
                </svg>
              </Link>
              <a className="btn secondary" href="#diagnostic">
                Not sure what you need?
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="block steps" id="how">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>04</b> How the sprint works
            </p>
            <h2 className="display">Four steps, one fixed price.</h2>
          </div>
          <div className="step-list">
            {STEPS.map((s) => (
              <div className="step-row" key={s.n}>
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block alt services" id="services">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>05</b> What we build for you
            </p>
            <h2 className="display">One team, seven kinds of work.</h2>
            <p className="section-intro">
              You come with one problem. We tell you which of these actually fixes it, and we say so
              when the answer is none of them.
            </p>
          </div>
          <div className="service-list">
            {SERVICES.map((s, i) => (
              <div className="service-row" key={s.title}>
                <span className="service-icon">
                  <Icon name={s.icon} />
                </span>
                <h3>
                  <span className="svc-n">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h3>
                <p>{s.body}</p>
                <span className="service-arw" aria-hidden="true">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-block" aria-label="Numbers">
        <div className="container">
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.l}>
                <span className="stat-n">
                  <CountUp to={s.n} suffix={s.suffix} />
                </span>
                <span className="stat-l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block offer" id="offer">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>06</b> Start with a Launch Sprint
            </p>
            <h2 className="display">You buy one finished milestone first.</h2>
            <p className="section-intro">
              Not a retainer and not a promise. We scope that milestone in writing, and you decide with
              the full price in front of you.
            </p>
          </div>
          <div className="offer-body">
            <div className="offer-copy">
              <p className="price-line">
                We bill post-sprint work hourly at USD 20–40 by complexity, at the rate your scope
                states.
              </p>
              <p>
                We agree the fixed sprint price, dates and acceptance criteria in the written scope,
                and you approve that scope before we build anything. For the sprint price you receive:
              </p>
              <ul>
                <li>
                  <strong>The smallest working version</strong> of your web app flow, AI assistant over
                  your documents, or automation that removes one manual job.
                </li>
                <li>
                  <strong>Tests with the build.</strong> We test each milestone, and you check the
                  result against the acceptance criteria in your scope.
                </li>
                <li>
                  <strong>A short handover note.</strong> We document what we built, how you run it,
                  and where your data lives.
                </li>
                <li>
                  <strong>A walkthrough call.</strong> We walk you through the finished milestone, and
                  we answer your questions on that call.
                </li>
              </ul>
              <p>
                If your brief is bigger than one sprint, the sprint becomes the priced next step. We
                never discount quality to fit a smaller budget; we shrink the scope instead.
              </p>
            </div>
            <aside className="sprint-card">
              <p className="card-kicker">Launch Sprint</p>
              <h3>One milestone, fixed price</h3>
              <p className="card-sub">Scoped in writing before any work starts.</p>
              <ul className="card-list">
                {[
                  "A written scope with price, dates and acceptance criteria",
                  "The smallest working version, built in testable stages",
                  "Tests with the build",
                  "A handover note and a walkthrough call",
                ].map((t) => (
                  <li key={t}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m4 12.5 5 5L20 6.5" />
                    </svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <Link className="btn" href="/contact">
                Get your sprint scoped
              </Link>
              <p className="card-note">No payment before you approve the scope.</p>
            </aside>
          </div>
          <div className="fit-grid">
            <div className="fit-item">
              <h4>You hold the budget</h4>
              <p>You can approve a fixed scope this month without a long committee.</p>
            </div>
            <div className="fit-item">
              <h4>You need a date</h4>
              <p>You need one defined milestone launched in weeks, and a hire would take months.</p>
            </div>
            <div className="fit-item">
              <h4>You lose hours to repetition</h4>
              <p>Your team repeats one manual job every week, and that job costs you real time.</p>
            </div>
            <div className="fit-item not">
              <h4>We are not your fit if</h4>
              <p>
                your budget band stays under the form minimum, or you need a developer on site in
                India. We serve buyers remotely across the US, UK, EU, Canada, Australia, UAE and
                Singapore.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="block alt diagnostic" id="diagnostic">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>07</b> Start smaller
            </p>
            <h2 className="display">Not ready for a build? Start with the diagnostic.</h2>
            <p className="section-intro">
              A written look at the three things that decide whether a stranger buys from you: your
              shop, the places people find you, and your socials. You get a score, the reasoning behind
              it, and the order to fix things in. Then you decide whether the bigger job is worth
              doing.
            </p>
          </div>
          <div className="offer-body">
            <div className="offer-copy">
              <p>
                We read the shop the way a customer does, on a phone, starting from a search. Then we
                write down what we found, in words you can act on without hiring anyone.
              </p>
              <ul>
                <li>
                  <strong>A score out of 100</strong> for the shop, the listings and the socials, with
                  the single line on each that cost you the most points.
                </li>
                <li>
                  <strong>A findings report.</strong> What we checked, what we saw, and which of it is
                  costing you orders rather than just looking untidy.
                </li>
                <li>
                  <strong>A scorecard you keep.</strong> Run it again next quarter yourself and see
                  whether the number moved.
                </li>
                <li>
                  <strong>A phased roadmap.</strong> What to fix first, what can wait, and what to
                  leave alone.
                </li>
              </ul>
              <p>
                We start none of it without your say so. Anything on the roadmap we can build, we quote
                separately, and you approve that quote before we begin.
              </p>
            </div>
            <aside className="sprint-card">
              <p className="card-kicker">Growth diagnostic</p>
              <h3>A written audit, scored out of 100</h3>
              <p className="card-sub">USD 500, fixed. Paid once.</p>
              <p className="card-india">In India, 5,000 INR.</p>
              <ul className="card-list">
                {[
                  "The findings report",
                  "The scorecard",
                  "The phased roadmap",
                ].map((t) => (
                  <li key={t}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m4 12.5 5 5L20 6.5" />
                    </svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <Link className="btn" href="/contact">
                Start with the diagnostic
              </Link>
              <p className="card-note">You keep the report whether or not you hire us afterwards.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="block founder" id="founder">
        <div className="container">
          <p className="section-tag">
            <b>08</b> A note from the founder
          </p>
          <blockquote>
            I freelanced for two to three years and finished my M.Tech coursework before I founded
            Velto Studios in Kanpur with my co-founder. We build for businesses abroad that need a
            reliable delivery partner, not another agency layer.
          </blockquote>
          <p className="founder-close">
            You work with one named point of contact, you approve a written scope before we build, and
            you test a finished milestone at handover. We keep that model on every engagement.
          </p>
          <p className="founder-sig">Founder, Velto Studios LLP</p>
        </div>
      </section>

      <section className="block alt" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="section-tag">
              <b>09</b> Questions
            </p>
            <h2 className="display">Answered straight.</h2>
          </div>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="close block" id="contact">
        <div className="container">
          <p className="eyebrow">Ready when you are</p>
          <h2 className="display huge">Tell us what you are building.</h2>
          <p className="close-copy">
            You spend one minute on the form. We reply within one working day with the next step, and
            you approve a scope before anyone builds anything.
          </p>
          <div className="close-actions">
            <Link className="btn" href="/contact">
              Start your project
              <svg className="arw" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
              </svg>
            </Link>
            <a className="btn ghost" href={WHATSAPP_URL}>
              Message us on WhatsApp
            </a>
          </div>
          <ContactBlock dark />
          <div className="close-form">
            <p>
              <strong>Prefer the checklist?</strong> It is a two-page PDF on the five automation gaps
              we find most often, and you get it the moment you ask.
            </p>
            <OptInForm />
          </div>
        </div>
      </section>
    </>
  );
}

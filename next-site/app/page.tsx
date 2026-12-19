import Link from "next/link";
import OptInForm from "@/components/OptInForm";
import HeroVisual from "@/components/HeroVisual";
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
    body: "You answer budget, timeline, decision role and the problem in your own words. Our form scores fit automatically, and qualified projects see a booking link.",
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

const WORK = [
  {
    n: "01",
    name: "Document Q&A assistant",
    body: "An assistant that answers questions from a business's own documents and cites the source for every answer. Built as a working demo, not a mockup.",
    tag: "Walked through on your call",
  },
  {
    n: "02",
    name: "Browser-based map project",
    body: "A map workflow built for a product team, with the admin screens the team runs every day. It runs in the browser with no install.",
    tag: "Walked through on your call",
  },
];

const SERVICES = [
  {
    title: "AI assistants & automation",
    body: "Assistants that answer from your documents with citations, and automations that finish the repeated steps your team still does by hand.",
  },
  {
    title: "Websites & web apps",
    body: "Responsive sites and SaaS products in React and Next.js, shipped in milestones you can test rather than in one big reveal.",
  },
  {
    title: "Mobile apps",
    body: "A scoped mobile version of your product, built in stages you approve, from the requirements you already have.",
  },
  {
    title: "Social media marketing & management",
    body: "Your content calendar, your posts and your monthly report, planned and drafted by us, approved by you, published through the official platform tools.",
  },
  {
    title: "Integrations & dashboards",
    body: "Your tools connected end to end through their APIs, with the dashboards that show the numbers you run the business by.",
  },
  {
    title: "Maintenance",
    body: "Fixes and small improvements after launch, through one named point of contact, with every request in writing.",
  },
];

const STATS = [
  { n: "50+", l: "clients served" },
  { n: "8", l: "partners and teams" },
  { n: "2", l: "working demos" },
  { n: "1", l: "working day to reply" },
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

function ContactBlock({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`contact-block${dark ? " on-dark" : ""}`}>
      <a href={`mailto:${COMPANY_EMAIL}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
        <span>{COMPANY_EMAIL}</span>
      </a>
      <a href={WHATSAPP_URL}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
          <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 0 0 4.72 1.2h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.5.05-.96.22-3.2-.7-2.7-1.1-4.4-3.9-4.53-4.08-.13-.18-1.08-1.45-1.08-2.77 0-1.31.69-1.96.93-2.23.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.59.45.21.51.72 1.77.78 1.9.06.13.1.28.02.45-.09.18-.13.28-.26.44-.13.15-.28.34-.4.46-.13.13-.27.28-.12.54.15.26.66 1.09 1.42 1.76.98.87 1.8 1.14 2.06 1.27.26.13.41.11.56-.07.15-.18.65-.76.82-1.02.18-.26.35-.21.59-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.66-.18 1.34Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
      <a href="https://www.instagram.com/velto_studios/" rel="me noopener" target="_blank">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.3" cy="6.8" r="1.15" fill="currentColor" stroke="none" />
        </svg>
        <span>Instagram</span>
      </a>
      <a href="https://github.com/velto-studios" rel="me noopener" target="_blank">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
          <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18v3.23c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
        </svg>
        <span>GitHub</span>
      </a>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero screen">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Growth studio · Kanpur, India</p>
            <h1>
              <span className="hl">We find where you</span>
              <span className="mark">lose customers.</span>
              <span className="hl">Then we build the fix.</span>
            </h1>
            <p className="lede">
              Velto Studios LLP is a growth studio that ships. We start with the leak, the enquiry
              nobody answered or the follow-up nobody owns, then build the first working version of the
              fix in one fixed-price sprint.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">
                Start your project
              </Link>
              <a className="btn ghost" href="#work">
                See the work
              </a>
            </div>
            <ContactBlock dark />
          </div>
          <div className="hero-visual">
            <HeroVisual />
          </div>
        </div>
      </section>

      <section className="roster">
        <div className="container">
          <p className="roster-label">Partners and teams we have worked with</p>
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

      <section className="block screen leak" id="the-gap">
        <div className="container">
          <p className="eyebrow dark">The problem we are hired for</p>
          <h2 className="display">
            Most small businesses do not have a marketing problem. They have a leak.
          </h2>
          <div className="gap-rule" aria-hidden="true">
            <i className="gap-rule-a" />
            <b />
            <i className="gap-rule-b" />
          </div>
          <p className="section-intro wide">
            You already paid to attract the customer. Then something in the business loses them: an
            enquiry nobody answered, a form that failed silently, a quote that took three days. None of
            it shows up in a marketing report, and all of it costs money you have already spent.
          </p>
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

      <section className="block work" id="work">
        <div className="container">
          <p className="eyebrow dark">Selected work you can inspect</p>
          <h2 className="display">Built, running, and open on a call.</h2>
          <p className="section-intro wide">
            We name clients and publish numbers only with written permission. Until a client grants
            that permission, we show you the work itself and we walk you through it on your call.
          </p>
          <div className="work-list">
            {WORK.map((w) => (
              <article className="work-panel" key={w.name}>
                <span className="work-n">{w.n}</span>
                <div className="work-body">
                  <h3>{w.name}</h3>
                  <p>{w.body}</p>
                </div>
                <span className="work-tag">{w.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block screen steps" id="how">
        <div className="container">
          <p className="eyebrow dark">How the sprint works</p>
          <h2 className="display">Four steps, one fixed price.</h2>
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
          <p className="eyebrow dark">What we build for you</p>
          <h2 className="display">One team, six kinds of work.</h2>
          <p className="section-intro wide">
            You come with one problem. We tell you which of these actually fixes it, and we say so when
            the answer is none of them.
          </p>
          <div className="service-list">
            {SERVICES.map((s, i) => (
              <div className="service-row" key={s.title}>
                <span className="service-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block stats-block">
        <div className="container">
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.l}>
                <span className="stat-n">{s.n}</span>
                <span className="stat-l">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block screen offer" id="offer">
        <div className="container">
          <p className="eyebrow dark">Start with a Launch Sprint</p>
          <h2 className="display">You buy one finished milestone first.</h2>
          <p className="section-intro wide">
            Not a retainer and not a promise. We scope that milestone in writing, and you decide with
            the full price in front of you.
          </p>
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
              <Link className="btn" href="/contact">
                Get your sprint scoped
              </Link>
            </div>
            <ul className="fit-list">
              <li>
                <strong>You hold the budget.</strong>{" "}
                <span>You can approve a fixed scope this month without a long committee.</span>
              </li>
              <li>
                <strong>You need a date.</strong>{" "}
                <span>You need one defined milestone launched in weeks, and a hire would take months.</span>
              </li>
              <li>
                <strong>You lose hours to repetition.</strong>{" "}
                <span>Your team repeats one manual job every week, and that job costs you real time.</span>
              </li>
              <li>
                <strong>We are not your fit if</strong>{" "}
                <span>
                  your budget band stays under the form minimum, or you need a developer on site in
                  India. We serve buyers remotely across the US, UK, EU, Canada, Australia, UAE and
                  Singapore.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="block founder" id="founder">
        <div className="container">
          <p className="eyebrow dark">A note from the founder</p>
          <blockquote>
            I freelanced for two to three years and finished my M.Tech coursework before I founded
            Velto Studios in Kanpur with my co-founder. We build for businesses abroad that
            need a reliable delivery partner, not another agency layer.
          </blockquote>
          <p className="founder-close">
            You work with one named point of contact, you approve a written scope before we build, and
            you test a finished milestone at handover. We keep that model on every engagement.
          </p>
          <p className="founder-sig">— Founder, Velto Studios</p>
        </div>
      </section>

      <section className="block alt" id="faq">
        <div className="container">
          <p className="eyebrow dark">Questions</p>
          <h2 className="display">Answered straight.</h2>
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

      <section className="block close" id="contact">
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
            </Link>
            <a className="btn ghost" href={WHATSAPP_URL}>
              Message us on WhatsApp
            </a>
          </div>
          <ContactBlock dark />
          <div className="close-form">
            <p>Prefer email? Ask for the checklist and we will send the two pages as well.</p>
            <OptInForm />
          </div>
        </div>
      </section>
    </>
  );
}

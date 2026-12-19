import Link from "next/link";
import OptInForm from "@/components/OptInForm";
import HeroVisual from "@/components/HeroVisual";
import { WHATSAPP_URL } from "@/lib/site-config";

const SERVICES = [
  {
    title: "AI assistants & automation",
    body: "Your team searches documents and repeats manual steps every week. We build assistants that answer from your documents with citations, and automations that finish those repeated steps for you.",
  },
  {
    title: "Websites & web apps",
    body: "Your buyers judge you on speed and clarity. We design and build responsive websites and SaaS products in React and Next.js, and we ship each milestone in a form you can test.",
  },
  {
    title: "Mobile apps",
    body: "Your users expect your product on their phones. We scope a mobile version from your requirements, and we build it in stages you approve.",
  },
  {
    title: "Social media marketing & management",
    body: "Your buyers meet you on LinkedIn and Instagram first. We plan your content calendar, we draft your posts and your monthly report, and you approve every post before we publish through the official platform tools.",
  },
  {
    title: "Integrations & dashboards",
    body: "Your tools hold separate pieces of the same job. We connect your APIs end to end, and we build dashboards that show the numbers you run the business by.",
  },
  {
    title: "Maintenance",
    body: "Your launched product needs fixes and small improvements. We handle maintenance through one named point of contact, and you send each request in writing.",
  },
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

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Software · AI automation · Social media marketing</p>
            <h1>
              We find where you{" "}
              <span className="mark">lose customers.</span> Then we build the fix.
            </h1>
            <p className="lede">
              Velto Studios LLP is a growth studio that ships. We start with the leak — the enquiry
              nobody answered, the follow-up nobody owns — then build the first working version of the
              fix in one fixed-price sprint. You approve the written scope before we build.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">
                Start your project
              </Link>
              <a className="btn whatsapp" href={WHATSAPP_URL}>
                Message us on WhatsApp
              </a>
              <Link className="btn secondary" href="#how">
                See how the sprint works
              </Link>
            </div>
            <p className="hero-note">
              You work with one named point of contact from scope to handover. We reply to every
              qualified enquiry within one working day.
            </p>
          </div>
          <div className="hero-visual">
            <HeroVisual />
          </div>
        </div>
      </div>

      <section className="block gap-block" id="the-gap">
        <div className="container">
          <p className="eyebrow dark">The problem we are hired for</p>
          <h2 className="section-title big">
            Most small businesses do not have a marketing problem. They have a leak.
          </h2>
          <div className="gap-rule" aria-hidden="true">
            <i className="gap-rule-a" />
            <b />
            <i className="gap-rule-b" />
          </div>
          <p className="section-intro">
            You already paid to attract the customer. Then something in the business loses them: an
            enquiry nobody answered, a form that failed silently, a quote that took three days. None of
            it shows up in a marketing report, and all of it costs money you have already spent.
          </p>
          <div className="grid signal-grid">
            <div className="card signal-card">
              <span className="sig">01</span>
              <h3>Enquiries that go nowhere</h3>
              <p>
                Forms that fail, messages that sit unread, bookings that never reach a calendar. The
                customer assumes you did not want the work.
              </p>
            </div>
            <div className="card signal-card">
              <span className="sig">02</span>
              <h3>Work that eats a person’s week</h3>
              <p>
                Quotes, invoices, follow-ups and reports done by hand, every week, by someone whose
                time is the most expensive in the business.
              </p>
            </div>
            <div className="card signal-card">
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

      <section className="block" id="fit">
        <div className="container">
          <h2 className="section-title">This page is for you if</h2>
          <p className="section-intro">
            We wrote this filter before we wrote the services. You can check yourself against it in
            thirty seconds.
          </p>
          <ul className="fit-list">
            <li>
              <strong>You hold the budget.</strong>{" "}
              <span>You can approve a fixed scope this month without a long committee.</span>
            </li>
            <li>
              <strong>You need a date.</strong>{" "}
              <span>
                You need one defined milestone launched in weeks, and a hire would take months.
              </span>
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
      </section>

      <section className="block alt" id="offer">
        <div className="container">
          <h2 className="section-title">Start with a Launch Sprint</h2>
          <p className="section-intro">
            You buy one finished milestone first, not a retainer and not a promise. We scope that
            milestone in writing, and you decide with the full price in front of you.
          </p>
          <div className="card offer-card">
            <p className="price-line">
              We bill post-sprint work hourly at USD 20–40 by complexity, at the rate your scope states.
            </p>
            <p style={{ color: "var(--muted)", marginTop: 0 }}>
              We agree the fixed sprint price, dates and acceptance criteria in the written scope, and
              you approve that scope before we build anything. For the sprint price you receive:
            </p>
            <ul>
              <li>
                <strong>The smallest working version</strong> of your web app flow, AI assistant over
                your documents, or automation that removes one manual job.
              </li>
              <li>
                <strong>Tests with the build.</strong> We test each milestone, and you check the result
                against the acceptance criteria in your scope.
              </li>
              <li>
                <strong>A short handover note.</strong> We document what we built, how you run it, and
                where your data lives.
              </li>
              <li>
                <strong>A walkthrough call.</strong> We walk you through the finished milestone, and we
                answer your questions on that call.
              </li>
            </ul>
            <p style={{ color: "var(--muted)" }}>
              If your brief is bigger than one sprint, the sprint becomes the priced next step. We never
              discount quality to fit a smaller budget; we shrink the scope instead.
            </p>
            <Link className="btn" href="/contact">
              Get your sprint scoped
            </Link>
          </div>
        </div>
      </section>

      <section className="block" id="how">
        <div className="container">
          <h2 className="section-title">How your sprint works, in four steps</h2>
          <p className="section-intro">
            You stay in control at each step. We do the building, and you approve before each stage
            moves on.
          </p>
          <div className="grid">
            <div className="card">
              <span className="stepnum">1</span>
              <h3>You tell us in one minute</h3>
              <p>
                You answer budget, timeline, decision role and the problem in your own words. Our form
                scores fit automatically, and qualified projects see a booking link.
              </p>
            </div>
            <div className="card">
              <span className="stepnum">2</span>
              <h3>We scope it in writing</h3>
              <p>
                We hold one short call, and we send a fixed scope with price, dates and acceptance
                criteria. You approve that scope, or you walk away with it either way.
              </p>
            </div>
            <div className="card">
              <span className="stepnum">3</span>
              <h3>We build, and you approve each stage</h3>
              <p>
                We build the milestone in testable stages. You check each stage against the scope, and
                you tell us what to fix before we move on.
              </p>
            </div>
            <div className="card">
              <span className="stepnum">4</span>
              <h3>You launch with a clean handover</h3>
              <p>
                We hand you the working system, the tests and the handover note. You launch, and you
                ask us for maintenance only if you want it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block alt" id="services">
        <div className="container">
          <h2 className="section-title">What we build for you</h2>
          <p className="section-intro">
            You pick the outcome you need. We name the problem each service solves, because a service
            list without a problem does not help you choose.
          </p>
          <div className="grid services">
            {SERVICES.map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="work">
        <div className="container">
          <h2 className="section-title">Selected work you can inspect</h2>
          <p className="section-intro">
            We name clients and publish numbers only with written permission. Until a client grants
            that permission, we show you the work itself and we walk you through it on your call.
          </p>
          <div className="grid two">
            <div className="card">
              <h3>Document Q&amp;A assistant</h3>
              <p>
                We built an assistant that answers questions from source documents and cites the source
                for each answer. You see this demo live on your discovery call.
              </p>
              <div className="live-bars" aria-hidden="true">
                <i /><i /><i /><i /><i /><i />
              </div>
            </div>
            <div className="card">
              <h3>Browser-based map project</h3>
              <p>
                We built a browser-based map workflow for a product team, with the admin screens the
                team runs each day. You see this demo live on your discovery call.
              </p>
              <div className="live-bars map" aria-hidden="true">
                <i /><i /><i /><i /><i /><i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="block alt" id="watch">
        <div className="container">
          <h2 className="section-title">How we explain the sprint</h2>
          <p className="section-intro">
            We keep our pitch short enough to judge in a few minutes. You hear the same three beats on
            every call we run.
          </p>
          <div className="grid">
            <div className="card">
              <h3>The problem</h3>
              <p>
                You lose a quarter waiting to hire, or your team keeps repeating one manual job. We name
                that cost first, in your numbers.
              </p>
            </div>
            <div className="card">
              <h3>The sprint</h3>
              <p>
                We agree one fixed scope in writing. We build the smallest working version, we test it,
                and we hand it over with documentation.
              </p>
            </div>
            <div className="card">
              <h3>Your next step</h3>
              <p>
                You send the one-minute form. We reply within one working day, and you approve a scope
                before anyone builds anything.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="optin">
        <div className="container">
          <h2 className="section-title">Free checklist: is your workflow ready to automate?</h2>
          <div className="card">
            <p>
              You get two pages: the five manual tasks worth automating first, and the numbers you check
              before you spend anything. You leave your email, and we send you the download.
            </p>
            <OptInForm />
          </div>
        </div>
      </section>

      <section className="block alt" id="founder">
        <div className="container">
          <h2 className="section-title">A note from the founder</h2>
          <div className="card">
            <p>
              I freelanced for two to three years and finished my M.Tech coursework before I founded
              Velto Studios in Kanpur with my co-owner D K Dixit. We build for businesses abroad that
              need a reliable delivery partner, not another agency layer.
            </p>
            <p>
              You work with one named point of contact, you approve a written scope before we build,
              and you test a finished milestone at handover. We keep that model on every engagement.
            </p>
            <p style={{ fontWeight: 700 }}>— Aradhya Dixit, Designated Partner</p>
          </div>
        </div>
      </section>

      <section className="block" id="faq">
        <div className="container">
          <h2 className="section-title">Questions, answered straight</h2>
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

      <section className="block alt final-cta">
        <div className="container">
          <h2 className="section-title">Ready when you are</h2>
          <p>
            You spend one minute on the form now. We reply within one working day with the next step.
          </p>
          <Link className="btn" href="/contact">
            Start your project
          </Link>{" "}
          <a className="btn secondary" href={WHATSAPP_URL}>
            Message Velto Studios on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

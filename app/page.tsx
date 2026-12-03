import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import Section from "@/components/Section";
import { about, contactPoints, education, experience, faqs, links, mailto, nav, profile, projects, services, steps, testimonials, tools } from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const card = "reveal lift rounded-3xl border border-ink/15 bg-white hover:border-blue";
const covers = ["bg-blue text-white", "bg-orange text-ink", "bg-ink text-paper", "bg-[#dbe4ff] text-ink"];

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8">
          <a href="#top" className="font-display text-xl font-bold">{profile.name}<span className="text-orange" aria-hidden="true">.</span></a>
          <a href="#contact" className="rounded-full bg-blue px-5 py-2 text-sm font-semibold text-white hover:bg-ink md:order-last">Book a call</a>
          <nav aria-label="Main" className="-mx-1 flex w-full gap-1 overflow-x-auto p-1 text-sm font-medium md:ml-auto md:w-auto md:gap-4">
            {nav.map((n) => <a key={n.href} href={n.href} className="whitespace-nowrap px-1 py-1 hover:text-blue">{n.label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" aria-labelledby="hero-title" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.25fr_1fr] md:py-24">
          <div className="enter">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue">{profile.role}</p>
            <h1 id="hero-title" className="font-display text-6xl font-extrabold leading-none tracking-tight sm:text-8xl">{profile.name}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed md:text-2xl">{profile.promise.replace(profile.promiseAccent, "")}<em className="font-medium text-blue">{profile.promiseAccent}</em></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-blue px-7 py-3 font-semibold text-white hover:bg-ink">Book a call</a>
              <a href="#work" className="rounded-full border border-ink/40 px-7 py-3 font-semibold hover:border-blue hover:text-blue">View work samples</a>
            </div>
            <p className="mt-6 text-sm text-ink/75">{profile.location} · {profile.timezone}</p>
          </div>
          <div className="enter relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-orange" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blue">
              <Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
            </div>
          </div>
        </section>

        <Section id="about" number="01" label="About me" title={about.title}>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-5 text-lg leading-relaxed">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="space-y-4">
              {about.reasons.map((r) => <li key={r.title} className="reveal border-l-4 border-orange pl-5"><h3 className="font-display text-xl font-bold">{r.title}</h3><p className="mt-1 text-ink/80">{r.text}</p></li>)}
            </ul>
          </div>
        </Section>

        <Section id="services" number="02" label="Services" title="What you walk away with" dark>
          <ul className="grid gap-5 md:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.title} className={`reveal lift rounded-3xl border border-paper/20 p-7 hover:border-orange ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <h3 className="font-display text-2xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-3 text-paper/80">{s.text}</p>
                <p className="mt-5 text-sm font-medium text-orange">{s.items.join(" · ")}</p>
              </li>
            ))}
          </ul>
          <h3 className="mb-6 mt-20 font-display text-3xl font-bold">How we work</h3>
          <ol className="grid gap-8 md:grid-cols-3">{steps.map((s, i) => (
            <li key={s.title} className="border-t border-paper/30 pt-5"><span className="font-display text-4xl font-bold text-orange">0{i + 1}</span><h4 className="mt-3 text-xl font-semibold">{s.title}</h4><p className="mt-2 text-paper/80">{s.text}</p></li>
          ))}</ol>
        </Section>

        <Section id="work" number="03" label="Work samples" title="Selected work">
          <ul className="space-y-10 md:space-y-16">
            {projects.map((p, i) => (
              <li key={p.title} className={`${card} grid overflow-hidden md:grid-cols-2`}>
                <div className={`relative flex aspect-[16/10] flex-col md:aspect-auto md:min-h-[26rem] justify-between overflow-hidden p-7 ${covers[i % covers.length]}`}>
                  {p.image ? <Image src={p.image} alt={`Preview of ${p.title}`} fill sizes="(min-width: 768px) 36rem, 100vw" className="object-cover" /> : (
                    <div aria-hidden="true" className="contents">
                      <span className="text-sm font-semibold uppercase tracking-widest">{p.label}</span>
                      <span className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{p.highlights[0]}</span>
                      <span className="absolute -right-6 -top-10 font-display text-[9rem] font-extrabold opacity-15">0{i + 1}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <p className="mb-3 text-sm font-semibold text-ink/70">Case 0{i + 1} / 0{projects.length}<span className="sr-only">: {p.label}</span></p>
                  <h3 className="font-display text-2xl font-bold leading-snug">{p.title}</h3>
                  <p className="mt-4 text-sm font-bold uppercase tracking-wide text-blue">What I did</p>
                  <p className="mt-2 text-ink/80">{p.did}</p>
                  <ul aria-label="Featured pieces" className="my-5 flex flex-wrap gap-2">{p.highlights.map((h) => <li key={h} className="rounded-full bg-paper px-3 py-1 text-sm">{h}</li>)}</ul>
                  <a href={p.href} {...ext} className="mt-auto font-semibold text-blue underline underline-offset-4">View sample on Google Drive ↗<span className="sr-only">: {p.title} (opens in a new tab)</span></a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tools" number="04" label="Tools" title="What I work with">
          <div className="grid gap-8 md:grid-cols-2">
            {tools.map((t) => (
              <div key={t.group}>
                <h3 className="mb-4 font-semibold">{t.group}</h3>
                <ul className="flex flex-wrap gap-3">{t.items.map((i) => (
                  <li key={i} className="flex items-center gap-3 rounded-full border border-ink/15 bg-white py-2 pl-2 pr-5 font-medium">
                    <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-ink font-display text-orange">{i[0]}</span>{i}
                  </li>
                ))}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" number="05" label="Experience" title="Work, organizations and training">
          <ol className="space-y-5">
            {experience.map((e) => (
              <li key={e.role + e.org} className={`${card} grid gap-4 p-7 md:grid-cols-[1fr_2fr]`}>
                <div><p className="font-semibold">{e.period}</p>{e.tag && <p className="mt-2 inline-block rounded-full bg-orange px-3 py-1 text-xs font-bold">{e.tag}</p>}</div>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug">{e.role}</h3>
                  <p className="font-medium text-blue">{e.org}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/80">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {e.link && <a href={e.link.href} {...ext} className="mt-3 inline-block font-semibold text-blue underline underline-offset-4">{e.link.label} ↗</a>}
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mb-4 mt-12 font-display text-2xl font-bold">Education</h3>
          <ul className="grid gap-4 md:grid-cols-2">{education.map((e) => <li key={e.title} className="border-t-2 border-ink pt-4"><p className="font-bold">{e.title}</p><p>{e.school}</p><p className="text-ink/75">{e.period}</p></li>)}</ul>
        </Section>

        <Section id="testimonials" number="06" label="Testimonials" title="Kind words, coming soon">
          <ul className="grid gap-5 md:grid-cols-3">{testimonials.map((t, i) => (
            <li key={i} className={`reveal rounded-3xl p-7 ${t.placeholder ? "border-2 border-dashed border-ink/40" : "border border-ink/15 bg-white"}`}>
              <figure><blockquote className="font-display text-xl font-bold">{t.quote}</blockquote><figcaption className="mt-6 text-ink/75">{t.name}<br />{t.context}</figcaption></figure>
            </li>
          ))}</ul>
        </Section>

        <Section id="faq" number="07" label="FAQ" title="Questions clients usually ask">
          <div className="max-w-3xl space-y-3">{faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-ink/15 bg-white p-5">
              <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold">{f.q}<span aria-hidden="true" className="text-blue group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-ink/80">{f.a}</p>
            </details>
          ))}</div>
        </Section>

        <Section id="contact" number="08" label="Contact" title="Let's connect and build your remarkable brand." dark>
          <a href={mailto} className="break-all font-display text-2xl font-bold underline decoration-orange underline-offset-8 sm:text-4xl">{links.email}</a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mailto} className="rounded-full bg-orange px-6 py-3 font-semibold text-ink hover:bg-paper">Email me</a>
            <a href={links.linkedin} {...ext} className="rounded-full border border-paper/40 px-6 py-3 font-semibold hover:border-orange">LinkedIn ↗</a>
            <CopyEmail email={links.email} />
          </div>
          {links.booking
            ? <a href={links.booking} {...ext} className="mt-6 inline-block text-orange underline">Book a discovery call ↗</a>
            : <p className="mt-6 inline-block rounded-2xl border border-dashed border-orange px-5 py-3">{links.bookingPlaceholder}</p>}
          <ul className="mt-12 grid gap-4 border-t border-paper/20 pt-8 md:grid-cols-3">{contactPoints.map((c) => <li key={c} className="font-medium">{c}</li>)}</ul>
        </Section>
      </main>
      <footer className="on-dark border-t border-paper/15 bg-ink px-5 py-8 text-center text-sm text-paper/75">© {new Date().getFullYear()} {profile.name} · {profile.location} ({profile.timezone})</footer>
    </>
  );
}

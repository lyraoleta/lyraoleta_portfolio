import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import Cover from "@/components/Cover";
import Section from "@/components/Section";
import { about, contactPoints, education, experience, faqs, links, mailto, nav, profile, projects, services, steps, testimonials, tools } from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const btn = "border-2 px-7 py-3.5 font-bold transition-colors";
const coverBg = ["bg-blue", "bg-orange", "bg-ink", "bg-[#dbe4ff]"];
const serviceStyles = ["bg-blue text-white border-paper", "bg-paper text-ink border-paper", "bg-orange text-ink border-orange", "bg-paper text-ink border-paper", "bg-blue text-white border-paper"];
const reasonStyles = ["bg-blue text-white", "bg-orange text-ink", "bg-ink text-paper"];

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="on-dark sticky top-0 z-40 border-b-2 border-orange bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8">
          <a href="#top" className="font-display text-xl font-extrabold">{profile.name}<span className="text-orange" aria-hidden="true">.</span></a>
          <a href="#contact" className="bg-blue px-5 py-2 text-sm font-bold text-white hover:bg-orange hover:text-ink md:order-last">Book a call</a>
          <nav aria-label="Main" className="-mx-1 flex w-full gap-1 overflow-x-auto p-1 text-sm font-medium md:ml-auto md:w-auto md:gap-4">
            {nav.map((n) => <a key={n.href} href={n.href} className="whitespace-nowrap px-1 py-1 hover:text-orange">{n.label}</a>)}
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" aria-labelledby="hero-title" className="on-dark grid-lines overflow-hidden bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-24">
            <div className="enter">
              <p className="inline-block border-2 border-orange px-3 py-1.5 text-sm font-bold text-orange">● {profile.location} · {profile.timezone}</p>
              <h1 id="hero-title" className="mt-6 font-display text-[clamp(4.5rem,13vw,9.5rem)] font-extrabold uppercase leading-[0.85] tracking-tighter">
                <span className="block">Lyra </span><span className="block text-orange">Oleta</span>
              </h1>
              <p className="mt-7 inline-block bg-paper px-4 py-2 text-sm font-bold uppercase leading-relaxed tracking-wide text-ink">{profile.role}</p>
              <p className="mt-6 max-w-xl text-xl leading-relaxed md:text-2xl">{profile.promise.replace(profile.promiseAccent, "")}<em className="bg-blue box-decoration-clone px-2 text-white">{profile.promiseAccent}</em></p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className={`${btn} border-blue bg-blue text-white shadow-[6px_6px_0_#ffb800] hover:border-paper`}>Book a call</a>
                <a href="#work" className={`${btn} border-paper hover:bg-paper hover:text-ink`}>View work ↓</a>
              </div>
            </div>
            <div className="enter relative mx-auto mb-6 w-[calc(100%-1.5rem)] max-w-md">
              <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 bg-orange" />
              <div aria-hidden="true" className="absolute -left-4 -top-4 h-2/3 w-2/3 bg-blue" />
              <div className="relative aspect-[4/5] overflow-hidden border-4 border-paper bg-blue">
                <Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
              </div>
              <p aria-hidden="true" className="absolute -bottom-3 -left-3 border-2 border-ink bg-paper px-4 py-2 font-display font-extrabold text-ink">Brand + Visual + VA</p>
            </div>
          </div>
          <ul aria-label="Focus areas" className="flex flex-wrap justify-center gap-x-8 gap-y-2 border-y-2 border-ink bg-orange px-5 py-4 font-display text-lg font-extrabold uppercase text-ink">
            {["Brand identity", "Social media design", "Information design", "Marketing materials", "Design VA support"].map((x) => <li key={x} className="before:mr-3 before:content-['✦']">{x}</li>)}
          </ul>
        </section>

        <Section id="about" number="01" label="About me" title={about.title}>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6 border-l-8 border-blue pl-6 text-lg leading-relaxed md:text-xl">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ol className="space-y-6">
              {about.reasons.map((r, i) => <li key={r.title} className={`reveal flex gap-5 border-2 border-ink p-6 shadow-[6px_6px_0_#111317] ${reasonStyles[i]}`}><span aria-hidden="true" className="font-display text-4xl font-extrabold">0{i + 1}</span><div><h3 className="font-display text-2xl font-extrabold">{r.title}</h3><p className="mt-1">{r.text}</p></div></li>)}
            </ol>
          </div>
        </Section>

        <Section id="services" number="02" label="Services" title="What you walk away with" tone="ink">
          <ul className="grid gap-6 md:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.title} className={`reveal lift flex flex-col border-2 p-7 hover:shadow-[8px_8px_0_#ffb800] ${serviceStyles[i]} ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <span aria-hidden="true" className="mb-8 font-display text-5xl font-extrabold">0{i + 1}</span>
                <h3 className="font-display text-2xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mb-6 mt-3">{s.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2">{s.items.map((x) => <li key={x} className="border border-current px-2.5 py-1 text-sm font-semibold">{x}</li>)}</ul>
              </li>
            ))}
          </ul>
          <h3 className="mb-6 mt-20 font-display text-3xl font-extrabold">How we work</h3>
          <ol className="grid gap-8 md:grid-cols-3">{steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-orange pt-5"><span className="font-display text-5xl font-extrabold text-orange">0{i + 1}</span><h4 className="mt-3 text-xl font-bold">{s.title}</h4><p className="mt-2 text-paper/85">{s.text}</p></li>
          ))}</ol>
        </Section>

        <Section id="work" number="03" label="Work samples" title="Selected work">
          <ul className="space-y-12 md:space-y-16">
            {projects.map((p, i) => (
              <li key={p.title} className="reveal lift grid overflow-hidden border-2 border-ink bg-white shadow-[10px_10px_0_#111317] hover:border-blue hover:shadow-[10px_10px_0_#1d4ed8] md:grid-cols-2">
                <div className={`relative flex min-h-80 flex-col border-b-2 border-ink md:min-h-[30rem] md:border-b-0 ${i % 2 ? "md:order-last md:border-l-2" : "md:border-r-2"} ${coverBg[i % 4]}`}>
                  {p.image ? <Image src={p.image} alt={`Preview of ${p.title}`} fill sizes="(min-width: 768px) 36rem, 100vw" className="object-cover" /> : (
                    <>
                      <div className="flex justify-between gap-3 border-b-2 border-ink bg-paper px-5 py-3 text-xs font-bold uppercase tracking-widest"><span>{p.label}</span><span>Styled preview</span></div>
                      <div aria-hidden="true" className="flex flex-1 items-center justify-center overflow-hidden p-6"><div className="flex h-56 w-full items-center justify-center"><Cover variant={i % 4} /></div></div>
                      <p aria-hidden="true" className="border-t-2 border-ink bg-paper px-5 py-4 font-display text-2xl font-extrabold">{p.highlights[0]}</p>
                    </>
                  )}
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <p className="mb-4 self-start bg-orange px-3 py-1 text-sm font-bold">Case 0{i + 1} / 0{projects.length}</p>
                  <h3 className="font-display text-3xl font-extrabold leading-tight">{p.title}</h3>
                  <p className="mt-5 text-sm font-bold uppercase tracking-widest text-blue">What I did</p>
                  <p className="mt-2 leading-relaxed">{p.did}</p>
                  <ul aria-label="Featured pieces" className="my-6 flex flex-wrap gap-2">{p.highlights.map((h) => <li key={h} className="border border-ink px-3 py-1 text-sm font-medium">{h}</li>)}</ul>
                  <a href={p.href} {...ext} className={`${btn} mt-auto self-start border-blue bg-blue text-white hover:border-ink hover:bg-ink`}>View on Google Drive ↗<span className="sr-only">: {p.title} (opens in a new tab)</span></a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tools" number="04" label="Tools" title="What I work with" tone="orange">
          <div className="grid gap-8 md:grid-cols-2">
            {tools.map((t) => (
              <div key={t.group} className="border-t-4 border-ink pt-5">
                <h3 className="mb-5 text-lg font-bold">{t.group}</h3>
                <ul className="flex flex-wrap gap-4">{t.items.map((x) => (
                  <li key={x} className="flex items-center gap-3 bg-ink py-3 pl-3 pr-6 text-lg font-bold text-paper">
                    <span aria-hidden="true" className="grid size-11 place-items-center bg-paper font-display text-xl text-ink">{x[0]}</span>{x}
                  </li>
                ))}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" number="05" label="Experience" title="Work, organizations and training" tone="ink">
          <ol className="space-y-8 border-l-4 border-blue pl-6 md:pl-10">
            {experience.map((e) => (
              <li key={e.role + e.org} className="reveal relative grid gap-4 border-2 border-paper/50 bg-ink p-6 md:grid-cols-[1fr_2fr] md:p-8">
                <span aria-hidden="true" className="absolute -left-[2.15rem] top-8 size-4 bg-orange md:-left-[3.15rem]" />
                <div><p className="font-display text-xl font-extrabold text-orange">{e.period}</p>{e.tag && <p className="mt-3 inline-block bg-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">{e.tag}</p>}</div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-snug">{e.role}</h3>
                  <p className="mt-1 font-semibold">{e.org}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-paper/85 marker:text-orange">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {e.link && <a href={e.link.href} {...ext} className="mt-4 inline-block font-bold text-orange underline underline-offset-4">{e.link.label} ↗</a>}
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mb-6 mt-16 font-display text-3xl font-extrabold">Education</h3>
          <ul className="grid gap-6 md:grid-cols-2">{education.map((e) => <li key={e.title} className="bg-paper p-6 text-ink shadow-[8px_8px_0_#1d4ed8]"><p className="font-display text-xl font-extrabold">{e.title}</p><p className="mt-1">{e.school}</p><p className="mt-3 inline-block bg-orange px-3 py-1 text-sm font-bold">{e.period}</p></li>)}</ul>
        </Section>

        <Section id="testimonials" number="06" label="Testimonials" title="Kind words, coming soon">
          <ul className="grid gap-7 md:grid-cols-3">{testimonials.map((t, i) => (
            <li key={i} className={`reveal border-2 border-ink p-7 ${t.placeholder ? "border-dashed" : ""} ${i === 1 ? "bg-orange" : "bg-white"}`}>
              <figure><span aria-hidden="true" className="font-display text-7xl font-extrabold leading-none text-blue">“</span><blockquote className="font-display text-xl font-extrabold">{t.quote}</blockquote><figcaption className="mt-6 border-t-2 border-ink pt-4">{t.name}<br />{t.context}</figcaption></figure>
            </li>
          ))}</ul>
        </Section>

        <Section id="faq" number="07" label="FAQ" title="Questions clients usually ask" tone="blue">
          <div className="max-w-4xl space-y-4">{faqs.map((f) => (
            <details key={f.q} className="group border-2 border-ink bg-paper text-ink shadow-[6px_6px_0_#111317]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold">{f.q}<span aria-hidden="true" className="grid size-9 shrink-0 place-items-center bg-orange text-2xl group-open:rotate-45">+</span></summary>
              <p className="border-t-2 border-ink p-5 leading-relaxed">{f.a}</p>
            </details>
          ))}</div>
        </Section>

        <Section id="contact" number="08" label="Contact" title="Let's connect and build your remarkable brand." tone="ink">
          <a href={mailto} className="break-all font-display text-2xl font-extrabold text-orange underline underline-offset-8 sm:text-5xl">{links.email}</a>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={mailto} className={`${btn} border-blue bg-blue text-white shadow-[6px_6px_0_#ffb800] hover:border-paper`}>Email me</a>
            <a href={links.linkedin} {...ext} className={`${btn} border-paper hover:bg-paper hover:text-ink`}>LinkedIn ↗</a>
            <CopyEmail email={links.email} />
          </div>
          {links.booking
            ? <a href={links.booking} {...ext} className="mt-6 inline-block text-orange underline">Book a discovery call ↗</a>
            : <p className="mt-6 inline-block bg-orange px-5 py-3 font-bold text-ink">{links.bookingPlaceholder}</p>}
          <ul className="mt-14 grid gap-5 md:grid-cols-3">{contactPoints.map((c) => <li key={c} className="border-t-4 border-blue pt-4 font-semibold">{c}</li>)}</ul>
        </Section>
      </main>
      <footer className="bg-ink px-5 py-8 text-center text-sm text-paper/80">© {new Date().getFullYear()} {profile.name} · {profile.location} ({profile.timezone})</footer>
    </>
  );
}

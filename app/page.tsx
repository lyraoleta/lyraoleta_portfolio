import Image from "next/image";
import Aura from "@/components/Aura";
import MotionToggle from "@/components/MotionToggle";
import CopyEmail from "@/components/CopyEmail";
import ScrollAtmosphere from "@/components/ScrollAtmosphere";
import Section from "@/components/Section";
import WorkShowcase from "@/components/WorkShowcase";
import { about, contactPoints, education, experience, faqs, links, mailto, nav, profile, projects, services, steps, testimonials, tools } from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const serviceStyles = ["card-blue", "card-cream", "card-amber", "card-cream", "card-blue"];
const reasonStyles = ["card-blue", "card-amber", "tone-ink rounded-[2rem]"];

function SocialMark({ platform }: { platform: string }) {
  if (platform === "LinkedIn") {
    return <span aria-hidden="true" className="social-mark bg-[#0a66c2] text-white">in</span>;
  }
  if (platform === "Facebook") {
    return <span aria-hidden="true" className="social-mark bg-[#1877f2] text-white">f</span>;
  }
  if (platform === "Instagram") {
    return (
      <svg aria-hidden="true" className="size-7 shrink-0" viewBox="0 0 28 28" fill="none">
        <defs>
          <linearGradient id="instagram-mark-gradient" x1="2" y1="26" x2="26" y2="2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffb800" />
            <stop offset="0.5" stopColor="#e1306c" />
            <stop offset="1" stopColor="#833ab4" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="22" height="22" rx="6" stroke="url(#instagram-mark-gradient)" strokeWidth="2.5" />
        <circle cx="14" cy="14" r="5" stroke="url(#instagram-mark-gradient)" strokeWidth="2.5" />
        <circle cx="20.5" cy="7.5" r="1.5" fill="#e1306c" />
      </svg>
    );
  }
  if (platform === "Behance") {
    return <span aria-hidden="true" className="social-mark bg-[#1769ff] text-xs font-extrabold text-white">Bē</span>;
  }
  return <span aria-hidden="true" className="social-mark bg-[#1dbf73] text-xs font-extrabold text-white">fi</span>;
}

export default function Home() {
  return (
    <>
      <ScrollAtmosphere />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-40 px-2 pt-2 md:px-4">
        <div className="on-dark mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 rounded-[2rem] border border-paper/10 bg-ink/95 px-5 py-2.5 text-paper shadow-xl shadow-ink/15 md:rounded-full">
          <a href="#top" className="font-display text-xl font-semibold">{profile.name}<span className="text-orange" aria-hidden="true">.</span></a>
          <a href="#contact" className="btn btn-blue !px-5 !py-2 text-sm md:order-last">Let's connect</a>
          <nav aria-label="Main" className="-mx-1 flex w-full gap-1 overflow-x-auto p-1 text-sm font-medium md:ml-auto md:w-auto md:gap-4">
            {nav.map((n) => <a key={n.href} href={n.href} className="whitespace-nowrap rounded-full px-2 py-1 hover:text-orange">{n.label}</a>)}
          </nav>
        </div>
      </header>
      <MotionToggle />

      <main id="main">
        <section id="top" aria-labelledby="hero-title" className="panel tone-ink on-dark relative isolate">
          <Aura shapes />
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-24">
            <div className="enter">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-4 py-2 text-sm font-semibold text-orange"><span aria-hidden="true" className="size-2 rounded-full bg-orange" />{profile.location} · {profile.timezone}</p>
              <h1 id="hero-title" className="mt-7 font-display text-[clamp(4.25rem,11vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                <span className="block">Lyra </span><span className="name-accent block pb-3">Oleta</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm font-bold uppercase leading-relaxed tracking-[0.14em] text-paper/90">{profile.role}</p>
              <p className="mt-6 max-w-xl text-xl leading-relaxed md:text-2xl">{profile.promise.replace(profile.promiseAccent, "")}<em className="text-orange">{profile.promiseAccent}</em></p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className="btn btn-blue lift">Let's connect</a>
                <a href="#work" className="btn btn-ghost">View work ↓</a>
              </div>
            </div>
            <div className="enter relative mx-auto mb-6 w-[calc(100%-1.5rem)] max-w-md">
              <span aria-hidden="true" className="halo" />
              <span aria-hidden="true" className="blob -right-5 top-16 size-40 bg-gradient-to-br from-orange to-orange/20" />
              <span aria-hidden="true" className="blob -left-6 bottom-10 size-36 bg-gradient-to-tr from-blue to-blue/30" />
              <div className="arch relative aspect-[4/5] overflow-hidden bg-blue p-0 shadow-2xl shadow-black/40 ring-1 ring-paper/30">
                <Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
              </div>
              <p aria-hidden="true" className="float absolute -bottom-4 -left-3 rounded-full bg-paper px-6 py-3 font-display font-semibold text-ink shadow-xl">Brand + Visual + VA</p>
            </div>
          </div>
          <ul aria-label="Focus areas" className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3 px-5 pb-12">
            {["Brand identity", "Social media design", "Information design", "Marketing materials", "Design VA support"].map((x) => <li key={x} className="pill-amber rounded-full px-5 py-2 text-sm font-bold">{x}</li>)}
          </ul>
        </section>

        <Section id="about" number="01" label="About me" title={about.title}>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6 text-lg leading-loose md:text-xl md:leading-loose">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ol className="space-y-6">
              {about.reasons.map((r, i) => <li key={r.title} className={`reveal flex gap-5 p-7 ${reasonStyles[i]}`}><span aria-hidden="true" className="font-display text-3xl font-medium">0{i + 1}</span><div><h3 className="font-display text-2xl font-extrabold">{r.title}</h3><p className="mt-1">{r.text}</p></div></li>)}
            </ol>
          </div>
        </Section>

        <Section id="services" number="02" label="Services" title="What you walk away with" tone="ink">
          <ul className="grid gap-6 md:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.title} className={`reveal lift flex flex-col p-8 ${serviceStyles[i]} ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <span aria-hidden="true" className="mb-8 font-display text-5xl font-extrabold">0{i + 1}</span>
                <h3 className="font-display text-2xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mb-6 mt-3">{s.text}</p>
                <details className="service-details mt-auto">
                  <summary>Explore deliverables <span aria-hidden="true">+</span></summary>
                  <ul className="mt-4 flex flex-wrap gap-2">{s.items.map((x) => <li key={x} className="rounded-full border border-current/30 bg-current/5 px-3 py-1 text-sm font-semibold">{x}</li>)}</ul>
                </details>
              </li>
            ))}
          </ul>
          <h3 className="mb-6 mt-20 font-display text-3xl font-extrabold">How we work</h3>
          <ol className="grid gap-8 md:grid-cols-3">{steps.map((s, i) => (
            <li key={s.title} className="glass p-7"><span className="font-display text-5xl font-extrabold text-orange">0{i + 1}</span><h4 className="mt-3 text-xl font-bold">{s.title}</h4><p className="mt-2 text-paper/85">{s.text}</p></li>
          ))}</ol>
        </Section>

        <Section id="work" number="03" label="Work samples" title="Selected work">
          <WorkShowcase projects={projects} />
        </Section>

        <Section id="tools" number="04" label="Tools" title="What I work with" tone="amber">
          <div className="grid gap-8 md:grid-cols-2">
            {tools.map((t) => (
              <div key={t.group} className="rounded-[2rem] bg-white/65 p-7 shadow-lg shadow-ink/5">
                <h3 className="mb-5 text-lg font-bold">{t.group}</h3>
                <ul className="flex flex-wrap gap-4">{t.items.map((x) => (
                  <li key={x} className="pill-dark flex items-center gap-3 rounded-full py-2 pl-2 pr-6 text-lg font-semibold">
                    <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-paper font-display text-xl text-ink">{x[0]}</span>{x}
                  </li>
                ))}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" number="05" label="Experience" title="Work, organizations and training" tone="ink">
          <ol className="space-y-6">
            {experience.map((e) => (
              <li key={e.role + e.org} className="reveal glass grid gap-4 p-7 md:grid-cols-[1fr_2fr] md:p-10">
                <div><p className="font-display text-xl font-extrabold text-orange">{e.period}</p>{e.tag && <p className="pill-amber mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">{e.tag}</p>}</div>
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
          <ul className="grid gap-6 md:grid-cols-2">{education.map((e) => <li key={e.title} className="card-cream p-7"><p className="font-display text-xl font-extrabold">{e.title}</p><p className="mt-1">{e.school}</p><p className="pill-amber mt-3 inline-block rounded-full px-3 py-1 text-sm font-bold">{e.period}</p></li>)}</ul>
        </Section>

        <Section id="testimonials" number="06" label="Testimonials" title="Kind words, coming soon">
          <ul className="grid gap-7 md:grid-cols-3">{testimonials.map((t, i) => (
            <li key={i} className={`reveal p-8 ${i === 1 ? "card-amber" : "soft-card"} ${t.placeholder ? "!border-2 !border-dashed !border-ink/25" : ""}`}>
              <figure><span aria-hidden="true" className="font-display text-7xl font-extrabold leading-none text-blue">“</span><blockquote className="font-display text-xl font-extrabold">{t.quote}</blockquote><figcaption className="mt-6 border-t border-ink/15 pt-4">{t.name}<br />{t.context}</figcaption></figure>
            </li>
          ))}</ul>
        </Section>

        <Section id="faq" number="07" label="FAQ" title="Questions clients usually ask" tone="blue">
          <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
            {[faqs.slice(0, 3), faqs.slice(3)].map((column, c) => (
              <div key={c} className="space-y-4 lg:space-y-5">
                {column.map((f) => (
                  <details key={f.q} className="light-card card-cream group !rounded-[1.75rem]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[1.75rem] p-5 text-lg font-semibold sm:px-7">{f.q}<span aria-hidden="true" className="pill-amber grid size-9 shrink-0 place-items-center rounded-full text-2xl group-open:rotate-45">+</span></summary>
                    <p className="px-5 pb-6 leading-relaxed sm:px-7">{f.a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          number="08"
          label="Contact"
          title="Let's connect and build your remarkable brand."
          tone="ink"
          aside={
            <ul aria-label="Social profiles" className="contact-social-list">
              {links.social.map((social) => (
                <li key={social.label}>
                  <a href={social.href} {...ext} className="social-link">
                    <SocialMark platform={social.label} />
                    <span>{social.label}</span>
                    <span aria-hidden="true" className="ml-auto text-paper/50">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          }
        >
          <a href={mailto} className="break-all font-display text-2xl font-extrabold text-orange underline underline-offset-8 sm:text-3xl">{links.email}</a>
          <div className="mt-10 flex flex-wrap items-start gap-4">
            <a href={mailto} className={"btn btn-blue lift"}>Email me</a>
            <CopyEmail email={links.email} />
          </div>
          {links.booking
            ? <a href={links.booking} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block text-orange underline">Book a discovery call ↗</a>
            : <p className="mt-7 w-fit rounded-3xl border border-orange/45 bg-orange/10 px-6 py-3 font-semibold">{links.bookingPlaceholder}</p>}
          <ul className="mt-12 grid gap-4 sm:grid-cols-3">{contactPoints.map((c) => <li key={c} className="glass p-5 text-sm font-semibold">{c}</li>)}</ul>
        </Section>
      </main>
      <footer className="px-5 pt-8 text-center text-sm text-ink/80">© {new Date().getFullYear()} {profile.name} · {profile.location} ({profile.timezone})</footer>
    </>
  );
}

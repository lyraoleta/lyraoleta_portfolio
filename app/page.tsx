import Image from "next/image";
import type { ReactNode } from "react";
import HeroBackdrop from "@/components/HeroBackdrop";
import NavLinks from "@/components/NavLinks";
import Timeline from "@/components/Timeline";
import MotionToggle from "@/components/MotionToggle";
import CopyEmail from "@/components/CopyEmail";
import CopyInquiryTemplate from "@/components/CopyInquiryTemplate";
import ScrollAtmosphere from "@/components/ScrollAtmosphere";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import CardSpotlightTracker from "@/components/CardSpotlightTracker";
import Section, { SectionHeading } from "@/components/Section";
import WorkShowcase from "@/components/WorkShowcase";
import CaseStudySpotlight from "@/components/CaseStudySpotlight";
import FaqAccordion from "@/components/FaqAccordion";
import BrandIcon from "@/components/BrandIcon";
import ChangingHeadline from "@/components/ChangingHeadline";
import ServiceDeliverables from "@/components/ServiceDeliverables";
import { about, aiAutomationTools, education, experience, faqs, links, mailto, nav, profile, projects, sectionDescriptions, sectionHeadings, services, steps, testimonials, tools, volunteerWork } from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const capabilities = ["Brand identity", "Social media design", "Information design", "Marketing materials", "Design VA support"];
function ResumeEntryCard({
  period,
  title,
  organization,
  headingLevel,
  datePlacement = "side",
  subLabel,
  interactive = false,
  children,
}: {
  period: string;
  title: string;
  organization: string;
  headingLevel: "h3" | "h4";
  datePlacement?: "side" | "top";
  subLabel?: ReactNode;
  interactive?: boolean;
  children: ReactNode;
}) {
  const Heading = headingLevel;
  const isPresent = /present/i.test(period);

  return (
    <li data-scroll-reveal="" data-spotlight="" className={`resume-detail-card interactive-card ${interactive ? "" : "no-hover-lift"} grid gap-5 p-5 md:p-7 ${datePlacement === "side" ? "md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8" : ""} ${isPresent ? "resume-detail-card-present" : ""}`}>
      <p className="inline-flex w-fit shrink-0 self-start items-center rounded-full bg-[#ffb800] px-3 py-1 text-xs font-semibold leading-none whitespace-nowrap text-[#111317]">{period}</p>
      <div>
        <Heading className="font-display text-2xl font-extrabold leading-snug text-paper">{title}</Heading>
        <p className="mt-1 font-semibold text-paper/75">{organization}</p>
        <div className="mt-4 space-y-3 text-paper/85">{subLabel}{children}</div>
      </div>
    </li>
  );
}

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
  if (platform === "OnlineJobs.ph") {
    return (
      <span aria-hidden="true" className="social-mark bg-orange text-ink">
        <svg className="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 6V4.8A1.8 1.8 0 0 1 8.8 3h2.4A1.8 1.8 0 0 1 13 4.8V6" />
          <rect x="3.5" y="6" width="13" height="11" rx="2" />
          <path d="M3.8 10h4.4m3.6 0h4.4M8.2 12.8l1.3 1.3 2.5-2.7" />
        </svg>
      </span>
    );
  }
  return <span aria-hidden="true" className="social-mark bg-[#1dbf73] text-xs font-extrabold text-white">fi</span>;
}

export default function Home() {
  return (
    <>
      <ScrollAtmosphere />
      <ScrollRevealObserver />
      <CardSpotlightTracker />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-40 px-3 pt-3 md:px-8">
        <div className="on-dark mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 rounded-[1.75rem] border border-paper/10 bg-ink/95 px-4 py-2 text-paper shadow-xl shadow-ink/15 min-[1100px]:rounded-full">
          <a href="#top" className="font-display text-lg font-semibold">{profile.name}<span className="text-orange" aria-hidden="true">.</span></a>
          <a href="#contact" className="btn btn-blue min-h-10 !px-4 !py-2 text-sm min-[1100px]:order-last max-[1099px]:ml-auto">Let's connect</a>
          <NavLinks items={nav} />
        </div>
      </header>
      <MotionToggle />

      <main id="main">
        <section id="top" aria-labelledby="hero-title" className="panel tone-ink on-dark relative isolate scroll-mt-28">
          <HeroBackdrop />
          <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-16 sm:px-10 lg:px-12 md:grid-cols-[1.2fr_1fr] md:py-24">
            <div className="enter">
              <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 rounded-full border border-orange/40 bg-orange/10 px-3 py-1.5 text-xs font-semibold text-orange">
                <span className="inline-flex items-center gap-2 whitespace-nowrap"><span aria-hidden="true" className="size-2 rounded-full bg-orange" />{profile.name}</span>
                <span className="whitespace-nowrap">{profile.location} · {profile.timezone}</span>
                <span className="whitespace-nowrap">10–15 hrs/week available</span>
              </p>
              <ChangingHeadline />
              <p className="mt-5 max-w-lg text-sm leading-relaxed">I'm Lyra Oleta. From social graphics and infographics to print and event visuals, I handle recurring design work, production trackers, and organized file handoffs so your team isn't stuck chasing assets—keeping your visuals moving smoothly with design tools, Google Workspace, Meta Business Suite, and AI workflows.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-blue lift">Let's connect</a>
                <a href="#work" className="btn btn-ghost">View work ↓</a>
              </div>
            </div>
            <div className="enter relative mx-auto mb-6 w-[calc(100%-1.5rem)] max-w-sm">
              <span aria-hidden="true" className="halo" />
              <span aria-hidden="true" className="blob -right-5 top-16 size-40 bg-gradient-to-br from-orange to-orange/20" />
              <span aria-hidden="true" className="blob -left-6 bottom-10 size-36 bg-gradient-to-tr from-blue to-blue/30" />
              <div className="arch relative aspect-[4/5] overflow-hidden bg-blue p-0 shadow-2xl shadow-black/40 ring-1 ring-paper/30">
                <Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="(min-width: 768px) 28rem, 90vw" className="object-cover" />
              </div>
              <p aria-hidden="true" className="float absolute -bottom-4 -left-3 rounded-full bg-paper px-5 py-2 font-display text-sm font-semibold text-ink shadow-xl">Brand + Visual + VA</p>
            </div>
          </div>
        </section>

        <div className="capability-marquee w-full overflow-x-hidden border-y border-paper/10 py-4 sm:py-5">
          <div className="capability-marquee-track">
            <ul aria-label="Focus areas" className="capability-marquee-list">
              {capabilities.map((capability) => <li key={capability} className="capability-marquee-item"><span className="pill-amber rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap">{capability}</span></li>)}
            </ul>
            <ul aria-hidden="true" className="capability-marquee-list">
              {capabilities.map((capability) => <li key={capability} className="capability-marquee-item"><span className="pill-amber rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap">{capability}</span></li>)}
            </ul>
            <ul aria-hidden="true" className="capability-marquee-list">
              {capabilities.map((capability) => <li key={capability} className="capability-marquee-item"><span className="pill-amber rounded-full px-5 py-2 text-sm font-bold whitespace-nowrap">{capability}</span></li>)}
            </ul>
          </div>
        </div>

        <Section id="about" number="01" label="About me" title={about.title}>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-5 text-sm leading-relaxed">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ol className="space-y-5">
              {about.reasons.map((r, i) => <li key={r.title} data-scroll-reveal="" data-spotlight="" className="glass interactive-card no-hover-lift flex gap-4 p-6"><span aria-hidden="true" className="font-display text-2xl font-medium">0{i + 1}</span><div><h3 className="font-display text-xl font-extrabold">{r.title}</h3><p className="mt-1">{r.text}</p></div></li>)}
            </ol>
          </div>
        </Section>

        <CaseStudySpotlight />

        <Section id="work" number="02" label="Portfolio" title={sectionHeadings.portfolio.title} description={sectionDescriptions.portfolio} tone="ink">
          <WorkShowcase projects={projects} />
        </Section>

        <Section id="services" number="03" label="Services" title={sectionHeadings.services.title} description={sectionDescriptions.services} tone="ink">
          <ul className="grid gap-5 md:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.title} data-scroll-reveal="" data-spotlight="" className={`glass interactive-card lift flex flex-col p-7 ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
                <span aria-hidden="true" className="mb-6 font-display text-4xl font-extrabold">0{i + 1}</span>
                <h3 className="font-display text-xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mb-6 mt-3">{s.text}</p>
                <ServiceDeliverables id={`service-${i}`} items={s.items} />
              </li>
            ))}
          </ul>
          <div className="mt-20">
            <SectionHeading level="h3" title={sectionHeadings.howWeWork.title} description={sectionDescriptions.howWeWork} tone="ink" />
          </div>
          <ol className="workflow-steps grid gap-6 md:grid-cols-2 lg:grid-cols-4">{steps.map((s, i) => (
            <li key={s.title} data-scroll-reveal="" data-spotlight="" className="workflow-step glass interactive-card no-hover-lift p-6">
              <span aria-hidden="true" className="workflow-step-number grid size-10 place-items-center rounded-full border border-orange/50 bg-ink font-display text-sm font-extrabold text-orange lg:mx-auto">0{i + 1}</span>
              <h4 className="mt-4 font-display text-lg font-bold leading-snug">{s.title}</h4>
              <p className="mt-3 text-[0.8125rem] leading-relaxed text-paper/85">{s.text}</p>
            </li>
          ))}</ol>
        </Section>

        <Section id="experience" number="04" label="Experience" title={sectionHeadings.experience.title} description={sectionDescriptions.experience} tone="ink">
          <Timeline>
          <ol className="space-y-6">
            {experience.map((e) => (
              <ResumeEntryCard
                key={e.role + e.org}
                period={e.period}
                title={e.role}
                organization={e.org}
                headingLevel="h3"
                interactive={Boolean(e.link)}
                subLabel={
                  <>
                    {e.tag && <p className="font-semibold text-orange">{e.tag}</p>}
                  </>
                }
              >
                <ul className="list-disc space-y-2 pl-5 marker:text-orange">{e.points.map((point) => <li key={point}>{point}</li>)}</ul>
                {e.link && <a href={e.link.href} {...ext} className="inline-block font-bold text-orange underline underline-offset-4">{e.link.label} ↗</a>}
              </ResumeEntryCard>
            ))}
          </ol>
          </Timeline>

          <div className="mt-12">
            <SectionHeading level="h3" title={sectionHeadings.volunteerWork.title} description={sectionDescriptions.volunteerWork} tone="ink" />
          </div>
          <ul className="grid gap-5 md:grid-cols-2">
            {volunteerWork.map((e) => (
              <ResumeEntryCard
                key={e.role + e.org}
                period={e.period}
                title={e.role}
                organization={e.org}
                headingLevel="h4"
                datePlacement="top"
              >
                {e.points.map((point) => <p key={point}>{point}</p>)}
              </ResumeEntryCard>
            ))}
          </ul>

          <div className="mt-16">
            <SectionHeading level="h3" title={sectionHeadings.education.title} description={sectionDescriptions.education} tone="ink" />
          </div>
          <ul className="grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <ResumeEntryCard
                key={e.program}
                period={e.period}
                title={e.program}
                organization={e.institution}
                headingLevel="h4"
                datePlacement="top"
              >
                <p><span className="font-semibold text-orange">Activities:</span> {e.activities}</p>
                <p><span className="font-semibold text-orange">Focus:</span> {e.focus}</p>
              </ResumeEntryCard>
            ))}
          </ul>
        </Section>

        <Section id="tools" number="05" label="Tools" title={sectionHeadings.tools.title} description={sectionDescriptions.tools} tone="ink">
          <div className="grid gap-6 xl:grid-cols-3">
            {[...tools, { group: "AI & Workflow", items: aiAutomationTools }].map((group) => (
              <div key={group.group} data-scroll-reveal="" data-spotlight="" className="glass interactive-card no-hover-lift flex h-full flex-col rounded-[1.75rem] p-6">
                <h3 className="mb-4 text-base font-bold">{group.group}</h3>
                <ul className="flex flex-wrap gap-4">
                  {group.items.map((item) => (
                    <li key={item.name} className="tool-pill pill-dark flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-5 text-sm font-semibold">
                      <span aria-hidden="true" className="tool-icon-shell"><BrandIcon name={item.icon} /></span>{item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="testimonials" number="06" label="Testimonials" title={sectionHeadings.testimonials.title} description={sectionDescriptions.testimonials}>
          <ul className="grid gap-6 md:grid-cols-3">{testimonials.map((t, i) => (
            <li key={i} className="quote-item">
              <div data-scroll-reveal="" data-spotlight="" className="glass interactive-card no-hover-lift quote-card p-7">
              <figure><span aria-hidden="true" className="font-display text-6xl font-extrabold leading-none text-blue">“</span><blockquote className="font-display text-lg font-extrabold">{t.quote}</blockquote><figcaption className="mt-5 flex items-center gap-3 border-t border-paper/15 pt-4"><span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-blue/10 text-blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5"><circle cx="12" cy="8" r="3.25" /><path strokeLinecap="round" strokeLinejoin="round" d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg></span><span><span className="font-bold">{t.name}</span><br />{t.context}</span></figcaption></figure>
              </div>
            </li>
          ))}</ul>
        </Section>

        <Section id="faq" number="07" label="FAQ" title={sectionHeadings.faq.title} description={sectionDescriptions.faq} tone="ink">
          <FaqAccordion faqs={faqs} />
        </Section>

        <Section
          id="contact"
          number="08"
          label="Contact"
          title={sectionHeadings.contact.title}
          description={sectionDescriptions.contact}
          tone="ink"
          headerInMain
          aside={
            <>
              <h3 id="contact-aside-title" className="font-display text-sm font-bold uppercase tracking-[0.12em] text-orange">// HELPFUL TO INCLUDE IN YOUR NOTE</h3>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-paper/80">
                {[
                  "What you're working on or need help with",
                  "Any rough timeline or pace you have in mind (flexible is fine)",
                  "Links, files, or context you want to share (optional)",
                  "How you prefer to keep in touch",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="font-bold text-orange">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-paper/10 pt-5">
                <CopyInquiryTemplate />
              </div>
            </>
          }
        >
          <a href={mailto} className="break-all font-display text-xl font-extrabold text-orange underline underline-offset-8 sm:text-2xl">{links.email}</a>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${links.email}`} className="btn btn-blue lift">Email me</a>
            <CopyEmail email={links.email} />
          </div>
          <ul aria-label="Social profiles" className="contact-social-list mt-8">
            {links.social.map((social) => (
              <li key={social.label}>
                <a href={social.href} {...ext} className="social-link">
                  <SocialMark platform={social.label} />
                  <span>{social.label}</span>
                  <span aria-hidden="true" className="text-paper/50">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <footer className="px-6 pt-10 text-sm text-paper/65">
        <div className="mx-auto max-w-5xl">
          <p data-spotlight="" className="footer-name whitespace-nowrap text-center font-display font-extrabold uppercase leading-[0.82] tracking-[-0.09em]">
            {profile.name}
          </p>
          <div className="mt-8 flex flex-col gap-3 border-t border-paper/15 pt-5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] sm:flex-row sm:items-start sm:justify-between">
            <p className="shrink-0">© 2026 LYRA OLETA · GMT+8</p>
            <p className="max-w-3xl sm:text-right">BRAND IDENTITY · SOCIAL MEDIA · INFORMATION DESIGN · MARKETING MATERIALS · VA SUPPORT</p>
          </div>
        </div>
      </footer>
    </>
  );
}

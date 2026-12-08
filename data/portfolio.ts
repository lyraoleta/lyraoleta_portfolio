// All editable text and links live here.

export type BrandIconName = "canva" | "affinity" | "inkscape" | "google" | "meta" | "claude" | "openai" | "gemini";

export const profile = {
  name: "Lyra Oleta",
  role: "Brand & Social Media Designer & Graphic Design Virtual Assistant",
  promise:
    "Brand & Social Media Designer helping your brand show up clearly, consistently & memorably.",
  location: "Laguna, Philippines",
  timezone: "GMT+8",
  photo: {
    src: "/lyra-oleta.jpg",
    alt: "Portrait of Lyra Oleta in a dark jacket and silver hoop earrings against a deep blue backdrop",
  },
};

export const links = {
  email: "lyrajanelleoleta@gmail.com",
  emailSubject: "Project / VA Inquiry — Lyra Oleta",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lyra-oleta/" },
    { label: "OnlineJobs.ph", href: "https://v2.onlinejobs.ph/jobseekers/info/5565192" },
  ],
};

export const mailto = `mailto:${links.email}?subject=${encodeURIComponent(links.emailSubject)}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Tools", href: "#tools" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const sectionHeadings = {
  services: { title: "Visuals, layouts, and VA support." },
  portfolio: { title: "Clean craft. Real results." },
  tools: { title: "Built for speed and polish." },
  howWeWork: { title: "Clear steps. Zero guesswork." },
  experience: { title: "Hands-on craft. Reliable follow-through." },
  volunteerWork: { title: "Led live. Shipped on schedule." },
  education: { title: "Tech-grounded. Systems-minded." },
  testimonials: { title: "Words from real collaborators." },
  faq: { title: "Straight answers before we start." },
  contact: { title: "Say hello. Start a scope." },
};

export const sectionDescriptions = {
  services: "From brand identities and campaign layouts to organized social graphics, print pieces, and day-to-day design VA support—every deliverable is built for clarity, consistency, and clean handoff.",
  tools: "Here is the toolkit I rely on day to day for visual design, social media workflows, and AI-assisted production centered on quality and efficient applications.",
  howWeWork: "I keep collaboration clear and low-friction by starting with scope alignment, steady check-ins, structured availability, and reliable delivery around my college schedule.",
  portfolio: "A curated look at my visual communication, brand identity, print or apparel, and social media work, sorted by category so you can quickly find what fits your needs.",
  experience: "A mix of freelance design, virtual assistant training and practice work, and organization leadership that shows how I plan, stay organized, and follow through.",
  volunteerWork: "Event, publication, and community roles where I practiced real-time updates, layout consistency, and teamwork when deadlines got tight.",
  education: "My background in academics, along with the student organizations and leadership roles that shaped how I manage tasks, coordinate with teams, and show up on time.",
  testimonials: "Kind notes from people I have worked with sharing what it is like to collaborate with me on communication, visual quality, and dependability.",
  faq: "Quick answers to common questions about my availability, time zone overlap, languages, and how we can get a project moving.",
  contact: "Reach out from Calamba, Laguna (GMT+8) in English or Filipino whenever you want to talk through your goals, timeline, and what you need made.",
};

export const about = {
  title: "Your brand deserves to feel clear, steady and distinctly yours.",
  paragraphs: [
    "When you're wearing ten hats, visual consistency is usually the first thing to slip. I step in to shape your ideas into cohesive social graphics, clear information design and polished marketing materials that look like they belong together everywhere your audience finds you.",
    "I'm Lyra Oleta, a Brand & Social Media Designer and Graphic Design Virtual Assistant working out of Laguna (GMT+8). Between completing my BS in Information Technology (2025–2029), taking on freelance and community multimedia work, and training through WFH Cutie, I focus on structured execution, neat file organization and steady communication so your handoffs feel effortless.",
  ],
  reasons: [
    { title: "Clarity first", text: "Layouts are structured for readability and a clear visual hierarchy." },
    { title: "Consistent by design", text: "Colors, type and logo use stay aligned across platforms." },
    { title: "Clear terms", text: "Deliverables, timeline and revisions are confirmed before design starts." },
  ],
};

export const services = [
  { title: "A brand that looks like one brand", text: "Logo marks, color palettes, typography and visual guidelines that keep you consistent everywhere.", items: ["Logo systems", "Brand kits", "Visual guidelines"] },
  { title: "Campaigns ready to post", text: "Cohesive social graphics and event visuals your audience can understand at a glance.", items: ["Pubmats and carousels", "Key visuals and banners"] },
  { title: "Complex information made clear", text: "Infographics and presentations that organize details into an easy reading path.", items: ["Infographics", "Timelines and diagrams"] },
  { title: "Print and merch you can hand out", text: "Posters, marketing materials and shirt designs prepared around your event or organization.", items: ["Posters", "Print collateral", "Shirt design concepts"] },
  { title: "Reliable design VA support", text: "Organized assets, async updates and steady help with your recurring design tasks.", items: ["Social media assets", "File organization"] },
];

export type ProjectCategory =
  | "Information design"
  | "Print and apparel"
  | "Social Media"
  | "Brand identity";

export type Project = {
  title: string;
  category: ProjectCategory;
  coverImage: string;
  galleryImages: string[];
  context: string;
  summary: string;
  tools: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    title: "Barangay Canlubang Cultural Heritage Feature & Timeline",
    category: "Information design",
    coverImage: "/works/info-canlubang-infographic-01-cover.png",
    galleryImages: [
      "/works/info-canlubang-infographic-01-cover.png",
      "/works/info-canlubang-infographic-02-cover.png",
      "/works/info-canlubang-infographic-03-cover.png",
    ],
    context: "Academic output — Barangay Canlubang cultural heritage feature (Calamba City).",
    summary: "A two-page community-history spread organizes heritage stories into a clear reading path with labeled sections, a timeline, and illustrated callouts. Designed for clear visual hierarchy and easy editorial scanning.",
    tools: ["Canva", "Gemini"],
    outcome: "Two-page cultural heritage feature and timeline.",
  },
  {
    title: "Super Cerebellum Functions",
    category: "Information design",
    coverImage: "/works/info-cerebellum-infographic-01-cover.png",
    galleryImages: [
      "/works/info-cerebellum-infographic-01-cover.png",
      "/works/info-cerebellum-infographic-02-cover.png",
    ],
    context: "Freelance client commission — educational science infographic.",
    summary: "Introduces the cerebellum and groups its functions into scannable sections supported by clear visual hierarchy and illustrations. Built to make complex neuroanatomy accessible at a glance.",
    tools: ["Canva", "Gemini"],
    outcome: "Educational science infographic.",
  },
  {
    title: "Gene-Rations! Tracing Our Genetic Legacy",
    category: "Information design",
    coverImage: "/works/info-generations-infographic-01-cover.png",
    galleryImages: [
      "/works/info-generations-infographic-01-cover.png",
      "/works/info-generations-infographic-02-cover.png",
      "/works/info-generations-infographic-03-cover.png",
    ],
    context: "Academic output — educational genetics infographic.",
    summary: "A two-page infographic breaking inheritance concepts into structured sections and examples for a guided scan across the spread. Balances informative copy with clean visual pacing.",
    tools: ["Canva", "Gemini"],
    outcome: "Two-page genetics infographic.",
  },
  {
    title: "Apat by Zild (Music Video Poster)",
    category: "Print and apparel",
    coverImage: "/works/print-apatzild-poster-01-cover.png",
    galleryImages: [
      "/works/print-apatzild-poster-01-cover.png",
      "/works/print-apatzild-poster-02-cover.png",
    ],
    context: "Group 4 music-video project — graphic design.",
    summary: "Centers the title and group portrait as the focal point while organizing music-video credits cleanly below. Structured for strong contrast and instant title legibility.",
    tools: ["Canva", "Gemini"],
    outcome: "Music-video poster artwork.",
  },
  {
    title: "Diwa Cinematiko Officer Committee Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png",
    galleryImages: ["/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png"],
    context: "Diwa Cinematiko Production (DCP) — officer committee apparel design.",
    summary: "Carries DCP identity across front and back placements, pairing officer designation with film-inspired graphic elements. Designed for clean print separation and balanced apparel proportions.",
    tools: ["Inkscape", "Affinity"],
    outcome: "Two-sided officer committee shirt design mockup.",
  },
  {
    title: "Estudyante Diaries! — Poster",
    category: "Print and apparel",
    coverImage: "/works/print-estudyantediaries-poster-01-cover.png",
    galleryImages: [
      "/works/print-estudyantediaries-poster-01-cover.png",
      "/works/print-estudyantediaries-poster-02-cover.png",
    ],
    context: "Academic output — poster design.",
    summary: "Brings the title and student portraits forward using vibrant shapes and contrasting typography for an energetic composition. Built to draw attention in both print and digital feeds.",
    tools: ["Canva", "Gemini"],
    outcome: "Poster artwork for Estudyante Diaries!.",
  },
  {
    title: "Literary & Arts Club — Shirt Design",
    category: "Print and apparel",
    coverImage: "/works/print-literaryandartsclub-tshirt-01-cover.png",
    galleryImages: ["/works/print-literaryandartsclub-tshirt-01-cover.png"],
    context: "Organization work — Literary & Arts Club shirt design.",
    summary: "Pairs club identity with an art-and-reading illustration across a two-sided layout, coordinating mark placement and supporting graphics for cohesive apparel presentation.",
    tools: ["Inkscape", "Affinity"],
    outcome: "Two-sided Literary & Arts Club shirt design mockup.",
  },
  {
    title: "Queen of All Saints — Shirt Design",
    category: "Print and apparel",
    coverImage: "/works/print-queenofallsaints-tshirt-01-cover.png",
    galleryImages: ["/works/print-queenofallsaints-tshirt-01-cover.png"],
    context: "Apparel design — Queen of All Saints shirt concept.",
    summary: "Uses a prominent illustrated back graphic paired with a restrained front mark, balancing scale and legibility across both sides of the shirt mockup.",
    tools: ["Inkscape", "Affinity"],
    outcome: "Two-sided shirt design mockup.",
  },
  {
    title: "Santa ng Kalsada Film Poster",
    category: "Print and apparel",
    coverImage: "/works/print-santangkalsada-poster-01-cover.png",
    galleryImages: [
      "/works/print-santangkalsada-poster-01-cover.png",
      "/works/print-santangkalsada-poster-02-cover.png",
    ],
    context: "Banayad Productions (student/independent film production group) — film poster design.",
    summary: "Gives the film title a bold typographic presence over a high-contrast red field with production credits organized below. Crafted to convey dramatic mood and clear hierarchy.",
    tools: ["Canva", "Gemini"],
    outcome: "Film poster artwork for Banayad Productions.",
  },
  {
    title: "Vital Signs & Vibes — Shirt Design",
    category: "Print and apparel",
    coverImage: "/works/print-vitalsignsandvibes-tshirt-01-cover.png",
    galleryImages: ["/works/print-vitalsignsandvibes-tshirt-01-cover.png"],
    context: "Freelance client commission — apparel design.",
    summary: "Combines the title with a pulse-line illustration across a front-and-back mockup, keeping graphic lines crisp and readable on apparel.",
    tools: ["Inkscape", "Affinity"],
    outcome: "Two-sided shirt design mockup.",
  },
  {
    title: "Diwa Cinematiko — 2026 Event Key Visuals",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-cover.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-cover.png",
      "/works/social-dcp-key-visuals-02-cover.png",
      "/works/social-dcp-key-visuals-03-cover.png",
      "/works/social-dcp-key-visuals-04-cover.png",
      "/works/social-dcp-key-visuals-05-cover.png",
      "/works/social-dcp-key-visuals-06-cover.png",
      "/works/social-dcp-key-visuals-07-cover.png",
    ],
    context: "Diwa Cinematiko Production — Social Media Manager & Layout Head.",
    summary: "Establishes a cohesive visual direction across DCP event key visuals and batch officer features while supporting a consistent 5–10 posts/week publishing cadence.",
    tools: ["Canva", "Gemini"],
    outcome: "Cohesive key visual and officer feature assets for DCP.",
  },
  {
    title: "Diwa Cinematiko — Creative Shot (2026)",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-creativeshot-2026.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-creativeshot-2026.png",
      "/works/social-dcp-key-visuals-02-creativeshot-2026.png",
      "/works/social-dcp-key-visuals-03-creativeshot-2026.png",
      "/works/social-dcp-key-visuals-04-creativeshot-2026.png",
      "/works/social-dcp-key-visuals-06-creativeshot-2026 (1).png",
      "/works/social-dcp-key-visuals-06-creativeshot-2026 (2).png",
    ],
    context: "Diwa Cinematiko Production — Social Media Manager & Layout Head.",
    summary: "Designed event promotional artwork for Creative Shot with bold display type, clean framing, and visual cues aligned with DCP's social feed.",
    tools: ["Canva", "Gemini"],
    outcome: "Creative Shot 2026 event social graphic.",
  },
  {
    title: "Diwa Cinematiko — Film Festival (2026)",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-filmfestival-2026.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-filmfestival-2026.png",
      "/works/social-dcp-key-visuals-02-filmfestival-2026.png",
      "/works/social-dcp-key-visuals-03-filmfestival-2026.png",
      "/works/social-dcp-key-visuals-04-filmfestival-2026.png",
      "/works/social-dcp-key-visuals-05-filmfestival-2026 (1).png",
      "/works/social-dcp-key-visuals-05-filmfestival-2026 (2).png",
      "/works/social-dcp-key-visuals-06-filmfestival-2026.png",
    ],
    context: "Diwa Cinematiko Production — Social Media Manager & Layout Head.",
    summary: "Created festival key art highlighting event identity, focal contrast, and clear hierarchy for film festival announcements and promotion.",
    tools: ["Canva", "Gemini"],
    outcome: "Film Festival 2026 key graphic.",
  },
  {
    title: "Diwa Cinematiko — Graduates Tribute (2026)",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-graduates-2026.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-graduates-2026.png",
      "/works/social-dcp-key-visuals-02-graduates-2026.png",
      "/works/social-dcp-key-visuals-03-graduates-2026.png",
      "/works/social-dcp-key-visuals-04-graduates-2026.png",
      "/works/social-dcp-key-visuals-05-graduates-2026.png",
      "/works/social-dcp-key-visuals-06-graduates-2026.png",
    ],
    context: "Diwa Cinematiko Production — Social Media Manager & Layout Head.",
    summary: "Produced congratulatory graduate tribute visuals using consistent framing, lighting, and typography to celebrate outgoing members cleanly.",
    tools: ["Canva", "Gemini"],
    outcome: "Graduates 2026 tribute graphic.",
  },
  {
    title: "Diwa Cinematiko — Qualifiers (2026)",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-qualifers-2026.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-qualifers-2026.png",
      "/works/social-dcp-key-visuals-02-qualifers-2026.png",
      "/works/social-dcp-key-visuals-03-qualifers-2026.png",
      "/works/social-dcp-key-visuals-04-qualifers-2026.png",
      "/works/social-dcp-key-visuals-05-qualifers-2026.png",
      "/works/social-dcp-key-visuals-06-qualifers-2026.png",
    ],
    context: "Diwa Cinematiko Production — Social Media Manager & Layout Head.",
    summary: "Structured announcement and milestone visuals for the 2026 qualifiers stage so key details stand out immediately in social feeds.",
    tools: ["Canva", "Gemini"],
    outcome: "Qualifiers 2026 campaign graphic.",
  },
  {
    title: "Diwa Cinematiko — Standalone Social Graphics",
    category: "Social Media",
    coverImage: "/works/social-dcp-standalone-01-cover.png",
    galleryImages: [
      "/works/social-dcp-standalone-01-cover.png",
      "/works/social-dcp-standalone-02-cover.png",
      "/works/social-dcp-standalone-03-cover.png",
      "/works/social-dcp-standalone-04-cover.png",
      "/works/social-dcp-standalone-05-cover.png",
      "/works/social-dcp-standalone-06-cover.png",
      "/works/social-dcp-standalone-07-cover.png",
      "/works/social-dcp-standalone-08-cover.png",
      "/works/social-dcp-standalone-09-cover.png",
      "/works/social-dcp-standalone-10-cover.png",
    ],
    context: "Diwa Cinematiko Production — social media design & layout.",
    summary: "Showcases standalone social media announcements and seasonal/event graphics adapted to each topic's visual mood while keeping DCP's brand identity recognizable.",
    tools: ["Canva", "Gemini"],
    outcome: "Standalone event and seasonal social media graphics.",
  },
  {
    title: "Diwa Cinematiko Dekada ng Diwa",
    category: "Social Media",
    coverImage: "/works/social-dcp-key-visuals-01-batchofficers-2026.png",
    galleryImages: [
      "/works/social-dcp-key-visuals-01-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-02-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-03-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-04-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-05-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-06-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-07-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-08-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-09-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-10-batchofficers-2026.png",
      "/works/social-dcp-key-visuals-11-batchofficers-2026.png",
    ],
    context: "Diwa Cinematiko Production — Dekada ng Diwa booth promotion.",
    summary: "A promotional graphic for Diwa Cinematiko's Dekada ng Diwa booth.",
    tools: ["Canva", "Gemini"],
    outcome: "Dekada ng Diwa booth social graphic.",
  },
  {
    title: "Banayad Productions — Brand Identity",
    category: "Brand identity",
    coverImage: "/works/brand-banayad-01-cover.png",
    galleryImages: [
      "/works/brand-banayad-01-cover.png",
      "/works/brand-banayad-02-guidelines-deck.png",
    ],
    context: "Banayad Productions (student/independent film production group) — brand identity.",
    summary: "Built a cohesive identity system centered on a wordmark and emblem paired with a brand guidelines deck to keep visual usage consistent across productions.",
    tools: ["Inkscape", "Affinity"],
    outcome: "Brand identity system and brand guidelines deck.",
  },
  {
    title: "RemoteVilla — Brand Identity System",
    category: "Brand identity",
    coverImage: "/works/brand-remotevilla-01-cover.png",
    galleryImages: [
      "/works/brand-remotevilla-01-cover.png",
      "/works/brand-remotevilla-02-guidelines-deck.png",
    ],
    context: "Client project (RemoteVilla, July 2025) — Brand Graphic Designer.",
    summary: "Developed a complete brand identity system featuring a three-part logo suite, a five-color warm palette, Poppins Bold and Arimo typography, realistic mockups, and a 14-slide brand guideline presentation.",
    tools: ["Inkscape", "Affinity", "Canva"],
    outcome: "Three-part logo suite, brand mockups, and 14-slide brand identity guideline presentation.",
  },
];

export const tools = [
  { group: "Design & Layout", items: [
    { name: "Canva", icon: "canva" as const },
    { name: "Affinity", icon: "affinity" as const },
    { name: "Inkscape", icon: "inkscape" as const },
  ] },
  { group: "Admin & Social", items: [
    { name: "Google Workspace", icon: "google" as const },
    { name: "Meta Business Suite", icon: "meta" as const },
  ] },
];

export const aiAutomationTools = [
  { name: "Claude", icon: "claude" as const },
  { name: "ChatGPT", icon: "openai" as const },
  { name: "Gemini", icon: "gemini" as const },
];

export type Role = { role: string; org: string; period: string; points: string[]; tag?: string; link?: { label: string; href: string } };

export const experience: Role[] = [
  { role: "Virtual Assistant Trainee", org: "WFH Cutie", period: "December 2026 - Present", tag: "Training · Practice Work",
    points: ["Hands-on virtual assistant training with practice clients, reviewed like real work.", "Practice Work: completed 1 practice client task for a YouTube content creator, approved by the client reviewer.", "Practice Work: designed 2 YouTube thumbnails for an A/B test in Canva."], },
  { role: "Social Media Manager & Layout Head", org: "Diwa Cinematiko Production, City College of Calamba", period: "June 2026 - Present", tag: "Organization",
    points: ["Lead visual layout and social media content production, keeping event branding and online updates cohesive and timely.", "Design key visuals, carousels, posts, banners and printables in Canva and Affinity.", "Manage Facebook visual direction and posting schedules, and collaborate with production and creative teammates."] },
  { role: "Freelance Graphic Designer", org: "Independent", period: "June 2025 - Present", tag: "Freelance",
    points: ["Create brand identity assets, social media graphics, presentation decks, print materials and shirt designs.", "Design logos and visual guidelines in Canva, Affinity and Inkscape.", "Deliver organized, ready-to-use assets and revisions aligned with client goals and timelines."] },
  { role: "Social Media Marketing Committee (Layout Artist)", org: "Diwa Cinematiko Production", period: "November 2025 – June 2026", tag: "Organization",
    points: ["Designed promotional graphics, announcements and campaign visuals in Canva and Affinity aligned with the organization's visual style."] },
  { role: "Brand Graphic Designer", org: "RemoteVilla", period: "July 2025", tag: "Freelance Client Project",
    points: ["Designed a 3-part logo system (main logo, winged gear brandmark and stylized wordmark) in Inkscape and Canva.", "Built a color and typography system pairing 5 warm brand colors with Poppins Bold and Arimo.", "Produced a realistic brand mockup and a 14-slide brand identity presentation."] },
];

export const volunteerWork: Role[] = [
  {
    role: "Layout Artist",
    org: "Mr. & Ms. CCC 2026",
    period: "May 2026",
    points: ["On the event team, producing real-time event announcements and ranked award graphics for the Facebook page during live events."],
  },
  {
    role: "Layout Artist",
    org: "UPHSD The Scribe / Ang Eskriba",
    period: "Jul 2025",
    points: ["For UPHSD Calamba's publication, creating structured layouts and consistent print visuals for a school release and physical magazine."],
  },
];

export const education = [
  {
    institution: "City College of Calamba",
    program: "BS in Information Technology",
    period: "Aug 2025 – May 2029",
    activities: "CCC Peer Support Group (Events & Program Committee) · CCC Diwa Cinematiko Production (Social Media Manager & Layout Head)",
    focus: "Combines structured problem-solving and technical habits with layout leadership and consistent event execution.",
  },
  {
    institution: "University of Perpetual Help System DALTA",
    program: "Academic Track, STEM",
    period: "Aug 2023 – Jun 2025",
    activities: "The Scribe / Ang Eskriba (Production Head, Staff Cartoonist & Layout Artist) · Supreme Student Council (Productions Committee) · UPHSD Guidance Center Peers' Facilitators (Creatives Committee)",
    focus: "Built early project management, visual coordination, and deadline reliability across student publications, events, and committee work.",
  },
];

export const testimonials = [
  {
    quote: "Thanks so much! I'll probably ask for another design tomorrow—I'm still looking for other design ideas.",
    name: "Matt Flores",
    context: "Freelance Design Client · Vital Signs & Vibes T-Shirt",
  },
  {
    quote: "Super happy with the design. The execution is so good—clean, creative, and exactly what I was hoping for.",
    name: "Bff Chum Purom",
    context: "Freelance Design Client · Marigondon SK Cup 2025 Grand Opening Poster",
  },
  {
    quote: "Lyra knows how to translate ideas into visuals that communicate a brand's personality, making RemoteVilla's identity feel cohesive, professional, and memorable.",
    name: "Jen Pilapil",
    context: "Chief Executive Officer, RemoteVilla",
  },
];

export const faqs = [
  { q: "When are you available?", a: "I'm a full-time college student with 10–15 hours/week available for remote collaboration alongside my studies. I work in flexible afternoon and asynchronous blocks (GMT+8), with real-time overlap depending on my class schedule. I typically reply within 24 hours, with some extra grace on heavy class days and Sunday resets." },
  { q: "Can we work across time zones?", a: "Yes. I'm based in Calamba, Laguna (GMT+8) for remote collaboration, and async updates work great across time zones." },
  { q: "What languages do you work in?", a: "I can communicate in English and Filipino." },
  { q: "What tools and files will I get?", a: "I mainly work with Canva and Affinity. You get clean exports such as PNG, JPG and PDF, plus editable source or brand kit files when they're part of the agreed scope." },
  { q: "How do we start?", a: "Email me your goals and scope. We confirm deliverables, timeline and terms, such as a 50% upfront deposit for project work and a typical 3–4 day turnaround buffer on standard tasks." },
  { q: "How do revisions and turnaround work?", a: "The flow is draft, revisions, then final delivery, with a typical 3–4 day turnaround buffer on standard tasks. Each scope includes up to 2 rounds of minor revisions. Additional revisions or scope changes are quoted separately." },
];

export const steps = [
  {
    title: "Quick Brief & Scope",
    text: "Send a short message or inquiry note with what you need, helpful links, and your preferred channel (Email, Discord, or WhatsApp). We align on deliverables, timeline, and terms before starting.",
  },
  {
    title: "Upfront Terms & Kickoff",
    text: "Once scope is agreed on, a 50% upfront payment reserves your spot on my schedule so work can begin cleanly.",
  },
  {
    title: "Drafts & Previews (~3 Days)",
    text: "For standard scoped tasks, I aim for first drafts in around 3 days and share updates via Loom walkthroughs or annotated previews so async feedback is easy.",
  },
  {
    title: "Revisions & Organized Handoff",
    text: "Includes up to 3 rounds of minor revisions. Final files are delivered in neatly labeled Google Drive folders, Canva template links, and/or source files as agreed.",
  },
];

export const contactPoints = [
  "Replies typically within 24–48 hours",
  "Async-friendly, based in GMT+8",
  "Up to 2 rounds of minor revisions per scope",
  "Based in Calamba, Laguna (GMT+8)",
  "10–15 hours/week available for remote collaboration alongside university studies",
  "Working languages: English and Filipino",
];

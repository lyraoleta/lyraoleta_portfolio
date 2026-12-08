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
    title: "Canlubang Cultural Heritage Infographic",
    category: "Information design",
    coverImage: "/works/info-canlubang-infographic-01-cover.png",
    galleryImages: [
      "/works/info-canlubang-infographic-01-cover.png",
      "/works/info-canlubang-infographic-02-cover.png",
      "/works/info-canlubang-infographic-03-cover.png",
    ],
    context: "Individual academic work for a Readings in Philippine History course.",
    summary: "Designed to showcase the culture, traditions, history, and importance of Barangay Canlubang through a structured layout that guides the viewer smoothly from section to section.",
    tools: ["Canva"],
    outcome: "Engaging infographic covering Canlubang's origin story, influence, evolution, culture, and importance in a smooth eye-guiding flow.",
  },
  {
    title: "Super Cerebellum Functions Infographic",
    category: "Information design",
    coverImage: "/works/info-cerebellum-infographic-01-cover.png",
    galleryImages: [
      "/works/info-cerebellum-infographic-01-cover.png",
      "/works/info-cerebellum-infographic-02-cover.png",
    ],
    context: "Freelance commission created for a college student client.",
    summary: "Organized around a horizontal eye-guiding flow to make the brain's cerebellum feel approachable, fun, and less intimidating to read.",
    tools: ["Canva"],
    outcome: "Fun, accessible cerebellum infographic weaving brain-inspired details with seamless and contrasting colors to guide readers through every section.",
  },
  {
    title: "Gene-Rations Genetic Legacy Infographic",
    category: "Information design",
    coverImage: "/works/info-generations-infographic-01-cover.png",
    galleryImages: [
      "/works/info-generations-infographic-01-cover.png",
      "/works/info-generations-infographic-02-cover.png",
      "/works/info-generations-infographic-03-cover.png",
    ],
    context: "Individual academic work for a Grade 12 Biology course in 2025.",
    summary: "Uses a cohesive blue color palette paired with distinct, high-contrast typography and visual hierarchy to guide readers smoothly from start to finish.",
    tools: ["Canva"],
    outcome: "Visual-friendly genetics infographic that breaks down detailed, complex information with visual cues to prevent reader overload.",
  },
  {
    title: "Apat by Zild Music Video Poster",
    category: "Print and apparel",
    coverImage: "/works/print-apatzild-poster-01-cover.png",
    galleryImages: [
      "/works/print-apatzild-poster-01-cover.png",
      "/works/print-apatzild-poster-02-cover.png",
    ],
    context: "Class project written and directed by Lyra Oleta.",
    summary: "Highlights friendship dynamics and contrasting personalities through rock-paper-scissors hand gestures against a textured, contrasting background representing a shifting life environment.",
    tools: ["Canva"],
    outcome: "Contrasting color-driven music video poster with clear visual hierarchy that builds context and hooks viewers to watch.",
  },
  {
    title: "DCP Officer Committee Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png",
    galleryImages: ["/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png"],
    context: "Approved shirt proposal for the A.Y. 2026 to 2027 Diwa Cinematiko Production executive officers, production heads, and committees.",
    summary: "Blends abstract cinema motifs across the highlighted shirt section to represent the messy yet structured filmmaking process, paired with flowing cinema waves above a film roll.",
    tools: ["Canva", "Affinity"],
    outcome: "Approved officer shirt design featuring continuous lines and wavy motifs that reflect DCP's vision of memorable, resonant storytelling.",
  },
  {
    title: "Estudyante Diaries Podcast Poster",
    category: "Print and apparel",
    coverImage: "/works/print-estudyantediaries-poster-01-cover.png",
    galleryImages: [
      "/works/print-estudyantediaries-poster-01-cover.png",
      "/works/print-estudyantediaries-poster-02-cover.png",
    ],
    context: "Course project created for a student stories podcast.",
    summary: "Balances energetic, contrasting colors with a familiar paper texture to capture varied student perspectives while keeping the overall poster unified.",
    tools: ["Canva"],
    outcome: "Chaotic-yet-balanced poster artwork using a cohesive paper texture to tie diverse student stories into one relatable visual identity.",
  },
  {
    title: "Literary and Arts Club Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-literaryandartsclub-tshirt-01-cover.png",
    galleryImages: ["/works/print-literaryandartsclub-tshirt-01-cover.png"],
    context: "Organization shirt design contest entry for the Literary & Arts Club.",
    summary: "Combines front and back shirt artwork with recognizable club elements, clear hierarchy, and rounded typography to convey an inviting and welcoming spirit.",
    tools: ["Canva"],
    outcome: "Front-and-back shirt contest entry uniting club purpose, clear visual hierarchy, and approachable rounded lettering.",
  },
  {
    title: "Queen of All Saints Batch Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-queenofallsaints-tshirt-01-cover.png",
    galleryImages: ["/works/print-queenofallsaints-tshirt-01-cover.png"],
    context: "Batch shirt created for the Queen of All Saints class section.",
    summary: "Captures the lively, chaotic energy of the class section using playful, balanced illustrations tailored for a batch shirt layout.",
    tools: ["Canva"],
    outcome: "Batch shirt design bringing together fun, balanced illustrations that reflect the section's character.",
  },
  {
    title: "Santa ng Kalsada Film Poster",
    category: "Print and apparel",
    coverImage: "/works/print-santangkalsada-poster-01-cover.png",
    galleryImages: [
      "/works/print-santangkalsada-poster-01-cover.png",
      "/works/print-santangkalsada-poster-02-cover.png",
    ],
    context: "Diwa Cinematiko Production student film entered in an external film contest.",
    summary: "Centers the 'Santa ng Kalsada' character over a gritty red backdrop with a subtle spotlight and small Christmas accents that guide the eye from the title through the poster.",
    tools: ["Affinity", "Canva"],
    outcome: "External film contest poster using a high-contrast red palette, subtle spotlight, and Christmas details to spark curiosity.",
  },
  {
    title: "Vital Signs and Vibes Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-vitalsignsandvibes-tshirt-01-cover.png",
    galleryImages: ["/works/print-vitalsignsandvibes-tshirt-01-cover.png"],
    context: "Paid freelance client commission for an apparel graphic.",
    summary: "Features a custom vector illustration of a relaxed figure with a blood pressure wrap, pump, and clock motif to visually play on 'vital signs and vibes.'",
    tools: ["Affinity", "Canva"],
    outcome: "Commissioned shirt design built around a custom vector illustration that pairs clinical cues with a laid-back vibe.",
  },
  {
    title: "DCP 2026 Event Key Visuals",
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
    context: "Diwa Cinematiko Production key visuals created as Layout Artist and Social Media Manager & Layout Head.",
    summary: "Maintains consistency across Brigada Eskwela 2026, Dr. Jose Rizal's 165th Birth Anniversary, Class 2026 Graduates, Educarena Week, Diwa ng Transisyon at Tradisyon, and Pasa-Pasa using strong display fonts, clear hierarchy, and event-specific color palettes.",
    tools: ["Canva"],
    outcome: "Cohesive 2026 event key visuals with distinct display typography and subject-matched palettes that communicate each post's purpose at a glance.",
  },
  {
    title: "DCP Creative Shot 2026 Graphics",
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
    context: "Diwa Cinematiko Production announcement graphics created as Graphic Designer and Layout Artist for the annual Creative Shot graduating student photoshoot.",
    summary: "Uses a clean, minimalist blue-and-white contrast to create an inviting, timely feel while presenting availment guidelines clearly.",
    tools: ["Canva"],
    outcome: "Minimalist blue-and-white announcement graphics for Creative Shot that explain how graduating students can avail the session immediately.",
  },
  {
    title: "DCP 2026 Film Festival Graphics",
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
    context: "Diwa Cinematiko Production 2026 Film Festival visuals themed 'Diwa ng Pelikultura: Kuwentong nakagapos, pelikulang nagpapalaya' for participant guidelines and screening announcements.",
    summary: "Applies an elegant, formal layout style anchored by muted red, black, and brown tones to match the weight and prestige of the annual festival.",
    tools: ["Canva"],
    outcome: "Formal 2026 Film Festival guidelines and screening visuals unified by rich muted reds, blacks, and browns.",
  },
  {
    title: "DCP 2026 Graduates Tribute Graphics",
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
    context: "Diwa Cinematiko Production tribute graphics created as Layout Artist for Batch 2025 to 2026 graduating City College of Calamba members.",
    summary: "Pairs a blue-and-gold palette with a consistent, formal hierarchy across every individual graduate feature.",
    tools: ["Canva"],
    outcome: "Uniform blue-and-gold tribute set honoring Batch 2025 to 2026 graduating members with clean, formal hierarchy.",
  },
  {
    title: "DCP 2026 Qualifiers Graphics",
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
    context: "Diwa Cinematiko Production applicant screening updates, schedule and venue changes, graphic designer applicant screening, and qualifier announcements managed as Social Media Manager.",
    summary: "Prioritizes clear, timely announcement hierarchy so applicants can quickly spot schedule adjustments, screening details, and qualifier results.",
    tools: ["Canva"],
    outcome: "Clear screening and qualifier announcement graphics supporting a multi-day DCP applicant rollout.",
  },
  {
    title: "DCP Standalone Social Graphics",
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
    context: "Diwa Cinematiko Production standalone event, greeting, booth, and member graphics created as Layout Artist.",
    summary: "Adapts each post's mood and visual accents to fit its occasion, from blood drives, open mics, and Cine Tuklas to holidays, booths, and greetings, while keeping DCP branding recognizable.",
    tools: ["Canva"],
    outcome: "Versatile collection of standalone social graphics tailored to individual campaigns while staying cohesive with DCP's identity.",
  },
  {
    title: "Dekada ng Diwa Officers Reveal",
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
    context: "Diwa Cinematiko Production A.Y. 2026 to 2027 Batch Officers reveal led as moodboard and concept director, graphic designer, and Facebook poster.",
    summary: "Unites the main ensemble grid, committee spotlights, and individual officer features under a fashion-magazine editorial concept with clean borders and minimalist geometric accents.",
    tools: ["Canva"],
    outcome: "Editorial-inspired A.Y. 2026 to 2027 Batch Officers reveal series combining magazine layout styling, clean borders, and committee and individual spotlights.",
  },
  {
    title: "Banayad Productions Brand Identity",
    category: "Brand identity",
    coverImage: "/works/brand-banayad-01-cover.png",
    galleryImages: [
      "/works/brand-banayad-01-cover.png",
      "/works/brand-banayad-02-guidelines-deck.png",
    ],
    context: "Brand identity created in December 2025 for Banayad Productions as Graphic Designer.",
    summary: "Establishes a cohesive brand identity with primary and inverted blue lockups, a four-tone blue palette, Sifonn and Josefin Sans typography, and print and editorial mockups.",
    tools: ["Affinity", "Inkscape"],
    outcome: "Brand identity system and guidelines sheet covering logo variations, blue color palette, Sifonn and Josefin Sans type pairing, and print and billboard mockups.",
  },
  {
    title: "RemoteVilla Brand Identity System",
    category: "Brand identity",
    coverImage: "/works/brand-remotevilla-01-cover.png",
    galleryImages: [
      "/works/brand-remotevilla-01-cover.png",
      "/works/brand-remotevilla-02-guidelines-deck.png",
    ],
    context: "Brand identity created in July 2025 for RemoteVilla as Brand Identity Designer.",
    summary: "Centers on a winged cogwheel emblem combining Gear for outsourcing productivity, Arch for warmth and shelter, Link for approachable connection, and Wings for remote mobility, paired with warm brown and orange tones, Poppins and Inter typography, and mockups.",
    tools: ["Affinity", "Inkscape", "Canva"],
    outcome: "Brand identity system and guidelines sheet featuring the winged cogwheel mark breakdown, dark brown, orange, and warm white palette, Poppins and Inter typography, and desk and card mockups.",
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

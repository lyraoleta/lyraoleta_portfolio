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
  contact: { title: "Want clean visuals without the back-and-forth?" },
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
  contact: "Tell me what you need designed, your rough timeline, and any links or notes. I'll get back to you within 24 hours in English or Filipino (GMT+8).",
};

export const about = {
  title: "Your brand deserves to feel clear, steady and distinctly yours.",
  paragraphs: [
    "When you're wearing ten hats, visual consistency is usually the first thing to slip. I step in to shape your ideas into cohesive social graphics, clear information design and polished marketing materials that look like they belong together everywhere your audience finds you.",
    "I'm Lyra Oleta, a Visual Layout & Workflow Coordinator working out of Laguna (GMT+8). Alongside freelance design, student organization leadership, and WFH Cutie training, I pair visual layout execution with practical coordination—maintaining trackers, organizing files and links, checking layout and copy details before handoff, and keeping communication clear around my class schedule.",
  ],
  reasons: [
    { title: "Clear and consistent by design", text: "Structured layouts and a clear visual hierarchy while colors, type and logo stay aligned across platforms." },
    { title: "Organized handoffs", text: "Trackers, file naming, and pre-handoff checks keep assets easy to find and ready to publish." },
    { title: "Clear terms", text: "Deliverables, timeline and revisions are confirmed before design starts." },
  ],
};

export const services = [
  { title: "Cohesive visual & brand assets", text: "Logo marks, color palettes, typography and visual guidelines so your layouts stay consistent across platforms.", items: ["Logo systems", "Brand kits", "Visual guidelines"] },
  { title: "Campaigns ready to post", text: "Cohesive social graphics and event visuals your audience can understand at a glance.", items: ["Pubmats and carousels", "Key visuals and banners"] },
  { title: "Complex information made clear", text: "Infographics and presentations that organize details into an easy reading path.", items: ["Infographics", "Timelines and diagrams"] },
  { title: "Print and merch you can hand out", text: "Posters, marketing materials and shirt designs prepared around your event or organization.", items: ["Posters", "Print collateral", "Shirt design concepts"] },
  { title: "Reliable layout & workflow support", text: "Tracked tasks, organized files, async updates and steady help with your recurring design work", items: ["Social media assets", "File organization"] },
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
    context: "This was an individual academic piece I created for Readings in Philippine History.",
    summary: "I structured the layout to spotlight the culture, traditions, history, and lasting value of Barangay Canlubang so the eye moves naturally from one section to the next.",
    tools: ["Canva"],
    outcome: "It turned into an engaging visual guide that walks through Canlubang's origin story, influence, evolution, culture, and importance without feeling cramped.",
  },
  {
    title: "Super Cerebellum Functions Infographic",
    category: "Information design",
    coverImage: "/works/info-cerebellum-infographic-01-cover.png",
    galleryImages: [
      "/works/info-cerebellum-infographic-01-cover.png",
      "/works/info-cerebellum-infographic-02-cover.png",
    ],
    context: "I made this as a freelance commission for a college student client.",
    summary: "I built the layout around a horizontal flow so learning about the cerebellum feels friendly and approachable rather than heavy or intimidating.",
    tools: ["Canva"],
    outcome: "The finished infographic pairs playful brain inspired details with balanced color contrast so readers can follow every part smoothly.",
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
    context: "This was an individual project for my Grade 12 Biology class in 2025.",
    summary: "I kept a calm blue palette across the piece and relied on clear typographic hierarchy to carry the reader comfortably from top to bottom.",
    tools: ["Canva"],
    outcome: "The result is an easy to follow genetics infographic that breaks down dense concepts with visual cues so nothing feels overwhelming.",
  },
  {
    title: "Apat by Zild Music Video Poster",
    category: "Print and apparel",
    coverImage: "/works/print-apatzild-poster-01-cover.png",
    galleryImages: [
      "/works/print-apatzild-poster-01-cover.png",
      "/works/print-apatzild-poster-02-cover.png",
    ],
    context: "I created this for a class project that I also wrote and directed.",
    summary: "I focused on friendship dynamics and contrasting traits through rock, paper, scissors hand gestures set against a textured background that reflects a shifting environment.",
    tools: ["Canva"],
    outcome: "It became a high contrast poster with clear hierarchy that sets the mood and invites viewers straight into the music video.",
  },
  {
    title: "Estudyante Diaries Podcast Poster",
    category: "Print and apparel",
    coverImage: "/works/print-estudyantediaries-poster-01-cover.png",
    galleryImages: [
      "/works/print-estudyantediaries-poster-01-cover.png",
      "/works/print-estudyantediaries-poster-02-cover.png",
    ],
    context: "I designed this for a course project centered on a student stories podcast.",
    summary: "I paired lively, contrasting colors with a familiar paper texture so different student voices feel distinct while still belonging to one shared story.",
    tools: ["Canva"],
    outcome: "It turned into a lively yet balanced poster where a cohesive paper texture ties varied student experiences together.",
  },
  {
    title: "Santa ng Kalsada Film Poster",
    category: "Print and apparel",
    coverImage: "/works/print-santangkalsada-poster-01-cover.png",
    galleryImages: [
      "/works/print-santangkalsada-poster-01-cover.png",
      "/works/print-santangkalsada-poster-02-cover.png",
    ],
    context: "This was made for a Diwa Cinematiko Production student film entered in an external film contest.",
    summary: "I placed the Santa ng Kalsada figure over a gritty red backdrop with a soft spotlight and subtle Christmas touches that lead the eye from the title across the frame.",
    tools: ["Affinity", "Canva"],
    outcome: "The final poster uses contrast, subtle lighting, and small holiday details to spark curiosity before viewers even press play.",
  },
  {
    title: "DCP Officer Committee Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png",
    galleryImages: ["/works/print-diwacinematikoofficercommittee-tshirt-01-cover.png"],
    context: "This was an approved shirt proposal for the A.Y. 2026 to 2027 Diwa Cinematiko Production executive officers, production heads, and committees.",
    summary: "I wove abstract cinema details into the featured section to capture the messy yet structured rhythm of filmmaking, paired with smooth waves above a film roll.",
    tools: ["Canva", "Affinity"],
    outcome: "The approved design uses continuous lines and flowing waves to reflect Diwa Cinematiko's goal of sharing stories that stay with people.",
  },
  {
    title: "Literary and Arts Club Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-literaryandartsclub-tshirt-01-cover.png",
    galleryImages: ["/works/print-literaryandartsclub-tshirt-01-cover.png"],
    context: "This was my entry for a shirt design contest in our organization.",
    summary: "I shaped the front and back artwork around recognizable club themes and rounded lettering to give the piece a warm, welcoming feel.",
    tools: ["Canva"],
    outcome: "The finished contest piece pairs clear layout hierarchy with approachable typography that reflects the spirit of the club.",
  },
  {
    title: "Queen of All Saints Batch Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-queenofallsaints-tshirt-01-cover.png",
    galleryImages: ["/works/print-queenofallsaints-tshirt-01-cover.png"],
    context: "I made this batch shirt for my own class section.",
    summary: "I leaned into playful, balanced illustrations to capture the lively, slightly chaotic energy that made our section feel like home.",
    tools: ["Canva"],
    outcome: "It became a batch shirt full of character and fun illustrations that mirror our section's personality.",
  },
  {
    title: "Vital Signs and Vibes Shirt",
    category: "Print and apparel",
    coverImage: "/works/print-vitalsignsandvibes-tshirt-01-cover.png",
    galleryImages: ["/works/print-vitalsignsandvibes-tshirt-01-cover.png"],
    context: "This was a paid freelance commission for an apparel design.",
    summary: "I illustrated a relaxed character wearing a blood pressure wrap alongside a pump and clock element to bring the play on words to life.",
    tools: ["Affinity", "Canva"],
    outcome: "The commissioned shirt pairs clinical cues with an easygoing visual twist that captures the exact mood of the brief.",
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
    context: "I created these Diwa Cinematiko Production key visuals across mixed roles as Layout Artist and Social Media Manager and Layout Head.",
    summary: "Across Brigada Eskwela 2026, Dr. Jose Rizal's 165th Birth Anniversary, Class 2026 Graduates, Educarena Week, Diwa ng Transisyon at Tradisyon, and Pasa-Pasa, I used bold display fonts, clear hierarchy, and event-fitting colors so every post's purpose stands out right away.",
    tools: ["Canva"],
    outcome: "The set gives each 2026 event its own recognizable tone while keeping Diwa Cinematiko's visual standards clear and consistent.",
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
    context: "I designed these Diwa Cinematiko Production announcement posts as Graphic Designer and Layout Artist for the annual Creative Shot graduating student photoshoot.",
    summary: "I went with a clean, minimalist blue and white contrast to keep the feed inviting and timely while making the availment steps easy to spot.",
    tools: ["Canva"],
    outcome: "Graduating students got clear, welcoming announcement graphics that explained how to join Creative Shot at a glance.",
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
    context: "I made these for Diwa Cinematiko Production's 2026 Film Festival themed Diwa ng Pelikultura: Kuwentong nakagapos, pelikulang nagpapalaya, covering participant guidelines and film showing announcements.",
    summary: "I chose an elegant, formal layout style with muted red, black, and brown tones to give the annual festival a grounded, memorable presence.",
    tools: ["Canva"],
    outcome: "The festival guidelines and screening graphics came together under a cohesive palette that matched the weight of the event.",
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
    context: "I worked on these as Layout Artist for Diwa Cinematiko Production's Batch 2025 to 2026 graduating members from City College of Calamba.",
    summary: "I paired a blue and gold palette with a clean, formal layout structure so every graduate's feature felt dignified and uniform.",
    tools: ["Canva"],
    outcome: "It produced a respectful, consistent tribute series celebrating graduating members with clear visual polish.",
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
    context: "I handled these as Social Media Manager for Diwa Cinematiko Production applicant screening updates, schedule and location changes, graphic designer screenings, and qualifier announcements.",
    summary: "I focused on crisp, timely announcement hierarchy so applicants could quickly catch schedule shifts, screening details, and results.",
    tools: ["Canva"],
    outcome: "The posts kept applicants informed smoothly through every stage of the multi-day screening and qualifier rollout.",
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
    context: "I designed these standalone event, greeting, booth, and member graphics as Layout Artist for Diwa Cinematiko Production.",
    summary: "I tailored each post's mood to its occasion, from blood drives, open mics, and Cine Tuklas to holidays, booths, and greetings, while keeping Diwa Cinematiko's identity recognizable.",
    tools: ["Canva"],
    outcome: "It became a flexible mix of standalone graphics that fit each moment naturally without losing organizational consistency.",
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
    context: "I led this as moodboard and concept director, graphic designer, and Facebook poster for Diwa Cinematiko Production's A.Y. 2026 to 2027 Batch Officers reveal.",
    summary: "I tied the main group grid, committee spotlights, and individual officer features together using a fashion magazine editorial look with clean borders and simple geometric accents.",
    tools: ["Canva"],
    outcome: "The reveal series gave the A.Y. 2026 to 2027 officers a sharp, editorial rollout that felt structured yet full of personality.",
  },
  {
    title: "Banayad Productions Brand Identity",
    category: "Brand identity",
    coverImage: "/works/brand-banayad-01-cover.png",
    galleryImages: [
      "/works/brand-banayad-01-cover.png",
      "/works/brand-banayad-02-guidelines-deck.png",
    ],
    context: "I created this brand identity in December 2025 as Graphic Designer for Banayad Productions.",
    summary: "I built the system around primary and inverted blue lockups, a four-tone blue palette, Sifonn and Josefin Sans typography, and clean print and editorial mockups.",
    tools: ["Affinity", "Inkscape"],
    outcome: "It delivered a clear identity sheet covering logo lockups, blue color swatches, font pairing, and print and billboard mockups.",
  },
  {
    title: "RemoteVilla Brand Identity System",
    category: "Brand identity",
    coverImage: "/works/brand-remotevilla-01-cover.png",
    galleryImages: [
      "/works/brand-remotevilla-01-cover.png",
      "/works/brand-remotevilla-02-guidelines-deck.png",
    ],
    context: "I developed this brand identity in July 2025 as Brand Identity Designer for RemoteVilla.",
    summary: "I centered the mark on a winged cogwheel combining Gear for outsourcing productivity, Arch for warmth and shelter, Link for approachable connection, and Wings for remote mobility, paired with warm brown and orange tones, Poppins and Inter typography, and mockups.",
    tools: ["Affinity", "Inkscape", "Canva"],
    outcome: "The system brought together the mark's meaning, warm brown, orange, and warm white colors, Poppins and Inter type rules, and practical brand mockups.",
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
  { role: "Social Media Manager & Social Media Marketing Committee Head", org: "Diwa Cinematiko Production, City College of Calamba", period: "June 2026 - Present", tag: "Organization",
    points: ["Led visual layout and social content production across a 3-person creative committee (1 layout artist, 2 copywriters) and a 105-post run contributing to 1,149,497 Facebook post views (+64% vs. prior 188 days).", "Produced key visuals, carousels, posts, banners, and printables in Canva and Affinity while keeping event updates aligned and on schedule.", "Managed 1 centralized Google Sheets tracker covering task assignments, layout/caption QA checks, Canva file organization, and timed Facebook publishing."] },
  {
    role: "Freelance Graphic Designer",
    org: "Independent",
    period: "June 2025 - Present",
    tag: "Freelance",
    points: [
      "Delivered 10 client design projects across social media graphics, apparel layouts, logos, presentation decks, and print materials.",
      "Built visual marks, color/type guides, and layout assets in Canva, Affinity, and Inkscape for consistent multi-format execution.",
      "Handled organized file handoffs and up to 3 minor revision rounds per project to keep deliverables aligned with client timelines.",
    ],
  },
  { role: "Social Media Marketing Committee (Layout Artist)", org: "Diwa Cinematiko Production", period: "November 2025 – June 2026", tag: "Organization",
    points: ["Designed promotional graphics, announcements and campaign visuals in Canva and Affinity aligned with the organization's visual style."] },
  {
    role: "Brand Graphic Designer",
    org: "RemoteVilla",
    period: "July 2025",
    tag: "Freelance Client Project",
    points: [
      "Designed a 3-part logo system (main logo, winged gear brandmark, and stylized wordmark) in Inkscape and Canva.",
      "Built a visual identity system pairing 5 warm brand colors with Poppins Bold and Arimo typography.",
      "Delivered 1 realistic brand mockup and a 14-slide brand identity presentation for clean client handoff.",
    ],
  },
];

export const volunteerWork: Role[] = [
  {
    role: "Event Layout Artist",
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
    activities: "CCC Peer Support Group (Events & Program Committee) · CCC Diwa Cinematiko Production (Social Media Manager & Social Media Marketing Committee Head)",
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

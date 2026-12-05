// All editable text and links live here.

export type BrandIconName = "canva" | "affinity" | "inkscape" | "google" | "meta" | "claude" | "openai" | "gemini";

export const profile = {
  name: "Lyra Oleta",
  role: "Brand & Visual Communication Designer & Graphic Design Virtual Assistant",
  promise:
    "Brand & Visual Communication Designer helping your brand show up clearly, consistently & memorably.",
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
  wfhCutie: "https://www.wfhcutie.com/lyraoleta",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lyra-oleta/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596682776863" },
    { label: "Instagram", href: "https://www.instagram.com/lyraoleta/" },
    { label: "Behance", href: "https://www.behance.net/oletalyra" },
    { label: "Fiverr", href: "https://www.fiverr.com/s/7jXwGNE" },
  ],
};

export const mailto = `mailto:${links.email}?subject=${encodeURIComponent(links.emailSubject)}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Tools", href: "#tools" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  title: "Your brand deserves to feel clear, steady and distinctly yours.",
  paragraphs: [
    "When you're wearing ten hats, visual consistency is usually the first thing to slip. I step in to shape your ideas into cohesive social graphics, clear information design and polished marketing materials that look like they belong together everywhere your audience finds you.",
    "I'm Lyra Oleta, a Brand & Visual Communication Designer and Graphic Design Virtual Assistant working out of Laguna (GMT+8). Between completing my BS in Information Technology (2025–2029), taking on freelance and community multimedia work, and training through WFH Cutie, I focus on structured execution, neat file organization and steady communication so your handoffs feel effortless.",
  ],
  reasons: [
    { title: "Clarity first", text: "Layouts are structured for readability and a clear visual hierarchy." },
    { title: "Consistent by design", text: "Colors, type and logo use stay aligned across platforms." },
    { title: "Clear terms", text: "Deliverables, timeline and revisions are confirmed before design starts." },
  ],
};

export const services = [
  { title: "A brand that looks like one brand", text: "Logo marks, color palettes, typography and visual guidelines that keep you consistent everywhere.", items: ["Logo systems", "Brand kits", "Visual guidelines"] },
  { title: "Campaigns ready to post", text: "Cohesive social graphics and event visuals your audience can understand at a glance.", items: ["Pubmats and carousels", "Key visuals and banners", "Thumbnails"] },
  { title: "Complex information made clear", text: "Infographics and presentations that organize details into an easy reading path.", items: ["Infographics", "Timelines and diagrams", "Presentation decks"] },
  { title: "Print and merch you can hand out", text: "Posters, marketing materials and shirt designs prepared around your event or organization.", items: ["Posters", "Print collateral", "Shirt design concepts"] },
  { title: "Reliable design VA support", text: "Organized assets, async updates and steady help with your recurring design tasks.", items: ["Social media assets", "Posting schedules", "File organization"] },
];

export type Project = {
  title: string;
  label: string;
  did: string;
  highlights: string[];
  href: string;
  // Optional: add an image to /public/work/ and set e.g. "/work/infographics.jpg"
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Infographics & Information Design",
    label: "Information design",
    did: "Created educational science infographics and a two-page cultural heritage feature and timeline for Barangay Canlubang, Calamba City, organizing information into clear visual hierarchy and diagrams.",
    highlights: ["Super Cerebellum", "Gene-Rations!", "Barangay Canlubang feature"],
    href: "https://drive.google.com/file/d/1hTDSwKA2a5mepsNP9zrysCEc7AqpMsr1/view?usp=drive_link",
  },
  {
    title: "Print & Marketing Collateral",
    label: "Print and apparel",
    did: "Designed event and production posters, plus apparel and merchandise concepts for organizations.",
    highlights: ["Estudyante Diaries!", "Santa ng Kalsada", "Literature & Arts Club", "QOAS", "Diwa Cinematiko", "Vital Signs & Vibes"],
    href: "https://drive.google.com/file/d/1lRxxaLZSZj-7zgHmt-7e3jLDbBUqrc6v/view?usp=drive_link",
  },
  {
    title: "Social Media Materials as Key Event Visuals",
    label: "Social and events",
    did: "Created campaign pubmats, graduation tribute cards, officer feature feed grids, film festival key visuals and event banners for Diwa Cinematiko Productions.",
    highlights: ["Dekada ng Diwa", "Diwa ng Pelikultura", "Event banners"],
    href: "https://drive.google.com/file/d/1Jo3BoSAL3A7lozMkB9fIUJZkqPoAjv-V/view?usp=drive_link",
  },
  {
    title: "Visual & Brand Identity",
    label: "Brand identity",
    did: "Built brand identity kits with custom logo marks, concept breakdowns, color palettes and typography systems. RemoteVilla was a hands-on brand identity training project.",
    highlights: ["Banayad Productions", "Kwento ng Calambeño", "RemoteVilla", "Nachos-U"],
    href: "https://drive.google.com/file/d/11qiNOyeBswUs-3FH5Lx9mfhT2r9xLIYT/view?usp=drive_link",
  },
];

export const tools = [
  { group: "Design", items: [
    { name: "Canva", icon: "canva" as const },
    { name: "Affinity", icon: "affinity" as const },
    { name: "Inkscape", icon: "inkscape" as const },
  ] },
  { group: "Collaboration, social and productivity", items: [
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
  { role: "Virtual Assistant Trainee", org: "WFH Cutie", period: "December 2026 – Present", tag: "Training · Practice Work",
    points: ["Hands-on virtual assistant training with practice clients, reviewed like real work.", "Practice Work: completed 1 practice client task for a YouTube content creator, approved by the client reviewer.", "Practice Work: designed 2 YouTube thumbnails for an A/B test in Canva."],
    link: { label: "View my WFH Cutie page", href: links.wfhCutie } },
  { role: "Social Media Manager & Layout Head", org: "Diwa Cinematiko Production, City College of Calamba", period: "June 2026 – Present", tag: "Organization",
    points: ["Lead visual layout and social media content production, keeping event branding and online updates cohesive and timely.", "Design key visuals, carousels, posts, banners and printables in Canva and Affinity.", "Manage Facebook visual direction and posting schedules, and collaborate with production and creative teammates."] },
  { role: "Freelance Graphic Designer", org: "Independent", period: "June 2025 – Present", tag: "Freelance",
    points: ["Create brand identity assets, social media graphics, presentation decks, print materials and shirt designs.", "Design logos and visual guidelines in Canva, Affinity and Inkscape.", "Deliver organized, ready-to-use assets and revisions aligned with client goals and timelines."] },
  { role: "Social Media Marketing Committee (Layout Artist)", org: "Diwa Cinematiko Production", period: "November 2025 – June 2026", tag: "Organization",
    points: ["Designed promotional graphics, announcements and campaign visuals in Canva and Affinity aligned with the organization's visual style."] },
  { role: "Brand Graphic Designer", org: "RemoteVilla", period: "July 2025", tag: "Training project",
    points: ["Designed a 3-part logo system (main logo, winged gear brandmark and stylized wordmark) in Inkscape and Canva.", "Built a color and typography system pairing 5 warm brand colors with Poppins Bold and Arimo.", "Produced a realistic brand mockup and a 14-slide brand identity presentation."] },
];

export const education = [
  { title: "BS in Information Technology", school: "City College of Calamba", period: "2025 – 2029" },
  { title: "Academic Track, STEM", school: "University of Perpetual Help System DALTA", period: "2023 – 2025" },
];

// Replace with real quotes (and remove `placeholder`) once you have permission to share them.
export const testimonials = [1, 2, 3].map(() => ({
  placeholder: true,
  quote: "[Placeholder — Client Testimonial]",
  name: "[Client name]",
  context: "[Role / project]",
}));

export const faqs = [
  { q: "When are you available?", a: "I'm a full-time IT student with classes most days, so I work in flexible afternoon and asynchronous blocks (GMT+8). Real-time overlap is limited and depends on my class schedule. I typically reply within 24–48 hours, with some extra grace on heavy class days and Sunday resets." },
  { q: "Can we work across time zones?", a: "Yes. I'm based in Laguna, Philippines (GMT+8), and async updates work great across time zones." },
  { q: "What tools and files will I get?", a: "I work with Canva, Affinity and Inkscape. You get clean exports such as PNG, JPG and PDF, plus editable source or brand kit files when they're part of the agreed scope." },
  { q: "How do we start?", a: "Email me your goals and scope. We confirm deliverables, timeline and terms, such as a 50% upfront deposit for project work and a typical 3–4 day turnaround buffer on standard tasks. A dedicated booking link is coming soon." },
  { q: "How do revisions and turnaround work?", a: "The flow is draft, revisions, then final delivery, with a typical 3–4 day turnaround buffer on standard tasks. Each scope includes up to 2 rounds of minor revisions. Additional revisions or scope changes are quoted separately." },
];

export const steps = [
  { title: "Inquire", text: "Email me your project goals and scope." },
  { title: "Confirm", text: "We agree on deliverables, timeline and terms." },
  { title: "Design and deliver", text: "Draft, revisions, then final delivery." },
];

export const contactPoints = ["Replies typically within 24–48 hours", "Async-friendly, based in GMT+8", "Up to 2 rounds of minor revisions per scope"];

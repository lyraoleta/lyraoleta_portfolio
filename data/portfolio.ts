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

export const freelanceWorkSummary =
  "Freelance Brand & Social Media Design · June 2025–Present: completed 10 client design projects across social media graphics, shirt designs, logos, and brand kits using Canva, Affinity, and Inkscape, with organized, ready-to-use file handoffs.";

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
    did: "Created 5–10 posts per week—including event key visuals, carousels, standalone posts, banners, and printables—in Canva and Affinity. Managed Facebook visual direction and posting schedules from June 1 to December 5. During that period, posts reached 1,149,497 views (+64% versus the previous 188 days), with top posts reaching up to 63,181 views.",
    highlights: ["Dekada ng Diwa", "Diwa ng Pelikultura", "Event banners"],
    href: "https://drive.google.com/file/d/1Jo3BoSAL3A7lozMkB9fIUJZkqPoAjv-V/view?usp=drive_link",
  },
  {
    title: "Visual & Brand Identity",
    label: "Brand identity",
    did: "RemoteVilla (July 2025, training project): created a three-part logo suite—the main logo, winged gear brandmark, and stylized wordmark—in Inkscape and Canva. Developed five warm brand hex colors, a Poppins Bold / Arimo typography pairing, mockups, and a 14-slide brand identity guideline presentation. The wider portfolio also includes Banayad Productions, Kwento ng Calambeño, and Nachos-U.",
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
  { role: "Social Media Manager & Layout Head", org: "Diwa Cinematiko Production, City College of Calamba", period: "June 2026 – Present", tag: "Organization",
    points: ["Lead visual layout and social media content production for Diwa Cinematiko Production.", "Create 5–10 posts per week, including event key visuals, carousels, standalone posts, banners, and printables using Canva and Affinity.", "Manage Facebook visual direction and posting schedules in collaboration with production and creative teammates."] },
  { role: "Freelance Graphic Designer", org: "Independent", period: "June 2025 – Present", tag: "Freelance",
    points: ["Completed 10 client design projects across social media graphics, shirt designs, logos, and brand kits using Canva, Affinity, and Inkscape.", "Prepare organized, ready-to-use file handoffs and revisions aligned with client goals and timelines."] },
  { role: "Virtual Assistant Trainee", org: "WFH Cutie", period: "December 2026 – Present", tag: "Training · Practice Work",
    points: ["Hands-on virtual assistant training with practice clients, reviewed like real work.", "Training practice assignment: completed one practice client task for a YouTube content creator, approved by the client reviewer.", "Training practice exercise: designed two YouTube thumbnails for an A/B test in Canva."],
    link: { label: "View my WFH Cutie page", href: links.wfhCutie } },
  { role: "Social Media Marketing Committee — Layout Artist", org: "Diwa Cinematiko Production", period: "November 2025 – June 2026", tag: "Organization",
    points: ["Designed promotional graphics, announcements and campaign visuals in Canva and Affinity aligned with the organization's visual style."] },
  { role: "Event Layout Artist", org: "Mr. & Ms. CCC 2026", period: "May 2026", tag: "Event layout",
    points: [] },
  { role: "Brand Graphic Designer", org: "RemoteVilla", period: "July 2025", tag: "Training project",
    points: ["Designed a three-part logo suite (main logo, winged gear brandmark, and stylized wordmark) in Inkscape and Canva.", "Developed five warm brand hex colors and a Poppins Bold / Arimo typography pairing.", "Produced mockups and a 14-slide brand identity guideline presentation."] },
  { role: "Magazine Layout Artist", org: "UPHSD The Scribe / Ang Eskriba", period: "July 2025", tag: "Layout",
    points: [] },
];

export const education = [
  { title: "BS in Information Technology", school: "City College of Calamba", period: "August 2025 – May 2029", highlight: "Campus creative leadership: Social Media Manager & Layout Head, Diwa Cinematiko Production." },
  { title: "Academic Track, STEM", school: "University of Perpetual Help System DALTA", period: "August 2023 – June 2025" },
];

// Replace with real quotes (and remove `placeholder`) once you have permission to share them.
export const testimonials = [1, 2, 3].map(() => ({
  placeholder: true,
  quote: "[Placeholder — Client Testimonial]",
  name: "[Client name]",
  context: "[Role / project]",
}));

export const faqs = [
  { q: "What is your availability for remote work?", a: "I'm based in Calamba, Laguna, Philippines (GMT+8), and available for remote work with 10–15 hours per week of overlap in Philippine time. My exact schedule varies with classes, so we can confirm meeting windows per project." },
  { q: "Where are you based, and what languages do you work in?", a: "I'm based in Calamba, Laguna, Philippines (GMT+8). Filipino is my native language, and I use English at a professional working proficiency." },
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

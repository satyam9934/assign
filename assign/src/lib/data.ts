export const company = {
  name: "Amaze",
  fullName: "Amaze Property Management Solutions Pvt Ltd",
  parentGroup: "ACTION GROUP of Companies",
  founder: "Mr. Subhani Abdul",
  founderTitle:
    "Veteran of the Indian Navy, Certified Security Practitioner",
  founded: 2001,
  hq: "Cyberabad, Telangana, India",
  phone: "9908538137",
  tagline: "Integrated facility management, engineered for peace of mind.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-choose-us", label: "Why Us" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 15000, suffix: "+", label: "Workforce strength" },
  { value: 200, suffix: "+", label: "Trusted clients" },
  { value: 20, suffix: "M+", label: "Sq.ft under management" },
  { value: 25, suffix: "+", label: "Years of excellence" },
];

export type Service = {
  slug: string;
  icon: keyof typeof import("lucide-react");
  title: string;
  short: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "housekeeping",
    icon: "Sparkles",
    title: "Housekeeping",
    short: "Immaculate spaces, every single day.",
    description:
      "Daily, scheduled and on-demand housekeeping delivered by trained in-house teams, backed by site-specific checklists and quality audits.",
  },
  {
    slug: "mep",
    icon: "Zap",
    title: "MEP Services",
    short: "Mechanical, electrical & plumbing, handled end to end.",
    description:
      "Preventive and reactive maintenance across mechanical, electrical and plumbing systems, with risk assessments and AMC tracking built in.",
  },
  {
    slug: "security",
    icon: "ShieldCheck",
    title: "Security",
    short: "Trained personnel. Airtight protocols.",
    description:
      "Manned guarding, access control and surveillance coordination led by a founder with a Certified Security Practitioner background.",
  },
  {
    slug: "pest-control",
    icon: "Bug",
    title: "Pest Control",
    short: "Proactive, scheduled, discreet.",
    description:
      "Structured pest management programs designed around your site's risk profile, compliance needs and footfall.",
  },
  {
    slug: "gardening",
    icon: "Leaf",
    title: "Gardening & Landscaping",
    short: "Green spaces that stay green.",
    description:
      "Landscape upkeep, horticulture and seasonal planning that keeps outdoor spaces healthy and presentable year-round.",
  },
  {
    slug: "stp-wtp",
    icon: "Droplets",
    title: "STP & WTP Management",
    short: "Water treatment, fully compliant.",
    description:
      "Operation and maintenance of Sewage and Water Treatment Plants with regulatory liaison and continuous performance tracking.",
  },
  {
    slug: "parking",
    icon: "SquareParking",
    title: "Parking Management",
    short: "Smooth in, smooth out.",
    description:
      "End-to-end parking operations — traffic flow, valet coordination and access management for high-footfall properties.",
  },
  {
    slug: "pool-maintenance",
    icon: "Waves",
    title: "Swimming Pool Maintenance",
    short: "Crystal clear, always ready.",
    description:
      "Water quality testing, filtration upkeep and safety compliance for residential and commercial pools.",
  },
  {
    slug: "office-support",
    icon: "Briefcase",
    title: "Office Support Services",
    short: "The quiet backbone of your workplace.",
    description:
      "Front-desk, mailroom, pantry and administrative support staffed and supervised entirely in-house.",
  },
  {
    slug: "deep-cleaning",
    icon: "Wind",
    title: "Deep Cleaning",
    short: "Reset, restored, on schedule.",
    description:
      "Periodic deep-cleaning programs for facades, ducts, upholstery and high-traffic zones beyond daily housekeeping scope.",
  },
];

export const whyChooseUs = [
  {
    icon: "Building2",
    title: "20M+ sq.ft managed",
    description:
      "Overseeing a portfolio of more than 20 million sq.ft across diverse property types PAN India.",
  },
  {
    icon: "Home",
    title: "100% in-house services",
    description:
      "Every service line — from housekeeping to security — is delivered by our own trained teams, never outsourced.",
  },
  {
    icon: "Users",
    title: "Emergency backup staff",
    description:
      "Standby personnel are always available so unplanned absences never disrupt your site.",
  },
  {
    icon: "GraduationCap",
    title: "Structured training calendar",
    description:
      "A yearly training plan, run by a dedicated Training Officer, keeps every team member sharp and compliant.",
  },
  {
    icon: "ClipboardCheck",
    title: "Equipment risk assessments",
    description:
      "Ongoing risk assessment of equipment and operations, with recommendations issued proactively.",
  },
  {
    icon: "FileCheck2",
    title: "Site-specific SOPs",
    description:
      "Every service on every site runs against a documented SOP and checklist, not tribal knowledge.",
  },
  {
    icon: "TrendingUp",
    title: "Continuous site audits",
    description:
      "Regular internal audits feed site-improvement plans — power savings, manpower optimization, cost reduction.",
  },
  {
    icon: "CalendarClock",
    title: "Annual shutdown coordination",
    description:
      "Full coordination, supervision and mobilization for Annual Shutdown Maintenance windows.",
  },
  {
    icon: "Landmark",
    title: "Government liaison",
    description:
      "We manage liaison with government agencies on your behalf, so compliance stays your team's non-issue.",
  },
  {
    icon: "ShieldCheck",
    title: "Multi-domain audits",
    description:
      "EHS, security, technical, fire & safety, inventory, process, soft services and customer-satisfaction audits, run continuously.",
  },
  {
    icon: "FileSpreadsheet",
    title: "AMC tracking & negotiation",
    description:
      "Annual maintenance contracts are tracked, benchmarked and renegotiated on your behalf.",
  },
];

export const staffWelfare = [
  "Diwali sweets & festive gifts for every team member",
  "Gifts and rewards on Republic Day / Independence Day",
  "₹2,00,000 group insurance coverage",
  "₹10,000 funeral assistance for staff families",
  "₹1,00,000 compensation support in case of unforeseen incidents",
  "₹1L / ₹50K / ₹25K rewards for top-ranking students among staff & their families",
];

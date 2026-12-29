export type ServiceIconName =
  | "Building2"
  | "Briefcase"
  | "Rocket"
  | "Code2"
  | "ShoppingBag"
  | "RefreshCw"
  | "Palette"
  | "Cpu";

export type ServiceStatus = "active" | "upcoming";

export interface ServiceItem {
  id: string;
  slug: string;
  icon: ServiceIconName;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  ctaLabel: string;
  status: ServiceStatus;
}

export const servicesConfig: ServiceItem[] = [
  {
    id: "business-website",
    slug: "business-website-development",
    icon: "Building2",
    title: "Business Website Development",
    shortDescription:
      "Credible, fast, and conversion-focused corporate websites tailored to elevate your brand presence.",
    description:
      "We build modern, responsive business websites that establish immediate trust, clearly communicate your value proposition, and turn visitors into qualified inquiries.",
    benefits: [
      "Strong first impression with tailored visual hierarchy",
      "Mobile-first responsiveness across all devices",
      "SEO-ready structure for organic discoverability",
      "Fast load speeds and clean semantic markup",
    ],
    deliverables: [
      "Custom responsive multi-page website",
      "Lead capture & validated contact forms",
      "Technical SEO & Open Graph metadata",
      "Production deployment & handover",
    ],
    ctaLabel: "Build Your Business Site",
    status: "active",
  },
  {
    id: "portfolio-website",
    slug: "portfolio-website-development",
    icon: "Briefcase",
    title: "Portfolio Website Development",
    shortDescription:
      "Distinctive personal and creative portfolios designed to showcase your work with clarity and polish.",
    description:
      "Stand out in your industry with a bespoke portfolio website that highlights your projects, skills, and story through refined typography and smooth interactions.",
    benefits: [
      "Memorable presentation of case studies and work",
      "Clean, distraction-free reading experience",
      "Easy-to-update project structure",
      "Direct contact and social integration",
    ],
    deliverables: [
      "Custom portfolio & case study layouts",
      "Interactive project previews and media optimization",
      "Responsive navigation & smooth transitions",
      "Custom domain & deployment setup",
    ],
    ctaLabel: "Create Your Portfolio",
    status: "active",
  },
  {
    id: "landing-page",
    slug: "landing-page-development",
    icon: "Rocket",
    title: "Landing Page Development",
    shortDescription:
      "High-converting campaign and product landing pages engineered for clarity, speed, and action.",
    description:
      "Whether launching a new product, service, or campaign, we craft focused landing pages with persuasive structure, crisp visuals, and clear calls to action.",
    benefits: [
      "Focused user journey built around a single goal",
      "High performance and minimal friction",
      "Clear messaging and trust-building sections",
      "Accessible, responsive layout on every screen",
    ],
    deliverables: [
      "Conversion-oriented section architecture",
      "Interactive UI components & micro-animations",
      "Lead or inquiry form integration",
      "Speed and metadata optimization",
    ],
    ctaLabel: "Launch a Landing Page",
    status: "active",
  },
  {
    id: "custom-web-app",
    slug: "custom-web-application-development",
    icon: "Code2",
    title: "Custom Web Application Development",
    shortDescription:
      "Scalable, full-stack web applications engineered to solve real operational and user problems.",
    description:
      "From interactive dashboards to custom client portals and SaaS platforms, we architect reliable web applications using modern frameworks and clean TypeScript codebases.",
    benefits: [
      "Tailored workflows built around your business logic",
      "Maintainable, modular component architecture",
      "Secure API routes and server-side validation",
      "Smooth, app-like responsiveness in the browser",
    ],
    deliverables: [
      "Full-stack Next.js / React application",
      "API endpoints & data validation",
      "Role-based or interactive user dashboards",
      "Testing, build verification, and deployment",
    ],
    ctaLabel: "Discuss Your Web App",
    status: "active",
  },
  {
    id: "ecommerce-website",
    slug: "ecommerce-website-development",
    icon: "ShoppingBag",
    title: "E-commerce Website Development",
    shortDescription:
      "Modern online storefronts designed for effortless product discovery and smooth customer journeys.",
    description:
      "We create clean, trustworthy e-commerce experiences that showcase your products beautifully, simplify browsing on mobile, and support seamless order workflows.",
    benefits: [
      "Intuitive product categorization and filtering",
      "Mobile-optimized shopping experience",
      "Fast image loading for product galleries",
      "Clear calls to action that drive conversions",
    ],
    deliverables: [
      "Custom storefront & product showcase pages",
      "Category navigation & search structure",
      "Cart/order flow or inquiry integration",
      "SEO-friendly product metadata",
    ],
    ctaLabel: "Launch Your Store",
    status: "active",
  },
  {
    id: "website-redesign",
    slug: "website-redesign",
    icon: "RefreshCw",
    title: "Website Redesign",
    shortDescription:
      "Transform outdated websites into modern, fast, and visually cohesive digital experiences.",
    description:
      "If your current website feels dated, slow, or difficult to use on mobile, we modernize its visual identity, information architecture, and technical foundation.",
    benefits: [
      "Modernized aesthetic aligned with your brand",
      "Improved mobile usability and accessibility",
      "Cleaner navigation and clearer messaging",
      "Upgraded performance and SEO fundamentals",
    ],
    deliverables: [
      "UI/UX audit & structural overhaul",
      "Modern responsive frontend rebuild",
      "Content & asset optimization",
      "Smooth transition and deployment",
    ],
    ctaLabel: "Modernize Your Site",
    status: "active",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    icon: "Palette",
    title: "UI/UX Design",
    shortDescription:
      "Thoughtful interface systems and user journeys crafted for clarity, elegance, and usability.",
    description:
      "Great software starts with intentional design. We create cohesive design systems, wireframes, and high-fidelity interfaces that make complex products feel effortless.",
    benefits: [
      "Consistent typography, color, and component systems",
      "Reduced user friction and clearer navigation",
      "Accessibility-first contrast and hierarchy",
      "Developer-ready layouts and specifications",
    ],
    deliverables: [
      "Design system & visual style guide",
      "Responsive page layouts & component states",
      "Interactive prototype & user flow mapping",
      "Production-ready UI implementation",
    ],
    ctaLabel: "Start Design Project",
    status: "active",
  },
];

// Helper to retrieve currently offered services while keeping architecture extensible for future offerings.
export function getActiveServices(): ServiceItem[] {
  return servicesConfig.filter((service) => service.status === "active");
}

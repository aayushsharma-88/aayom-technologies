export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  logo: {
    src: string;
    alt: string;
  };
  contact: {
    email: string;
    phone?: string;
    whatsappNumber?: string;
    location: {
      addressLine: string;
      cityStateZip: string;
      fullAddress: string;
      googleMapsUrl: string;
      googleMapsEmbedUrl: string;
    };
  };
  social: {
    linkedin: string;
    instagram?: string;
  };
  founder: {
    name: string;
    role: string;
    portfolioUrl: string;
    linkedinUrl: string;
    bio: string;
    capabilities: string[];
  };
  copyright: string;
}

export const siteConfig: SiteConfig = {
  name: "AAYOM TECHNOLOGIES",
  shortName: "AAYOM",
  tagline: "Beyond Imagination. Beyond Innovation.",
  description:
    "AAYOM Technologies is a technology-driven digital agency focused on creating modern websites, powerful web applications, and innovative digital experiences.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    process.env.URL ||
    "https://aayom-technologies.netlify.app",
  logo: {
    src: "/images/brand/aayom-logo.jpg",
    alt: "AAYOM TECHNOLOGIES Official Logo",
  },
  contact: {
    email: "aayom.technologies@gmail.com",
    // Keep personal phone and WhatsApp unset until an official business number is supplied.
    phone: undefined,
    whatsappNumber: undefined,
    location: {
      addressLine: "B159, near Shastri Nagar, Bagh Wali Colony, Jeevan Vihar",
      cityStateZip: "Shastri Nagar, Ghaziabad, Uttar Pradesh 201002",
      fullAddress:
        "B159, near Shastri Nagar, Bagh Wali Colony, Jeevan Vihar, Shastri Nagar, Ghaziabad, Uttar Pradesh 201002",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B159,+Bagh+Wali+Colony,+Jeevan+Vihar,+Shastri+Nagar,+Ghaziabad,+Uttar+Pradesh+201002",
      googleMapsEmbedUrl:
        "https://maps.google.com/maps?q=B159,+Bagh+Wali+Colony,+Jeevan+Vihar,+Shastri+Nagar,+Ghaziabad,+Uttar+Pradesh+201002&t=&z=15&ie=UTF8&iwloc=&output=embed",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/in/aayush-sharma-851633395/",
    // Configurable: add official Instagram URL here when available.
    instagram: undefined,
  },
  founder: {
    name: "Aayush Sharma",
    role: "Founder & Lead Full-Stack Developer",
    portfolioUrl: "https://aayush-portfolio.app.orvisai.com",
    linkedinUrl: "https://www.linkedin.com/in/aayush-sharma-851633395/",
    bio: "Behind AAYOM Technologies is a dedicated full-stack developer and digital product builder focused on clean architecture, intuitive user interfaces, and reliable engineering. Every project is approached with a blend of creative precision and practical problem-solving.",
    capabilities: [
      "Full-Stack Web Engineering (Next.js, React, TypeScript)",
      "Modern UI/UX Systems & Responsive Design",
      "Custom Web Applications & API Architecture",
      "Performance Optimization & Production Deployment",
    ],
  },
  copyright: "© 2026 AAYOM Technologies. All Rights Reserved.",
};

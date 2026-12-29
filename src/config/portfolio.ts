export interface AdditionalDemo {
  title: string;
  url: string;
  screenshot: string;
  screenshotAlt: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  overview: string;
  liveUrl: string;
  screenshot: string;
  screenshotAlt: string;
  technologies: string[];
  keyFeatures: string[];
  additionalDemo?: AdditionalDemo;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "akayam-ai",
    title: "AKAYAM AI",
    category: "AI-Powered Web Platform",
    overview:
      "A multimodal AI web platform designed with a sleek dark interface, bringing conversational intelligence, image generation and analysis, video creation, voice interaction, coding assistance, data analysis, and document workflows into one unified workspace.",
    liveUrl: "https://akayam-ai-liard.vercel.app/",
    screenshot: "/images/projects/akayam-ai.jpg",
    screenshotAlt: "AKAYAM AI multimodal AI web platform interface",
    technologies: ["Next.js", "React", "TypeScript", "Modern AI APIs", "Tailwind CSS"],
    keyFeatures: [
      "Unified prompt workspace with attachment, image, and voice input",
      "Quick-action modules for Create Image, Analyze Image, and Generate Video",
      "Dedicated tools for Talk to Akayam, Analyze Data, Code, and Upload Document",
      "Minimal, high-contrast dark UI with subtle ambient glow",
    ],
  },
  {
    id: "formiq",
    title: "FORMIQ",
    category: "AI-Powered Fitness and Workout Tracking Platform",
    overview:
      "An intelligent fitness and workout tracking web application ('Gym Chronicle') featuring a structured dashboard, workout logging, exercise library, muscle science guides, progress analytics, bilingual EN/HI toggle, and an integrated FORMIQ AI Fitness & App Assistant.",
    liveUrl: "https://formiq-zeta-olive.vercel.app/",
    screenshot: "/images/projects/formiq.jpg",
    screenshotAlt: "FORMIQ AI-powered fitness and workout tracking dashboard",
    technologies: ["React", "TypeScript", "Tailwind CSS", "AI Assistant Integration"],
    keyFeatures: [
      "Real-time workout summary cards (Total Workouts, Streak, Active Goals, Activity)",
      "Integrated Ask FORMIQ AI Assistant for workout form, diet, and app guidance",
      "Comprehensive Exercise Library, Muscle Science, and Analytics modules",
      "Bilingual interface support (English & Hindi)",
    ],
  },
  {
    id: "king-gym",
    title: "KING GYM",
    category: "Gym Website and Digital Fitness Experience",
    overview:
      "A bold, high-energy digital presence for King Gym built to convert local fitness enthusiasts. Highlights strength and conditioning facilities, equipment zones, personal training programs, membership information, and interactive gallery.",
    liveUrl: "https://king-gym-photo-and-chat.lovable.app/",
    screenshot: "/images/projects/king-gym.jpg",
    screenshotAlt: "KING GYM website homepage featuring strength training hero section",
    technologies: ["React", "Modern Web Stack", "Responsive UI", "Interactive Media"],
    keyFeatures: [
      "High-contrast athletic branding with clear Join Now CTAs",
      "Dedicated sections for Facilities, Fitness Knowledge, Membership, and Gallery",
      "Feature highlights for Modern Equipment, Free Weights, Cardio Zone, and Personal Training",
      "Mobile-friendly navigation and direct contact flow",
    ],
  },
  {
    id: "madhurima-bakers",
    title: "MADHURIMA BAKERS",
    category: "Bakery Website and Digital Business Presence",
    overview:
      "A warm, inviting business website for Madhurima Bakers in Ghaziabad, crafted to showcase custom cakes, freshly baked favourites, takeaway and delivery availability, and seamless ordering for celebrations.",
    liveUrl: "https://madhurima-bakers-d1ep-6t065rn6z-aayushvk2022-3333.vercel.app/",
    screenshot: "/images/projects/madhurima-bakers.jpg",
    screenshotAlt: "Madhurima Bakers website showcasing custom celebration cakes",
    technologies: ["Next.js", "React", "Tailwind CSS", "Responsive Design"],
    keyFeatures: [
      "Warm editorial typography paired with appetizing product photography",
      "Clear service badges for Freshly Baked, Delivery, Takeaway, and Custom Cakes",
      "Dual CTAs for exploring cakes and placing direct orders",
      "Localized business presence tailored for Ghaziabad customers",
    ],
    additionalDemo: {
      title: "Nettles Café India (Additional Hospitality Demo)",
      url: "https://nettles-cafe.vercel.app/",
      screenshot: "/images/projects/nettles-cafe.jpg",
      screenshotAlt: "Nettles Café India hospitality demo website",
      description:
        "A secondary hospitality preview demonstrating an atmospheric café website with menu exploration, table reservation CTAs, and live opening hours.",
    },
  },
];

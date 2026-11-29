import { profile, site, socials } from "./portfolio";

/** Site-wide settings. All values come from src/data/portfolio.ts. */
const config = {
  title: site.title,
  description: {
    long: site.description,
    short: "Portfolio of Tanu Saini, a full-stack and AI developer who builds web apps, RAG tools and a 3D game.",
  },
  keywords: site.keywords,
  author: profile.name,
  tagline: profile.role,
  email: profile.email,
  site: site.url,
  resume: site.resume,
  ogImg: `${site.url}/opengraph-image`,
  social: {
    github: socials.github,
    linkedin: socials.linkedin,
    leetcode: socials.leetcode,
  },
};
export { config };

/**
 * Single source of truth for company info used across the site.
 */

export const siteConfig = {
  name: 'Corematrix',
  tagline: 'Intelligent Digital Solutions For a New World',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corematrix.com',
  email: 'info@corematrixs.com',
  careersEmail: 'info@corematrixs.com',
  phone: '+966-542921214',
  phoneTel: 'tel:+966-542921214',
  linkedin: 'https://www.linkedin.com/company/144911002/',
  linkedinDisplay: 'linkedin.com/company/144911002',
  github: 'https://github.com/corematrix',
  githubDisplay: 'github.com/corematrix',
  instagram: 'https://www.instagram.com/corematrixstech/',
  facebook: 'https://www.facebook.com/profile.php?id=61597672012748',
  youtube: 'https://www.youtube.com/@CorematrixTechnologies',
  google: 'https://share.google/jRptS1kXuNCKj7Zj7',
  location: '1st Floor, Super Office, Sayda Street,\nAd Duraihimiyah, Riyadh 12791',
  foundedYear: 2019,
  currentYear: new Date().getFullYear(),
} as const;

export type SiteConfig = typeof siteConfig;

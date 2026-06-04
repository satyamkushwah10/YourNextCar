import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://yournextcar.vercel.app';
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/dashboard/'] },
    sitemap: `${base}/sitemap.xml`,
  };
}

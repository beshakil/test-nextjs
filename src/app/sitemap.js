const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://infinoz.com';

export default function sitemap() {
  const routes = ['', 'privacy-policy', 'terms-of-service', 'cookies', 'Contact'].map((path) => ({
    url: `${siteUrl}/${path}`.replace(/\/$/, ''),
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1.0 : 0.6,
  }));
  return routes;
}

import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://aratreserve.com';

const ROUTES = [
  {
    path: '/',
    title: 'AratReserve — Affordable Booking Software for Philippine Businesses',
    description:
      'AratReserve builds affordable booking apps that help Philippine businesses accept reservations online, manage schedules, and keep software costs low.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About — AratReserve Reservation Services',
    description:
      'Learn why AratReserve Reservation Services started, our mission and vision, and how we build affordable booking software for Philippine businesses.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/products',
    title: 'Products & Client Work — AratReserve Reservation Services',
    description:
      'Explore LockaCourt for sports facilities, selected private booking applications for clinics and salons, custom booking solutions, and our product roadmap.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/custom-solutions',
    title: 'Custom Solutions — AratReserve Reservation Services',
    description:
      'Request a customized booking and reservation management system built around your business workflow—scalable, affordable software serving clients across the Philippines.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact & Support — AratReserve Reservation Services',
    description:
      'Contact AratReserve Reservation Services for general business inquiries or reach LockaCourt booking support.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — AratReserve Reservation Services',
    description:
      'Privacy notice explaining data handling on aratreserve.com and how booking information is used on LockaCourt.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/terms',
    title: 'Website Terms — AratReserve Reservation Services',
    description:
      'Website terms for aratreserve.com, clarifying the role of AratReserve Reservation Services as software builder and participating facilities.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/booking-help',
    title: 'Booking, Cancellation & Refund Help — AratReserve & LockaCourt',
    description:
      'Where to check LockaCourt bookings, understand facility cancellation and refund handling, and contact support.',
    priority: '0.8',
    changefreq: 'monthly',
  },
];

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  throw new Error(`Missing build output at ${indexHtmlPath}. Run vite build first.`);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function escapeHtmlAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildRouteHtml(html, route) {
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const safeTitle = escapeHtmlAttr(route.title);
  const safeDesc = escapeHtmlAttr(route.description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
}

for (const route of ROUTES) {
  if (route.path === '/') {
    continue;
  }
  const routeDir = path.join(distDir, route.path.slice(1));
  fs.mkdirSync(routeDir, {recursive: true});
  fs.writeFileSync(path.join(routeDir, 'index.html'), buildRouteHtml(baseHtml, route), 'utf8');
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (route) => `  <url>
    <loc>${SITE_URL}${route.path === '/' ? '/' : route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Generated SEO artifacts for ${ROUTES.length} routes in dist/ and public/.`);

import { company, services, serviceUrl } from '../business';

export function GET() {
  const paths = ['/', '/sobre/', ...services.map((service) => serviceUrl(service.slug))];
  const entries = paths
    .map((path) => '<url><loc>' + new URL(path, company.url).href + '</loc></url>')
    .join('');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}

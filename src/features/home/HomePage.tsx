import {PageMeta} from '@/src/components/seo/PageMeta';
import {ROUTE_SEO} from '@/src/data/site';
import {BookingAppsSection} from '@/src/features/home/BookingAppsSection';
import {ContactSection} from '@/src/features/home/ContactSection';
import {HeroSection} from '@/src/features/home/HeroSection';

export function HomePage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.home} />
      <HeroSection />
      <BookingAppsSection />
      <ContactSection />
    </>
  );
}

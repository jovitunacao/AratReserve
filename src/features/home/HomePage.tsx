import {PageMeta} from '@/src/components/seo/PageMeta';
import {ROUTE_SEO} from '@/src/data/site';
import {ContactSection} from '@/src/features/home/ContactSection';
import {FeaturedLockacourtSection} from '@/src/features/home/FeaturedLockacourtSection';
import {HeroSection} from '@/src/features/home/HeroSection';

export function HomePage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.home} />
      <HeroSection />
      <FeaturedLockacourtSection />
      <ContactSection />
    </>
  );
}

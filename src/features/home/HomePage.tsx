import {PageMeta} from '@/src/components/seo/PageMeta';
import {FAQ_ITEMS, ROUTE_SEO} from '@/src/data/site';
import {AboutSection} from '@/src/features/home/AboutSection';
import {ContactSection} from '@/src/features/home/ContactSection';
import {FaqSection} from '@/src/features/home/FaqSection';
import {FeaturedProductSection} from '@/src/features/home/FeaturedProductSection';
import {HeroSection} from '@/src/features/home/HeroSection';
import {HowItWorksSection} from '@/src/features/home/HowItWorksSection';

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export function HomePage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.home} structuredData={faqStructuredData} />
      <HeroSection />
      <AboutSection />
      <FeaturedProductSection />
      <HowItWorksSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

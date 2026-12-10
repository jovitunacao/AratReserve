import {ArrowRight} from 'lucide-react';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {ROUTE_SEO, SITE_CONFIG} from '@/src/data/site';

export function AboutPage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.about} />
      <Section surface="warm" className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">About</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#09192D] sm:text-4xl [text-wrap:balance]">
            {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            {SITE_CONFIG.companyName} builds affordable booking apps that help Philippine businesses
            accept reservations online, manage their schedules, and keep software costs low.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Alongside LockaCourt, AratReserve has developed private booking applications for clients
            in the clinic and salon industries.
          </p>
        </div>
      </Section>

      <Section surface="white" bordered className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-12">
          <section aria-labelledby="why-we-started">
            <h2
              id="why-we-started"
              className="text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl"
            >
              Why we started
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              AratReserve started with a problem we kept seeing. Customers had to call just to find
              out what times were available, and staff had to check and update schedules by hand.
              That left room for missed bookings and scheduling errors. Some owners had already
              looked into booking software, but the cost made manual tracking the practical choice.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              We started AratReserve to give those businesses an affordable way to take bookings
              online. We build apps around how each business actually schedules its work, whether
              it’s a court booking, a clinic appointment, or a salon visit. Our goal is to give
              owners and their staff more time to serve customers and grow the business.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-8 border-y border-[#E5E2DC] py-10 sm:grid-cols-2 sm:gap-10">
            <section aria-labelledby="mission">
              <h2
                id="mission"
                className="text-lg font-semibold tracking-tight text-[#09192D] sm:text-xl"
              >
                Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                To build affordable booking apps that help Philippine businesses manage reservations
                and give customers an easier way to book.
              </p>
            </section>

            <section aria-labelledby="vision">
              <h2
                id="vision"
                className="text-lg font-semibold tracking-tight text-[#09192D] sm:text-xl"
              >
                Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                A Philippines where businesses of any size can afford the booking tools they need
                to grow.
              </p>
            </section>
          </div>

          <section aria-labelledby="who-we-serve">
            <h2
              id="who-we-serve"
              className="text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl"
            >
              Who we serve
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              AratReserve builds for businesses across the Philippines, including independent sports
              facilities, clinics, and salons. Each app is designed around what customers need to
              book and what staff need to manage.
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-4 border-t border-[#E5E2DC] pt-8">
            <LinkButton to="/contact" variant="primary">
              <span>Contact {SITE_CONFIG.companyName}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </Section>
    </>
  );
}

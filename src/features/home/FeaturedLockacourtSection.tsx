import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ExternalLinkButton, LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_PRODUCT, LOCKACOURT_URLS} from '@/src/data/site';

export function FeaturedLockacourtSection() {
  return (
    <Section surface="white" bordered className="py-16 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#FAF8F4]">
            <img
              src={LOCKACOURT_PRODUCT.imageSrc}
              alt={LOCKACOURT_PRODUCT.imageAlt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs text-slate-600">
            LockaCourt helps sports venues publish court schedules and take reservations online.
          </figcaption>
        </figure>

        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Ready-to-Use SaaS Platform · {LOCKACOURT_PRODUCT.status}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl [text-wrap:balance]">
            {LOCKACOURT_PRODUCT.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            {LOCKACOURT_PRODUCT.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E5E2DC] pt-6">
            <ExternalLinkButton href={LOCKACOURT_URLS.home} variant="primary">
              <span>Visit LockaCourt</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ExternalLinkButton>

            <Link
              to="/products"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
            >
              <span>See our work</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Concise Custom Booking Solutions CTA strip */}
      <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#E5E2DC] pt-10 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Customized Booking Development · Nationwide Across the Philippines
          </p>
          <h3 className="mt-2 text-lg font-semibold text-[#09192D] sm:text-xl">
            Need a booking system tailored to your business?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Alongside our SaaS platforms, we build private, scalable reservation systems for
            clinics, salons, venues, and corporate clients nationwide.
          </p>
        </div>

        <div className="shrink-0">
          <LinkButton to="/custom-solutions" variant="secondary">
            <span>Explore Custom Solutions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </Section>
  );
}

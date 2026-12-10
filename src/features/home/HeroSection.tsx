import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';

export function HeroSection() {
  return (
    <Section surface="warm" className="pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h1 className="text-[clamp(2.2rem,4vw,3.55rem)] font-semibold leading-[1.06] tracking-tight text-[#09192D] [text-wrap:balance]">
            Affordable booking software for Philippine businesses.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            AratReserve builds ready-to-use SaaS booking platforms like LockaCourt and customized
            booking systems for private and corporate clients across the Philippines—helping
            businesses grow while keeping software costs low.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <LinkButton to="/products" variant="primary">
              <span>Explore our products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>

            <LinkButton to="/custom-solutions" variant="secondary">
              <span>Request a Custom Solution</span>
            </LinkButton>
          </div>

          <div className="mt-5">
            <Link
              to="/about"
              className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
            >
              About AratReserve Reservation Services
            </Link>
          </div>
        </div>

        <figure className="lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#E5E2DC] bg-white">
            <img
              src="/src/assets/images/court_facility_wide_1796912834027.jpg"
              alt="Indoor multi-court sports facility representing LockaCourt by AratReserve"
              width={1600}
              height={900}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <span className="font-medium text-[#09192D]">LockaCourt by AratReserve</span> — Sports
            facility booking app currently in development.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

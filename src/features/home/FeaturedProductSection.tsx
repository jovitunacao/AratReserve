import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ExternalLinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_PRODUCT} from '@/src/data/site';

export function FeaturedProductSection() {
  return (
    <Section surface="white" bordered className="py-16 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Featured Product · {LOCKACOURT_PRODUCT.status}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl [text-wrap:balance]">
            {LOCKACOURT_PRODUCT.name} by AratReserve
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            {LOCKACOURT_PRODUCT.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#E5E2DC] pt-5">
            <ExternalLinkButton href={LOCKACOURT_PRODUCT.url} variant="primary">
              <span>Visit LockaCourt</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ExternalLinkButton>

            <Link
              to="/products"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
            >
              <span>See our work</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </Link>
          </div>
        </div>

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
          <figcaption className="mt-2.5 text-xs text-slate-600">
            LockaCourt supports independent court venues with published schedules and online booking.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

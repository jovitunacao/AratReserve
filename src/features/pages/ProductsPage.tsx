import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {ExternalLinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {
  CLIENT_WORK,
  LOCKACOURT_PRODUCT,
  LOCKACOURT_URLS,
  PRODUCT_ROADMAP,
  ROUTE_SEO,
  SITE_CONFIG,
} from '@/src/data/site';

export function ProductsPage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.products} />

      <Section surface="warm" className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            {SITE_CONFIG.companyName}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#09192D] sm:text-4xl [text-wrap:balance]">
            Products &amp; Client Work
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            Affordable booking applications built for Philippine businesses—covering LockaCourt for
            sports facilities, private systems developed for clinic and salon clients, and upcoming
            software on our roadmap.
          </p>
        </div>
      </Section>

      {/* 1. Featured Product — LockaCourt */}
      <Section surface="white" bordered className="py-14 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
              Featured Product · {LOCKACOURT_PRODUCT.status}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl">
              {LOCKACOURT_PRODUCT.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              {LOCKACOURT_PRODUCT.summary}
            </p>

            <dl className="mt-7 space-y-5 border-t border-[#E5E2DC] pt-6">
              {LOCKACOURT_PRODUCT.highlights.map((item) => (
                <div key={item.title}>
                  <dt className="text-sm font-semibold text-[#09192D]">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E5E2DC] pt-6">
              <ExternalLinkButton href={LOCKACOURT_URLS.home} variant="primary">
                <span>Visit LockaCourt</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLinkButton>

              <a
                href={LOCKACOURT_URLS.findBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                <span>Find a Booking</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>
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
            <figcaption className="mt-3 text-xs text-slate-600">
              LockaCourt supports independent sports venues with published schedules and online
              booking.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* 2. Selected Client Work */}
      <Section surface="warm" bordered className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl">
            Selected Client Work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Private booking systems developed for business clients. Client details remain
            confidential.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] md:grid-cols-2 md:divide-x md:divide-y-0">
          {CLIENT_WORK.map((item, idx) => (
            <div
              key={item.title}
              className={`py-6 md:py-7 ${idx === 0 ? 'md:pr-8' : 'md:pl-8'}`}
            >
              <h3 className="text-lg font-semibold text-[#09192D]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            to="/contact"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#3B42DF] underline decoration-[#3B42DF]/35 underline-offset-4 transition-colors hover:text-[#2E34C4] hover:decoration-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
          >
            <span>Discuss your booking needs</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* 3. Product Roadmap */}
      <Section surface="white" bordered className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl">
            Product Roadmap
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Additional booking software planned for future development.
          </p>
        </div>

        <div className="mt-8 border-y border-[#E5E2DC]">
          {PRODUCT_ROADMAP.map((item) => (
            <div key={item.title} className="max-w-2xl py-6 sm:py-7">
              <p className="text-xs font-medium tracking-wide text-slate-500">{item.status}</p>
              <h3 className="mt-2 text-lg font-semibold text-[#09192D]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            to="/contact"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
          >
            <span>Contact {SITE_CONFIG.companyName}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}

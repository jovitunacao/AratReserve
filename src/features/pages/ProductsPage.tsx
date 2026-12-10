import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {ExternalLinkButton, LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {
  CLIENT_WORK,
  CUSTOM_SOLUTIONS_INDUSTRIES,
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
            AratReserve serves Philippine businesses nationwide through two primary offerings:
            ready-to-use SaaS booking platforms like LockaCourt, and customized reservation system
            development for private and corporate clients.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <LinkButton to="/custom-solutions" variant="primary">
              <span>Request a Custom Solution</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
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

      {/* 2. Selected Client Work & Custom Booking Solutions */}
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

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#E5E2DC] pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl">
              Booking Solutions Built Around Your Business
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              At {SITE_CONFIG.companyName}, we understand that every business has unique operational
              requirements. While we offer ready-to-use booking platforms, we also cater to clients
              who require customized reservation and appointment management systems tailored to their
              specific needs.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              From personalized booking workflows and branded customer interfaces to payment
              integrations, automated notifications, reporting, and administrative dashboards, we
              develop solutions that align with how your business operates.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              Our goal is to make digital transformation accessible and affordable, helping
              businesses streamline their operations, improve customer experiences, and grow without
              the burden of excessive software costs.
            </p>

            <p className="mt-6 text-sm font-semibold text-[#09192D] sm:text-base">
              Have a unique booking requirement? Let&apos;s build a solution that works for your
              business.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <LinkButton to="/custom-solutions" variant="primary">
                <span>Request a Custom Solution</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <Link
                to="/contact"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                <span>Discuss your booking needs</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Industries We Cater To
            </h4>
            <ul className="mt-4 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
              {CUSTOM_SOLUTIONS_INDUSTRIES.map((industry) => (
                <li key={industry} className="py-3 text-sm font-medium text-[#09192D]">
                  {industry}
                </li>
              ))}
            </ul>
          </div>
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

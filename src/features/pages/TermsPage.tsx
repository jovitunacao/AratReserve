import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {Card} from '@/src/components/ui/Card';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, ROUTE_SEO, SITE_CONFIG} from '@/src/data/site';

export function TermsPage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.terms} />
      <Section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium text-indigo-700 sm:text-sm">
            Policies · Scope: {SITE_CONFIG.domain}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
            Website Terms
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            These terms govern your use of{' '}
            <span className="font-medium text-slate-900">{SITE_CONFIG.domain}</span>, the corporate
            website of {SITE_CONFIG.companyName}.
          </p>

          <Card subtle className="mt-8 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">
              Platform Operator vs. Court Access Providers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.companyName} operates {SITE_CONFIG.domain} and builds booking software
              for businesses, including{' '}
              <a
                href={LOCKACOURT_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
              >
                LockaCourt
              </a>
              , our sports facility booking application currently in development. Independent
              participating sports facilities set their own schedules and provide physical court
              access.
            </p>
          </Card>

          <div className="mt-10 space-y-10 border-t border-slate-200/80 pt-8 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                1. Purpose of {SITE_CONFIG.domain}
              </h2>
              <p className="mt-3">
                {SITE_CONFIG.domain} provides corporate information about {SITE_CONFIG.companyName}
                , an overview of LockaCourt, and support links for facility operators and players.
                Court reservations are not processed on {SITE_CONFIG.domain}; reservations take place
                on{' '}
                <a
                  href={LOCKACOURT_URLS.book}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  <span>lockacourt.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                2. LockaCourt bookings and facility responsibility
              </h2>
              <p className="mt-3">
                Participating sports facilities listed on LockaCourt operate independently from{' '}
                {SITE_CONFIG.companyName}. Each facility is responsible for maintaining its court
                schedule, venue conditions, on-site rules, and court access for confirmed bookings.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                3. Online payment availability
              </h2>
              <p className="mt-3">
                Third-party online payment processing on LockaCourt is currently pending payment
                provider approval and merchant onboarding. Nothing on {SITE_CONFIG.domain}{' '}
                represents that third-party payment collections or automated operator payouts are
                already live. Any applicable payment arrangements for a booking are displayed during
                the reservation process on LockaCourt or confirmed directly with the participating
                facility.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                4. Acceptable use and intellectual property
              </h2>
              <p className="mt-3">
                You may view and link to {SITE_CONFIG.domain} for lawful informational and business
                inquiry purposes. The {SITE_CONFIG.companyName} name, logo, and website content may
                not be copied or misrepresented as another organization&apos;s brand or endorsement.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">5. Contact</h2>
              <p className="mt-3">
                For questions regarding these terms or {SITE_CONFIG.companyName}, contact{' '}
                <a
                  href={`mailto:${SITE_CONFIG.corporateEmail}`}
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  {SITE_CONFIG.corporateEmail}
                </a>
                . See also our{' '}
                <Link
                  to="/privacy"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link
                  to="/booking-help"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Booking, Cancellation &amp; Refund Help
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}

import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {Card} from '@/src/components/ui/Card';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, ROUTE_SEO, SITE_CONFIG} from '@/src/data/site';

export function PrivacyPage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.privacy} />
      <Section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium text-indigo-700 sm:text-sm">
            Policies · Scope: {SITE_CONFIG.domain} &amp; LockaCourt Overview
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            This notice explains how {SITE_CONFIG.companyName} handles information on{' '}
            <span className="font-medium text-slate-900">{SITE_CONFIG.domain}</span> and summarizes
            how booking details are used on LockaCourt ({LOCKACOURT_URLS.home.replace('https://', '')}).
          </p>

          <Card subtle className="mt-8 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">Policy Scope Distinction</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">{SITE_CONFIG.domain}</strong> is the
              static corporate website of {SITE_CONFIG.companyName}, a Philippine software company
              building booking applications across industries. Our sports facility booking app,{' '}
              <a
                href={LOCKACOURT_URLS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
              >
                LockaCourt (lockacourt.com)
              </a>
              , is currently in development. Dedicated standalone policy pages are not yet published
              separately on lockacourt.com; until separate product policy URLs are published, this
              page outlines the active privacy practices for {SITE_CONFIG.domain} and LockaCourt
              support.
            </p>
          </Card>

          <div className="mt-10 space-y-10 border-t border-slate-200/80 pt-8 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                1. Information collected on {SITE_CONFIG.domain}
              </h2>
              <p className="mt-3">
                {SITE_CONFIG.domain} is a static informational website. It does not offer user
                accounts, web inquiry forms, payment checkouts, third-party analytics scripts, or
                advertising cookies.
              </p>
              <p className="mt-3">
                If you contact us by emailing{' '}
                <a
                  href={`mailto:${SITE_CONFIG.corporateEmail}`}
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  {SITE_CONFIG.corporateEmail}
                </a>
                , we receive your email address and the contents of your message solely to respond
                to your business inquiry, facility onboarding question, or privacy request.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                2. Cookies and browser storage on {SITE_CONFIG.domain}
              </h2>
              <p className="mt-3">
                {SITE_CONFIG.domain} does not set marketing, tracking, or analytics cookies.
                Standard web hosting infrastructure (Cloudflare Pages) may process basic request
                metadata (such as IP address and request headers) temporarily to deliver pages and
                protect against abuse.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                3. Booking information on LockaCourt
              </h2>
              <p className="mt-3">
                When players reserve a court on{' '}
                <a
                  href={LOCKACOURT_URLS.book}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  <span>lockacourt.com/book</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                , LockaCourt collects reservation details—such as player name, email address or
                phone number, chosen facility, court, and schedule—to confirm the reservation,
                generate a booking reference code and QR pass, support{' '}
                <a
                  href={LOCKACOURT_URLS.findBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Find My Booking
                </a>{' '}
                lookups, and share relevant schedule details with the participating sports facility
                providing court access.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                4. Privacy and support contact
              </h2>
              <p className="mt-3">
                For questions about information handled on {SITE_CONFIG.domain} or privacy
                inquiries for {SITE_CONFIG.companyName}, email{' '}
                <a
                  href={`mailto:${SITE_CONFIG.corporateEmail}?subject=${encodeURIComponent(
                    'AratReserve Privacy Inquiry',
                  )}`}
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  {SITE_CONFIG.corporateEmail}
                </a>
                . For reservation-specific LockaCourt player support, you may also contact{' '}
                <a
                  href={`mailto:${SITE_CONFIG.lockacourtSupportEmail}`}
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  {SITE_CONFIG.lockacourtSupportEmail}
                </a>
                . You can also review our{' '}
                <Link
                  to="/terms"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Website Terms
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

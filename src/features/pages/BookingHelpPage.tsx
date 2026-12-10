import {ArrowUpRight, Mail} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {ExternalLinkButton} from '@/src/components/ui/Button';
import {Card} from '@/src/components/ui/Card';
import {CopyEmailButton} from '@/src/components/ui/CopyEmailButton';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, ROUTE_SEO, SITE_CONFIG} from '@/src/data/site';

export function BookingHelpPage() {
  return (
    <>
      <PageMeta meta={ROUTE_SEO.bookingHelp} />
      <Section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium text-indigo-700 sm:text-sm">
            Support · Applies to LockaCourt Bookings
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
            Booking, Cancellation &amp; Refund Help
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Court reservations are handled through{' '}
            <a
              href={LOCKACOURT_URLS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
            >
              LockaCourt (lockacourt.com)
            </a>
            , the sports facility booking application currently in development by{' '}
            {SITE_CONFIG.companyName}. This guide explains where players can check bookings, how
            cancellations and refunds are handled, and how to reach support.
          </p>

          <Card className="mt-8 p-6 sm:p-8">
            <h2 className="text-base font-semibold text-slate-950">
              1. Check your booking status or recover a reference
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Use LockaCourt&apos;s Find My Booking page with your booking reference number and
              contact email or phone number to view your reservation status and digital QR pass, or
              request an email code to recover a forgotten booking reference.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ExternalLinkButton href={LOCKACOURT_URLS.findBooking} variant="primary">
                <span>Open Find My Booking</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLinkButton>
              <ExternalLinkButton href={LOCKACOURT_URLS.book} variant="secondary">
                <span>Book a Court</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLinkButton>
            </div>
          </Card>

          <div className="mt-10 space-y-10 border-t border-slate-200/80 pt-8 text-sm leading-relaxed text-slate-700">
            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                2. Cancellations, rescheduling, and refunds
              </h2>
              <p className="mt-3">
                Participating sports facilities on LockaCourt operate independently and provide the
                physical court access for your booking. Because each venue sets its own operating
                rules, cancellation eligibility, rescheduling options, and refund handling depend on
                the participating facility&apos;s applicable booking terms and the payment
                arrangement used for your reservation.
              </p>
              <p className="mt-3">
                Online third-party payment processing on LockaCourt is currently pending payment
                provider approval and merchant onboarding. Until online payment collection is
                activated for a venue, any payment or refund arrangement is handled in accordance
                with the participating facility&apos;s instructions for your booking.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">
                3. How to request booking or refund assistance
              </h2>
              <p className="mt-3">
                If you need help with an active reservation, schedule change, or payment question:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                <li>
                  First verify your booking status on{' '}
                  <a
                    href={LOCKACOURT_URLS.findBooking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                  >
                    lockacourt.com/find-booking
                  </a>
                  .
                </li>
                <li>
                  Contact the participating facility directly using the facility details shown on
                  your booking confirmation, or email LockaCourt booking support at{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.lockacourtSupportEmail}`}
                    className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                  >
                    {SITE_CONFIG.lockacourtSupportEmail}
                  </a>
                  .
                </li>
                <li>
                  Include your <strong className="font-medium text-slate-900">booking reference number</strong>,{' '}
                  <strong className="font-medium text-slate-900">facility name</strong>,{' '}
                  <strong className="font-medium text-slate-900">reserved date and time</strong>, and
                  the <strong className="font-medium text-slate-900">email or phone number</strong>{' '}
                  used on the booking.
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.lockacourtSupportEmail}?subject=${encodeURIComponent(
                    'LockaCourt Booking / Cancellation Help',
                  )}`}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email {SITE_CONFIG.lockacourtSupportEmail}</span>
                </a>
                <CopyEmailButton email={SITE_CONFIG.lockacourtSupportEmail} />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-slate-950">4. Related corporate policies</h2>
              <p className="mt-3">
                For information on how {SITE_CONFIG.domain} handles site visits and inquiries, view
                our{' '}
                <Link
                  to="/privacy"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link
                  to="/terms"
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  Website Terms
                </Link>
                , or reach {SITE_CONFIG.companyName} at{' '}
                <a
                  href={`mailto:${SITE_CONFIG.corporateEmail}`}
                  className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
                >
                  {SITE_CONFIG.corporateEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}

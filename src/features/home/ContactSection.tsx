import {ArrowUpRight, Mail} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Card} from '@/src/components/ui/Card';
import {CopyEmailButton} from '@/src/components/ui/CopyEmailButton';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, SITE_CONFIG} from '@/src/data/site';

export function ContactSection() {
  return (
    <Section id="contact" surface="muted" bordered className="scroll-mt-16 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-indigo-700 sm:text-sm">Contact</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
          General inquiries &amp; booking support.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Reach {SITE_CONFIG.companyName} for business and facility inquiries, or use our
          LockaCourt support channels for help with a court reservation.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-indigo-700">General Business Inquiries</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950">
              {SITE_CONFIG.companyName} &amp; Facility Onboarding
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              For business inquiries about {SITE_CONFIG.companyName} or onboarding a sports
              facility onto LockaCourt, email our corporate team directly or review operator details
              on LockaCourt.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
            <a
              href={`mailto:${SITE_CONFIG.corporateEmail}?subject=${encodeURIComponent(
                'AratReserve Business / Facility Inquiry',
              )}`}
              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email {SITE_CONFIG.corporateEmail}</span>
            </a>
            <CopyEmailButton email={SITE_CONFIG.corporateEmail} />
          </div>

          <div className="mt-4">
            <a
              href={LOCKACOURT_URLS.partners}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
            >
              <span>LockaCourt for Business</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-indigo-700">LockaCourt Booking Support</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950">
              Reservation lookup &amp; player help
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Players can check booking status, recover reference codes, and open their digital QR
              pass on LockaCourt, or email LockaCourt product support with their booking reference
              number.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5">
            <a
              href={LOCKACOURT_URLS.findBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span>Find My Booking</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.lockacourtSupportEmail}?subject=${encodeURIComponent(
                'LockaCourt Booking Support',
              )}`}
              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>{SITE_CONFIG.lockacourtSupportEmail}</span>
            </a>
          </div>

          <div className="mt-4">
            <Link
              to="/booking-help"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
            >
              <span>Booking, Cancellation &amp; Refund Help</span>
            </Link>
          </div>
        </Card>
      </div>
    </Section>
  );
}

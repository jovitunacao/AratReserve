import {ArrowUpRight, Mail} from 'lucide-react';
import {Link} from 'react-router-dom';
import {CopyEmailButton} from '@/src/components/ui/CopyEmailButton';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, SITE_CONFIG} from '@/src/data/site';

export function ContactSection() {
  return (
    <Section id="contact" surface="warm" bordered className="scroll-mt-16 py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Contact &amp; Inquiries
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl [text-wrap:balance]">
            Talk with {SITE_CONFIG.companyName}.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            For general inquiries, upcoming booking apps, or bringing a sports venue onto
            LockaCourt, reach our team directly by email.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.corporateEmail}?subject=${encodeURIComponent(
                'AratReserve Business / Facility Inquiry',
              )}`}
              className="inline-flex min-h-[44px] sm:min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#3B42DF] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.corporateEmail}</span>
            </a>
            <CopyEmailButton email={SITE_CONFIG.corporateEmail} />
          </div>
        </div>

        <div className="border-t border-[#E5E2DC] pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Support &amp; Policies
          </h3>

          <ul className="mt-5 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] text-sm">
            <li className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <span className="font-medium text-[#09192D]">LockaCourt product support</span>
              <a
                href={`mailto:${SITE_CONFIG.lockacourtSupportEmail}?subject=${encodeURIComponent(
                  'LockaCourt Booking Support',
                )}`}
                className="font-medium text-[#3B42DF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                {SITE_CONFIG.lockacourtSupportEmail}
              </a>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <span className="font-medium text-[#09192D]">Lookup an active booking</span>
              <a
                href={LOCKACOURT_URLS.findBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#09192D] hover:text-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                <span>Find My Booking</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>
            </li>
            <li className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <span className="font-medium text-[#09192D]">Policies &amp; booking help</span>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/booking-help"
                  className="font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 hover:text-[#3B42DF] hover:decoration-[#3B42DF]"
                >
                  Booking Help
                </Link>
                <Link
                  to="/privacy"
                  className="font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 hover:text-[#3B42DF] hover:decoration-[#3B42DF]"
                >
                  Privacy
                </Link>
                <Link
                  to="/terms"
                  className="font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 hover:text-[#3B42DF] hover:decoration-[#3B42DF]"
                >
                  Terms
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

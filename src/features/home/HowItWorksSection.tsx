import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, SITE_CONFIG} from '@/src/data/site';

const BOOKING_MODEL_STEPS = [
  {
    step: '01.',
    title: 'AratReserve builds the booking software',
    description:
      'AratReserve Reservation Services develops and maintains the LockaCourt platform so sports facilities can publish court schedules and players can book online.',
    linkLabel: 'Visit LockaCourt',
    href: LOCKACOURT_URLS.home,
    external: true,
  },
  {
    step: '02.',
    title: 'Participating facilities provide court access',
    description:
      'Participating sports venues are operated independently. Each facility manages its own court availability, venue rules, and physical court access.',
    linkLabel: 'Read Website Terms',
    href: '/terms',
    external: false,
  },
  {
    step: '03.',
    title: 'Verified booking lookup, policies & support',
    description: `Players can check reservation status at lockacourt.com/find-booking, review booking and refund guidance on aratreserve.com, or email LockaCourt support at ${SITE_CONFIG.lockacourtSupportEmail}.`,
    linkLabel: 'Booking, Cancellation & Refund Help',
    href: '/booking-help',
    external: false,
  },
];

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" surface="muted" bordered className="scroll-mt-16 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-indigo-700 sm:text-sm">Operating Model</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
          Clear roles for software, facilities, and player support.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Understanding how {SITE_CONFIG.companyName}, participating facilities, and LockaCourt
          work together.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-200/80 pt-10 md:grid-cols-3">
        {BOOKING_MODEL_STEPS.map((item) => (
          <div key={item.step} className="flex flex-col justify-between">
            <div>
              <span className="font-display text-sm font-semibold text-indigo-700 tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>

            <div className="mt-5">
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={item.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                >
                  <span>{item.linkLabel}</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

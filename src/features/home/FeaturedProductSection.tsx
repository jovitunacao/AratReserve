import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ExternalLinkButton} from '@/src/components/ui/Button';
import {Card} from '@/src/components/ui/Card';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS} from '@/src/data/site';

const LOCKACOURT_FEATURES = [
  {
    title: 'Court availability & online booking',
    detail:
      'Helps players browse participating venues, check open court schedules, and reserve available court time online.',
  },
  {
    title: 'Facility reservation management',
    detail:
      'Designed to help independent court operators organize court schedules, manage reservations, and verify check-ins.',
  },
  {
    title: 'Booking lookup & digital pass',
    detail:
      'Provides players with a booking reference number and QR pass accessible on LockaCourt’s Find My Booking page.',
  },
];

export function FeaturedProductSection() {
  return (
    <Section id="products" surface="white" bordered className="scroll-mt-16 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-indigo-700 sm:text-sm">
          Featured Product · Currently in Development
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
          LockaCourt by AratReserve
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          LockaCourt is the sports facility booking app we are currently developing. It is designed
          to help independent facility operators manage court availability and reservations, and
          help players find and book court time online.
        </p>
      </div>

      <Card className="mt-10 overflow-hidden p-6 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Sports Facilities</span>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-700">Currently in Development</span>
              <span aria-hidden="true">·</span>
              <span>lockacourt.com</span>
            </div>

            <ul className="mt-6 space-y-5 border-t border-slate-200/80 pt-6">
              {LOCKACOURT_FEATURES.map((feature) => (
                <li key={feature.title}>
                  <h3 className="text-sm font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{feature.detail}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-slate-200/80 pt-6">
              <ExternalLinkButton href={LOCKACOURT_URLS.home} variant="primary">
                <span>Visit LockaCourt</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLinkButton>

              <ExternalLinkButton href={LOCKACOURT_URLS.findBooking} variant="secondary">
                <span>Find a Booking</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLinkButton>

              <Link
                to="/#contact"
                className="inline-flex min-h-[40px] items-center px-2 text-sm font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
              >
                Operator Inquiries
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50 p-5 sm:p-6">
              <svg
                viewBox="0 0 360 270"
                className="h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Architectural sports court illustration representing LockaCourt facility booking"
              >
                <rect x="10" y="10" width="340" height="250" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                <rect x="34" y="34" width="292" height="170" rx="2" fill="#F8FAFC" stroke="#09192D" strokeWidth="1.6" />
                <line x1="180" y1="34" x2="180" y2="204" stroke="#94A3B8" strokeWidth="1.4" />
                <circle cx="180" cy="119" r="30" stroke="#3B42DF" strokeWidth="1.6" />
                <rect x="34" y="76" width="44" height="86" stroke="#64748B" strokeWidth="1.2" />
                <rect x="282" y="76" width="44" height="86" stroke="#64748B" strokeWidth="1.2" />
                <line x1="88" y1="34" x2="88" y2="204" stroke="#CBD5E1" strokeDasharray="4 4" />
                <line x1="272" y1="34" x2="272" y2="204" stroke="#CBD5E1" strokeDasharray="4 4" />
                <text
                  x="34"
                  y="232"
                  fill="#09192D"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                >
                  LockaCourt · Sports Court Availability &amp; Reservations
                </text>
              </svg>
            </div>
          </div>
        </div>
      </Card>
    </Section>
  );
}

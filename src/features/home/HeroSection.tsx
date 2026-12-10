import {ArrowDown} from 'lucide-react';
import {Button, LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';

export function HeroSection() {
  function scrollToProducts() {
    const target = document.getElementById('products');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      window.history.replaceState(null, '', '/#products');
    }
  }

  return (
    <Section surface="white" className="pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-indigo-700 sm:text-sm">
            AratReserve Reservation Services · Philippines
          </p>

          <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-slate-950 [text-wrap:balance]">
            Booking software for businesses across industries.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
            AratReserve builds apps that help businesses manage reservations, appointments, and
            availability online.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button type="button" variant="primary" onClick={scrollToProducts}>
              <span>Explore our work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
            <LinkButton to="/#contact" variant="secondary">
              <span>Get in touch</span>
            </LinkButton>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-7">
            <svg
              viewBox="0 0 420 320"
              className="h-auto w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Original multi-industry scheduling software diagram covering sports facilities, appointments, classes, and shared services"
            >
              <rect x="8" y="8" width="404" height="304" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />

              {/* Top bar */}
              <rect x="24" y="24" width="372" height="40" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
              <circle cx="42" cy="44" r="5" fill="#09192D" />
              <rect x="56" y="40" width="112" height="8" rx="4" fill="#09192D" />
              <rect x="292" y="38" width="88" height="12" rx="4" fill="#EEF2FF" />

              {/* Multi-industry schedule columns */}
              <rect x="24" y="80" width="178" height="106" rx="8" fill="#EEF2FF" stroke="#C7D2FE" />
              <rect x="38" y="96" width="84" height="7" rx="3.5" fill="#3B42DF" />
              <rect x="38" y="112" width="144" height="5" rx="2.5" fill="#6366F1" fillOpacity="0.45" />
              <rect x="38" y="130" width="66" height="18" rx="4" fill="#FFFFFF" stroke="#C7D2FE" />
              <rect x="112" y="130" width="66" height="18" rx="4" fill="#3B42DF" />
              <text
                x="38"
                y="170"
                fill="#1E1B4B"
                fontFamily="DM Sans, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                Courts &amp; Venues
              </text>

              <rect x="218" y="80" width="178" height="106" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="232" y="96" width="92" height="7" rx="3.5" fill="#09192D" />
              <rect x="232" y="112" width="136" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.6" />
              <rect x="232" y="130" width="66" height="18" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <rect x="306" y="130" width="66" height="18" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text
                x="232"
                y="170"
                fill="#334155"
                fontFamily="DM Sans, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                Clinics &amp; Appointments
              </text>

              <rect x="24" y="200" width="178" height="92" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="38" y="216" width="76" height="7" rx="3.5" fill="#09192D" />
              <rect x="38" y="232" width="132" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.6" />
              <rect x="38" y="248" width="146" height="12" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text
                x="38"
                y="278"
                fill="#334155"
                fontFamily="DM Sans, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                Gyms &amp; Classes
              </text>

              <rect x="218" y="200" width="178" height="92" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="232" y="216" width="88" height="7" rx="3.5" fill="#09192D" />
              <rect x="232" y="232" width="128" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.6" />
              <rect x="232" y="248" width="146" height="12" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text
                x="232"
                y="278"
                fill="#334155"
                fontFamily="DM Sans, sans-serif"
                fontSize="11"
                fontWeight="500"
              >
                Salons &amp; Scheduled Services
              </text>
            </svg>
          </div>
        </div>
      </div>
    </Section>
  );
}

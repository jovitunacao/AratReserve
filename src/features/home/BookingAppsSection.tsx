import {ArrowUpRight, Mail} from 'lucide-react';
import {type KeyboardEvent, useRef, useState} from 'react';
import {ExternalLinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {BOOKING_APPS, SITE_CONFIG} from '@/src/data/site';
import type {BookingAppTab} from '@/src/types/content';

export function BookingAppsSection() {
  const [activeId, setActiveId] = useState<BookingAppTab['id']>('lockacourt');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeApp = BOOKING_APPS.find((app) => app.id === activeId) ?? BOOKING_APPS[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % BOOKING_APPS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + BOOKING_APPS.length) % BOOKING_APPS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = BOOKING_APPS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = BOOKING_APPS[nextIndex];
      setActiveId(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <Section id="products" surface="white" bordered className="scroll-mt-16 py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl [text-wrap:balance]">
          Our Booking Apps
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Explore LockaCourt, our active sports facility platform, alongside the planned booking
          applications on our roadmap.
        </p>
      </div>

      {/* Accessible tablist wrapping cleanly on small screens */}
      <div
        role="tablist"
        aria-label="Our Booking Apps"
        className="mt-8 flex flex-wrap gap-2 border-b border-[#E5E2DC] pb-4"
      >
        {BOOKING_APPS.map((app, index) => {
          const isSelected = app.id === activeApp.id;

          return (
            <button
              key={app.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${app.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${app.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(app.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`inline-flex min-h-[40px] items-center rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF] ${
                isSelected
                  ? 'bg-[#09192D] text-white'
                  : 'border border-[#E5E2DC] bg-[#FAF8F4] text-slate-700 hover:border-[#C9C3B8] hover:text-[#09192D]'
              }`}
            >
              {app.label}
            </button>
          );
        })}
      </div>

      {/* Render only the selected tabpanel, sized to its content */}
      <div
        key={activeApp.id}
        id={`panel-${activeApp.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeApp.id}`}
        tabIndex={0}
        className="mt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
      >
        {activeApp.isLiveProduct ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
                {activeApp.status}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl">
                {activeApp.label}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700">{activeApp.summary}</p>

              {activeApp.highlights && (
                <dl className="mt-6 space-y-4 border-t border-[#E5E2DC] pt-5">
                  {activeApp.highlights.map((item) => (
                    <div key={item.title}>
                      <dt className="text-sm font-semibold text-[#09192D]">{item.title}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#E5E2DC] pt-5">
                {activeApp.externalUrl && activeApp.externalLabel && (
                  <ExternalLinkButton href={activeApp.externalUrl} variant="primary">
                    <span>{activeApp.externalLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ExternalLinkButton>
                )}

                {activeApp.secondaryExternalUrl && activeApp.secondaryExternalLabel && (
                  <a
                    href={activeApp.secondaryExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
                  >
                    <span>{activeApp.secondaryExternalLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {activeApp.imageSrc && (
              <figure className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#FAF8F4]">
                  <img
                    src={activeApp.imageSrc}
                    alt={activeApp.imageAlt ?? activeApp.label}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-slate-600">
                  LockaCourt supports independent court venues with published schedules and online
                  booking.
                </figcaption>
              </figure>
            )}
          </div>
        ) : (
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
              {activeApp.status}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl">
              {activeApp.label}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{activeApp.summary}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E5E2DC] pt-5 text-sm">
              <span className="text-slate-600">Interested in this for your business?</span>
              <a
                href={`mailto:${SITE_CONFIG.corporateEmail}?subject=${encodeURIComponent(
                  `AratReserve — ${activeApp.label} Inquiry`,
                )}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#3B42DF] underline decoration-[#3B42DF]/35 underline-offset-4 transition-colors hover:text-[#2E34C4] hover:decoration-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email {SITE_CONFIG.corporateEmail}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

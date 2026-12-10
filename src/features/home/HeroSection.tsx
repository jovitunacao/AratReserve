import {ArrowDown} from 'lucide-react';
import {Button} from '@/src/components/ui/Button';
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
    <Section id="about" surface="warm" className="scroll-mt-16 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#09192D] [text-wrap:balance]">
            We build booking apps for businesses.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            AratReserve Reservation Services is a Philippine software company building reservation
            apps tailored to how businesses manage appointments, classes, venue rentals, and
            scheduled services online.
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            Rather than forcing every business into one generic workflow, we focus on dedicated
            booking software—starting with LockaCourt for sports facilities.
          </p>

          <div className="mt-8">
            <Button type="button" variant="primary" onClick={scrollToProducts}>
              <span>See what we’re building</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#E5E2DC] bg-white">
            <img
              src="/src/assets/images/court_facility_wide_1796912834027.jpg"
              alt="Indoor multi-court sports facility representing LockaCourt by AratReserve"
              width={1600}
              height={900}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <span className="font-medium text-[#09192D]">LockaCourt by AratReserve</span> — Sports
            facility booking application currently in development.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

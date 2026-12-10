import {Card} from '@/src/components/ui/Card';
import {Section} from '@/src/components/ui/Section';
import {INDUSTRY_USE_CASES, SITE_CONFIG} from '@/src/data/site';

export function AboutSection() {
  return (
    <Section id="about" surface="muted" bordered className="scroll-mt-16 py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-indigo-700 sm:text-sm">About</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            {SITE_CONFIG.companyName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            {SITE_CONFIG.companyName} is a Philippine software company focused on building booking
            and reservation applications for businesses across industries.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Different businesses manage time and capacity differently—from hourly sports court
            bookings and practitioner appointments to scheduled classes and personal care services.
            As a software builder, {SITE_CONFIG.companyName} develops dedicated applications shaped
            around each scheduling model rather than forcing every business into one generic tool.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Our first product currently in development is LockaCourt, built specifically for sports
            facilities. Other sectors shown alongside it illustrate potential future use cases for
            our booking software.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {INDUSTRY_USE_CASES.map((item) => (
              <Card
                key={item.name}
                className={`p-5 sm:p-6 ${
                  item.isCurrentProduct ? 'border-indigo-200/90' : ''
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    item.isCurrentProduct ? 'text-indigo-700' : 'text-slate-500'
                  }`}
                >
                  {item.status}
                </p>
                <h3 className="mt-2 text-base font-semibold text-slate-950">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

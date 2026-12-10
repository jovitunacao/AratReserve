import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Logo} from '@/src/components/ui/Logo';
import {FOOTER_LINKS, SITE_CONFIG} from '@/src/data/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E2DC] bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.companyName} — Home`}
              className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
            >
              <Logo variant="full" size="lg" />
            </Link>
            <p className="mt-4 text-sm font-medium text-[#09192D]">{SITE_CONFIG.companyName}</p>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-600">
              Philippine software company building booking and reservation apps for businesses.
            </p>
            <p className="mt-4 text-xs text-slate-600">
              {SITE_CONFIG.domain}
              <span aria-hidden="true"> · </span>
              <a
                href={`mailto:${SITE_CONFIG.corporateEmail}`}
                className="font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 hover:text-[#3B42DF] hover:decoration-[#3B42DF]"
              >
                {SITE_CONFIG.corporateEmail}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-xs font-semibold tracking-wide text-[#09192D]">Company</h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.company.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-slate-600 transition-colors hover:text-[#09192D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wide text-[#09192D]">LockaCourt</h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.product.map((item) => (
                  <li key={item.to}>
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-slate-600 transition-colors hover:text-[#09192D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold tracking-wide text-[#09192D]">
                Policies &amp; Help
              </h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.policies.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-slate-600 transition-colors hover:text-[#09192D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E5E2DC] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>
            {SITE_CONFIG.companyName} builds booking software; participating facilities provide
            physical access.
          </p>
        </div>
      </div>
    </footer>
  );
}

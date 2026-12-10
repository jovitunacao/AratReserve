import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {ExternalLinkButton, LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {LOCKACOURT_URLS, SITE_CONFIG} from '@/src/data/site';

export function NotFoundPage() {
  return (
    <Section className="py-20 sm:py-28">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-medium text-indigo-700">404 · Page Not Found</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The requested page does not exist on {SITE_CONFIG.companyName}. You can return to the
          homepage or visit LockaCourt to browse and book sports courts.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <LinkButton to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </LinkButton>
          <ExternalLinkButton href={LOCKACOURT_URLS.home} variant="secondary">
            <span>Explore LockaCourt</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalLinkButton>
        </div>
      </div>
    </Section>
  );
}

import {Check, Copy} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SITE_CONFIG} from '@/src/data/site';

interface CopyEmailButtonProps {
  email?: string;
  className?: string;
}

export function CopyEmailButton({
  email = SITE_CONFIG.corporateEmail,
  className = '',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>Copied {email}</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}

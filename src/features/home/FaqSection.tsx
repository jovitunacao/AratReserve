import {ArrowUpRight, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Section} from '@/src/components/ui/Section';
import {FAQ_ITEMS} from '@/src/data/site';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <Section id="faq" surface="white" bordered className="scroll-mt-16 py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-indigo-700 sm:text-sm">FAQ</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            Common questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Key details on AratReserve Reservation Services, how LockaCourt works, and where to
            find booking or payment support.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-slate-200/90 border-y border-slate-200/90">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full min-h-[52px] items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-900 transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-indigo-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-6 text-sm leading-relaxed text-slate-600"
                    >
                      <p>{item.answer}</p>
                      {item.links && item.links.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          {item.links.map((link) =>
                            link.external ? (
                              <a
                                key={link.href}
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center gap-1 font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                              >
                                <span>{link.label}</span>
                                {link.href.startsWith('http') && (
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                              </a>
                            ) : (
                              <Link
                                key={link.href}
                                to={link.href}
                                className="font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                              >
                                {link.label}
                              </Link>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

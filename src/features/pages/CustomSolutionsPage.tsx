import {ArrowDown, ArrowRight, Check, Copy, Mail} from 'lucide-react';
import {type FormEvent, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {PageMeta} from '@/src/components/seo/PageMeta';
import {Button, LinkButton} from '@/src/components/ui/Button';
import {Section} from '@/src/components/ui/Section';
import {
  CLIENT_WORK,
  CUSTOM_SOLUTION_FEATURES,
  CUSTOM_SOLUTIONS_INDUSTRIES,
  ROUTE_SEO,
  SITE_CONFIG,
} from '@/src/data/site';

interface InquiryFormState {
  fullName: string;
  businessName: string;
  email: string;
  contactNumber: string;
  industry: string;
  requiredFeatures: string[];
  estimatedBudget: string;
  preferredLaunchDate: string;
  projectDescription: string;
}

type FormErrors = Partial<Record<keyof InquiryFormState, string>>;

const INITIAL_FORM_STATE: InquiryFormState = {
  fullName: '',
  businessName: '',
  email: '',
  contactNumber: '',
  industry: '',
  requiredFeatures: [],
  estimatedBudget: '',
  preferredLaunchDate: '',
  projectDescription: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClasses =
  'mt-1.5 block w-full rounded-lg border border-[#D4CFC6] bg-white px-3.5 py-2.5 text-sm text-[#09192D] placeholder:text-slate-400 transition-colors focus:border-[#3B42DF] focus:outline-2 focus:outline-offset-0 focus:outline-[#3B42DF]';

export function CustomSolutionsPage() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const formHeadingRef = useRef<HTMLHeadingElement>(null);

  function scrollToForm() {
    const target = document.getElementById('request-custom-solution');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      formHeadingRef.current?.focus({preventScroll: true});
    }
  }

  function toggleFeature(feature: string) {
    setForm((prev) => {
      const exists = prev.requiredFeatures.includes(feature);
      const nextFeatures = exists
        ? prev.requiredFeatures.filter((item) => item !== feature)
        : [...prev.requiredFeatures, feature];
      return {...prev, requiredFeatures: nextFeatures};
    });
    setErrors((prev) => ({...prev, requiredFeatures: undefined}));
  }

  function validateForm(state: InquiryFormState): FormErrors {
    const nextErrors: FormErrors = {};

    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!state.businessName.trim()) {
      nextErrors.businessName = 'Please enter your company or business name.';
    }
    if (!state.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(state.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!state.contactNumber.trim()) {
      nextErrors.contactNumber = 'Please enter a contact number.';
    }
    if (!state.industry) {
      nextErrors.industry = 'Please select your industry.';
    }
    if (state.requiredFeatures.length === 0) {
      nextErrors.requiredFeatures = 'Please select at least one required feature.';
    }
    if (!state.projectDescription.trim()) {
      nextErrors.projectDescription = 'Please share a short description of your project.';
    }

    return nextErrors;
  }

  function buildInquirySummary(state: InquiryFormState): string {
    return [
      `Custom Booking Solution Inquiry — ${SITE_CONFIG.companyName}`,
      '',
      `Full Name: ${state.fullName.trim()}`,
      `Company or Business Name: ${state.businessName.trim()}`,
      `Email Address: ${state.email.trim()}`,
      `Contact Number: ${state.contactNumber.trim()}`,
      `Industry: ${state.industry}`,
      `Required Features: ${state.requiredFeatures.join(', ')}`,
      `Estimated Budget (optional): ${state.estimatedBudget.trim() || 'Not specified'}`,
      `Preferred Launch Date (optional): ${state.preferredLaunchDate || 'Not specified'}`,
      '',
      'Project Description:',
      state.projectDescription.trim(),
    ].join('\n');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      if (firstErrorField) {
        const el = document.getElementById(`field-${firstErrorField}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setCopiedSummary(false);
    setSubmittedSummary(buildInquirySummary(form));
  }

  async function handleCopySummary() {
    if (!submittedSummary) {
      return;
    }
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  }

  const mailtoHref = submittedSummary
    ? `mailto:${SITE_CONFIG.corporateEmail}?subject=${encodeURIComponent(
        `Custom Booking Solution Request — ${form.businessName.trim()}`,
      )}&body=${encodeURIComponent(submittedSummary)}`
    : `mailto:${SITE_CONFIG.corporateEmail}`;

  return (
    <>
      <PageMeta meta={ROUTE_SEO.customSolutions} />

      {/* Hero Band */}
      <Section surface="warm" className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Custom Solutions · Serving Businesses Across the Philippines
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#09192D] sm:text-4xl [text-wrap:balance]">
            Booking Solutions Built Around Your Business
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
            {SITE_CONFIG.companyName} delivers affordable, scalable booking software nationwide across
            the Philippines—helping businesses streamline schedules, improve customer bookings, and
            support sustainable business growth.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button type="button" variant="primary" onClick={scrollToForm}>
              <span>Request a Custom Solution</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>

            <LinkButton to="/products" variant="secondary">
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </Section>

      {/* Two Primary Services + Private Client Experience */}
      <Section surface="white" bordered className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl">
            Two Ways AratReserve Serves Your Business
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Whether your operation fits an existing platform or needs custom booking software built
            around your workflow, we keep software costs practical as you grow.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="py-6 md:py-8 md:pr-8">
            <p className="text-xs font-medium tracking-wide text-[#3B42DF]">Service 01</p>
            <h3 className="mt-2 text-xl font-semibold text-[#09192D]">
              Ready-to-Use SaaS Booking Platforms
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Adopt purpose-built SaaS reservation platforms developed by AratReserve, such as{' '}
              <strong className="font-semibold text-[#09192D]">LockaCourt</strong> for sports
              facilities across the Philippines—designed so operators can publish availability and
              accept bookings online without heavy setup costs.
            </p>
            <div className="mt-5">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B42DF] underline decoration-[#3B42DF]/35 underline-offset-4 hover:text-[#2E34C4] hover:decoration-[#2E34C4]"
              >
                <span>View LockaCourt &amp; Products</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="py-6 md:py-8 md:pl-8">
            <p className="text-xs font-medium tracking-wide text-[#3B42DF]">Service 02</p>
            <h3 className="mt-2 text-xl font-semibold text-[#09192D]">
              Custom Booking &amp; Reservation Development
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Commission customized reservation and appointment management software tailored for
              private and corporate clients—covering personalized workflows, branded customer
              interfaces, payment integrations, automated notifications, reporting, and admin
              dashboards.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09192D] underline decoration-[#C9C3B8] underline-offset-4 hover:text-[#3B42DF] hover:decoration-[#3B42DF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
              >
                <span>Request a Custom Solution below</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Private Client Experience & Industries */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h3 className="text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl">
              Private Client Experience
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Alongside our public platforms, {SITE_CONFIG.companyName} has developed private
              appointment management systems for clients in the clinic and salon industries. All
              client identities and system specifics remain strictly confidential.
            </p>

            <dl className="mt-6 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
              {CLIENT_WORK.map((item) => (
                <div key={item.title} className="py-4">
                  <dt className="text-sm font-semibold text-[#09192D]">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <h3 className="text-xl font-semibold tracking-tight text-[#09192D] sm:text-2xl">
              Industries We Serve Nationwide
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              We work with businesses across the Philippines to build scalable booking systems built
              for everyday operations:
            </p>
            <ul className="mt-5 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
              {CUSTOM_SOLUTIONS_INDUSTRIES.map((industry) => (
                <li key={industry} className="py-2.5 text-sm font-medium text-[#09192D]">
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Request a Custom Solution Inquiry Form */}
      <Section
        id="request-custom-solution"
        surface="warm"
        bordered
        className="scroll-mt-16 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#3B42DF] sm:text-sm">
            Custom Inquiry
          </p>
          <h2
            ref={formHeadingRef}
            tabIndex={-1}
            className="mt-3 text-2xl font-semibold tracking-tight text-[#09192D] sm:text-3xl focus:outline-none"
          >
            Request a Custom Solution
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Tell us about your scheduling workflow and business requirements. We serve clients across
            the Philippines and will respond through{' '}
            <a
              href={`mailto:${SITE_CONFIG.corporateEmail}`}
              className="font-medium text-[#3B42DF] underline decoration-[#3B42DF]/35 underline-offset-4 hover:text-[#2E34C4]"
            >
              {SITE_CONFIG.corporateEmail}
            </a>
            .
          </p>

          {submittedSummary ? (
            <div
              role="status"
              className="mt-8 rounded-xl border border-[#E5E2DC] bg-white p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-[#09192D]">
                Your Custom Solution Inquiry Is Ready to Send
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Open your email app to send this inquiry directly to {SITE_CONFIG.corporateEmail},
                or copy the formatted summary below to paste into your email client.
              </p>

              <pre className="mt-5 max-h-72 overflow-auto whitespace-pre-wrap rounded-lg border border-[#E5E2DC] bg-[#FAF8F4] p-4 font-sans text-xs leading-relaxed text-[#09192D] sm:text-sm">
                {submittedSummary}
              </pre>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] sm:min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#3B42DF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>

                <Button type="button" variant="secondary" onClick={handleCopySummary}>
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span>Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>Copy Inquiry Summary</span>
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSubmittedSummary(null)}
                >
                  Edit Request
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-6 rounded-xl border border-[#E5E2DC] bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-fullName"
                    className="block text-sm font-medium text-[#09192D]"
                  >
                    Full Name <span className="text-[#3B42DF]">*</span>
                  </label>
                  <input
                    id="field-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, fullName: e.target.value}));
                      setErrors((prev) => ({...prev, fullName: undefined}));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={inputBaseClasses}
                    placeholder="Juan Dela Cruz"
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-xs text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-businessName"
                    className="block text-sm font-medium text-[#09192D]"
                  >
                    Company or Business Name <span className="text-[#3B42DF]">*</span>
                  </label>
                  <input
                    id="field-businessName"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.businessName}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, businessName: e.target.value}));
                      setErrors((prev) => ({...prev, businessName: undefined}));
                    }}
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'error-businessName' : undefined}
                    className={inputBaseClasses}
                    placeholder="Your clinic, salon, venue, or company"
                  />
                  {errors.businessName && (
                    <p id="error-businessName" className="mt-1.5 text-xs text-red-700">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="field-email" className="block text-sm font-medium text-[#09192D]">
                    Email Address <span className="text-[#3B42DF]">*</span>
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, email: e.target.value}));
                      setErrors((prev) => ({...prev, email: undefined}));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={inputBaseClasses}
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-contactNumber"
                    className="block text-sm font-medium text-[#09192D]"
                  >
                    Contact Number <span className="text-[#3B42DF]">*</span>
                  </label>
                  <input
                    id="field-contactNumber"
                    name="contactNumber"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.contactNumber}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, contactNumber: e.target.value}));
                      setErrors((prev) => ({...prev, contactNumber: undefined}));
                    }}
                    aria-invalid={Boolean(errors.contactNumber)}
                    aria-describedby={errors.contactNumber ? 'error-contactNumber' : undefined}
                    className={inputBaseClasses}
                    placeholder="+63 9XX XXX XXXX"
                  />
                  {errors.contactNumber && (
                    <p id="error-contactNumber" className="mt-1.5 text-xs text-red-700">
                      {errors.contactNumber}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="field-industry"
                  className="block text-sm font-medium text-[#09192D]"
                >
                  Industry <span className="text-[#3B42DF]">*</span>
                </label>
                <select
                  id="field-industry"
                  name="industry"
                  required
                  value={form.industry}
                  onChange={(e) => {
                    setForm((prev) => ({...prev, industry: e.target.value}));
                    setErrors((prev) => ({...prev, industry: undefined}));
                  }}
                  aria-invalid={Boolean(errors.industry)}
                  aria-describedby={errors.industry ? 'error-industry' : undefined}
                  className={inputBaseClasses}
                >
                  <option value="">Select your industry</option>
                  {CUSTOM_SOLUTIONS_INDUSTRIES.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
                {errors.industry && (
                  <p id="error-industry" className="mt-1.5 text-xs text-red-700">
                    {errors.industry}
                  </p>
                )}
              </div>

              <fieldset id="field-requiredFeatures" tabIndex={-1} className="focus:outline-none">
                <legend className="text-sm font-medium text-[#09192D]">
                  Required Features <span className="text-[#3B42DF]">*</span>
                </legend>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CUSTOM_SOLUTION_FEATURES.map((feature) => {
                    const checked = form.requiredFeatures.includes(feature);
                    return (
                      <label
                        key={feature}
                        className={`flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm transition-colors ${
                          checked
                            ? 'border-[#3B42DF] bg-[#3B42DF]/5 text-[#09192D]'
                            : 'border-[#E5E2DC] bg-[#FAF8F4]/70 text-slate-700 hover:border-[#C9C3B8]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleFeature(feature)}
                          className="h-4 w-4 rounded border-[#C9C3B8] text-[#3B42DF] focus:ring-[#3B42DF]"
                        />
                        <span>{feature}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.requiredFeatures && (
                  <p id="error-requiredFeatures" className="mt-1.5 text-xs text-red-700">
                    {errors.requiredFeatures}
                  </p>
                )}
              </fieldset>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-estimatedBudget"
                    className="block text-sm font-medium text-[#09192D]"
                  >
                    Estimated Budget <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="field-estimatedBudget"
                    name="estimatedBudget"
                    type="text"
                    value={form.estimatedBudget}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, estimatedBudget: e.target.value}))
                    }
                    className={inputBaseClasses}
                    placeholder="Optional — share your target range"
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-preferredLaunchDate"
                    className="block text-sm font-medium text-[#09192D]"
                  >
                    Preferred Launch Date{' '}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="field-preferredLaunchDate"
                    name="preferredLaunchDate"
                    type="date"
                    value={form.preferredLaunchDate}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, preferredLaunchDate: e.target.value}))
                    }
                    className={inputBaseClasses}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="field-projectDescription"
                  className="block text-sm font-medium text-[#09192D]"
                >
                  Project Description <span className="text-[#3B42DF]">*</span>
                </label>
                <textarea
                  id="field-projectDescription"
                  name="projectDescription"
                  rows={4}
                  required
                  value={form.projectDescription}
                  onChange={(e) => {
                    setForm((prev) => ({...prev, projectDescription: e.target.value}));
                    setErrors((prev) => ({...prev, projectDescription: undefined}));
                  }}
                  aria-invalid={Boolean(errors.projectDescription)}
                  aria-describedby={
                    errors.projectDescription ? 'error-projectDescription' : undefined
                  }
                  className={inputBaseClasses}
                  placeholder="Describe how your customers book, how staff manage schedules, and any custom rules or integrations needed."
                />
                {errors.projectDescription && (
                  <p id="error-projectDescription" className="mt-1.5 text-xs text-red-700">
                    {errors.projectDescription}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E2DC] pt-5">
                <p className="text-xs text-slate-500">
                  Submitting prepares an inquiry addressed to {SITE_CONFIG.corporateEmail}.
                </p>
                <Button type="submit" variant="primary">
                  <span>Request a Custom Solution</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}

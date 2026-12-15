import { FormEvent, useEffect, useState } from 'react';
import { BUDGET_OPTIONS, SERVICE_SELECT_OPTIONS, SUPPORT_EMAIL } from '../data/siteData';

interface HireUsSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  budget?: string;
  description?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function HireUsSection({ selectedService, onServiceChange }: HireUsSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    service: selectedService,
    budget: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formState.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formState.email.trim() || !EMAIL_REGEX.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formState.service) {
      nextErrors.service = 'Please select a service category.';
    }
    if (!formState.budget) {
      nextErrors.budget = 'Please select an estimated budget range.';
    }
    if (!formState.description.trim() || formState.description.trim().length < 10) {
      nextErrors.description = 'Please describe your project goals (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormState({
      fullName: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      description: '',
    });
    onServiceChange('');
  };

  return (
    <section id="hire-us" className="bg-surface text-on-surface py-section lg:py-24">
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase text-soft-cyan">
            Hire Us / Request a Project
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] md:text-[40px] md:leading-[48px] md:tracking-[-0.5px] font-bold text-on-surface text-balance">
            Have an Idea? Let&apos;s Build Something Intelligent.
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Tell us about your project, and let&apos;s explore how AI technology can bring your idea
            to life.
          </p>

          <div className="mt-gutter-md p-gutter-lg rounded-[12px] bg-surface-variant border border-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm text-on-surface">
              <span
                className="material-symbols-outlined text-[18px] text-soft-cyan shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-[14px] leading-[20px]">
                Clear technical scoping &amp; architecture guidance
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-on-surface">
              <span
                className="material-symbols-outlined text-[18px] text-soft-cyan shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-[14px] leading-[20px]">
                Tailored to businesses, organisations, and founders
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-on-surface">
              <span
                className="material-symbols-outlined text-[18px] text-soft-cyan shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-[14px] leading-[20px]">
                Direct engineering communication from day one
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-gutter-lg lg:p-gutter-xl rounded-[16px] bg-surface-variant border border-outline-variant flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                  Full Name
                </span>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, fullName: e.target.value }));
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="Amaka Okafor"
                  className="w-full rounded-[8px] border border-outline bg-surface px-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
                {errors.fullName && (
                  <span className="font-body text-[12px] leading-[16px] text-gold" role="alert">
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-gutter-md text-[18px] text-on-surface-variant pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={formState.email}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="amaka@company.com"
                    className="w-full rounded-[8px] border border-outline bg-surface pl-11 pr-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                </div>
                {errors.email && (
                  <span className="font-body text-[12px] leading-[16px] text-gold" role="alert">
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                  Company Name{' '}
                  <span className="text-on-surface-variant font-body text-[14px] font-normal">
                    (optional)
                  </span>
                </span>
                <input
                  id="company-name"
                  name="company"
                  type="text"
                  value={formState.company}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Your organisation"
                  className="w-full rounded-[8px] border border-outline bg-surface px-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                  Service Required
                </span>
                <select
                  id="service-required"
                  name="service"
                  required
                  value={formState.service}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormState((prev) => ({ ...prev, service: value }));
                    onServiceChange(value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="w-full rounded-[8px] border border-outline bg-surface px-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
                >
                  <option value="">Select a service category</option>
                  {SERVICE_SELECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span className="font-body text-[12px] leading-[16px] text-gold" role="alert">
                    {errors.service}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                Estimated Budget
              </span>
              <select
                id="estimated-budget"
                name="budget"
                required
                value={formState.budget}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, budget: e.target.value }));
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                }}
                className="w-full rounded-[8px] border border-outline bg-surface px-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
              >
                <option value="">Select estimated budget range</option>
                {BUDGET_OPTIONS.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
              {errors.budget && (
                <span className="font-body text-[12px] leading-[16px] text-gold" role="alert">
                  {errors.budget}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold text-on-surface">
                Project Description
              </span>
              <textarea
                id="project-description"
                name="description"
                rows={4}
                required
                value={formState.description}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, description: e.target.value }));
                  if (errors.description)
                    setErrors((prev) => ({ ...prev, description: undefined }));
                }}
                placeholder="Describe your goals, target users, and what you would like to build..."
                className="w-full rounded-[8px] border border-outline bg-surface px-gutter-md py-3 font-body text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant focus:border-royal-blue focus:ring-2 focus:ring-primary-container focus:outline-none"
              />
              {errors.description && (
                <span className="font-body text-[12px] leading-[16px] text-gold" role="alert">
                  {errors.description}
                </span>
              )}
            </label>

            <div className="pt-gutter-xs flex flex-col gap-gutter-sm">
              <button
                type="submit"
                className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-[8px] bg-royal-blue text-on-royal-blue font-label text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-blue cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                <span>Submit Project Request</span>
              </button>

              {submitted && (
                <div
                  role="status"
                  className="p-gutter-md rounded-[8px] bg-primary-container text-on-primary-container border border-royal-blue flex items-start gap-gutter-sm"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-soft-cyan shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <p className="font-body text-[14px] leading-[20px] font-semibold">
                    Thank you. Your project request has been recorded for review, or you can email{' '}
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="underline text-soft-cyan">
                      {SUPPORT_EMAIL}
                    </a>{' '}
                    directly.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

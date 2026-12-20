import { Send, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { FormSubmissionState, type SubmissionStatus } from './FormSubmissionState';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import {
  INQUIRY_API_URL,
  INQUIRY_CATEGORIES,
  getInquiryCategoryById,
  type InquiryCategoryId,
} from '@/src/constants/contact';
import {
  FIELD_LIMITS,
  formatInquiryDraft,
  validateInquiryForm,
  type InquiryFieldErrors,
  type InquiryFormValues,
} from '@/src/utils/inquiryValidation';

interface SmartInquiryFormProps {
  selectedCategory: InquiryCategoryId;
  initialCareerDomain?: string;
  onCategoryChange: (category: InquiryCategoryId) => void;
}

const INITIAL_VALUES: Omit<InquiryFormValues, 'category'> = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  role: '',
  websiteUrl: '',
  message: '',
  gradeGroup: '',
  techArea: '',
  learningPreference: '',
  discussionMethod: '',
  programInterest: '',
  hiringSummary: '',
  productCategory: '',
  careerDomain: '',
  experienceSummary: '',
};

const CAREER_DOMAIN_OPTIONS = [
  'Software Engineering',
  'Artificial Intelligence',
  'Robotics and Electronics',
  'Technology Education',
  'Product Development',
  'Business and Operations',
  'Other',
];

const inputClassName =
  'h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#050912] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25';

const labelClassName =
  'mb-1.5 block text-xs font-medium tracking-[0.04em] text-[var(--color-text-secondary)]';

export function SmartInquiryForm({
  selectedCategory,
  initialCareerDomain = '',
  onCategoryChange,
}: SmartInquiryFormProps) {
  const [values, setValues] = useState<InquiryFormValues>({
    ...INITIAL_VALUES,
    category: selectedCategory,
    careerDomain: initialCareerDomain,
  });
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string | undefined>(undefined);
  const isSubmittingRef = useRef(false);

  // Sync category & optional domain from query params / selector
  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      category: selectedCategory,
      careerDomain: initialCareerDomain || prev.careerDomain,
    }));
    if (status === 'unconfigured') setStatus('idle');
  }, [selectedCategory, initialCareerDomain]);

  const activeCategory = useMemo(
    () => getInquiryCategoryById(values.category),
    [values.category]
  );

  const draftText = useMemo(
    () => formatInquiryDraft(values, activeCategory.label),
    [values, activeCategory.label]
  );

  const updateField = <K extends keyof InquiryFormValues>(field: K, value: InquiryFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (field === 'category') {
      onCategoryChange(value as InquiryCategoryId);
    }
  };

  const executeSubmission = async () => {
    if (isSubmittingRef.current) return;

    const validationErrors = validateInquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    if (!INQUIRY_API_URL) {
      // Honest unconfigured preview state — never fake a successful submission
      setStatus('unconfigured');
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setServerError(undefined);

    try {
      const response = await fetch(INQUIRY_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'A network error interrupted submission. Please try again.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void executeSubmission();
  };

  const handleReset = () => {
    setValues({ ...INITIAL_VALUES, category: selectedCategory });
    setErrors({});
    setStatus('idle');
    setServerError(undefined);
  };

  return (
    <section
      id="inquiry-form-section"
      aria-labelledby="inquiry-form-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Inquiry Form
            </p>
            <h2
              id="inquiry-form-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)]"
            >
              Share your inquiry.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Fields adapt automatically to your chosen category so you only provide relevant
              information.
            </p>

            {!INQUIRY_API_URL && (
              <div className="mt-6 rounded-[var(--radius-sm)] border border-[var(--color-accent-gold)]/35 bg-[#1B160B]/50 p-4 text-xs leading-relaxed text-[#EED9AE]">
                <strong className="font-semibold text-[var(--color-accent-gold)]">
                  Development preview notice:
                </strong>{' '}
                No live backend submission endpoint is currently configured for this site. Submitting
                validates your entries without transmitting or storing personal data.
              </div>
            )}

            <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5 text-xs leading-relaxed text-[var(--color-text-muted)]">
              <p className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                  aria-hidden="true"
                />
                <span>
                  Privacy note: Submit only essential inquiry details. Do not share confidential
                  inventions, passwords, bank information, identity documents, or unnecessary
                  children&apos;s personal records.
                </span>
              </p>
              {activeCategory.privacyNote && (
                <p className="mt-3 text-[#EED9AE]/85">{activeCategory.privacyNote}</p>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="space-y-6 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#080E1A] p-6 sm:p-9"
            >
              <FormSubmissionState
                status={status}
                errorMessage={serverError}
                draftText={draftText}
                onRetry={() => void executeSubmission()}
                onResetForm={handleReset}
              />

              {/* Category */}
              <div>
                <label htmlFor="inquiry-category-field" className={labelClassName}>
                  Inquiry Category <span className="text-[var(--color-accent-cyan)]">*</span>
                </label>
                <select
                  id="inquiry-category-field"
                  value={values.category}
                  onChange={(e) => updateField('category', e.target.value as InquiryCategoryId)}
                  className={`${inputClassName} cursor-pointer`}
                >
                  {INQUIRY_CATEGORIES.map((category) => (
                    <option
                      key={category.id}
                      value={category.id}
                      className="bg-[var(--color-bg-dark-navy)]"
                    >
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Core required fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inquiry-fullname" className={labelClassName}>
                    {values.category === 'academy' ? 'Adult / Guardian Full Name' : 'Full Name'}{' '}
                    <span className="text-[var(--color-accent-cyan)]">*</span>
                  </label>
                  <input
                    id="inquiry-fullname"
                    type="text"
                    autoComplete="name"
                    maxLength={FIELD_LIMITS.fullName}
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'inquiry-fullname-err' : undefined}
                    className={inputClassName}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p id="inquiry-fullname-err" className="mt-1.5 text-xs text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-email" className={labelClassName}>
                    Email Address <span className="text-[var(--color-accent-cyan)]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    maxLength={FIELD_LIMITS.email}
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inquiry-email-err' : undefined}
                    className={inputClassName}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="inquiry-email-err" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Conditional context-aware fields */}
              {values.category === 'academy' && (
                <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="inquiry-grade-group" className={labelClassName}>
                      Grade Group (optional)
                    </label>
                    <select
                      id="inquiry-grade-group"
                      value={values.gradeGroup}
                      onChange={(e) => updateField('gradeGroup', e.target.value)}
                      className={`${inputClassName} cursor-pointer`}
                    >
                      <option value="">Select group</option>
                      <option value="Primary (Grades 1–5)">Primary (Grades 1–5)</option>
                      <option value="Middle (Grades 6–8)">Middle (Grades 6–8)</option>
                      <option value="Secondary (Grades 9–12)">Secondary (Grades 9–12)</option>
                      <option value="College / Adult Learner">College / Adult Learner</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inquiry-tech-area" className={labelClassName}>
                      Technology Area (optional)
                    </label>
                    <input
                      id="inquiry-tech-area"
                      type="text"
                      maxLength={FIELD_LIMITS.shortText}
                      value={values.techArea}
                      onChange={(e) => updateField('techArea', e.target.value)}
                      placeholder="e.g. Coding, Robotics, AI"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-learning-pref" className={labelClassName}>
                      Preference (optional)
                    </label>
                    <select
                      id="inquiry-learning-pref"
                      value={values.learningPreference}
                      onChange={(e) => updateField('learningPreference', e.target.value)}
                      className={`${inputClassName} cursor-pointer`}
                    >
                      <option value="">No preference</option>
                      <option value="Online Learning">Online Learning</option>
                      <option value="Offline / In-Person">Offline / In-Person</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>
              )}

              {values.category === 'school' && (
                <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-school-name" className={labelClassName}>
                      School or Institution Name{' '}
                      <span className="text-[var(--color-accent-cyan)]">*</span>
                    </label>
                    <input
                      id="inquiry-school-name"
                      type="text"
                      autoComplete="organization"
                      maxLength={FIELD_LIMITS.organization}
                      value={values.organization}
                      onChange={(e) => updateField('organization', e.target.value)}
                      aria-invalid={Boolean(errors.organization)}
                      placeholder="Institution name"
                      className={inputClassName}
                    />
                    {errors.organization && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.organization}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="inquiry-rep-role" className={labelClassName}>
                      Authorized Representative Role (optional)
                    </label>
                    <input
                      id="inquiry-rep-role"
                      type="text"
                      autoComplete="organization-title"
                      maxLength={FIELD_LIMITS.role}
                      value={values.role}
                      onChange={(e) => updateField('role', e.target.value)}
                      placeholder="e.g. Principal, STEM Coordinator"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-program" className={labelClassName}>
                      Program Inquiry (optional)
                    </label>
                    <input
                      id="inquiry-program"
                      type="text"
                      maxLength={FIELD_LIMITS.shortText}
                      value={values.programInterest}
                      onChange={(e) => updateField('programInterest', e.target.value)}
                      placeholder="e.g. Robotics Workshop, Coding Lab"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-discussion-method" className={labelClassName}>
                      Preferred Discussion Method (optional)
                    </label>
                    <select
                      id="inquiry-discussion-method"
                      value={values.discussionMethod}
                      onChange={(e) => updateField('discussionMethod', e.target.value)}
                      className={`${inputClassName} cursor-pointer`}
                    >
                      <option value="">Select preference</option>
                      <option value="Email">Email</option>
                      <option value="Video Call">Video Call</option>
                      <option value="Phone Call">Phone Call</option>
                    </select>
                  </div>
                </div>
              )}

              {values.category === 'employment' && (
                <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-employer-org" className={labelClassName}>
                      Organization Name (optional)
                    </label>
                    <input
                      id="inquiry-employer-org"
                      type="text"
                      autoComplete="organization"
                      maxLength={FIELD_LIMITS.organization}
                      value={values.organization}
                      onChange={(e) => updateField('organization', e.target.value)}
                      placeholder="Company or team name"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-hiring-summary" className={labelClassName}>
                      General Hiring / Inquiry Focus (optional)
                    </label>
                    <input
                      id="inquiry-hiring-summary"
                      type="text"
                      maxLength={FIELD_LIMITS.shortText}
                      value={values.hiringSummary}
                      onChange={(e) => updateField('hiringSummary', e.target.value)}
                      placeholder="e.g. Job seeker inquiry, employer hiring"
                      className={inputClassName}
                    />
                  </div>
                </div>
              )}

              {(values.category === 'product' || values.category === 'innovation') && (
                <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-creator-org" className={labelClassName}>
                      Creator or Organization Name (optional)
                    </label>
                    <input
                      id="inquiry-creator-org"
                      type="text"
                      autoComplete="organization"
                      maxLength={FIELD_LIMITS.organization}
                      value={values.organization}
                      onChange={(e) => updateField('organization', e.target.value)}
                      placeholder="Team, studio, or company"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-product-cat" className={labelClassName}>
                      Product / Engineering Category (optional)
                    </label>
                    <input
                      id="inquiry-product-cat"
                      type="text"
                      maxLength={FIELD_LIMITS.shortText}
                      value={values.productCategory}
                      onChange={(e) => updateField('productCategory', e.target.value)}
                      placeholder="e.g. Robotics, IoT, Software Tool"
                      className={inputClassName}
                    />
                  </div>
                </div>
              )}

              {values.category === 'partnership' && (
                <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-partner-org" className={labelClassName}>
                      Organization Name (optional)
                    </label>
                    <input
                      id="inquiry-partner-org"
                      type="text"
                      autoComplete="organization"
                      maxLength={FIELD_LIMITS.organization}
                      value={values.organization}
                      onChange={(e) => updateField('organization', e.target.value)}
                      placeholder="Company or institution"
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-partner-role" className={labelClassName}>
                      Professional Role (optional)
                    </label>
                    <input
                      id="inquiry-partner-role"
                      type="text"
                      autoComplete="organization-title"
                      maxLength={FIELD_LIMITS.role}
                      value={values.role}
                      onChange={(e) => updateField('role', e.target.value)}
                      placeholder="e.g. Director, Head of Partnerships"
                      className={inputClassName}
                    />
                  </div>
                </div>
              )}

              {values.category === 'careers' && (
                <div className="space-y-5 border-t border-[var(--color-border-subtle)] pt-5">
                  <div>
                    <label htmlFor="inquiry-career-domain" className={labelClassName}>
                      Professional Domain <span className="text-[var(--color-accent-cyan)]">*</span>
                    </label>
                    <select
                      id="inquiry-career-domain"
                      value={values.careerDomain}
                      onChange={(e) => updateField('careerDomain', e.target.value)}
                      aria-invalid={Boolean(errors.careerDomain)}
                      className={`${inputClassName} cursor-pointer`}
                    >
                      <option value="">Select primary domain</option>
                      {CAREER_DOMAIN_OPTIONS.map((domain) => (
                        <option key={domain} value={domain} className="bg-[var(--color-bg-dark-navy)]">
                          {domain}
                        </option>
                      ))}
                    </select>
                    {errors.careerDomain && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.careerDomain}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="inquiry-exp-summary" className={labelClassName}>
                      Relevant Experience Summary (optional)
                    </label>
                    <textarea
                      id="inquiry-exp-summary"
                      rows={3}
                      maxLength={FIELD_LIMITS.experienceSummary}
                      value={values.experienceSummary}
                      onChange={(e) => updateField('experienceSummary', e.target.value)}
                      placeholder="Brief overview of skills, projects, or professional background"
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#050912] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25"
                    />
                  </div>
                </div>
              )}

              {/* Optional phone & URL */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inquiry-phone" className={labelClassName}>
                    Phone Number (optional)
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={FIELD_LIMITS.phone}
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="Optional contact number"
                    className={inputClassName}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-url" className={labelClassName}>
                    Website or Public Portfolio Link (optional)
                  </label>
                  <input
                    id="inquiry-url"
                    type="url"
                    autoComplete="url"
                    maxLength={FIELD_LIMITS.websiteUrl}
                    value={values.websiteUrl}
                    onChange={(e) => updateField('websiteUrl', e.target.value)}
                    aria-invalid={Boolean(errors.websiteUrl)}
                    placeholder="https://..."
                    className={inputClassName}
                  />
                  {errors.websiteUrl && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.websiteUrl}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="inquiry-message" className="text-xs font-medium tracking-[0.04em] text-[var(--color-text-secondary)]">
                    Message <span className="text-[var(--color-accent-cyan)]">*</span>
                  </label>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-muted)]">
                    {values.message.length}/{FIELD_LIMITS.message}
                  </span>
                </div>
                <textarea
                  id="inquiry-message"
                  rows={5}
                  maxLength={FIELD_LIMITS.message}
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'inquiry-message-err' : undefined}
                  placeholder="Describe how we can explore an inquiry or collaboration together..."
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#050912] px-3.5 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25"
                />
                {errors.message && (
                  <p id="inquiry-message-err" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6">
                <p className="text-xs text-[var(--color-text-muted)]">
                  Required fields are marked with <span className="text-[var(--color-accent-cyan)]">*</span>
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={status === 'submitting'}
                  rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                >
                  {INQUIRY_API_URL ? 'Send Inquiry' : 'Validate Inquiry Preview'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

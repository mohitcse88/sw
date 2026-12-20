import type { InquiryCategoryId } from '@/src/constants/contact';

export interface InquiryFormValues {
  category: InquiryCategoryId;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  role: string;
  websiteUrl: string;
  message: string;
  // Student & parent (adult/guardian only — no child PII)
  gradeGroup: string;
  techArea: string;
  learningPreference: string;
  // School
  discussionMethod: string;
  programInterest: string;
  // Employer
  hiringSummary: string;
  // Product / Innovation
  productCategory: string;
  // Career
  careerDomain: string;
  experienceSummary: string;
}

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormValues, string>>;

export const FIELD_LIMITS = {
  fullName: 120,
  email: 160,
  phone: 32,
  organization: 140,
  role: 100,
  websiteUrl: 300,
  message: 2000,
  shortText: 160,
  experienceSummary: 1000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateInquiryForm(values: InquiryFormValues): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};

  const name = values.fullName.trim();
  if (!name) {
    errors.fullName = 'Please enter your full name.';
  } else if (name.length > FIELD_LIMITS.fullName) {
    errors.fullName = `Full name must be under ${FIELD_LIMITS.fullName} characters.`;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter an email address.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > FIELD_LIMITS.email) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim().length > FIELD_LIMITS.phone) {
    errors.phone = `Phone number must be under ${FIELD_LIMITS.phone} characters.`;
  }

  if (values.category === 'school' && !values.organization.trim()) {
    errors.organization = 'Please enter your school or institution name.';
  } else if (values.organization.trim().length > FIELD_LIMITS.organization) {
    errors.organization = `Organization name must be under ${FIELD_LIMITS.organization} characters.`;
  }

  if (values.category === 'employment' && values.role.trim().length > FIELD_LIMITS.role) {
    errors.role = `Role must be under ${FIELD_LIMITS.role} characters.`;
  }

  if (!isValidOptionalUrl(values.websiteUrl)) {
    errors.websiteUrl = 'Please enter a valid link starting with https:// or http://';
  }

  if (values.category === 'careers' && !values.careerDomain.trim()) {
    errors.careerDomain = 'Please select or enter your professional domain.';
  }

  if (values.experienceSummary.trim().length > FIELD_LIMITS.experienceSummary) {
    errors.experienceSummary = `Summary must be under ${FIELD_LIMITS.experienceSummary} characters.`;
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = 'Please include a brief message describing your inquiry.';
  } else if (message.length < 10) {
    errors.message = 'Please share at least 10 characters so your inquiry is clear.';
  } else if (message.length > FIELD_LIMITS.message) {
    errors.message = `Message must be under ${FIELD_LIMITS.message} characters.`;
  }

  return errors;
}

export function formatInquiryDraft(values: InquiryFormValues, categoryLabel: string): string {
  const lines = [
    `Swarnim Inotecs Inquiry Draft`,
    `Category: ${categoryLabel}`,
    `Full Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
  ];

  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
  if (values.organization.trim()) lines.push(`Organization: ${values.organization.trim()}`);
  if (values.role.trim()) lines.push(`Role: ${values.role.trim()}`);
  if (values.websiteUrl.trim()) lines.push(`Website / Portfolio: ${values.websiteUrl.trim()}`);

  if (values.category === 'academy') {
    if (values.gradeGroup) lines.push(`Grade Group: ${values.gradeGroup}`);
    if (values.techArea) lines.push(`Interested Area: ${values.techArea}`);
    if (values.learningPreference) lines.push(`Learning Preference: ${values.learningPreference}`);
  }
  if (values.category === 'school') {
    if (values.gradeGroup) lines.push(`Grade Groups: ${values.gradeGroup}`);
    if (values.programInterest) lines.push(`Program Inquiry: ${values.programInterest}`);
    if (values.discussionMethod) lines.push(`Preferred Discussion: ${values.discussionMethod}`);
  }
  if (values.category === 'employment' && values.hiringSummary.trim()) {
    lines.push(`Hiring / Inquiry Overview: ${values.hiringSummary.trim()}`);
  }
  if (values.category === 'product' && values.productCategory.trim()) {
    lines.push(`Product Category: ${values.productCategory.trim()}`);
  }
  if (values.category === 'careers') {
    if (values.careerDomain.trim()) lines.push(`Professional Domain: ${values.careerDomain.trim()}`);
    if (values.experienceSummary.trim()) lines.push(`Experience Summary: ${values.experienceSummary.trim()}`);
  }

  lines.push('', 'Message:', values.message.trim());
  return lines.join('\n');
}

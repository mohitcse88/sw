import { useEffect } from 'react';
import {
  BusinessContactPathways,
  CollaborationJourney,
  ContactCTA,
  ContactFAQ,
  ContactHero,
  ContactInformation,
  InquiryCategorySelector,
  PartnershipShowcase,
  SmartInquiryForm,
} from '@/src/components/contact';
import {
  resolveInquiryCategory,
  type InquiryCategoryId,
} from '@/src/constants/contact';
import { getRouteDefinition } from '@/src/constants/routes';
import { useAppRouter } from '@/src/context/RouterContext';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Contact() {
  const route = getRouteDefinition('/contact')!;
  const { queryParams, location, navigate } = useAppRouter();

  const rawInquiry = queryParams.get('inquiry');
  const selectedCategory = resolveInquiryCategory(rawInquiry);
  const careerDomain = queryParams.get('domain') ?? '';

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  // When arriving from another page with an explicit ?inquiry= param, scroll smoothly to the form
  useEffect(() => {
    if (rawInquiry && !location.hash) {
      const timer = window.setTimeout(() => {
        document.getElementById('select-purpose')?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [rawInquiry, location.hash]);

  const handleSelectCategory = (category: InquiryCategoryId) => {
    const params = new URLSearchParams(queryParams);
    params.set('inquiry', category);
    if (category !== 'careers') {
      params.delete('domain');
    }
    navigate(`/contact?${params.toString()}`, { replace: true });
  };

  return (
    <div className="bg-[#05080F]">
      <ContactHero />
      <InquiryCategorySelector
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
      <SmartInquiryForm
        selectedCategory={selectedCategory}
        initialCareerDomain={careerDomain}
        onCategoryChange={handleSelectCategory}
      />
      <BusinessContactPathways onSelectCategory={handleSelectCategory} />
      <PartnershipShowcase onSelectPartnership={handleSelectCategory} />
      <CollaborationJourney />
      <ContactInformation />
      <ContactFAQ />
      <ContactCTA />
    </div>
  );
}

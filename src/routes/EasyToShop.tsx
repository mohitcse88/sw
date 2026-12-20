import { useState } from 'react';
import {
  CustomerExperienceSection,
  EasyToShopHero,
  EcosystemConnection,
  InnovationShowcase,
  MarketplaceCTA,
  MarketplaceFAQ,
  MarketplaceIntroduction,
  ProductCategorySelector,
  ProductReviewPrinciples,
  ProductViewer,
  PrototypeToProductJourney,
  StudentCreatorSection,
  TechnologyCompanySection,
  WhyEasyToShopExists,
} from '@/src/components/easytoshop';
import type { ProductCategoryId } from '@/src/constants/easytoshop';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function EasyToShop() {
  const route = getRouteDefinition('/easytoshop')!;
  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  const [showcaseCategory, setShowcaseCategory] = useState<ProductCategoryId | 'all'>('all');

  return (
    <div className="bg-[var(--color-bg-deep-space)]">
      {/* Section 1: Cinematic Marketplace Hero */}
      <EasyToShopHero />

      {/* Section 2: What Is EasyToShop? */}
      <MarketplaceIntroduction />

      {/* Section 3: Why EasyToShop Exists */}
      <WhyEasyToShopExists />

      {/* Section 4: Technology Product Categories */}
      <ProductCategorySelector onSelectForShowcase={setShowcaseCategory} />

      {/* Section 5: Original Product Showcase */}
      <InnovationShowcase
        selectedCategory={showcaseCategory}
        onCategoryChange={setShowcaseCategory}
      />

      {/* Section 6: Interactive Product Inspection */}
      <ProductViewer />

      {/* Section 7: From Prototype to Product (8 Stages) */}
      <PrototypeToProductJourney />

      {/* Section 8: For Student Creators */}
      <StudentCreatorSection />

      {/* Section 9: For Technology Companies */}
      <TechnologyCompanySection />

      {/* Section 10: For Customers */}
      <CustomerExperienceSection />

      {/* Section 11: Product Quality & Responsible Innovation */}
      <ProductReviewPrinciples />

      {/* Section 12: Connection with Swarnim Inotecs */}
      <EcosystemConnection />

      {/* Section 13: Frequently Asked Questions */}
      <MarketplaceFAQ />

      {/* Section 14: Cinematic Closing CTA */}
      <MarketplaceCTA />
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { BrandLockup, Container, Divider } from '@/src/components/ui';
import { CONTACT_CONFIG } from '@/src/constants/contact';
import {
  FOOTER_BRAND_COPY,
  FOOTER_BUSINESS_LINKS,
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_OPPORTUNITY_LINKS,
} from '@/src/constants/navigation';
import { useAppRouter } from '@/src/context/RouterContext';

interface FooterColumnProps {
  heading: string;
  links: Array<{ label: string; to: string }>;
  onNavigate: (to: string) => void;
}

function FooterColumn({ heading, links, onNavigate }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.06em] text-[var(--color-text-primary)]">
        {heading}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.to}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.to);
              }}
              className="inline-flex min-h-[28px] items-center text-sm text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-accent-cyan)]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Global multi-column corporate footer rendered consistently across every route.
 * Contains zero fabricated email addresses, phone numbers, addresses, or social profiles.
 */
export function Footer() {
  const { navigate } = useAppRouter();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[#070B12]">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-4 pr-0 lg:pr-8">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center"
              aria-label="Swarnim Inotecs Home"
            >
              <BrandLockup size="md" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {FOOTER_BRAND_COPY}
            </p>
            <div className="mt-6 h-px w-12 bg-[var(--color-accent-gold)]/70" aria-hidden="true" />
          </div>

          {/* Column 2 — Company */}
          <div className="lg:col-span-2">
            <FooterColumn
              heading="Company"
              links={FOOTER_COMPANY_LINKS}
              onNavigate={navigate}
            />
          </div>

          {/* Column 3 — Our Businesses */}
          <div className="lg:col-span-2">
            <FooterColumn
              heading="Our Businesses"
              links={FOOTER_BUSINESS_LINKS}
              onNavigate={navigate}
            />
          </div>

          {/* Column 4 — Opportunities */}
          <div className="lg:col-span-2">
            <FooterColumn
              heading="Opportunities"
              links={FOOTER_OPPORTUNITY_LINKS}
              onNavigate={navigate}
            />
          </div>

          {/* Column 5 — Connect */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-[var(--color-text-primary)]">
              Connect
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {CONTACT_CONFIG.availabilityNotice}
            </p>

            {CONTACT_CONFIG.hasVerifiedChannels && CONTACT_CONFIG.socials.length > 0 && (
              <ul className="mt-4 space-y-2">
                {CONTACT_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-cyan)]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="group mt-5 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[var(--color-accent-cyan)] transition-colors hover:text-[var(--color-accent-cyan-hover)]"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <Divider className="my-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--color-text-muted)]">
          <p>© {currentYear} Swarnim Inotecs. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.to);
                }}
                className="transition-colors hover:text-[var(--color-accent-cyan)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/design-system"
              onClick={(e) => {
                e.preventDefault();
                navigate('/design-system');
              }}
              className="transition-colors hover:text-[var(--color-accent-gold)]"
            >
              Design System
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

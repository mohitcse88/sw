import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { CONTACT_CONFIG } from '@/src/constants/contact';

export function ContactInformation() {
  const hasAnyDetail =
    Boolean(CONTACT_CONFIG.email) ||
    Boolean(CONTACT_CONFIG.phone) ||
    Boolean(CONTACT_CONFIG.address) ||
    CONTACT_CONFIG.locations.length > 0 ||
    CONTACT_CONFIG.socials.length > 0;

  return (
    <section
      aria-labelledby="contact-info-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#050912] py-16 sm:py-20"
    >
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#080E1A] p-7 sm:p-10">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Corporate Contact Details
            </p>
            <h2
              id="contact-info-heading"
              className="mt-3 font-display text-2xl font-semibold text-[var(--color-text-primary)]"
            >
              Verified communication channels.
            </h2>

            {hasAnyDetail ? (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {CONTACT_CONFIG.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">Email</p>
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="mt-1 block text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-cyan)]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </div>
                  </div>
                )}

                {CONTACT_CONFIG.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">Phone</p>
                      <a
                        href={`tel:${CONTACT_CONFIG.phone}`}
                        className="mt-1 block text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-cyan)]"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    </div>
                  </div>
                )}

                {CONTACT_CONFIG.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">
                        Registered Office
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-text-primary)]">
                        {CONTACT_CONFIG.address}
                      </p>
                    </div>
                  </div>
                )}

                {CONTACT_CONFIG.socials.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[var(--color-text-muted)]">
                        Official Social Links
                      </p>
                      <ul className="mt-1 space-y-1">
                        {CONTACT_CONFIG.socials.map((social) => (
                          <li key={social.href}>
                            <a
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent-cyan)]"
                            >
                              {social.label}
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {CONTACT_CONFIG.availabilityNotice} No placeholder phone numbers, office
                  addresses, maps, or unverified social accounts are displayed.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

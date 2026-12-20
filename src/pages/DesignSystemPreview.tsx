import { ArrowRight, Compass, Layers, LayoutGrid, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { SceneHost } from '@/src/components/three/SceneHost';
import { ColorSwatch } from '@/src/components/shared/ColorSwatch';
import { MotionPlayground } from '@/src/components/shared/MotionPlayground';
import {
  BackgroundLight,
  BrandEmblem,
  BrandLockup,
  BusinessVerticalCard,
  Button,
  CardSkeleton,
  Container,
  CorporateInfoCard,
  Divider,
  Grid,
  ImageContentCard,
  ImageOverlay,
  Modal,
  ProjectShowcaseCard,
  SectionHeading,
  SegmentedControl,
  TechnologyCard,
  ToggleSwitch,
} from '@/src/components/ui';
import {
  ARCHITECTURE_FOLDERS,
  BRAND_IDENTITY,
  BUSINESS_VERTICALS,
  GENERATED_ASSETS,
  VISUAL_ASSET_DIRECTIONS,
} from '@/src/constants/brand';
import { APP_ROUTES } from '@/src/constants/routes';
import { COLOR_TOKENS, SPACING_TOKENS } from '@/src/constants/tokens';
import { TYPOGRAPHY_SPECS } from '@/src/constants/tokens';
import type { ColorTokenGroup, RoutePath } from '@/src/types/brand';

interface DesignSystemPreviewProps {
  gridOverlayVisible: boolean;
  onToggleGridOverlay: (visible: boolean) => void;
  onNavigate: (path: RoutePath) => void;
  onOpenRouteMap: () => void;
}

const COLOR_FILTER_OPTIONS = [
  { value: 'all', label: 'All Tokens' },
  { value: 'backgrounds', label: 'Backgrounds' },
  { value: 'accents', label: 'Accents' },
  { value: 'typography', label: 'Typography' },
  { value: 'surfaces', label: 'Surfaces' },
] as const;

type ColorFilter = (typeof COLOR_FILTER_OPTIONS)[number]['value'];

export function DesignSystemPreview({
  gridOverlayVisible,
  onToggleGridOverlay,
  onNavigate,
  onOpenRouteMap,
}: DesignSystemPreviewProps) {
  const [colorFilter, setColorFilter] = useState<ColorFilter>('all');
  const [sampleLoading, setSampleLoading] = useState(false);
  const [showSkeletons, setShowSkeletons] = useState(false);
  const [specModalOpen, setSpecModalOpen] = useState(false);
  const [overlayMode, setOverlayMode] = useState<'cinematic-bottom' | 'cinematic-left' | 'amber-horizon'>(
    'cinematic-bottom'
  );

  const filteredColors =
    colorFilter === 'all'
      ? COLOR_TOKENS
      : COLOR_TOKENS.filter((token) => token.group === (colorFilter as ColorTokenGroup));

  const triggerSampleLoading = () => {
    setSampleLoading(true);
    setTimeout(() => setSampleLoading(false), 1600);
  };

  return (
    <div className="relative overflow-x-clip">
      {/* Opening Internal Design System Header */}
      <section className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28">
        <BackgroundLight tone="cyan" position="top-right" />
        <BackgroundLight tone="navy" position="top-left" />

        <Container className="relative">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="type-label font-medium text-[var(--color-accent-gold)]">
                Internal Preview · Phase 1 Foundation
              </p>
              <h1 className="mt-4 type-hero font-semibold text-[var(--color-text-primary)]">
                Swarnim Inotecs Design System
              </h1>
              <p className="mt-6 max-w-[64ch] type-body text-[var(--color-text-secondary)]">
                Foundational brand identity, global CSS design tokens, fluid typography scale, reusable interface components, and scalable frontend architecture prepared for upcoming phases.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => {
                    document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore Components
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={onOpenRouteMap}
                >
                  View Route Architecture
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full max-w-sm rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6">
                <p className="type-label font-medium text-[var(--color-text-muted)]">
                  Phase 1 Scope
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Primary Font</dt>
                    <dd className="font-medium text-[var(--color-text-primary)]">Manrope</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Spec Monospace</dt>
                    <dd className="font-mono text-xs text-[var(--color-text-primary)]">IBM Plex Mono</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-2.5">
                    <dt className="text-[var(--color-text-secondary)]">Grid Baseline</dt>
                    <dd className="font-mono text-xs text-[var(--color-text-primary)] tabular-nums">12-col · 1360px</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--color-text-secondary)]">Planned Routes</dt>
                    <dd className="font-mono text-xs text-[var(--color-accent-cyan)] tabular-nums">{APP_ROUTES.length} routes</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 01. Brand Identity */}
      <section
        id="identity"
        className="scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-24"
      >
        <Container>
          <Reveal>
            <SectionHeading
              kicker="01 · Brand Identity"
              title="Restrained engineering presence"
              description="Original geometric emblem, refined metallic gold wordmark accent, and clear positioning across education, recruitment, and original product innovation."
              accent="gold"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Primary Lockup Showcase */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-8 md:p-12">
              <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                <span>Primary Lockup</span>
                <span>Deep Space Surface</span>
              </div>
              <div className="my-12 flex items-center justify-center">
                <BrandLockup size="lg" showSubline />
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                The octagonal emblem frames interlocking orbital vectors converging on a cyan precision node—communicating connected engineering disciplines without cliché lightning bolts or globe icons.
              </p>
            </div>

            {/* Lockup Variants */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <div className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-8">
                <p className="text-xs text-[var(--color-text-muted)]">Monochrome Inverse</p>
                <div className="my-6 flex items-center justify-center text-[var(--color-text-primary)]">
                  <BrandLockup size="md" monochrome />
                </div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Used for embossed documentation, favicons, and low-contrast technical headers.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-8">
                <p className="text-xs text-[var(--color-text-muted)]">Symbol Scale Calibration</p>
                <div className="my-6 flex items-end justify-around gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <BrandEmblem size={48} />
                    <span className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">48px</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <BrandEmblem size={36} />
                    <span className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">36px</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <BrandEmblem size={24} />
                    <span className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">24px</span>
                  </div>
                </div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Maintains sharp line fidelity across desktop headers, app icons, and print marks.
                </p>
              </div>
            </div>
          </div>

          <Divider variant="gold" className="my-14" />

          {/* Parent Positioning & Business Verticals */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 pr-0 lg:pr-6">
              <h3 className="type-subheading font-medium text-[var(--color-text-primary)]">
                Connected ecosystem architecture
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {BRAND_IDENTITY.visionStatement}
              </p>
              <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
                Voice attributes: {BRAND_IDENTITY.personalityAttributes.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BUSINESS_VERTICALS.map((vertical) => (
                <BusinessVerticalCard
                  key={vertical.id}
                  name={vertical.name}
                  domain={vertical.domain}
                  description={vertical.description}
                  audience={vertical.audience}
                  model={vertical.model}
                  accent={vertical.accent}
                  onOpen={() => onNavigate(vertical.route)}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 02. Color System */}
      <section
        id="palette"
        className="scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-24"
      >
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                kicker="02 · Color System"
                title="Calibrated dark spectrum"
                description="All colors are defined as reusable CSS custom properties. Click any swatch to copy its value directly to your clipboard."
                accent="cyan"
              />
            </Reveal>

            <SegmentedControl
              ariaLabel="Filter color tokens"
              options={COLOR_FILTER_OPTIONS}
              value={colorFilter}
              onChange={setColorFilter}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredColors.map((token) => (
              <ColorSwatch key={token.variable} token={token} />
            ))}
          </div>

          <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-[var(--color-accent-cyan)]">Electric Cyan</p>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Reserved for technology highlights, interactive states, primary CTAs, and accessible focus rings.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-accent-gold)]">Metallic Gold</p>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Applied sparingly to signal corporate heritage, leadership headings, and fine structural dividers.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-accent-amber)]">Aerospace Amber</p>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Paired with warm dusk photography for aspirational scientific and planetary exploration moments.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03. Typography System */}
      <section
        id="typography"
        className="scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-24"
      >
        <Container>
          <Reveal>
            <SectionHeading
              kicker="03 · Typography System"
              title="Fluid typographic hierarchy"
              description="Manrope provides clean geometric neutrality across headlines and body prose, adapting smoothly via CSS clamp() without oversized shouting or tight clipping."
              accent="cyan"
            />
          </Reveal>

          <div className="mt-14 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            {TYPOGRAPHY_SPECS.map((spec) => (
              <div
                key={spec.id}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-3 space-y-1.5">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {spec.role}
                  </p>
                  <p className="font-mono text-xs text-[var(--color-accent-cyan)] tabular-nums">
                    {spec.rangeLabel} · LH {spec.lineHeight}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">{spec.weightLabel}</p>
                </div>
                <div className="lg:col-span-9 overflow-hidden">
                  <p
                    className={`${spec.className} ${
                      spec.id === 'hero' || spec.id === 'page' || spec.id === 'card-title'
                        ? 'font-semibold'
                        : spec.id === 'body'
                          ? 'font-normal max-w-[66ch] text-[var(--color-text-secondary)]'
                          : spec.id === 'label'
                            ? 'font-medium text-[var(--color-text-muted)] tabular-nums'
                            : 'font-medium text-[var(--color-text-primary)]'
                    }`}
                  >
                    {spec.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 04. Reusable UI Components & Interactions */}
      <section
        id="components"
        className="scroll-mt-[var(--header-height)] relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-24"
      >
        <BackgroundLight tone="gold" position="bottom-right" />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              kicker="04 · Component Library"
              title="Buttons, cards, and media treatments"
              description="Unified interactive primitives built with subtle transitions, crisp hairline borders, measured scrims, and complete keyboard focus clarity."
              accent="cyan"
            />
          </Reveal>

          {/* Buttons & Interactive States */}
          <div className="mt-14 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6 md:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--color-border-hairline)] pb-6">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                  Button Variants & States
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Primary, secondary outlined, minimal text, and icon buttons across all interactive states.
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                loading={sampleLoading}
                onClick={triggerSampleLoading}
              >
                {sampleLoading ? 'Testing Loading' : 'Simulate Loading'}
              </Button>
            </div>

            <div className="mt-8 space-y-8">
              {/* Row 1: Primary Variants */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                <p className="lg:col-span-2 text-xs font-medium text-[var(--color-text-muted)]">
                  Variants
                </p>
                <div className="lg:col-span-10 flex flex-wrap items-center gap-4">
                  <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Primary Action
                  </Button>
                  <Button variant="secondary">Secondary Outlined</Button>
                  <Button variant="minimal" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Minimal Text Action
                  </Button>
                  <Button variant="icon" aria-label="Configure parameters">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                  <Button variant="icon" aria-label="Explore architecture">
                    <Compass className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Divider />

              {/* Row 2: Explicit States Matrix */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                <p className="lg:col-span-2 text-xs font-medium text-[var(--color-text-muted)]">
                  State Matrix
                </p>
                <div className="lg:col-span-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="primary" size="sm" className="w-full">
                      Default
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Resting</span>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="primary" size="sm" forceState="hover" className="w-full">
                      Hover
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Pointer over</span>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="primary" size="sm" forceState="focus" className="w-full">
                      Focus
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Keyboard ring</span>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="primary" size="sm" forceState="active" className="w-full">
                      Pressed
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Active scale</span>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="secondary" size="sm" disabled className="w-full">
                      Disabled
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Inactive</span>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    <Button variant="secondary" size="sm" loading className="w-full">
                      Loading
                    </Button>
                    <span className="text-[11px] text-[var(--color-text-muted)]">Pending async</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Showcase */}
          <div className="mt-12 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="type-subheading font-medium text-[var(--color-text-primary)]">
                Card Primitives & Hover Behavior
              </h3>
              <ToggleSwitch
                checked={showSkeletons}
                onChange={setShowSkeletons}
                label="Preview Loading Skeletons"
              />
            </div>

            {showSkeletons ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 flex">
                    <CorporateInfoCard
                      kicker="Corporate Information Card"
                      title="Applied Engineering Philosophy"
                      description="Bridges structured technical learning with real fabrication, software architecture, and practical systems thinking."
                      meta="Parent Company · Single-elevation hairline card"
                      className="w-full"
                    />
                  </div>
                  <div className="lg:col-span-4 flex">
                    <TechnologyCard
                      discipline="Technology Card"
                      title="Industrial Robotic Systems"
                      description="Precision mechanical housing paired with clean editorial framing and subtle image zoom on pointer hover."
                      imageSrc={GENERATED_ASSETS.roboticsArm}
                      imageAlt="Industrial robotic arm inside a dark engineering chamber"
                      specLine="Aspect 4:3 · Hairline border · Hover scale 1.035"
                      className="w-full"
                    />
                  </div>
                  <div className="lg:col-span-4 flex">
                    <TechnologyCard
                      discipline="Technology Card"
                      title="Embedded Hardware Design"
                      description="High-contrast macro imagery reinforces scientific rigor across electronics and systems curricula."
                      imageSrc={GENERATED_ASSETS.circuitMacro}
                      imageAlt="Macro photograph of navy PCB circuit board with metallic gold traces"
                      specLine="Aspect 4:3 · Measured vignette scrim"
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Project Showcase Card */}
                <ProjectShowcaseCard
                  domain="Project Showcase Card"
                  title="Autonomous Robotics & Research Laboratory Direction"
                  summary="Asymmetric horizontal card layout intended for upcoming /projects and /innovation showcases. Keeps imagery balanced beside concise technical narrative without decorative pill clutter or fabricated metrics."
                  imageSrc={GENERATED_ASSETS.astronautLab}
                  imageAlt="Young Indian aerospace engineer inspecting an articulated robotic arm in a futuristic laboratory"
                  actionLabel="Open Accessible Modal"
                  onAction={() => setSpecModalOpen(true)}
                />
              </>
            )}
          </div>

          {/* Image Overlay Treatments */}
          <div className="mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
              <div>
                <h3 className="type-subheading font-medium text-[var(--color-text-primary)]">
                  Image Overlay Treatments
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Measured contrast scrims guarantee legibility over dark cinematic photography.
                </p>
              </div>
              <SegmentedControl
                ariaLabel="Select scrim overlay treatment"
                value={overlayMode}
                onChange={setOverlayMode}
                options={[
                  { value: 'cinematic-bottom', label: 'Bottom Scrim' },
                  { value: 'cinematic-left', label: 'Left Scrim' },
                  { value: 'amber-horizon', label: 'Amber Horizon' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ParallaxFrame offsetPx={16} className="overflow-hidden rounded-[var(--radius-md)]">
                  <ImageContentCard
                    kicker={
                      overlayMode === 'amber-horizon'
                        ? 'Future Inspiration · Aspirational Vision'
                        : 'Cinematic Overlay Sample'
                    }
                    title="Planetary Robotics & Human Exploration"
                    caption="Space exploration imagery reflects Swarnim Inotecs' long-horizon scientific inspiration rather than existing aerospace operations."
                    imageSrc={GENERATED_ASSETS.marsHorizon}
                    imageAlt="Astronaut silhouette and autonomous robotic assistant overlooking a Martian canyon at twilight"
                    treatment={overlayMode}
                    aspectRatio="16/9"
                  />
                </ParallaxFrame>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                {VISUAL_ASSET_DIRECTIONS.slice(0, 2).map((asset) => (
                  <div
                    key={asset.id}
                    className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-4"
                  >
                    <ImageOverlay
                      src={asset.src}
                      alt={asset.alt}
                      aspectRatio="16/9"
                      treatment="subtle-vignette"
                    />
                    <div>
                      <p className="text-xs font-medium text-[var(--color-accent-cyan)]">
                        {asset.category} · {asset.aspectRatio}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
                        {asset.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Motion Calibration Playground */}
          <div className="mt-16">
            <MotionPlayground />
          </div>
        </Container>
      </section>

      {/* 05. Layout, Spacing, 3D Architecture & Future Routes */}
      <section
        id="architecture"
        className="scroll-mt-[var(--header-height)] bg-[var(--color-bg-dark-navy)] py-20 md:py-24"
      >
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                kicker="05 · Architecture & Grid"
                title="Built to scale across all 16 phases"
                description="Consistent 8px spacing scale, responsive 12-column desktop layout, typed 3D scene mount host, and modular routing prepared for every planned Swarnim Inotecs page."
                accent="amber"
              />
            </Reveal>

            <ToggleSwitch
              checked={gridOverlayVisible}
              onChange={onToggleGridOverlay}
              label="Show 12-Column Guide"
              description="Overlays global layout columns"
            />
          </div>

          {/* Responsive Layout Sample */}
          <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-text-primary)]">
                <LayoutGrid className="h-4 w-4 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                <span>Responsive 12-Column Grid Sample</span>
              </div>
              <span className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">
                max-width: 1360px · gap: 24px
              </span>
            </div>

            <Grid>
              <div className="md:col-span-6 lg:col-span-8 rounded-[var(--radius-sm)] border border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)] p-5">
                <p className="font-mono text-xs text-[var(--color-accent-cyan)]">8 / 12 Desktop · 6 / 6 Tablet · Full Mobile</p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Primary editorial or visual anchor column.</p>
              </div>
              <div className="md:col-span-6 lg:col-span-4 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] p-5">
                <p className="font-mono text-xs text-[var(--color-text-primary)]">4 / 12 Desktop</p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Supporting detail column.</p>
              </div>
              <div className="md:col-span-3 lg:col-span-4 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">4 / 12</p>
              </div>
              <div className="md:col-span-3 lg:col-span-4 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">4 / 12</p>
              </div>
              <div className="md:col-span-6 lg:col-span-4 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">4 / 12</p>
              </div>
            </Grid>
          </div>

          {/* 8px Spacing Scale & SceneHost */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-6 md:p-8">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                8px Spacing Scale
              </h3>
              <div className="mt-6 space-y-3.5">
                {SPACING_TOKENS.map((space) => (
                  <div
                    key={space.cssVar}
                    className="grid grid-cols-12 items-center gap-3 text-xs"
                  >
                    <span className="col-span-2 font-mono text-[var(--color-accent-cyan)] tabular-nums">
                      {space.token}
                    </span>
                    <div className="col-span-4">
                      <div
                        className="h-2.5 rounded-[2px] bg-[var(--color-accent-cyan)]/75"
                        style={{ width: `${Math.min(100, (space.px / 96) * 100)}%` }}
                      />
                    </div>
                    <span className="col-span-6 text-[var(--color-text-muted)] truncate">
                      {space.usage}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <SceneHost
                sceneId="orbital-core-future"
                ariaLabel="Reserved future Three.js scene mount"
                quality="balanced"
                className="flex-1"
              />
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-text-primary)]">
                  <Sparkles className="h-4 w-4 text-[var(--color-accent-gold)]" aria-hidden="true" />
                  <span>Future Integrations Ready</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  Structured for seamless extension with Three.js, React Three Fiber, GSAP ScrollTrigger, and page-level cinematic compositions without rewriting global tokens.
                </p>
              </div>
            </div>
          </div>

          {/* Modular Folder Structure & Route Table */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-6 md:p-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-text-primary)] mb-5">
                <Layers className="h-4 w-4 text-[var(--color-accent-gold)]" aria-hidden="true" />
                <span>Project Architecture</span>
              </div>
              <ul className="divide-y divide-[var(--color-border-hairline)]">
                {ARCHITECTURE_FOLDERS.map((folder) => (
                  <li key={folder.path} className="py-3">
                    <p className="font-mono text-xs text-[var(--color-accent-cyan)]">{folder.path}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {folder.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Registered Future Website Routes
                </h3>
                <span className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">
                  {APP_ROUTES.length} routes
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border-subtle)] text-[var(--color-text-muted)]">
                      <th className="py-2.5 pr-4 font-medium">Route</th>
                      <th className="py-2.5 pr-4 font-medium">Page</th>
                      <th className="py-2.5 pr-4 font-medium">Target</th>
                      <th className="py-2.5 text-right font-medium">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border-hairline)]">
                    {APP_ROUTES.map((route) => (
                      <tr key={route.path} className="hover:bg-[var(--color-surface-elevated)]/60">
                        <td className="py-3 pr-4 font-mono text-[var(--color-accent-cyan)] whitespace-nowrap">
                          {route.path}
                        </td>
                        <td className="py-3 pr-4 text-[var(--color-text-primary)] whitespace-nowrap">
                          {route.label}
                        </td>
                        <td className="py-3 pr-4 text-[var(--color-text-muted)] whitespace-nowrap tabular-nums">
                          {route.plannedPhase}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onNavigate(route.path)}
                            className="font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent-cyan)] cursor-pointer whitespace-nowrap"
                          >
                            {route.path === '/' ? 'Active' : 'Preview Shell'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Accessible Modal Foundation Demo */}
      <Modal
        open={specModalOpen}
        onClose={() => setSpecModalOpen(false)}
        title="Accessible Modal Foundation"
        description="Keyboard-friendly dialog container supporting Escape dismissal, backdrop click, scroll locking, and focus clarity."
      >
        <div className="space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          <p>
            This modal component serves as the reusable overlay primitive across upcoming Swarnim Inotecs phases—including project detail views, school program brochures, and contact inquiries.
          </p>
          <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-4 font-mono text-xs text-[var(--color-accent-cyan)]">
            role="dialog" · aria-modal="true" · Escape to dismiss
          </div>
          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" onClick={() => setSpecModalOpen(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

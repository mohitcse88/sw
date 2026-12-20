import {
  AerospaceExploration,
  AIVisualization,
  AutomationSection,
  DroneTechnologySection,
  EcosystemConnections,
  EmbeddedSystemsSection,
  EngineeringDevelopmentJourney,
  InnovationCTA,
  InnovationHero,
  InnovationPhilosophy,
  InnovationProjectGallery,
  IoTNetworkVisualization,
  RoboticsShowcase,
  SoftwareEngineeringSection,
  SoftwareHardwareIntegration,
  TechnologyDomainExplorer,
} from '@/src/components/innovation';
import { TechnologyStudio } from '@/src/components/studio';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Innovation() {
  const route = getRouteDefinition('/innovation')!;
  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  return (
    <div className="bg-[var(--color-bg-deep-space)]">
      {/* Section 1: Hero */}
      <InnovationHero />

      {/* Section 2: Philosophy */}
      <InnovationPhilosophy />

      {/* Section 3: Software & Hardware Integration */}
      <SoftwareHardwareIntegration />

      {/* Phase 11: Real-Time Interactive 3D Technology Studio */}
      <TechnologyStudio />

      {/* Section 4: Interactive 8-Domain Explorer */}
      <TechnologyDomainExplorer />

      {/* Section 5: Software Engineering */}
      <SoftwareEngineeringSection />

      {/* Section 6: Artificial Intelligence */}
      <AIVisualization />

      {/* Section 7: Robotics Engineering */}
      <RoboticsShowcase />

      {/* Section 8: Electronics & Embedded Systems */}
      <EmbeddedSystemsSection />

      {/* Section 9: Drone Engineering */}
      <DroneTechnologySection />

      {/* Section 10: Internet of Things */}
      <IoTNetworkVisualization />

      {/* Section 11: Intelligent Automation */}
      <AutomationSection />

      {/* Section 12: Aerospace & Emerging Technology */}
      <AerospaceExploration />

      {/* Section 13: Engineering Development Process */}
      <EngineeringDevelopmentJourney />

      {/* Section 14: Innovation Projects */}
      <InnovationProjectGallery />

      {/* Section 15: Ecosystem Connections */}
      <EcosystemConnections />

      {/* Section 16: Final Cinematic CTA */}
      <InnovationCTA />
    </div>
  );
}

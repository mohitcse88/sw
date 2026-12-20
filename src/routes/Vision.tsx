import { useState } from 'react';
import {
  CinematicLaunchExperience,
  EcosystemFuture,
  FutureAmbitions,
  FutureRoadmap,
  HumanMachineCollaboration,
  MarsExploration,
  MissionStatement,
  OrbitalExperience,
  ResponsibleInnovation,
  VisionCTA,
  VisionHero,
  VisionStatement,
} from '@/src/components/vision';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function Vision() {
  const route = getRouteDefinition('/vision')!;
  const prefersReduced = useReducedMotionPref();
  const [replayTrigger, setReplayTrigger] = useState(0);

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  const handleReplayLaunch = () => {
    setReplayTrigger((count) => count + 1);
    document.getElementById('launch-experience')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="bg-[#05080F]">
      <VisionHero />
      <MissionStatement />
      <VisionStatement />
      <FutureAmbitions />
      <FutureRoadmap />
      <CinematicLaunchExperience replayTrigger={replayTrigger} />
      <OrbitalExperience onReplayLaunch={handleReplayLaunch} />
      <HumanMachineCollaboration />
      <MarsExploration />
      <EcosystemFuture />
      <ResponsibleInnovation />
      <VisionCTA />
    </div>
  );
}

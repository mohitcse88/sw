import type { RoutePath } from '@/src/types/brand';
import type { StudioModelId } from '@/src/types/studio';

export type ProjectCategory =
  | 'All Projects'
  | 'Software Development'
  | 'AI & Machine Learning'
  | 'Robotics'
  | 'Electronics'
  | 'IoT'
  | 'Drones'
  | 'Automation'
  | 'Engineering Concepts';

export type ProjectStatus =
  | 'Illustrative Concept'
  | 'In Development'
  | 'Prototype'
  | 'Demonstrated Project'
  | 'Reviewed Product Concept';

export type ProjectDomainTrack = 'software' | 'hardware' | 'hybrid';

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectStoryStage {
  phase: string;
  title: string;
  description: string;
}

export interface ProjectComponentCategory {
  name: string;
  role: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  domainTrack: ProjectDomainTrack;
  status: ProjectStatus;
  isIllustrative: boolean;
  technologies: string[];
  thumbnail: string;
  thumbnailAlt: string;
  galleryImages: ProjectGalleryImage[];
  problemOrObjective: string;
  solutionConcept: string;
  developmentStory: ProjectStoryStage[];
  componentCategories: ProjectComponentCategory[];
  learningOutcomes: string[];
  futurePossibilities: string[];
  modelId?: StudioModelId;
  relatedDomainRoute: RoutePath;
  relatedDomainLabel: string;
  relatedSlugs: string[];
  creatorInfo?: string;
  verifiedOutcomes?: string[];
}

export interface DevelopmentTimelineStage {
  step: string;
  title: string;
  summary: string;
}

export interface SoftwareHardwareTrack {
  id: 'software' | 'hardware';
  eyebrow: string;
  title: string;
  description: string;
  focusAreas: string[];
  filterCategory: Exclude<ProjectCategory, 'All Projects'>;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface PrototypePathwayStep {
  step: string;
  title: string;
  description: string;
}

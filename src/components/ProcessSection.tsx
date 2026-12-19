import React from 'react';
import type { Lang, ProcessStep } from '../types/portfolio';
import {
  ProcessSignatureBand,
  ProcessStory,
  StoryLine,
} from './StoryLineProcess';

interface ProcessSectionProps {
  steps: ProcessStep[];
  lang: Lang;
  onExploreServices?: () => void;
}

/**
 * Standalone Process Section wrapper (used on /services) rendering the
 * scroll-driven neon-lime StoryLine loop-de-loop chain + 6 custom animated SVG icons
 * ending inside the grey Omar cursive signature band.
 */
export function ProcessSection({
  steps,
  lang,
  onExploreServices,
}: ProcessSectionProps) {
  return (
    <StoryLine lang={lang}>
      <ProcessStory
        steps={steps}
        lang={lang}
        onExploreServices={onExploreServices}
      />
      <ProcessSignatureBand lang={lang} />
    </StoryLine>
  );
}

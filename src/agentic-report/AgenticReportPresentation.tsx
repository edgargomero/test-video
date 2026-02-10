import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { SCENES, TRANSITION_DURATION, TOTAL_DURATION } from "./constants/scenes-config";
import { COLORS } from "./constants/colors";
import {
  TitleScene,
  ContentsScene,
  ForewordScene,
  SectionDividerScene,
  TrendSdlcScene,
  TrendDetailScene,
  TrendMultiAgentScene,
  TrendLongRunningScene,
  TrendOversightScene,
  TrendSurfacesScene,
  TrendProductivityScene,
  TrendNonTechScene,
  TrendSecurityScene,
  PrioritiesScene,
  ClosingScene,
} from "./scenes";

export { TOTAL_DURATION };

const getTransitionPresentation = (transition: string) => {
  switch (transition) {
    case "slide-right":
      return slide({ direction: "from-right" });
    case "fade":
    default:
      return fade();
  }
};

const SCENE_COMPONENTS: Record<string, React.ReactNode> = {
  title: <TitleScene />,
  toc: <ContentsScene />,
  foreword: <ForewordScene />,
  "foundation-divider": (
    <SectionDividerScene
      headline="Foundation Trends"
      subtitle="The Tectonic Shift"
      accentColor={COLORS.foundation}
    />
  ),
  "trend1-part1": <TrendSdlcScene />,
  "trend1-part2": <TrendDetailScene />,
  "capability-divider": (
    <SectionDividerScene
      headline="Capability Trends"
      subtitle="What Agents Can Do"
      accentColor={COLORS.capability}
    />
  ),
  trend2: <TrendMultiAgentScene />,
  trend3: <TrendLongRunningScene />,
  trend4: <TrendOversightScene />,
  trend5: <TrendSurfacesScene />,
  "impact-divider": (
    <SectionDividerScene
      headline="Impact Trends"
      subtitle="What Agents May Change in 2026"
      accentColor={COLORS.impact}
    />
  ),
  trend6: <TrendProductivityScene />,
  trend7: <TrendNonTechScene />,
  trend8: <TrendSecurityScene />,
  "priorities-divider": (
    <SectionDividerScene
      headline="Priorities for the Year Ahead"
      accentColor={COLORS.priorities}
    />
  ),
  priorities: <PrioritiesScene />,
  closing: <ClosingScene />,
};

export const AgenticReportPresentation: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Narration audio from ElevenLabs */}
      <Audio src={staticFile("audio.mp3")} />

      <TransitionSeries>
        {SCENES.map((scene, index) => {
          const elements: React.ReactNode[] = [];

          // Add transition before each scene (except the first)
          if (index > 0 && scene.transition !== "none") {
            elements.push(
              <TransitionSeries.Transition
                key={`transition-${scene.id}`}
                presentation={getTransitionPresentation(scene.transition)}
                timing={linearTiming({
                  durationInFrames: TRANSITION_DURATION,
                })}
              />,
            );
          }

          elements.push(
            <TransitionSeries.Sequence
              key={scene.id}
              durationInFrames={scene.durationFrames}
            >
              {SCENE_COMPONENTS[scene.id]}
            </TransitionSeries.Sequence>,
          );

          return elements;
        })}
      </TransitionSeries>

      {/* Subtitle overlay uses absolute frame for sync */}
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};

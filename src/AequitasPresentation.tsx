import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  IntroScene,
  StatsScene,
  ServicesScene,
  ValuesScene,
  OutroScene,
} from "./scenes";

// Scene durations in frames (at 30fps)
const INTRO_DURATION = 120; // 4 seconds
const STATS_DURATION = 90; // 3 seconds
const SERVICES_DURATION = 105; // 3.5 seconds
const VALUES_DURATION = 105; // 3.5 seconds
const OUTRO_DURATION = 90; // 3 seconds

const TRANSITION_DURATION = 20; // ~0.67 seconds

export const AequitasPresentation: React.FC = () => {
  return (
    <TransitionSeries>
      {/* Scene 1: Intro with logo and tagline */}
      <TransitionSeries.Sequence durationInFrames={INTRO_DURATION}>
        <IntroScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 2: Stats */}
      <TransitionSeries.Sequence durationInFrames={STATS_DURATION}>
        <StatsScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 3: Services */}
      <TransitionSeries.Sequence durationInFrames={SERVICES_DURATION}>
        <ServicesScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 4: Values */}
      <TransitionSeries.Sequence durationInFrames={VALUES_DURATION}>
        <ValuesScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      {/* Scene 5: Outro/CTA */}
      <TransitionSeries.Sequence durationInFrames={OUTRO_DURATION}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

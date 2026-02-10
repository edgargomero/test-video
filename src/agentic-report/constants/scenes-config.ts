export interface SceneConfig {
  id: string;
  durationFrames: number;
  transition: "fade" | "slide-right" | "none";
}

// Transition overlap in frames (~0.5s at 30fps)
export const TRANSITION_DURATION = 15;

// Scene durations calculated from ElevenLabs audio timing.
// Formula: durationFrames[n] = absoluteStart[n+1] - absoluteStart[n] + TRANSITION_DURATION
// (except first scene which has no overlap compensation, and last scene which extends to end)
// Audio total: ~316s. Video total: 320s (9600 frames) with 4s logo padding.
/* eslint-disable @remotion/non-pure-animation */
export const SCENES: SceneConfig[] = [
  { id: "title", durationFrames: 266, transition: "none" },           // 0s → 8.38s
  { id: "toc", durationFrames: 290, transition: "fade" },             // 8.38s → 17.53s
  { id: "foreword", durationFrames: 861, transition: "slide-right" }, // 17.53s → 45.72s
  { id: "foundation-divider", durationFrames: 171, transition: "fade" }, // 45.72s → 50.95s
  { id: "trend1-part1", durationFrames: 837, transition: "fade" },    // 50.95s → 78.34s
  { id: "trend1-part2", durationFrames: 773, transition: "slide-right" }, // 78.34s → 103.60s
  { id: "capability-divider", durationFrames: 121, transition: "fade" }, // 103.60s → 107.13s
  { id: "trend2", durationFrames: 793, transition: "fade" },          // 107.13s → 133.05s
  { id: "trend3", durationFrames: 924, transition: "slide-right" },   // 133.05s → 163.37s
  { id: "trend4", durationFrames: 805, transition: "fade" },          // 163.37s → 189.71s
  { id: "trend5", durationFrames: 762, transition: "slide-right" },   // 189.71s → 214.61s
  { id: "impact-divider", durationFrames: 168, transition: "fade" },  // 214.61s → 219.71s
  { id: "trend6", durationFrames: 727, transition: "fade" },          // 219.71s → 243.45s
  { id: "trend7", durationFrames: 808, transition: "slide-right" },   // 243.45s → 269.88s
  { id: "trend8", durationFrames: 659, transition: "fade" },          // 269.88s → 291.33s
  { id: "priorities-divider", durationFrames: 87, transition: "fade" }, // 291.33s → 293.75s
  { id: "priorities", durationFrames: 634, transition: "fade" },      // 293.75s → 314.37s
  { id: "closing", durationFrames: 169, transition: "fade" },         // 314.37s → 320s
];
/* eslint-enable @remotion/non-pure-animation */

// Total: sum(9855) - 17*15(255) = 9600 frames = 320 seconds
export const TOTAL_DURATION = 9600;

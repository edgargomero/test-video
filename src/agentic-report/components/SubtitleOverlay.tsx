import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../constants/fonts";

export const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  return <SubtitleRenderer currentTimeMs={currentTimeMs} />;
};

// Subtitle data synced to ElevenLabs audio timing
// Fragments merged into readable 1-2 line blocks
const SUBTITLES = [
  { start: 0, end: 8380, text: "2026 Agentic Coding Trends Report.\nHow coding agents are reshaping software development." },
  { start: 8380, end: 17529, text: "This report covers eight key trends organized in three categories:\nfoundation trends, capability trends, and impact trends." },
  { start: 17529, end: 25610, text: "In 2025, coding agents moved from experimental tools\nto production systems shipping real features." },
  { start: 25610, end: 35595, text: "In 2026, single agents become coordinated teams.\nTasks that took hours now complete with minimal human intervention." },
  { start: 35595, end: 45719, text: "Developers use AI in roughly 60% of their work,\nyet report fully delegating only 0-20% of tasks." },
  { start: 45719, end: 50945, text: "Foundation trends. The tectonic shift." },
  { start: 50945, end: 61340, text: "Trend 1: The software development lifecycle changes dramatically.\nThe most significant change since the graphical user interface." },
  { start: 61340, end: 69931, text: "Tactical work of writing, debugging, and maintaining code\nshifts to AI. Engineers focus on architecture and strategy." },
  { start: 69931, end: 78337, text: "Traditional onboarding timelines collapse from weeks to hours.\nEngineers become more full-stack across all domains." },
  { start: 78337, end: 82935, text: "The engineer's role transforms\nfrom implementer to orchestrator." },
  { start: 82935, end: 89901, text: "Value shifts to system architecture design,\nagent coordination, and quality evaluation." },
  { start: 89901, end: 97471, text: "Augment Code, using Claude, helped a customer finish\na 4-8 month project in just two weeks." },
  { start: 97471, end: 103601, text: "Dynamic \"surge\" staffing becomes possible,\nbringing specialists for specific challenges." },
  { start: 103601, end: 107130, text: "Capability trends. What agents can do." },
  { start: 107130, end: 117303, text: "Trend 2: Single agents evolve into coordinated teams.\nMulti-agent workflows maximize parallel reasoning." },
  { start: 117303, end: 127195, text: "Fountain achieved 50% faster screening and 2x candidate conversions\nusing Claude for hierarchical multi-agent orchestration." },
  { start: 127195, end: 133046, text: "Staffing a new fulfillment center went\nfrom weeks to less than 72 hours." },
  { start: 133046, end: 143452, text: "Trend 3: Long-running agents build complete systems.\nTask horizons expand from minutes to days or weeks." },
  { start: 143452, end: 151625, text: "Agents handle the messy reality: adapting to discoveries,\nrecovering from failures, maintaining coherent state." },
  { start: 151625, end: 163374, text: "At Rakuten, Claude Code implemented activation vector extraction\nin 12.5M lines of code. 7 hours. 99.9% accuracy." },
  { start: 163374, end: 170622, text: "Trend 4: Human oversight scales through\nintelligent collaboration." },
  { start: 170622, end: 175638, text: "Agents learn when to ask for help\nrather than blindly attempting every task." },
  { start: 175638, end: 183719, text: "Teams handle routine verification automatically\nwhile escalating novel situations for human input." },
  { start: 183719, end: 189710, text: "At CRED, Claude doubled execution speed\nfor 15 million users." },
  { start: 189710, end: 200441, text: "Trend 5: Agentic coding expands to new surfaces.\nSupport for legacy languages like COBOL and Fortran." },
  { start: 200441, end: 208893, text: "New form factors open coding to non-traditional developers.\nCybersecurity, operations, design, and data science." },
  { start: 208893, end: 214605, text: "The barrier between \"people who code\"\nand \"people who don't\" becomes more permeable." },
  { start: 214605, end: 219713, text: "Impact trends. What agents may change in 2026." },
  { start: 219713, end: 229422, text: "Trend 6: Productivity gains reshape economics.\nThree multipliers drive step-function acceleration." },
  { start: 229422, end: 235645, text: "27% of AI-assisted work consists of tasks\nthat wouldn't have been done otherwise." },
  { start: 235645, end: 243447, text: "TELUS created 13,000+ custom AI solutions,\nsaving over 500,000 hours." },
  { start: 243447, end: 253713, text: "Trend 7: Non-technical use cases expand across organizations.\nDomain experts implement solutions directly." },
  { start: 253713, end: 262955, text: "Zapier achieved 89% AI adoption across their organization\nwith 800+ AI agents deployed internally." },
  { start: 262955, end: 269875, text: "Anthropic's legal team reduced review turnaround\nfrom 2-3 days down to 24 hours." },
  { start: 269875, end: 278980, text: "Trend 8: Agentic coding improves security defenses\nbut also enables offensive uses." },
  { start: 278980, end: 285946, text: "Any engineer can become a security engineer.\nAgentic cyber defense responds at machine speed." },
  { start: 285946, end: 291333, text: "The balance favors prepared organizations\nthat bake security in from the start." },
  { start: 291333, end: 293748, text: "Priorities for the year ahead." },
  { start: 293748, end: 303521, text: "Four priorities: multi-agent coordination,\nscaled human oversight, coding beyond engineering," },
  { start: 303521, end: 307494, text: "and security-first architecture.\nOrganizations treating this as strategic will lead." },
  { start: 307494, end: 314367, text: "The goal isn't to remove humans from the loop.\nIt's to make human expertise count where it matters most." },
  { start: 314367, end: 316085, text: "claude.ai" },
];

const SubtitleRenderer: React.FC<{ currentTimeMs: number }> = ({
  currentTimeMs,
}) => {
  const currentSub = SUBTITLES.find(
    (s) => currentTimeMs >= s.start && currentTimeMs < s.end,
  );

  if (!currentSub) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          borderRadius: 12,
          padding: "14px 32px",
          maxWidth: "80%",
        }}
      >
        <p
          style={{
            fontFamily: FONTS.body,
            fontSize: 28,
            fontWeight: 500,
            color: "#FFFFFF",
            margin: 0,
            textAlign: "center",
            lineHeight: 1.4,
            whiteSpace: "pre-line",
          }}
        >
          {currentSub.text}
        </p>
      </div>
    </div>
  );
};

import "./index.css";
import { Composition } from "remotion";
// import { MyComposition } from "./Composition";
// import { AequitasPresentation } from "./AequitasPresentation";
// import { EcosistemaPresentation, TOTAL_DURATION as ECOSISTEMA_DURATION } from "./ecosistema/EcosistemaPresentation";
import { AgenticReportPresentation, TOTAL_DURATION as AGENTIC_DURATION } from "./agentic-report/AgenticReportPresentation";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AgenticReport"
        component={AgenticReportPresentation}
        durationInFrames={AGENTIC_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

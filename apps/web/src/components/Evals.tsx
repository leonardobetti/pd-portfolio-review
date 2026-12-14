import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

export function Evals() {
  return (
    <RevealSection className="section" id="evals">
      <div className="container">
        <MaskText as="h2" className="h2 max-w-[12ch]" lines={["Evals"]} />
        <p className="text-muted-strong mt-5 max-w-[46ch]">
          Twenty-seven cases adapted from{" "}
          <a
            href="https://karlkoch.me"
            rel="noopener noreferrer"
            target="_blank"
          >
            Karl Koch
          </a>
          &apos;s{" "}
          <a
            href="https://github.com/kemiljk/skills/tree/main/skills/hiring-manager-bar"
            rel="noopener noreferrer"
            target="_blank"
          >
            hiring-manager-bar
          </a>
          . They cover access failures, linked credits, password gates and case
          studies that only load on hover.
        </p>
        <p className="text-muted-strong mt-4 max-w-[46ch]">
          Run them by hand: open{" "}
          <a
            href="https://github.com/leonardobetti/pd-portfolio-review/tree/main/skills/pd-portfolio-review/evals"
            rel="noopener noreferrer"
            target="_blank"
          >
            <code className="mono">skills/pd-portfolio-review/evals/</code>
          </a>
          , give the skill the request and fixture evidence, then compare the
          report to what you expect. I haven&apos;t automated this yet.
        </p>
      </div>
    </RevealSection>
  );
}

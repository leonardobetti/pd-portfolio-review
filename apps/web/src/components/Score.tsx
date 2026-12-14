import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

const AREAS = [
  { area: "Access and format", points: 15 },
  { area: "First scan", points: 15 },
  { area: "Project choice and cards", points: 15 },
  { area: "Thinking and decisions", points: 20 },
  { area: "Outcomes and ownership", points: 15 },
  { area: "Voice, AI use, visual quality", points: 10 },
  { area: "About, consistency, NDA handling", points: 10 },
] as const;

const BANDS = [
  { range: "80+", label: "Ready to send" },
  { range: "60 to 79", label: "Send after fixes" },
  { range: "40 to 59", label: "Needs work first" },
  { range: "Under 40", label: "Rebuild" },
] as const;

export function Score() {
  return (
    <RevealSection className="section" id="score">
      <div className="container">
        <MaskText as="h2" className="h2 max-w-[14ch]" lines={["The score"]} />
        <p className="text-muted-strong mt-5 max-w-[42ch]">
          Out of 100. Weights are this skill&apos;s own, informed by{" "}
          <a
            href="https://uxfol.io/state-of-ux-portfolios-2026"
            rel="noopener noreferrer"
            target="_blank"
          >
            UXfolio 2026
          </a>{" "}
          rankings. A broken link, or a locked one with no password, scores 0.
          Each confirmed red flag costs 3&nbsp;points.
        </p>

        <div className="mt-12 w-full max-w-full">
          <table className="w-full border-collapse text-left max-md:table-fixed">
            <thead>
              <tr className="border-border text-small text-muted border-b">
                <th className="py-3 pr-3 font-medium md:pr-4">Area</th>
                <th className="w-[4.75rem] py-3 text-right font-medium whitespace-nowrap md:w-auto">
                  Points
                </th>
              </tr>
            </thead>
            <tbody>
              {AREAS.map((row) => (
                <tr className="border-border/70 border-b" key={row.area}>
                  <td className="text-muted-strong min-w-0 py-3.5 pr-3 break-words md:pr-4">
                    {row.area}
                  </td>
                  <td className="text-foreground py-3.5 text-right whitespace-nowrap tabular-nums">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BANDS.map((band) => (
            <div className="border-border border-t pt-4" key={band.range}>
              <p className="text-small text-accent">{band.range}</p>
              <p className="text-muted-strong mt-1">{band.label}</p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

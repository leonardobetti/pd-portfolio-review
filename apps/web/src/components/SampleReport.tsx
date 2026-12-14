import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

export function SampleReport() {
  return (
    <RevealSection className="section" id="sample-report">
      <div className="container">
        <p className="text-accent mb-4 text-xs tracking-[0.08em] uppercase">
          Example output
        </p>
        <MaskText
          as="h2"
          className="h2 max-w-[18ch]"
          lines={["What a report looks like"]}
        />
        <p className="text-muted-strong mt-5 max-w-[48ch]">
          An excerpt from a real-style review. Every finding is tagged by how it
          was verified, tied to a quote from the site and backed by a figure.
        </p>

        <article
          aria-label="Sample portfolio review report"
          className="border-border bg-surface mt-10 border p-6 sm:p-8"
        >
          <header className="border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="mono text-small text-muted">
                example-designer.com · target role: Senior Product Designer
              </p>
              <p className="text-lead text-foreground mt-2 font-medium tabular-nums">
                Score: <span className="text-accent">74/100</span>. Send after
                fixes.
              </p>
            </div>
            <span className="mono border-border text-muted w-fit border px-2.5 py-1 text-xs">
              Sample excerpt
            </span>
          </header>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-muted text-xs tracking-[0.08em] uppercase">
                What&apos;s costing you
              </h3>
              <ul className="text-small text-muted-strong mt-4 space-y-4">
                <li className="border-border/70 border-t pt-3">
                  <span className="mono text-accent mr-2 text-xs">
                    [Rendered]
                  </span>
                  Project cards show only a title (&ldquo;Checkout
                  redesign&rdquo;) with no product type, audience or outcome.{" "}
                  <span className="text-muted">
                    UXfolio 2026, ch. 3.5: 27% flag cards without enough
                    context; ch. 3.1: 40% look for a clear outcome in the
                    preview.
                  </span>
                </li>
                <li className="border-border/70 border-t pt-3">
                  <span className="mono text-accent mr-2 text-xs">
                    [Source]
                  </span>
                  The first case study uses &ldquo;We rebuilt onboarding and
                  lifted activation by 18%&rdquo; with Role listed as
                  &ldquo;Design team&rdquo;.{" "}
                  <span className="text-muted">
                    UXfolio 2026, ch. 4.2, 4.4: 33% flag unclear ownership.
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-muted text-xs tracking-[0.08em] uppercase">
                Fix these first
              </h3>
              <ol className="text-small text-muted-strong mt-4 space-y-4">
                <li className="border-border/70 border-t pt-3">
                  <p className="text-foreground">
                    1. Homepage project cards: add one line stating the product,
                    users and outcome at rest.
                  </p>
                  <p className="text-muted mt-1">
                    Done when: a reviewer can tell what each project is and why
                    it mattered without hovering or clicking.
                  </p>
                </li>
                <li className="border-border/70 border-t pt-3">
                  <p className="text-foreground">
                    2. Onboarding case study header: add a plain role line
                    naming what you owned and who you worked with.
                  </p>
                  <p className="text-muted mt-1">
                    Done when: your personal decisions are distinct from the
                    wider team&apos;s output.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </article>
      </div>
    </RevealSection>
  );
}

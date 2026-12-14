import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

const ITEMS = [
  {
    q: "What if the portfolio is password protected?",
    a: "Pass the password with the request. Without it, a locked site scores 0 and the review stops until you send access.",
  },
  {
    q: "Is this affiliated with UXfolio?",
    a: "No. The skill draws on their published 2026 research. It is an independent reading of that report, not an official UXfolio product.",
  },
  {
    q: "Which agents does it run on?",
    a: "Any Agent Skills-compatible tool via the terminal install (including Antigravity, Claude Code, Cursor, Codex, Qwen Code and Amazon Kiro), or Claude.ai in the browser by uploading the skill ZIP. Same package either way.",
  },
  {
    q: "What does it judge?",
    a: "The portfolio as a hiring artefact: access and format; first scan; project choice and cards; thinking and decisions; outcomes and ownership; voice, AI use and visual quality; About, consistency and NDA handling. It does not judge whether you should be hired.",
  },
  {
    q: "Will it rewrite my case studies?",
    a: "Only if you ask. The default report names what to change and where. It quotes your site rather than inventing replacement copy.",
  },
] as const;

export function FAQ() {
  return (
    <RevealSection className="section" id="faq">
      <div className="container">
        <MaskText as="h2" className="h2" lines={["Questions"]} />
        <div className="divide-border border-border mt-10 divide-y border-y">
          {ITEMS.map((item) => (
            <details className="group py-5" key={item.q}>
              <summary className="text-lead text-foreground cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-muted mt-1 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="text-muted-strong mt-3 max-w-[52ch]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

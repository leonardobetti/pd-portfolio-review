import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

const TAGS = [
  {
    name: "Rendered",
    body: "Seen on the live page in a browser.",
  },
  {
    name: "Source",
    body: "Read in the HTML, metadata or text, but not seen rendered.",
  },
  {
    name: "Unverified",
    body: "Likely but unconfirmed. Listed under Open checks. Never a red flag.",
  },
] as const;

export function Criteria() {
  return (
    <RevealSection className="section" id="criteria">
      <div className="container">
        <MaskText
          as="h2"
          className="h2 max-w-[18ch]"
          lines={["What it judges"]}
        />
        <p className="text-muted-strong mt-5 max-w-[48ch]">
          Checks follow{" "}
          <a
            href="https://uxfol.io/state-of-ux-portfolios-2026"
            rel="noopener noreferrer"
            target="_blank"
          >
            UXfolio&apos;s State of UX Portfolios 2026
          </a>{" "}
          chapters: First 30 seconds, Format and access, Finding the right
          project, Inside a case study, NDA work and AI use. The review starts
          with a first scan of about 30 seconds, then goes deeper. Figures are
          cited as given.
        </p>
        <p className="text-muted-strong mt-4 max-w-[48ch]">
          It only judges what is on the page. Seniority comes from scope and
          decisions, not polish. A famous client is not proof of quality, and
          style alone is not proof of AI.
        </p>

        <h3 className="h3 mt-12">Evidence tags</h3>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {TAGS.map((tag) => (
            <li className="border-border border-t pt-5" key={tag.name}>
              <p className="text-small text-accent">{tag.name}</p>
              <p className="text-muted-strong mt-2">{tag.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

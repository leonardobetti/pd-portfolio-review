import { MaskText } from "./MaskText";
import { RevealSection } from "./RevealSection";

const STEPS = [
  {
    title: "Give it the URL",
    body: "Point the skill at the portfolio you want reviewed. Add a target role, and a password if the site is protected.",
  },
  {
    title: "It reads like a hiring reviewer",
    body: "Home, work list, the first project and the one closest to your target role, About and contact. A first scan of about 30 seconds, then a careful\u00A0pass.",
  },
  {
    title: "You get a scored report",
    body: "Strengths, mistakes, red flags and up to five prioritised fixes, each tied to something on the site.",
  },
] as const;

export function HowItWorks() {
  return (
    <RevealSection className="section" id="how-it-works">
      <div className="container">
        <MaskText
          as="h2"
          className="h2 max-w-[16ch]"
          lines={["How it works"]}
        />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li className="border-border border-t pt-6" key={step.title}>
              <p className="text-muted text-xs tracking-[0.08em] uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="h3 mt-3">{step.title}</h3>
              <p className="text-muted-strong mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}

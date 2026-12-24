import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const principles = [
  {
    title: "Bring your existing agent.",
    description:
      "OpenCode is the first integration target. TermChime adds voice around the agent you already use.",
  },
  {
    title: "Review before you send.",
    description:
      "Your spoken words appear as text first, so you can check the transcript before it reaches the agent.",
  },
  {
    title: "Keep approvals in your hands.",
    description:
      "Commands and file changes stay behind the agent's native approval controls.",
  },
  {
    title: "Keep speech local where practical.",
    description:
      "Speech processing is designed to run locally where practical. Your coding agent may still use its own networked model provider.",
  },
] as const;

export function Principles() {
  return (
    <section aria-labelledby="principles" className="story-section principles-section">
      <Container>
        <SectionHeading
          id="principles"
          title="Your agent. Your code. Your call."
        />

        <ul className="principle-list">
          {principles.map((principle) => (
            <li className="principle-row" key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

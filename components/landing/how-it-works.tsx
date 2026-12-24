import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const workflowSteps = [
  {
    number: "01",
    title: "Speak.",
    description: "Ask a question or give your agent an instruction.",
  },
  {
    number: "02",
    title: "Review and send.",
    description: "Read the transcript first. Send it when it sounds right.",
  },
  {
    number: "03",
    title: "Listen and follow up.",
    description: "Read along, hear the reply, and keep the conversation going.",
  },
] as const;

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="story-section">
      <Container>
        <SectionHeading
          id="how-it-works"
          index="HOW IT WORKS"
          title="Talk it through. Keep it in view."
        />

        <ol className="workflow-steps">
          {workflowSteps.map((step) => (
            <li className="workflow-step" key={step.number}>
              <span aria-hidden="true" className="workflow-step__number">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

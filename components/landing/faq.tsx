import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const questions = [
  {
    question: "Is TermChime another coding agent?",
    answer:
      "No. TermChime is a voice layer for a coding agent you already use. The agent remains responsible for understanding your code and making changes.",
  },
  {
    question: "Which coding agents will it work with?",
    answer:
      "OpenCode is the first integration target. Support for other agents will be evaluated after that integration is established.",
  },
  {
    question: "Will it work without an internet connection?",
    answer:
      "Speech processing is intended to run locally where practical. Your coding agent or model provider may still need an internet connection.",
  },
  {
    question: "Can TermChime approve commands for me?",
    answer:
      "No. Command and file change approvals stay with the coding agent's own controls. TermChime is designed to preserve those approval boundaries.",
  },
  {
    question: "Which operating systems are supported?",
    answer:
      "Windows is the initial target. Support for macOS and Linux is still being evaluated.",
  },
  {
    question: "Will TermChime require paid speech services?",
    answer:
      "The project targets open-source, local speech processing without mandatory paid speech services. Your chosen coding agent or model provider may have separate terms or costs.",
  },
] as const;

export function Faq() {
  return (
    <section aria-labelledby="faq" className="story-section faq-section">
      <Container>
        <SectionHeading id="faq" title="Questions, answered." />

        <div className="faq-list">
          {questions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span aria-hidden="true" className="faq-item__icon" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

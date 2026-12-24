import { Container } from "@/components/container";
import { Wordmark } from "@/components/wordmark";

export function ClosingFooter() {
  return (
    <>
      <section aria-labelledby="closing-title" className="closing-section">
        <Container>
          <div className="closing-section__inner">
            <h2 id="closing-title">Give your terminal a voice.</h2>
          </div>
        </Container>
      </section>

      <footer className="site-footer">
        <Container>
          <div className="site-footer__inner">
            <div className="site-footer__brand">
              <Wordmark />
              <p>A voice layer for the coding agent you already use.</p>
            </div>
            <a className="site-footer__top" href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </Container>
      </footer>
    </>
  );
}

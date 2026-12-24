import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { SiteNavigation } from "@/components/site-navigation";
import { TerminalConversation } from "@/components/landing/terminal-conversation";
import { Wordmark } from "@/components/wordmark";

export function LandingHero() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <Container>
          <div className="site-header__inner">
            <Wordmark />
            <SiteNavigation />
          </div>
        </Container>
      </header>

      <main id="main">
        <section aria-labelledby="hero-title" className="hero">
          <Container>
            <div className="hero__layout">
              <div className="hero__copy">
                <p className="eyebrow hero__eyebrow">OPEN-SOURCE VOICE LAYER</p>
                <h1 id="hero-title">
                  Give your terminal a voice.
                </h1>
                <p className="hero__description">
                  Talk through ideas, ask questions about code, and hear your coding agent respond. Stay in the terminal, with the conversation right in front of you.
                </p>
                <div className="hero__actions">
                  <a className="button-link button-link--primary hero__repo-link" href="#product">
                    <svg aria-hidden="true" viewBox="0 0 16 16">
                      <path d="M8 0C3.58 0 0 3.64 0 8.13c0 3.59 2.29 6.62 5.47 7.69.4.08.55-.17.55-.38v-1.33c-2.23.49-2.7-1.09-2.7-1.09-.36-.94-.89-1.19-.89-1.19-.73-.5.06-.49.06-.49.81.06 1.24.84 1.24.84.72 1.25 1.9.89 2.36.68.07-.53.28-.89.51-1.1-1.78-.21-3.65-.91-3.65-4.04 0-.89.31-1.61.83-2.18-.08-.21-.36-1.04.08-2.16 0 0 .68-.22 2.2.83A7.5 7.5 0 0 1 8 4.96c.68 0 1.36.09 2 .27 1.53-1.05 2.2-.83 2.2-.83.44 1.12.16 1.95.08 2.16.52.57.83 1.29.83 2.18 0 3.14-1.87 3.83-3.65 4.03.29.25.54.73.54 1.47v2.18c0 .21.15.46.55.38A8.14 8.14 0 0 0 16 8.13C16 3.64 12.42 0 8 0Z" />
                    </svg>
                    View the repo
                  </a>
                  <ButtonLink href="#how-it-works" variant="quiet">
                    See how it works
                  </ButtonLink>
                </div>
              </div>

              <div className="hero__visual">
                <TerminalConversation />
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}

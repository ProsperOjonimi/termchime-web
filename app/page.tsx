import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Wordmark } from "@/components/wordmark";

const foundationColors = [
  { name: "Background", variable: "--background" },
  { name: "Surface", variable: "--surface" },
  { name: "Terminal", variable: "--terminal" },
  { name: "Raised surface", variable: "--surface-raised" },
  { name: "Foreground", variable: "--foreground" },
  { name: "Muted", variable: "--muted" },
  { name: "Border", variable: "--border" },
  { name: "Control border", variable: "--control-border" },
  { name: "Signal", variable: "--signal" },
  { name: "Signal hover", variable: "--signal-hover" },
  { name: "Text on signal", variable: "--on-signal" },
  { name: "Success", variable: "--success" },
  { name: "Warning", variable: "--warning" },
  { name: "Danger", variable: "--danger" },
];

const spacingValues = [4, 8, 12, 16, 24, 32, 48, 64, 96];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <Container>
          <div className="site-header__inner">
            <Wordmark />
            <nav aria-label="Foundation sections" className="site-nav">
              <a href="#palette">Palette</a>
              <a href="#type">Type</a>
              <a href="#controls">Controls</a>
            </nav>
          </div>
        </Container>
      </header>

      <main className="foundation-page" id="main">
        <Container>
          <section aria-labelledby="foundation-title" className="foundation-intro">
            <p className="eyebrow">TERMCHIME / DESIGN FOUNDATION</p>
            <h1 id="foundation-title">Signal Room</h1>
            <p className="foundation-intro__copy">
              A restrained visual foundation for a voice layer that keeps the
              developer in control.
            </p>
            <div className="foundation-intro__actions">
              <ButtonLink href="#palette">Explore the palette</ButtonLink>
              <ButtonLink href="#type" variant="quiet">
                View type system
              </ButtonLink>
            </div>
          </section>

          <section aria-labelledby="palette-heading" className="foundation-section" id="palette">
            <SectionHeading
              description="Warm voice cues sit against quiet, readable surfaces. Each state keeps a text label as well as a color."
              id="palette-heading"
              index="01 / COLOR"
              title="A calm, precise palette."
            />
            <div className="color-grid">
              {foundationColors.map((color) => (
                <article className="color-swatch" key={color.variable}>
                  <div
                    aria-hidden="true"
                    className="color-swatch__sample"
                    style={{ backgroundColor: `var(${color.variable})` }}
                  />
                  <div className="color-swatch__details">
                    <h3>{color.name}</h3>
                    <p>{color.variable}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="type-heading" className="foundation-section" id="type">
            <SectionHeading
              description="Display and prose use a readable sans stack. Monospace is reserved for terminal content and technical labels."
              id="type-heading"
              index="02 / TYPE"
              title="Clear voice, quiet detail."
            />
            <div className="type-specimens">
              <article className="type-specimen">
                <p className="eyebrow">DISPLAY / FLUID SCALE</p>
                <h3 className="type-specimen__display">Give your terminal a voice.</h3>
                <p className="type-specimen__note">
                  Space Grotesk preferred; system sans fallback until licensed local WOFF2 assets are available.
                </p>
              </article>
              <article className="type-specimen type-specimen--mono">
                <p className="eyebrow">MONOSPACE / TECHNICAL CONTENT</p>
                <p className="type-specimen__code">YOU / SPOKEN</p>
                <p className="type-specimen__note">
                  IBM Plex Mono preferred; system monospace fallback.
                </p>
              </article>
            </div>
          </section>

          <section aria-labelledby="controls-heading" className="foundation-section" id="controls">
            <SectionHeading
              description="Anchors behave like links, with a strong focus ring and comfortable touch targets."
              id="controls-heading"
              index="03 / PRIMITIVES"
              title="Small, dependable building blocks."
            />
            <div className="primitive-samples">
              <div className="primitive-samples__brand">
                <Wordmark />
                <p>Prompt Chime mark · 24 px viewBox</p>
              </div>
              <div className="primitive-samples__actions">
                <ButtonLink href="#palette">Primary action</ButtonLink>
                <ButtonLink href="#type" variant="quiet">
                  Quiet action
                </ButtonLink>
              </div>
              <div aria-label="Text-labelled feedback colors" className="state-list">
                <span className="state state--ready">Ready</span>
                <span className="state state--review">Needs review</span>
                <span className="state state--error">Error</span>
              </div>
            </div>
          </section>

          <section aria-labelledby="spacing-heading" className="foundation-section foundation-section--last">
            <SectionHeading
              description="A small spacing scale and restrained corners keep the page aligned without turning it into a component framework."
              id="spacing-heading"
              index="04 / RHYTHM"
              title="Space with a steady cadence."
            />
            <div className="spacing-scale" aria-label="Spacing values in pixels">
              {spacingValues.map((value) => (
                <div className="spacing-scale__item" key={value}>
                  <span aria-hidden="true" style={{ width: `min(${value}px, 100%)` }} />
                  <p>{value} px</p>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </main>

      <footer className="site-footer">
        <Container>
          <p>Local foundation preview · TermChime</p>
          <a href="#top">Back to top</a>
        </Container>
      </footer>
    </>
  );
}

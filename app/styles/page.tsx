import { AnimatedSection } from "@/components/animated-section";

export const metadata = {
  title: "Styles",
  description: "Palette preview and component states for the demo.",
};

const tokenRows = [
  { name: "--bg", usage: "Page background" },
  { name: "--surface", usage: "Cards" },
  { name: "--text", usage: "Primary text" },
  { name: "--text2", usage: "Secondary text" },
  { name: "--primary", usage: "Primary actions" },
  { name: "--error", usage: "Validation errors" },
];

export default function StylesPage() {
  return (
    <div className="content-stack">
      <AnimatedSection>
        <section className="page-card">
          <p className="eyebrow">Theme Preview</p>
          <h1>Palette A and Palette B</h1>
          <p>
            Switch palettes in the top-right control. Both themes are powered by
            CSS variables on <code>:root</code>.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.08}>
        <section className="page-card">
          <h2>Token table</h2>
          <div className="token-table" role="table" aria-label="CSS Tokens">
            <div role="row" className="token-table__head">
              <span role="columnheader">Token</span>
              <span role="columnheader">Usage</span>
              <span role="columnheader">Preview</span>
            </div>
            {tokenRows.map((row) => (
              <div key={row.name} role="row" className="token-table__row">
                <span role="cell">
                  <code>{row.name}</code>
                </span>
                <span role="cell">{row.usage}</span>
                <span role="cell" className="token-swatch-wrap">
                  <span
                    className="token-swatch"
                    style={{ background: `var(${row.name})` }}
                    aria-hidden="true"
                  />
                </span>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.14}>
        <section className="page-card">
          <h2>Button and field states</h2>
          <div className="styles-grid">
            <button type="button" className="btn-primary">
              Primary
            </button>
            <button type="button" className="btn-secondary">
              Secondary
            </button>
            <input className="field-control" placeholder="Input state" />
            <p className="field-error" role="status">
              Example error: this field is required.
            </p>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}

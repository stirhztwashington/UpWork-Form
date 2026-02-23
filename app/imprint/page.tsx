export const metadata = {
  title: "Imprint",
  description: "Imprint template for the demo (not legal advice).",
};

export default function ImprintPage() {
  return (
    <article className="legal-page">
      <h1>Imprint (Template)</h1>
      <p className="legal-note">
        Note: this template is a technical placeholder and does not claim legal
        completeness. Please have it reviewed by legal counsel.
      </p>

      <section>
        <h2>Information according to Section 5 TMG</h2>
        <p>[Company / Name]</p>
        <p>[Legal form]</p>
        <p>[Address]</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Phone: [Phone number]</p>
        <p>Email: [Email address]</p>
      </section>

      <section>
        <h2>Authorized Representative</h2>
        <p>[Name of authorized representative]</p>
      </section>

      <section>
        <h2>Register Entry</h2>
        <p>[Register court, register number - if applicable]</p>
      </section>

      <section>
        <h2>VAT ID</h2>
        <p>[VAT ID according to Section 27a UStG - if applicable]</p>
      </section>

      <section>
        <h2>Liability for Content</h2>
        <p>
          As a service provider, we are responsible for our own content according to
          general laws.
        </p>
      </section>
    </article>
  );
}

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy template for the demo (not legal advice).",
};

export default function PrivacyPage() {
  return (
    <article className="legal-page">
      <h1>Privacy Policy (Template)</h1>
      <p className="legal-note">
        Note: this template is a technical placeholder and does not claim legal
        completeness. Please have it reviewed by legal counsel.
      </p>

      <section>
        <h2>1. Data Controller</h2>
        <p>[Company name]</p>
        <p>[Address]</p>
        <p>[Email]</p>
      </section>

      <section>
        <h2>2. Purpose of Processing</h2>
        <p>
          We process the data entered in the lead form to handle your request and
          contact you.
        </p>
      </section>

      <section>
        <h2>3. Processed Data</h2>
        <ul>
          <li>Name</li>
          <li>Business type</li>
          <li>Question 1</li>
          <li>Email</li>
          <li>Question 2</li>
          <li>Phone</li>
          <li>Question 3</li>
        </ul>
      </section>

      <section>
        <h2>4. Legal Basis</h2>
        <p>
          Processing based on your consent under Art. 6(1)(a) GDPR and for
          pre-contractual steps under Art. 6(1)(b) GDPR.
        </p>
      </section>

      <section>
        <h2>5. Storage Period</h2>
        <p>
          Data is stored only as long as required for its purpose or as required by
          legal retention obligations.
        </p>
      </section>

      <section>
        <h2>6. Data Sharing</h2>
        <p>
          Data is shared only when required for service delivery or when legally
          required.
        </p>
      </section>

      <section>
        <h2>7. Data Subject Rights</h2>
        <p>
          You have the right to access, correction, deletion, restriction,
          portability, and objection.
        </p>
      </section>

      <section>
        <h2>8. Privacy Contact</h2>
        <p>[Privacy contact / DPO if applicable]</p>
      </section>
    </article>
  );
}

import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { CopyBlock } from "@/components/copy-block";
import { clickFunnelsCss, clickFunnelsJs } from "@/lib/clickfunnels-kit";

export const metadata = {
  title: "ClickFunnels Export",
  description:
    "Copy/paste integration kit: native ClickFunnels opt-in submit with multi-step UX.",
};

export default function ClickFunnelsPage() {
  return (
    <div className="content-stack">
      <AnimatedSection>
        <section className="page-card">
          <p className="eyebrow">ClickFunnels Integration Kit</p>
          <h1>Native opt-in multi-step setup</h1>
          <p>
            This kit builds a multi-step UI over an existing ClickFunnels native
            opt-in form. The final action triggers the native submit button so
            contacts, tags, and automations continue to work normally.
          </p>
          <p>
            Important: there is no external form POST and no direct email sending
            from browser JavaScript.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.06}>
        <section className="page-card">
          <h2>Setup in ClickFunnels</h2>
          <ol className="numbered-list">
            <li>
              Open the funnel page in the ClickFunnels editor and configure the
              native form element with
              <code>data-cf-multistep-form=&quot;lead&quot;</code>.
            </li>
            <li>
              Mark the native submit button with
              <code>data-cf-native-submit</code>.
            </li>
            <li>
              Mark each native field with <code>data-cf-field</code> and one of
              these values: <code>name</code>, <code>businessType</code>,
              <code>question1</code>, <code>email</code>, <code>question2</code>,
              <code>phone</code>, <code>question3</code>.
            </li>
            <li>
              If a field is missing in the native form, the script generates a
              hidden input. In that case, update <code>generatedNameMap</code> in
              the JS block so names match your ClickFunnels custom field names.
            </li>
            <li>
              Paste the CSS block into <strong>Settings -&gt; Custom CSS</strong> and
              the JS block into
              <strong> Settings -&gt; Tracking Code / Footer</strong>.
            </li>
          </ol>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.12}>
        <CopyBlock title="Custom CSS (ClickFunnels)" language="css" code={clickFunnelsCss} />
      </AnimatedSection>

      <AnimatedSection delay={0.16}>
        <CopyBlock title="Custom JS (ClickFunnels)" language="javascript" code={clickFunnelsJs} />
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <section className="page-card">
          <h2>Required email notification automation</h2>
          <ol className="numbered-list">
            <li>
              Create a ClickFunnels automation/workflow with trigger
              <strong> Opt-in Submitted </strong>
              (or the matching native opt-in trigger for your step).
            </li>
            <li>
              Add action <strong>Send Email / Notification</strong> and set recipient
              to <strong>hibrupomchik@gmail.com</strong>.
            </li>
            <li>
              Use these fields in the email body: Name, Business type, Question 1,
              Email, Question 2, Phone, Question 3.
            </li>
          </ol>
          <p>
            This keeps submission fully native in ClickFunnels while notification
            delivery happens in workflow automation.
          </p>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.24}>
        <section className="page-card">
          <h2>Test procedure</h2>
          <ol className="numbered-list">
            <li>Open the funnel page in incognito mode and submit a test lead.</li>
            <li>Verify the contact appears in ClickFunnels <strong>Contacts</strong>.</li>
            <li>Verify the workflow run/log confirms trigger and actions.</li>
            <li>
              Verify the notification email arrives at
              <strong> hibrupomchik@gmail.com</strong>.
            </li>
          </ol>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={0.28}>
        <section className="page-card">
          <h2>Troubleshooting</h2>
          <ul>
            <li>
              If no contact is created, <code>data-cf-native-submit</code> is
              usually pointing at the wrong button.
            </li>
            <li>
              If field values are missing, verify your <code>data-cf-field</code>
              mapping and <code>generatedNameMap</code>.
            </li>
            <li>
              For duplicate leads, keep the anti-double-submit guard enabled and do
              not add a second submit handler.
            </li>
          </ul>
          <p>
            Back to form demo: <Link href="/">Homepage</Link>
          </p>
        </section>
      </AnimatedSection>
    </div>
  );
}

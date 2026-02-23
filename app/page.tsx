import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { LocalBusinessJsonLd } from "@/components/local-business-json-ld";
import { MultiStepForm } from "@/components/multi-step-form";

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <AnimatedSection className="hero-grid" delay={0.05}>
        <div className="hero-copy">
          <p className="eyebrow">Next.js 14 Demo + ClickFunnels Integration Kit</p>
          <h1>Premium multi-step lead form with native ClickFunnels submit flow</h1>
          <p>
            This demo shows a high-end 4-step UX with validation, theme switching,
            privacy consent, and native ClickFunnels opt-in submission.
          </p>
          <div className="hero-links">
            <Link href="#lead-form-demo" className="btn-primary-inline">
              Start demo
            </Link>
            <Link href="/clickfunnels" className="btn-secondary-inline">
              Open ClickFunnels Export
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <h2>What is included</h2>
          <ul>
            <li>React Hook Form + Zod with step-by-step validation</li>
            <li>Native ClickFunnels submit (no external form submission)</li>
            <li>Copy/paste kit (Custom CSS + JS) for funnel pages</li>
            <li>GDPR-first: consent + privacy links + no trackers</li>
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.12}>
        <MultiStepForm />
      </AnimatedSection>
    </>
  );
}

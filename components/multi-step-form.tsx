"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { formSteps } from "@/lib/form-steps";
import {
  businessTypeOptions,
  leadFormSchema,
  question2Options,
  question3Options,
  type LeadFormValues,
} from "@/lib/form-schema";

const defaultValues: LeadFormValues = {
  name: "",
  businessType: "agency",
  question1: "",
  email: "",
  question2: "",
  phone: "",
  question3: "under_5k",
  consent: false,
};

type SubmitState = {
  status: "idle" | "success" | "error";
  message?: string;
};

function parseMessage(message: unknown) {
  return typeof message === "string" ? message : null;
}

export function MultiStepForm() {
  const reducedMotion = useReducedMotion();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [testMode, setTestMode] = useState(true);
  const [localPayload, setLocalPayload] = useState<LeadFormValues | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues,
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const currentStep = formSteps[currentStepIndex];
  const totalSteps = formSteps.length;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const progressPercent = ((currentStepIndex + 1) / totalSteps) * 100;

  const interactionProps = useMemo(
    () =>
      reducedMotion
        ? {}
        : {
            whileHover: { y: -1 },
            whileTap: { y: 1 },
          },
    [reducedMotion],
  );

  const goNext = async () => {
    const isStepValid = await trigger(currentStep.fields, { shouldFocus: true });
    if (!isStepValid) {
      setSubmitState({ status: "idle" });
      return;
    }

    setSubmitState({ status: "idle" });
    setCurrentStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const goBack = () => {
    setSubmitState({ status: "idle" });
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      setSubmitState({ status: "idle" });

      if (testMode) {
        setLocalPayload(values);
        // Demo-only local payload logging.
        console.info("[Test Mode] Final Payload", values);
      } else {
        setLocalPayload(null);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.message ?? "Validation failed in the demo endpoint.");
      }

      setSubmitState({
        status: "success",
        message:
          "Lead was validated by the demo flow. In ClickFunnels, submission is handled by the native opt-in submit.",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error.";
      setSubmitState({
        status: "error",
        message,
      });
    }
  });

  const values = getValues();

  return (
    <div className="form-card" id="lead-form-demo">
      <div className="form-card__head">
        <div>
          <p className="eyebrow">Premium Multi-Step Demo</p>
          <h2>Native opt-in UX with step logic</h2>
          <p>{currentStep.description}</p>
        </div>
        <label className="test-mode-toggle">
          <input
            type="checkbox"
            checked={testMode}
            onChange={(event) => setTestMode(event.target.checked)}
          />
          Test mode (local payload log)
        </label>
      </div>

      <div className="progress-wrap" aria-label="Form progress">
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="progress-dots" aria-hidden="true">
          {formSteps.map((step, index) => (
            <span key={step.id} className={index <= currentStepIndex ? "is-active" : ""} />
          ))}
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStep.id}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
            exit={reducedMotion ? {} : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            className="step-content"
          >
            {currentStepIndex === 0 && (
              <>
                <div className="field-group">
                  <label htmlFor="name" className="field-label">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="field-control"
                    placeholder="Max Mustermann"
                    {...register("name")}
                  />
                  {parseMessage(errors.name?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.name?.message)}
                    </p>
                  )}
                </div>

                <fieldset className="field-group">
                  <legend className="field-label">Business type</legend>
                  <div className="radio-grid">
                    {businessTypeOptions.map((option) => (
                      <label key={option.value} className="radio-card">
                        <input type="radio" value={option.value} {...register("businessType")} />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {parseMessage(errors.businessType?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.businessType?.message)}
                    </p>
                  )}
                </fieldset>
              </>
            )}

            {currentStepIndex === 1 && (
              <>
                <div className="field-group">
                  <label htmlFor="question1" className="field-label">
                    Question 1
                  </label>
                  <input
                    id="question1"
                    type="text"
                    className="field-control"
                    placeholder="What is your biggest bottleneck right now?"
                    {...register("question1")}
                  />
                  {parseMessage(errors.question1?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.question1?.message)}
                    </p>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="field-control"
                    placeholder="name@company.com"
                    autoComplete="email"
                    {...register("email")}
                  />
                  {parseMessage(errors.email?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.email?.message)}
                    </p>
                  )}
                </div>
              </>
            )}

            {currentStepIndex === 2 && (
              <>
                <div className="field-group">
                  <label htmlFor="question2" className="field-label">
                    Question 2
                  </label>
                  <select id="question2" className="field-control" {...register("question2")}>
                    <option value="">Please select</option>
                    {question2Options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {parseMessage(errors.question2?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.question2?.message)}
                    </p>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="phone" className="field-label">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="text"
                    className="field-control"
                    placeholder="+49 30 1234567"
                    autoComplete="tel"
                    {...register("phone")}
                  />
                  {parseMessage(errors.phone?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.phone?.message)}
                    </p>
                  )}
                </div>
              </>
            )}

            {currentStepIndex === 3 && (
              <>
                <fieldset className="field-group">
                  <legend className="field-label">Question 3</legend>
                  <div className="radio-grid">
                    {question3Options.map((option) => (
                      <label key={option.value} className="radio-card">
                        <input type="radio" value={option.value} {...register("question3")} />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {parseMessage(errors.question3?.message) && (
                    <p className="field-error" role="alert">
                      {parseMessage(errors.question3?.message)}
                    </p>
                  )}
                </fieldset>

                <label className="consent-row">
                  <input type="checkbox" {...register("consent")} />
                  <span>
                    I agree to the processing of my data according to the{" "}
                    <Link href="/privacy">Privacy Policy</Link>.
                  </span>
                </label>
                {parseMessage(errors.consent?.message) && (
                  <p className="field-error" role="alert">
                    {parseMessage(errors.consent?.message)}
                  </p>
                )}

                <div className="review-box">
                  <h3>Summary</h3>
                  <p>
                    <strong>Name:</strong> {values.name || "-"}
                  </p>
                  <p>
                    <strong>Business type:</strong> {values.businessType || "-"}
                  </p>
                  <p>
                    <strong>Question 1:</strong> {values.question1 || "-"}
                  </p>
                  <p>
                    <strong>Email:</strong> {values.email || "-"}
                  </p>
                  <p>
                    <strong>Question 2:</strong> {values.question2 || "-"}
                  </p>
                  <p>
                    <strong>Phone:</strong> {values.phone || "-"}
                  </p>
                  <p>
                    <strong>Question 3:</strong> {values.question3 || "-"}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="form-actions">
          {currentStepIndex > 0 ? (
            <motion.button
              type="button"
              className="btn-secondary"
              onClick={goBack}
              disabled={isSubmitting}
              {...interactionProps}
            >
              Back
            </motion.button>
          ) : (
            <span aria-hidden="true" />
          )}

          {!isLastStep ? (
            <motion.button
              type="button"
              className="btn-primary"
              onClick={goNext}
              disabled={isSubmitting}
              {...interactionProps}
            >
              Next
            </motion.button>
          ) : (
            <motion.button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              {...interactionProps}
            >
              {isSubmitting ? "Validating..." : "Submit"}
            </motion.button>
          )}
        </div>
      </form>

      {submitState.status !== "idle" && submitState.message && (
        <p
          className={
            submitState.status === "success"
              ? "submit-message submit-message--success"
              : "submit-message submit-message--error"
          }
          role="status"
        >
          {submitState.message}
        </p>
      )}

      {testMode && localPayload && (
        <div className="test-payload">
          <p>Test mode output:</p>
          <pre>{JSON.stringify(localPayload, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

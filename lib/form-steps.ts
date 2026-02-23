import type { LeadFormValues } from "@/lib/form-schema";

export type FormFieldKey = keyof LeadFormValues;

export type FormStep = {
  id: string;
  title: string;
  description: string;
  fields: FormFieldKey[];
};

export const formSteps: FormStep[] = [
  {
    id: "step-1",
    title: "Step 1: Basics",
    description: "Let's start with the core details.",
    fields: ["name", "businessType"],
  },
  {
    id: "step-2",
    title: "Step 2: Goals",
    description: "A quick look at what you want to achieve.",
    fields: ["question1", "email"],
  },
  {
    id: "step-3",
    title: "Step 3: Timing",
    description: "Timeline and contact details for next steps.",
    fields: ["question2", "phone"],
  },
  {
    id: "step-4",
    title: "Step 4: Qualification",
    description: "Final qualification and privacy consent.",
    fields: ["question3", "consent"],
  },
];

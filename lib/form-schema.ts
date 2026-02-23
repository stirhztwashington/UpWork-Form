import { z } from "zod";

export const businessTypeOptions = [
  { value: "agency", label: "Agency" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "coach", label: "Coaching / Consulting" },
  { value: "local", label: "Local Business" },
  { value: "saas", label: "SaaS / Tech" },
] as const;

export const question2Options = [
  { value: "immediately", label: "Start immediately" },
  { value: "30_days", label: "Within the next 30 days" },
  { value: "90_days", label: "Within the next 90 days" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const question3Options = [
  { value: "under_5k", label: "Under EUR 5,000/month" },
  { value: "5k_20k", label: "EUR 5,000 - EUR 20,000/month" },
  { value: "20k_plus", label: "Over EUR 20,000/month" },
] as const;

export const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name."),
  businessType: z.enum(
    businessTypeOptions.map((option) => option.value) as [
      (typeof businessTypeOptions)[number]["value"],
      ...(typeof businessTypeOptions)[number]["value"][],
    ],
    {
      message: "Please select a business type.",
    },
  ),
  question1: z
    .string()
    .trim()
    .min(3, "Please answer Question 1."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  question2: z
    .string()
    .trim()
    .min(1, "Please select an option for Question 2.")
    .refine(
      (value) =>
        question2Options.some((option) => option.value === value),
      "Please select a valid option for Question 2.",
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value.replace(/\D/g, "").length >= 7,
      "Please enter a valid phone number (at least 7 digits).",
    ),
  question3: z.enum(
    question3Options.map((option) => option.value) as [
      (typeof question3Options)[number]["value"],
      ...(typeof question3Options)[number]["value"][],
    ],
    {
      message: "Please select an option for Question 3.",
    },
  ),
  consent: z.boolean().refine((value) => value, {
    message: "Please agree to the data processing policy.",
  }),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export function sanitizeLeadForLog(payload: LeadFormValues) {
  const normalizedPhone = payload.phone.replace(/\D/g, "");
  const domain = payload.email.split("@")[1] ?? "unbekannt";

  return {
    ...payload,
    name: `[laenge:${payload.name.trim().length}]`,
    email: `***@${domain}`,
    phone: normalizedPhone ? `***${normalizedPhone.slice(-2)}` : "***",
  };
}

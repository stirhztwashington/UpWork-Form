import { NextResponse } from "next/server";

import { leadFormSchema, sanitizeLeadForLog } from "@/lib/form-schema";

export async function POST(request: Request) {
  try {
    const payload: unknown = await request.json();
    const parsed = leadFormSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Form validation failed.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const sanitizedPayload = sanitizeLeadForLog(parsed.data);

    if (process.env.NODE_ENV === "production") {
      console.info("[api/contact] demo payload received", {
        submittedAt: new Date().toISOString(),
        fields: Object.keys(parsed.data),
      });
    } else {
      console.info("[api/contact] demo payload", sanitizedPayload);
    }

    return NextResponse.json({
      ok: true,
      message: "Payload is valid (demo validation).",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request. JSON could not be processed.",
      },
      { status: 400 },
    );
  }
}

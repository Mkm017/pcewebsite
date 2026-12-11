import { z } from "zod";
import { contactSchema } from "@/lib/validation/contact";

/**
 * Receives enquiries from the contact form.
 * TODO: persist to MongoDB (e.g. an `enquiries` collection) and/or notify the admissions inbox.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ ok: false, errors: z.flattenError(result.error).fieldErrors }, { status: 422 });
  }

  console.info("[contact] new enquiry", { subject: result.data.subject });
  return Response.json({ ok: true });
}

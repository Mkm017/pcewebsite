"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button, SelectField, TextAreaField, TextField } from "@/components/ui";
import { contactSchema, enquirySubjects, type ContactFieldErrors } from "@/lib/validation/contact";

type Status = "idle" | "submitting" | "success" | "error";

/** Enquiry form: validates on the client with the same schema the API route enforces. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const payload = (await response.json()) as { ok: boolean; errors?: ContactFieldErrors };
      if (!response.ok || !payload.ok) {
        setErrors(payload.errors ?? {});
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center py-16 text-center">
        <CheckCircle2 className="size-14 text-green-600" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-ink">Thank you for reaching out!</h3>
        <p className="mt-2 text-muted">Our team will get back to you shortly.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField id="name" label="Full Name" autoComplete="name" error={errors.name?.[0]} />
      <TextField id="email" label="Email Address" type="email" autoComplete="email" error={errors.email?.[0]} />
      <TextField id="phone" label="Phone Number" type="tel" autoComplete="tel" error={errors.phone?.[0]} />
      <SelectField id="subject" label="Subject" placeholder="Select a subject" options={enquirySubjects} error={errors.subject?.[0]} />
      <TextAreaField id="message" label="Message" className="sm:col-span-2" error={errors.message?.[0]} />

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" variant="secondary" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send Message"}
        </Button>
        {status === "error" && (
          <p role="alert" className="text-sm text-accent">
            Something went wrong. Please check the form and try again.
          </p>
        )}
      </div>
    </form>
  );
}

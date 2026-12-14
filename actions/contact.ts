"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { isRateLimited } from "@/lib/rate-limit";
import { collectFieldErrors, contactSchema } from "@/lib/validation";
import { SITE } from "@/lib/site";

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: ContactFieldErrors;
  values?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
};

const MIN_FILL_TIME_MS = 3000;

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // 1. Honeypot — real users never see this field.
  if (String(formData.get("company") ?? "").length > 0) {
    return { status: "success", message: "Thanks — your message is on its way." };
  }

  // 2. Timing — a form filled in under three seconds is a bot.
  const startedAt = Number(formData.get("startedAt") ?? 0);
  if (!startedAt || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return {
      status: "error",
      message: "That was quick. Please take a moment and try again.",
      values,
    };
  }

  // 3. Server-side validation.
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: collectFieldErrors(parsed.error),
      values,
    };
  }

  // 4. Rate limiting.
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(`contact:${ip}`)) {
    return {
      status: "error",
      message:
        "Too many messages from this connection. Please try again later, or email directly.",
      values,
    };
  }

  // 5. Optional Cloudflare Turnstile.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = String(formData.get("cf-turnstile-response") ?? "");
    if (!token) {
      return {
        status: "error",
        message: "Please complete the verification check and try again.",
        values,
      };
    }
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret: turnstileSecret, response: token }),
      },
    )
      .then((response) => response.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));

    if (!verification.success) {
      return {
        status: "error",
        message: "The verification check failed. Please try again.",
        values,
      };
    }
  }

  // 6. Send.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? SITE.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey) {
    console.error(
      "[contact] RESEND_API_KEY is not set — message was not sent.",
      parsed.data,
    );
    return {
      status: "error",
      message: `Email is not configured on this deployment yet. Please write to ${SITE.email} directly.`,
      values,
    };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: `Learn with Lawgically <${from}>`,
    to: [to],
    replyTo: parsed.data.email,
    subject: `[Learn with Lawgically] ${parsed.data.subject}`,
    text: [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Subject: ${parsed.data.subject}`,
      "",
      parsed.data.message,
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error", error);
    return {
      status: "error",
      message: `Something went wrong sending that. Please try again, or email ${SITE.email}.`,
      values,
    };
  }

  return {
    status: "success",
    message: "Thanks for writing — your message is on its way.",
  };
}

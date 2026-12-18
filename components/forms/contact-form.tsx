"use client";

import { useActionState, useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { sendContactMessage, type ContactState } from "@/actions/contact";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-[11px] text-red-600/90" role="alert">
      {children}
    </p>
  );
}

export function ContactForm({ className }: { className?: string }) {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const [startedAt, setStartedAt] = useState(0);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const errors = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "flex h-full flex-col items-start justify-center gap-4 rounded-[28px] border border-navy/10 bg-white p-8 sm:p-12",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="size-7 text-brass-deep" />
        <h3 className="font-serif text-3xl tracking-tight text-navy">
          Message sent.
        </h3>
        <p className="max-w-sm text-ink/70">{state.message}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 rounded-full border border-navy/25 px-6 py-3 text-sm font-semibold text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-paper"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-[28px] border border-navy/10 bg-white p-6 sm:p-10",
        className,
      )}
    >
      <form action={formAction} className="grid gap-8 sm:grid-cols-2" noValidate>
        <input type="hidden" name="startedAt" value={startedAt} />

        {/* Honeypot — hidden from people, tempting to bots. */}
        <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            defaultValue={state.values?.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
          <FieldError id="name-error">{errors.name}</FieldError>
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.values?.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          <FieldError id="email-error">{errors.email}</FieldError>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            name="subject"
            placeholder="What's this about?"
            defaultValue={state.values?.subject}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            required
          />
          <FieldError id="subject-error">{errors.subject}</FieldError>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell me a little about yourself and how I can help."
            defaultValue={state.values?.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
          />
          <FieldError id="message-error">{errors.message}</FieldError>
        </div>

        {state.status === "error" && state.message ? (
          <p
            className="rounded-xl border border-red-500/20 bg-red-50 px-4 py-3 text-[12.5px] text-red-700 sm:col-span-2"
            role="alert"
          >
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink/60">
            Goes straight to Hasnane&rsquo;s inbox. No newsletters, no lists.
          </p>

          <button
            type="submit"
            disabled={pending}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-7 py-4 text-sm font-semibold text-paper transition-[background-color,transform] duration-300 hover:bg-navy-deep active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60"
          >
            {pending ? (
              <>
                Sending
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              </>
            ) : (
              <>
                Send message
                <Send
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

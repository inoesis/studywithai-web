"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ApiError, publicQuery } from "@/lib/graphql/public";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { primaryBtn } from "./content";

const field = "bg-white border-line text-base";

// Public, no login. Backend: STAI-83. `website` is a honeypot real visitors leave empty.
const SEND_CONTACT_MESSAGE = /* GraphQL */ `
  mutation SendContactMessage($input: ContactMessageInput!) {
    sendContactMessage(input: $input)
  }
`;
const GENERIC_ERROR = "Something went wrong. Please try again.";

export function ContactForm() {
  const [fetching, setFetching] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const input = {
      name: String(f.get("name") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      message: String(f.get("message") ?? "").trim(),
      website: String(f.get("website") ?? ""),
    };
    setFetching(true);
    try {
      const data = await publicQuery<{ sendContactMessage: boolean }>(
        SEND_CONTACT_MESSAGE,
        { input },
      );
      if (data.sendContactMessage) setSentTo(input.email);
      else setError(GENERIC_ERROR);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : GENERIC_ERROR);
    } finally {
      setFetching(false);
    }
  }

  if (sentTo) {
    return (
      <p role="status" className="text-center text-lg text-ink-soft">
        Thanks! We&apos;ll reply to{" "}
        <strong className="text-ink">{sentTo}</strong> soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={field}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className={field}
        />
      </div>
      {/* Honeypot: hidden from people, filled in by bots; the API drops those messages. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={fetching}
        className={cn(
          primaryBtn,
          "justify-center rounded-[10px] px-6 py-3 text-[15px] disabled:opacity-60 sm:self-end",
        )}
      >
        {fetching ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

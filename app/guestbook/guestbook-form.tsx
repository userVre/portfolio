"use client";

import { useActionState } from "react";
import { guestbookRules } from "../../lib/guestbook-rules";
import { submitGuestbookEntry, type GuestbookFormState } from "./actions";

const initialState: GuestbookFormState = { status: "idle", message: "" };

export function GuestbookForm() {
  const [state, formAction, pending] = useActionState(submitGuestbookEntry, initialState);

  return (
    <form className="gb-form" action={formAction}>
      <div className="gb-field">
        <label htmlFor="gb-name">Name</label>
        <input
          id="gb-name"
          name="name"
          type="text"
          required
          minLength={guestbookRules.name.min}
          maxLength={guestbookRules.name.max}
          autoComplete="name"
          placeholder="Your name"
        />
      </div>

      <div className="gb-field">
        <label htmlFor="gb-message">Note</label>
        <textarea
          id="gb-message"
          name="message"
          required
          rows={4}
          minLength={guestbookRules.message.min}
          maxLength={guestbookRules.message.max}
          placeholder="What brought you here?"
        />
      </div>

      <div className="gb-form-foot">
        <button className="btn btn--lime magnetic" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Sign the guestbook"}
        </button>
        <span className="gb-hint" aria-hidden="true">
          {guestbookRules.message.max} characters max
        </span>
      </div>

      <p className="gb-status" data-state={state.status} role="status" aria-live="polite">
        {state.message}
      </p>
    </form>
  );
}
export type GuestbookInput = {
  name: string;
  message: string;
};

export const guestbookRules = {
  name: { min: 2, max: 60 },
  message: { min: 4, max: 280 },
} as const;

/** Shared, dependency-free validation so the form and the server agree. */
export function parseGuestbookInput(
  input: GuestbookInput
): { ok: true; value: GuestbookInput } | { ok: false; error: string } {
  const name = input.name.trim().replace(/\s+/g, " ");
  const message = input.message.trim().replace(/\s+/g, " ");

  if (name.length < guestbookRules.name.min) {
    return { ok: false, error: "Add a name so people know who wrote it." };
  }
  if (name.length > guestbookRules.name.max) {
    return { ok: false, error: `Keep the name under ${guestbookRules.name.max} characters.` };
  }
  if (message.length < guestbookRules.message.min) {
    return { ok: false, error: `Write at least ${guestbookRules.message.min} characters.` };
  }
  if (message.length > guestbookRules.message.max) {
    return { ok: false, error: `Keep the note under ${guestbookRules.message.max} characters.` };
  }

  return { ok: true, value: { name, message } };
}
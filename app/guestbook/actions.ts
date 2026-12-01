"use server";

import { revalidatePath } from "next/cache";
import { createGuestbookEntry } from "../../lib/guestbook";
import { parseGuestbookInput } from "../../lib/guestbook-rules";

export type GuestbookFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitGuestbookEntry(
  _previousState: GuestbookFormState,
  formData: FormData
): Promise<GuestbookFormState> {
  const parsed = parseGuestbookInput({
    name: String(formData.get("name") ?? ""),
    message: String(formData.get("message") ?? ""),
  });

  if (!parsed.ok) {
    return { status: "error", message: parsed.error };
  }

  try {
    await createGuestbookEntry(parsed.value);
  } catch (error) {
    console.error("Guestbook insert failed:", error);
    return {
      status: "error",
      message: "That note could not be saved. Please try again in a moment.",
    };
  }

  revalidatePath("/guestbook");

  return { status: "success", message: "Signed. Thanks for stopping by." };
}
import type { Metadata } from "next";
import Link from "next/link";
import { listGuestbookEntries, type GuestbookEntry } from "../../lib/guestbook";
import { GuestbookForm } from "./guestbook-form";
import { GuestbookStyles } from "./guestbook-styles";

export const metadata: Metadata = {
  title: "Guestbook — Ismail Abelouas",
  description:
    "Leave a name and a note on the portfolio guestbook. Every note is saved in Postgres and shown here.",
};

// The guestbook reads live rows on every request.
export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function GuestbookPage() {
  let entries: GuestbookEntry[] = [];
  let loadFailed = false;

  try {
    entries = await listGuestbookEntries();
  } catch (error) {
    console.error("Guestbook read failed:", error);
    loadFailed = true;
  }

  return (
    <main className="gb">
      <GuestbookStyles />
      <div className="gb-inner">
        <header className="gb-nav">
          <Link href="/" className="gb-brand" aria-label="Ismail Abelouas, home">
            <span className="gb-mark">IA</span>
            <span>Ismail Abelouas</span>
          </Link>
          <Link href="/#contact" className="gb-back">
            Start a project ↗
          </Link>
        </header>

        <section className="gb-hero">
          <p className="eyebrow">
            <span>06</span> Guestbook
          </p>
          <h1>
            Leave a <em>note.</em>
          </h1>
          <p className="gb-lead">
            A name and a line about what you are building. Every note is saved in
            Postgres and shows up here straight away.
          </p>
          <GuestbookForm />
        </section>

        <section className="gb-entries" aria-labelledby="gb-entries-heading">
          <div className="gb-entries-head">
            <h2 id="gb-entries-heading">Recent notes</h2>
            <span className="gb-count">
              {loadFailed
                ? "unavailable"
                : `${entries.length} ${entries.length === 1 ? "note" : "notes"}`}
            </span>
          </div>

          {loadFailed ? (
            <p className="gb-empty gb-empty--error" role="status">
              The guestbook could not load. Refresh in a minute.
            </p>
          ) : entries.length === 0 ? (
            <p className="gb-empty">No notes yet — the first one is yours.</p>
          ) : (
            <ul className="gb-list">
              {entries.map((entry) => (
                <li className="gb-entry" key={entry.id}>
                  <div className="gb-entry-top">
                    <span className="gb-entry-name">{entry.name}</span>
                    <time className="gb-entry-date" dateTime={entry.createdAt}>
                      {dateFormat.format(new Date(entry.createdAt))}
                    </time>
                  </div>
                  <p>{entry.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
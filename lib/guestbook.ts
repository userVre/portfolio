import { getPool } from "./db";
import type { GuestbookInput } from "./guestbook-rules";

export type { GuestbookInput };

export type GuestbookEntry = {
  id: number;
  name: string;
  message: string;
  createdAt: string;
};

type GuestbookRow = {
  id: string;
  name: string;
  message: string;
  created_at: Date;
};

function toEntry(row: GuestbookRow): GuestbookEntry {
  return {
    id: Number(row.id),
    name: row.name,
    message: row.message,
    createdAt: row.created_at.toISOString(),
  };
}

export async function listGuestbookEntries(limit = 30): Promise<GuestbookEntry[]> {
  const { rows } = await getPool().query<GuestbookRow>(
    `select id, name, message, created_at
       from guestbook_entries
      order by created_at desc, id desc
      limit $1`,
    [limit]
  );

  return rows.map(toEntry);
}

export async function createGuestbookEntry(input: GuestbookInput): Promise<GuestbookEntry> {
  const { rows } = await getPool().query<GuestbookRow>(
    `insert into guestbook_entries (name, message)
     values ($1, $2)
     returning id, name, message, created_at`,
    [input.name, input.message]
  );

  return toEntry(rows[0]);
}
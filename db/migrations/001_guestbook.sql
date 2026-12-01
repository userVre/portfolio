-- Guestbook: one table for the notes visitors leave on the site.
-- Applied by scripts/db-migrate.mjs in name order.

create table if not exists guestbook_entries (
  id bigint generated always as identity primary key,
  name text not null,
  message text not null,
  created_at timestamptz not null default now()
);
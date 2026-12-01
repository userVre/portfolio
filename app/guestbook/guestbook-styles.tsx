// Page-scoped styles for the guestbook route, kept in code so the route ships one file.
const guestbookCss = `.gb {
  min-height: 100vh;
  padding: clamp(1.6rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem) clamp(4rem, 10vw, 7rem);
}

.gb-inner {
  width: min(100%, 900px);
  margin: 0 auto;
}

.gb-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.2rem;
  border-bottom: 1px solid var(--line);
}

.gb-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.gb-mark {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  font: 600 0.72rem var(--font-mono);
  letter-spacing: 0.08em;
}

.gb-back {
  color: var(--muted);
  font: 500 0.68rem var(--font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition: color 0.25s var(--ease);
}

.gb-back:hover {
  color: var(--lime);
}

.gb-hero {
  padding-top: clamp(2.5rem, 7vw, 5rem);
}

.gb-hero h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.7rem, 9vw, 5.2rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
}

.gb-hero h1 em {
  color: var(--lime);
  font-family: var(--font-serif);
  font-style: italic;
}

.gb-lead {
  max-width: 48ch;
  margin: 0;
  color: var(--muted);
}

.gb-form {
  display: grid;
  gap: 1.1rem;
  margin-top: clamp(2rem, 5vw, 2.75rem);
  padding: clamp(1.2rem, 3vw, 1.9rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg-2);
}

.gb-field {
  display: grid;
  gap: 0.45rem;
}

.gb-field label {
  color: var(--muted);
  font: 500 0.68rem var(--font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.gb-field input,
.gb-field textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg-3);
  color: var(--cream);
  font: inherit;
  resize: vertical;
  transition: border-color 0.25s var(--ease), background 0.25s var(--ease);
}

.gb-field input:focus,
.gb-field textarea:focus {
  border-color: var(--line-strong);
  background: var(--bg-2);
  outline: none;
}

.gb-form-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
}

.gb-hint,
.gb-count {
  color: var(--muted);
  font: 500 0.68rem var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.gb-status {
  min-height: 1.1em;
  margin: 0;
  font: 500 0.74rem var(--font-mono);
}

.gb-status[data-state="error"] {
  color: var(--coral);
}

.gb-status[data-state="success"] {
  color: var(--lime);
}

.gb-entries {
  margin-top: clamp(3rem, 8vw, 5rem);
}

.gb-entries-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--line);
}

.gb-entries-head h2 {
  margin: 0;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.gb-list {
  display: grid;
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.gb-entry {
  padding: 1.1rem 1.2rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--bg-2);
}

.gb-entry-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.gb-entry-name {
  font-weight: 600;
}

.gb-entry-date {
  color: var(--muted);
  font: 500 0.66rem var(--font-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}

.gb-entry p {
  margin: 0.5rem 0 0;
  color: rgba(243, 239, 228, 0.82);
}

.gb-empty {
  margin: 1rem 0 0;
  padding: 1.3rem 1.2rem;
  border: 1px dashed var(--line-strong);
  border-radius: 18px;
  color: var(--muted);
}

.gb-empty--error {
  border-color: rgba(255, 95, 61, 0.4);
  color: var(--coral);
}

.gb-skeleton {
  height: 5.2rem;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--bg-2);
  animation: gb-pulse 1.4s var(--ease) infinite alternate;
}

@keyframes gb-pulse {
  from {
    opacity: 0.45;
  }
  to {
    opacity: 0.9;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gb-skeleton {
    animation: none;
  }
}`;

export function GuestbookStyles() {
  return <style dangerouslySetInnerHTML={{ __html: guestbookCss }} />;
}

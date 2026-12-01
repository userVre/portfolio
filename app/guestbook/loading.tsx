import { GuestbookStyles } from "./guestbook-styles";

export default function GuestbookLoading() {
  return (
    <main className="gb" aria-busy="true">
      <GuestbookStyles />
      <div className="gb-inner">
        <p className="gb-count">Loading the guestbook…</p>
        <ul className="gb-list">
          {[0, 1, 2].map((row) => (
            <li className="gb-skeleton" key={row} />
          ))}
        </ul>
      </div>
    </main>
  );
}
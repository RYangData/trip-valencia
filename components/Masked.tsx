import { Fragment } from "react";

/**
 * Draws text from the data files, turning every `⟦kind⟧` marker into a chip
 * that says the value was hidden on purpose. The real values (booking refs,
 * street address, phone, listing) are not in the source at all.
 */
export function Masked({ text }: { text: string }) {
  const parts = text.split(/⟦([^⟧]+)⟧/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="masked">
            {part} hidden<span className="sr-only"> for privacy</span>
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

/**
 * The Booking.com confirmation used to be embedded here. It carries the guest
 * name, booking number and price, so the file now lives in `_private/` (not
 * deployed) and this shows a plain hidden state instead.
 */
export function BookingProof() {
  return (
    <p className="mt-4">
      <span className="masked">
        document hidden<span className="sr-only"> for privacy</span>
      </span>
    </p>
  );
}

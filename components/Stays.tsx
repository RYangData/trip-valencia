import { stays } from "@/lib/stays";
import { Reveal } from "./Reveal";
import { Masked } from "./Masked";
import { BookingProof } from "./BookingProof";

export function Stays() {
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {stays.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <article className="card flex h-full flex-col">
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.image}
                  alt={`Photo from the listing: ${s.name}`}
                  loading="lazy"
                  className="card-img h-44 w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="t-h2">{s.name}</h3>
                  <span className="tag mt-1">{s.nights}</span>
                </div>
                <p className="t-label mt-1">{s.dates}</p>

                <dl className="facts mt-4">
                  {[
                    ["In", s.checkIn],
                    ["Out", s.checkOut],
                    ["Room", s.room],
                    ["Where", s.address],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="t-label is-sea">{k}</dt>
                      <dd className="t-body">
                        <Masked text={v} />
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="dots mt-4 flex-1 space-y-2">
                  {s.notes.map((n) => (
                    <li key={n} className="t-body">
                      <Masked text={n} />
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.link && (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-solid"
                    >
                      {s.link.label}
                    </a>
                  )}
                  <a
                    href={s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-quiet"
                  >
                    Maps ↗
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="card mt-4 p-5">
          <h3 className="t-h3">Proof of booking</h3>
          <p className="t-body mt-1">
            The Booking.com confirmation for the Vincci Lys. It names the
            guest, the booking and the price, so it is kept off the public
            site.
          </p>
          <BookingProof />
        </div>
      </Reveal>
    </>
  );
}

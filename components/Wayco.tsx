import { waycoSites, waycoNotes } from "@/lib/wayco";
import { Reveal } from "./Reveal";

export function Wayco() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {waycoSites.map((s, i) => (
          <Reveal key={s.id} delay={Math.min(i, 4) * 0.05}>
            <article className="card flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="t-h2">{s.name}</h3>
                  <p className="t-label mt-1">{s.fromHotel}</p>
                </div>
                <p className="text-right">
                  <span className="t-h2 block">{s.dayPass.split(" ")[0]}</span>
                  <span className="t-label is-sea">Day pass</span>
                </p>
              </div>

              {s.pick && <p className="tag mt-3 whitespace-normal">{s.pick}</p>}

              <dl className="facts mt-4">
                <Row k="Where" v={`${s.address} · ${s.area}`} />
                <Row k="Hours" v={s.hours} />
                <Row k="Day" v={s.dayPass} />
                {s.bono && <Row k="10-day" v={s.bono} />}
                <Row k="Half day" v={s.halfDay.join(" · ")} />
              </dl>

              {s.extras && <p className="t-body mt-4 flex-1">{s.extras}</p>}

              <div className="mt-5 flex flex-wrap gap-2">
                {s.buy && (
                  <a
                    href={s.buy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid"
                  >
                    Buy day pass ↗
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
                <a
                  href={s.page}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  Site ↗
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <ul className="dots card mt-4 grid gap-x-6 gap-y-2 p-5 sm:grid-cols-2">
          {waycoNotes.map((n) => (
            <li key={n} className="t-body">
              {n}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="t-label is-sea">{k}</dt>
      <dd className="t-body">{v}</dd>
    </div>
  );
}

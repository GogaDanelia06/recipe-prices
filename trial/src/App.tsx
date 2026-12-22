import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  discount, KCAL_PER_SERVING, lari, payTotal, PRODUCTS, T, usedTotal, WAYS, type Lang,
} from "./data";
import type { Labels } from "./Scene";

const Scene = lazy(() => import("./Scene"));
const FEATURED = new Set(["chicken", "rice", "tomato"]);
const ALL = PRODUCTS.length;

function hasWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/** Without 3D the page still shows the headline, prices and total. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function App() {
  const [lang, setLang] = useState<Lang>("ka");
  const [stage, setStage] = useState({ building: false, landed: 0 });
  const [visible, setVisible] = useState(true);
  const [webgl] = useState(hasWebGL);
  const still = useReducedMotion() || !webgl;
  const track = useRef<HTMLElement>(null);
  const labels: Labels = useRef({});

  const landed = still ? ALL : stage.landed;
  const building = !still && stage.building;
  const done = landed === ALL;
  const onStage = useCallback((next: boolean, count: number) => setStage({ building: next, landed: count }), []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!track.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  const build = () => {
    if (!track.current) return;
    const { offsetTop, offsetHeight } = track.current;
    window.scrollTo({ top: offsetTop + offsetHeight - window.innerHeight, behavior: "smooth" });
  };

  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">{T.brand[lang]}</a>
        <nav aria-label={T.menu[lang]}>
          {WAYS.map((way) => <a key={way.id} href={`#${way.id}`}>{way.nav[lang]}</a>)}
        </nav>
        <button className="lang" lang={lang === "ka" ? "en" : "ka"} onClick={() => setLang(lang === "ka" ? "en" : "ka")}>
          {lang === "ka" ? "English" : "ქართული"}
        </button>
      </header>

      <main id="top">
        <section ref={track} className={still ? "track still" : "track"}>
          <div className="panel" data-building={building}>
            <svg className="shape wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <path d="M85 0C76 5 80 21 76.500 30C71 43 67 45 69 62C71 85 54 81 51.500 100H100V0Z" />
            </svg>
            <svg className="shape tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <path d="M100 47C78 49 90 63 60 69C30 75 34 90 6 100H100Z" />
            </svg>

            <div className="canvas">
              {webgl && <SceneBoundary><Suspense fallback={null}>
                <Scene track={track} labels={labels} still={still} visible={visible} onStage={onStage} />
              </Suspense></SceneBoundary>}
            </div>

            <div className="labels" aria-hidden>
              {PRODUCTS.map((p) => (
                <span key={p.id} className="tag" data-featured={FEATURED.has(p.id)} ref={(el) => { labels.current[p.id] = el; }}>
                  {p.name[lang].split(",")[0]} <b>{lari(p.price)}</b>
                  {discount(p) > 0 && <em>−{discount(p)}%</em>}
                </span>
              ))}
            </div>

            <div className="copy intro" inert={building}>
              <h1><span>{T.headA[lang]}</span> <i>{T.headB[lang]}</i></h1>
              <p>{T.sub[lang]}</p>
              {!still && <button className="primary" onClick={build}>{T.cta[lang]}</button>}
              <dl className="facts">
                <div><dt>{T.servings[lang]}</dt><dd>{lari(payTotal(ALL))}</dd></div>
                <div><dt>{T.products[lang]}</dt><dd>{ALL}</dd></div>
                <div><dt>{T.kcal[lang]}</dt><dd>≈{KCAL_PER_SERVING}</dd></div>
              </dl>
            </div>

            <div className="copy receipt" inert={!building && !still}>
              <h2>{T.dish[lang]}, {T.servings[lang]}</h2>
              <ul>
                {PRODUCTS.map((p, i) => (
                  <li key={p.id} data-in={i < landed}>
                    <span>{p.name[lang]}</span>
                    <small>{T.store[lang]} {p.store}</small>
                    {p.oldPrice ? <s>{lari(p.oldPrice)}</s> : <span />}
                    <b>{lari(p.price)}</b>
                  </li>
                ))}
              </ul>
              <div className="total">
                <span>{T.pay[lang]}</span>
                <strong>{lari(payTotal(landed))}</strong>
              </div>
              <div className="after" data-in={done}>
                <span>{T.used[lang]}: {lari(usedTotal)}</span>
                {!still && <button inert={!done} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{T.replay[lang]}</button>}
              </div>
            </div>

            <span className="demo">{T.demo[lang]}</span>
          </div>
        </section>

        <section className="ways">
          <h2>{T.waysTitle[lang]}</h2>
          <ul>
            {WAYS.map((way) => (
              <li key={way.id} id={way.id}><h3>{way.title[lang]}</h3><p>{way.body[lang]}</p></li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

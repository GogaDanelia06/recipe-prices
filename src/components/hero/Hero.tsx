"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { formatLari } from "@/domain/money";
import type { Lang } from "@/domain/types";
import { t } from "@/i18n/dictionary";
import styles from "./Hero.module.css";
import type { Labels } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
/** Only these carry a price label before the scroll starts, to keep the picture calm. */
const LABELLED = new Set(["chicken", "rice", "cherry-tomato"]);

export interface HeroProduct {
  id: string;
  name: string;
  pack: string;
  store: string;
  /** Null when no store has a price for it today. */
  pay: number | null;
  oldPay?: number;
}

interface Props {
  lang: Lang;
  recipeId: string;
  recipeName: string;
  products: HeroProduct[];
  used: number;
  kcal: number;
  /** How old the prices are, or that they are invented. */
  note: ReactNode;
}

/** A phone on its side is too low for the bill and the bowl, so it gets the still version too. */
const motionQuery = "(prefers-reduced-motion: reduce), (orientation: landscape) and (max-height: 500px)";
const watchMotion = (notify: () => void) => {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const never = () => () => {};

let webgl: boolean | undefined;
const hasWebGL = () => (webgl ??= Boolean(document.createElement("canvas").getContext("webgl2")));

/** If the 3D scene breaks while running, the picture takes its place. */
class Fallback extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Hero({ lang, recipeId, recipeName, products, used, kcal, note }: Props) {
  const words = t(lang);
  const reduced = useSyncExternalStore(watchMotion, () => matchMedia(motionQuery).matches, () => false);
  const canDraw = useSyncExternalStore(never, hasWebGL, () => null);
  const [broken, setBroken] = useState(false);
  const [stage, setStage] = useState({ building: false, landed: 0 });
  const [visible, setVisible] = useState(true);
  const [floor, setFloor] = useState(0);
  const track = useRef<HTMLElement>(null);
  const receipt = useRef<HTMLDivElement>(null);
  const labels: Labels = useRef({});

  const picture = canDraw === false || broken;
  const still = reduced || picture;
  const landed = still ? products.length : stage.landed;
  const building = !still && stage.building;
  const sum = (count: number) => products.slice(0, count).reduce((total, p) => total + (p.pay ?? 0), 0);
  const from = products.some((p) => p.pay === null) ? words.from : "";
  const onStage = useCallback((next: boolean, count: number) => setStage({ building: next, landed: count }), []);

  useEffect(() => {
    if (!track.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  // On phones the bowl and the dark shape start below the bill, however long it is.
  useEffect(() => {
    const bill = receipt.current;
    if (!bill) return;
    const observer = new ResizeObserver(() => setFloor(bill.offsetTop + bill.offsetHeight));
    observer.observe(bill);
    return () => observer.disconnect();
  }, []);

  const build = () => {
    if (!track.current) return;
    const { offsetTop, offsetHeight } = track.current;
    window.scrollTo({ top: offsetTop + offsetHeight - window.innerHeight, behavior: "smooth" });
  };

  return (
    <section ref={track} className={styles.track} data-still={still} data-testid="hero">
      <div className={styles.panel} data-building={building} style={floor ? { "--floor": `${floor}px` } as CSSProperties : undefined}>
        <svg className={`${styles.shape} ${styles.wide}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d="M85 0C76 5 80 21 76.5 30C71 43 67 45 69 62C71 85 54 81 51.5 100H100V0Z" />
        </svg>
        <svg className={`${styles.shape} ${styles.tall}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d="M100 0C78 4 90 30 60 42C30 53 34 81 6 100H100Z" />
        </svg>

        <div className={styles.canvas}>
          {picture && <Image className={styles.picture} data-testid="hero-still" src="/hero-still.webp" alt={recipeName} width={900} height={900} unoptimized />}
          {canDraw && !broken && (
            <Fallback onError={() => setBroken(true)}>
              <Scene track={track} labels={labels} still={still} floor={floor} visible={visible} onStage={onStage} />
            </Fallback>
          )}
        </div>

        <div className={styles.labels} aria-hidden>
          {products.map(({ id, name, pay, oldPay }) => (
            <span key={id} className={styles.tag} data-featured={LABELLED.has(id)} ref={(el) => { labels.current[id] = el; }}>
              {name} {pay !== null && <b>{formatLari(pay)}</b>}
              {pay !== null && oldPay && <em>−{Math.round((1 - pay / oldPay) * 100)}%</em>}
            </span>
          ))}
        </div>

        <div className={`${styles.copy} ${styles.intro}`} inert={building}>
          <h1><span>{words.heroA}</span> <i>{words.heroB}</i></h1>
          <p>{words.heroText}</p>
          {!still && <button className={styles.primary} onClick={build}>{words.build}</button>}
          <dl className={styles.facts}>
            <div><dt>{words.forTwo}</dt><dd>{from && `${from} `}{formatLari(sum(products.length))}</dd></div>
            <div><dt>{words.productsCount}</dt><dd>{products.length}</dd></div>
            <div><dt>{words.kcalServing}</dt><dd>≈{kcal}</dd></div>
          </dl>
        </div>

        <div ref={receipt} className={`${styles.copy} ${styles.receipt}`} inert={!building && !still}>
          <h2>{recipeName}, {words.forTwo}</h2>
          <ul>
            {products.map((p, i) => (
              <li key={p.id} data-in={i < landed}>
                <span>{p.pack}</span>
                <small>{p.store}</small>
                {p.oldPay ? <s>{formatLari(p.oldPay)}</s> : <span />}
                <b>{p.pay === null ? "–" : formatLari(p.pay)}</b>
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <span>{words.pay}{from && `, ${words.from}`}</span>
            <strong data-testid="hero-total">{formatLari(sum(landed))}</strong>
          </div>
          <div className={styles.after} data-in={landed === products.length} inert={landed !== products.length}>
            <span>{words.used}: {formatLari(used)}. {words.heroBasics}</span>
            <Link href={`/${lang}/recipes/${recipeId}`}>{words.openRecipe}</Link>
            {!still && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{words.replay}</button>}
          </div>
        </div>

        <div className={styles.demo}>{note}</div>
      </div>
    </section>
  );
}

import Link from "next/link";
import styles from "./not-found.module.css";

/** Next.js gives this page no address, so it speaks both languages. */
export default function NotFound() {
  return (
    <section className={styles.panel}>
      <h1>ეს გვერდი ვერ ვიპოვეთ</h1>
      <p lang="en">We could not find this page.</p>
      <Link href="/ka">მთავარი გვერდი / Home page</Link>
    </section>
  );
}

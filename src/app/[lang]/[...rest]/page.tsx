import { notFound } from "next/navigation";

/** Sends every unknown address to our own 404 page. */
export default function Unknown() {
  notFound();
}

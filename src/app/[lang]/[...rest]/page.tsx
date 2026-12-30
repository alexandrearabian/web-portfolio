import { notFound } from "next/navigation";

// Every address that isn't a page: proxy.ts puts the language in front,
// so the 404 comes in the visitor's own.
export default function Unknown() {
  notFound();
}

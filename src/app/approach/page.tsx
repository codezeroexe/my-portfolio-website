import type { Metadata } from "next";
import { Making } from "@/components/making";
import { Never } from "@/components/never";
import { Start } from "@/components/start";

export const metadata: Metadata = { title: "Approach" };

export default function Approach() {
  return (
    <>
      <section className="approach-head">
        <h1>Watch it get made</h1>
        <p>Scroll down and a small thing gets built. Scroll up and it never happened.</p>
      </section>
      <Making />
      <Never />
      <Start />
    </>
  );
}

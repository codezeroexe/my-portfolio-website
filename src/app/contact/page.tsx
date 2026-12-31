import type { Metadata } from "next";
import { SaySomething } from "@/components/say-something";

export const metadata: Metadata = { title: "Say something" };

export default function Contact() {
  return <SaySomething />;
}

import type { Metadata } from "next";
import { Studio } from "./studio";

export const metadata: Metadata = {
  title: "Project studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <Studio needsKey={process.env.NODE_ENV === "production"} />;
}

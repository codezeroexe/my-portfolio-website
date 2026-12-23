import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return <Skeleton lines={[["min(84vw, 780px)", "9dvh"], ["min(76vw, 700px)", "9dvh"], ["min(80vw, 740px)", "9dvh"], ["min(84vw, 520px)", "120px"], ["min(84vw, 640px)", "48px"]]} />;
}

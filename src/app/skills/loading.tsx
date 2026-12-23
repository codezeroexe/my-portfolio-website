import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return <Skeleton lines={[["min(60vw, 520px)", "12dvh"], ["min(84vw, 560px)", "80px"], ["min(84vw, 560px)", "80px"], ["min(84vw, 560px)", "80px"], ["min(84vw, 560px)", "80px"]]} />;
}

import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return <Skeleton lines={[["min(80vw, 760px)", "13dvh"], ["min(70vw, 420px)", "28px"], ["min(56vw, 300px)", "20px"], ["min(76vw, 440px)", "46px"]]} />;
}

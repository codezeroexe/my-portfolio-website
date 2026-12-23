import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return <Skeleton lines={[["min(80vw, 760px)", "13dvh"], ["min(88vw, 440px)", "172px"]]} />;
}

import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return <Skeleton className="justify-between" lines={[["min(80vw, 700px)", "13dvh"], ["min(88vw, 760px)", "9dvh"]]} />;
}

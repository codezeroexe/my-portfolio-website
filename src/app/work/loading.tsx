import { Skeleton } from "@/components/dg/blocks";

export default function Loading() {
  return (
    <Skeleton
      className="justify-center"
      lines={[["min(52vw, 560px)", "9dvh"], ["min(74vw, 800px)", "9dvh"], ["min(46vw, 500px)", "9dvh"], ["min(66vw, 700px)", "9dvh"], ["min(60vw, 380px)", "28px"]]}
    />
  );
}

import { Suspense } from "react";
import { WorkSheetRoute } from "@/components/work-sheet-route";

export default function WorkSheetPage() {
  return (
    <Suspense fallback={null}>
      <WorkSheetRoute />
    </Suspense>
  );
}

import { Suspense } from "react";
import { AIWrappedExperience } from "@/components/ai-wrapped/AIWrappedExperience";

export default function AIWrappedRoutePage() {
  return (
    <Suspense fallback={<div className="min-h-[100dvh] bg-[#040508]" />}>
      <AIWrappedExperience />
    </Suspense>
  );
}

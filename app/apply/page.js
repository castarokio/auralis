import { Suspense } from "react";
import { ApplicationFlow } from "@/components/ApplicationFlow";

export const metadata = {
  title: "Application Flow",
  description: "Frontend-only travel agency booking and application flow demo."
};

export default function ApplyPage() {
  return (
    <section className="section page-top">
      <div className="container">
        <Suspense fallback={<div className="application-card">Loading application...</div>}>
          <ApplicationFlow />
        </Suspense>
      </div>
    </section>
  );
}

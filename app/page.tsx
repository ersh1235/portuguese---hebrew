import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { buildDemoProgress, DEMO_VOCABULARY } from "@/lib/data/vocabulary";

export default function DashboardPage() {
  // In production: fetch from Supabase. Here we use demo data.
  const progress = buildDemoProgress();
  const dueCount = progress.length; // all demo cards are due
  const masteredCount = progress.filter((p) => p.leitner_box === 5).length;

  return (
    <div className="min-h-screen page-bg-pt pt-8">
      <BentoGrid
        dueCount={dueCount}
        totalWords={DEMO_VOCABULARY.length}
        masteredCount={masteredCount}
        progress={progress}
      />
    </div>
  );
}

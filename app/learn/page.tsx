import { PageHero } from '@/components/page-hero';
import { ProgressList } from '@/components/progress-list';
import { phases } from '@/data/site';

export default function LearnPage() {
  return (
    <>
      <PageHero
        label="Learn"
        title="Phased AI learning from basics to agent building"
        description="This page is structured so every phase can later attach real lessons, watch gates, progress tracking, notes, files, and quiz unlocks."
      />

      <section className="container-width mt-10 space-y-5">
        {phases.map((phase) => (
          <ProgressList key={phase.id} title={`${phase.name} — ${phase.title}`} progress={phase.progress} topics={phase.topics} />
        ))}
      </section>
    </>
  );
}

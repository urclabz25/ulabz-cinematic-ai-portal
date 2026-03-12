import { PageHero } from '@/components/page-hero';
import { tests } from '@/data/site';

export default function TestPage() {
  return (
    <>
      <PageHero
        label="Assessments"
        title="Check knowledge, unlock confidence, measure readiness"
        description="A sleek assessment page for topic quizzes, phase-end tests, and capstone readiness. This starter is ready for future scoring logic and answer review."
      />

      <section className="container-width mt-10 grid gap-5 lg:grid-cols-3">
        {tests.map((test) => (
          <div key={test.title} className="glass rounded-[28px] p-6">
            <div className="badge mb-5">{test.status}</div>
            <h3 className="text-2xl font-semibold">{test.title}</h3>
            <p className="mt-4 text-sm text-white/62">Use this block for timer-based assessment logic, scoring, explanations, and retest rules.</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-200">Current result: {test.score}</div>
          </div>
        ))}
      </section>
    </>
  );
}

import { PageHero } from '@/components/page-hero';
import { phases, tests, stats } from '@/data/site';
import { ProgressList } from '@/components/progress-list';

export default function DashboardPage() {
  return (
    <>
      <PageHero
        label="Learner dashboard"
        title="Your AI progress cockpit"
        description="A premium control room for current phase status, topic completion, tests, and the next best move in your learning journey."
      />

      <section className="container-width mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="glass rounded-[28px] p-6">
            <div className="text-sm text-white/56">{item.label}</div>
            <div className="mt-3 text-4xl font-semibold">{item.value}</div>
          </div>
        ))}
      </section>

      <section className="container-width mt-10 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <ProgressList title={phases[0].title} progress={phases[0].progress} topics={phases[0].topics} />
        <div className="glass rounded-[28px] p-6">
          <div className="text-sm text-white/56">Latest test status</div>
          <div className="mt-5 space-y-4">
            {tests.map((test) => (
              <div key={test.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-medium">{test.title}</div>
                    <div className="mt-1 text-sm text-white/54">{test.status}</div>
                  </div>
                  <div className="badge">{test.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

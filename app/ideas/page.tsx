import { PageHero } from '@/components/page-hero';
import { ideas } from '@/data/site';
import { IdeaCard } from '@/components/idea-card';

export default function IdeasPage() {
  return (
    <>
      <PageHero
        label="Idea vault"
        title="From learning to monetizable AI ideas"
        description="An idea system that helps learners move toward services, products, content systems, and startups instead of consuming lessons with no next step."
      />

      <section className="container-width mt-10 grid gap-5 lg:grid-cols-3">
        {ideas.map((idea) => (
          <IdeaCard key={idea.title} {...idea} />
        ))}
      </section>
    </>
  );
}

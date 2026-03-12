import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/hero';
import { FeatureGrid, LearningStrip } from '@/components/cards';
import { SectionHeading } from '@/components/section-heading';
import { tutorials, ideas } from '@/data/site';
import { VideoCard } from '@/components/video-card';
import { IdeaCard } from '@/components/idea-card';

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="container-width mt-20">
        <LearningStrip />
      </section>

      <section className="container-width mt-24">
        <SectionHeading
          eyebrow="Why ULABZ"
          title="Built like a product. Taught like a system."
          description="Everything is structured for AI learners who want useful outputs. The UI is cinematic, the flow is practical, and the roadmap pushes users toward building real agent workflows."
        />
        <div className="mt-10">
          <FeatureGrid />
        </div>
      </section>

      <section className="container-width mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Tutorial layer"
            title="Useful tutorials from basic to advanced."
            description="Every tutorial card is designed to be replaceable with your own videos later, while the structure already feels premium and production-ready."
          />
          <Link href="/tutorial" className="button-secondary">
            View all tutorials <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {tutorials.map((tutorial) => (
            <VideoCard key={tutorial.title} {...tutorial} />
          ))}
        </div>
      </section>

      <section className="container-width mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Idea engine"
            title="Turn learning into products, services and startups."
            description="ULABZ should not stop at knowledge. It should move learners toward ideas they can launch, sell, or turn into a new revenue stream."
          />
          <Link href="/ideas" className="button-secondary">
            Explore ideas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {ideas.map((idea) => (
            <IdeaCard key={idea.title} {...idea} />
          ))}
        </div>
      </section>

      <section className="container-width mt-24">
        <div className="glass rounded-[36px] p-8 md:p-12">
          <div className="max-w-3xl">
            <div className="badge mb-5">Launch-ready foundation</div>
            <h2 className="section-title text-gradient">Ready for your next build phase.</h2>
            <p className="mt-6 text-lg leading-8 text-white/68">
              This project avoids copied brand assets, stock videos, or copyright-sensitive visuals. The whole visual identity is generated with gradients, glass layers, motion, shapes, and custom layout systems.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/learn" className="button-primary">Open learning portal</Link>
              <Link href="/dashboard" className="button-secondary">See dashboard</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

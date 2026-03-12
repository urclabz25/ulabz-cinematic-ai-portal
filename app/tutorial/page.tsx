import { PageHero } from '@/components/page-hero';
import { tutorials } from '@/data/site';
import { VideoCard } from '@/components/video-card';

export default function TutorialPage() {
  return (
    <>
      <PageHero
        label="Tutorial library"
        title="Hands-on videos designed to be useful"
        description="The visual treatment is original, while the card system is ready for real tutorial embeds, thumbnails, filters, and category search later."
      />

      <section className="container-width mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {tutorials.map((tutorial) => (
          <VideoCard key={tutorial.title} {...tutorial} />
        ))}
      </section>
    </>
  );
}

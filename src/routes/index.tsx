import { createFileRoute } from "@tanstack/react-router";
import { HeroSlider } from "@/components/site/HeroSlider";
import { HomeSections } from "@/components/site/HomeSections";
import { SiteLayout } from "@/components/site/SiteLayout";
import { pageHead } from "@/lib/seo";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => pageHead("Discipline. Integrity. Service.", "Explore a professional training environment focused on leadership, discipline, education and public service."),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <HeroSlider />
      <HomeSections />
    </SiteLayout>
  );
}

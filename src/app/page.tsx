import dynamicModule from "next/dynamic";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import { constructMetadata } from "@/lib/seo";
import { getHomepageData } from "@/lib/homepage-store";

const FeaturedPortfolio = dynamicModule(() => import("@/components/home/FeaturedPortfolio"));
const LatestWork = dynamicModule(() => import("@/components/home/LatestWork"));
const PlateShowcase = dynamicModule(() => import("@/components/home/PlateShowcase"));
const FeaturedVideos = dynamicModule(() => import("@/components/home/FeaturedVideos"));
const WorksMarquee = dynamicModule(() => import("@/components/home/WorksMarquee"));
const ForkTheoryShowcase = dynamicModule(() => import("@/components/home/ForkTheoryShowcase"));
const HomeEnquirySection = dynamicModule(() => import("@/components/home/HomeEnquirySection"));

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "Executive Chef Anand Kumar | Luxury Hospitality & Culinary Leader",
  description:
    "Official website of Executive Chef Anand Kumar — International Culinary Leader, Luxury Hospitality Consultant, and Founder of ForkTheory.",
  path: "/",
});

export default async function HomePage() {
  const homepage = await getHomepageData();

  return (
    <>
      <Hero data={homepage.hero} />
      <Intro data={homepage.intro} />
      <FeaturedPortfolio categories={homepage.featuredCategories} />
      <LatestWork data={homepage.latestWork} />
      <PlateShowcase data={homepage.plateShowcase} />
      <FeaturedVideos data={homepage.featuredVideos} />
      <WorksMarquee data={homepage.worksMarquee} />
      <ForkTheoryShowcase data={homepage.forkTheory} />
      <HomeEnquirySection data={homepage.enquiry} />
    </>
  );
}

import { HomeBase } from "@/components/designs/home/base";
import { HomeDesignC } from "@/components/designs/home/c";
import { HomeDesignD } from "@/components/designs/home/d";
import { HomeDesignE } from "@/components/designs/home/e";
import { PageDesigns } from "@/components/variants/variant-provider";
import { visibleTestimonials } from "@/lib/testimonial-store";

export default async function HomePage() {
  // Design F reuses E's page as is; only the header changes (see SiteHeader).
  // Testimonials unticked on /review/testimonials are left out straight away.
  const reviews = await visibleTestimonials("home");
  return (
    <PageDesigns page="home" designs={{ c: <HomeDesignC reviews={reviews} />, d: <HomeDesignD reviews={reviews} />, e: <HomeDesignE reviews={reviews} />, f: <HomeDesignE reviews={reviews} /> }}>
      <HomeBase reviews={reviews} />
    </PageDesigns>
  );
}

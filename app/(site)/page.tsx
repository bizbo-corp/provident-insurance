import { HomeBase } from "@/components/designs/home/base";
import { HomeNavigation } from "@/components/designs/home/navigation";
import { HomeTestimonials } from "@/components/designs/home/testimonials";
import { HomeDesignH } from "@/components/designs/home/h";
import { PageDesigns } from "@/components/variants/variant-provider";
import { visibleTestimonials } from "@/lib/testimonial-store";

export default async function HomePage() {
  // Testimonials unticked on /review/testimonials are left out straight away.
  const reviews = await visibleTestimonials("home");
  return (
    <PageDesigns page="home" designs={{ testimonials: <HomeTestimonials reviews={reviews} />, nav: <HomeNavigation reviews={reviews} />, h: <HomeDesignH reviews={reviews} /> }}>
      <HomeBase reviews={reviews} />
    </PageDesigns>
  );
}

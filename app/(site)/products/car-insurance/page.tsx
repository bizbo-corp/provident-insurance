import type { Metadata } from "next";
import { CarBase } from "@/components/designs/car/base";
import { CarNavigation } from "@/components/designs/car/navigation";
import { CarTestimonials } from "@/components/designs/car/testimonials";
import { CarDesignH } from "@/components/designs/car/h";
import { PageDesigns } from "@/components/variants/variant-provider";
import { visibleTestimonials } from "@/lib/testimonial-store";

export const metadata: Metadata = {
  title: "Car Insurance Quote | Provident Insurance",
  description:
    "Comprehensive Car Insurance in NZ, with fair pricing, no-surprises claims and local support. Get a quote online in around two minutes.",
};

export default async function CarInsurancePage() {
  // Testimonials unticked on /review/testimonials are left out straight away.
  const reviews = await visibleTestimonials("car");
  return (
    <PageDesigns page="car" designs={{ testimonials: <CarTestimonials reviews={reviews} />, nav: <CarNavigation reviews={reviews} />, h: <CarDesignH reviews={reviews} /> }}>
      <CarBase reviews={reviews} />
    </PageDesigns>
  );
}

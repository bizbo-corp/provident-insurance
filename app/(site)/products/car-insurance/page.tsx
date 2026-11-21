import type { Metadata } from "next";
import { CarBase } from "@/components/designs/car/base";
import { CarDesignC } from "@/components/designs/car/c";
import { CarDesignD } from "@/components/designs/car/d";
import { CarDesignE } from "@/components/designs/car/e";
import { PageDesigns } from "@/components/variants/variant-provider";
import { visibleTestimonials } from "@/lib/testimonial-store";

export const metadata: Metadata = {
  title: "Car Insurance Quote | Provident Insurance",
  description:
    "Comprehensive Car Insurance in NZ, with fair pricing, no-surprises claims and local support. Get a quote online in around two minutes.",
};

export default async function CarInsurancePage() {
  // Designs F, G and H reuse E's page as is; F changes the header (see SiteHeader), G also the plate (see RegoFinder).
  // Testimonials unticked on /review/testimonials are left out straight away.
  const reviews = await visibleTestimonials("car");
  return (
    <PageDesigns page="car" designs={{ c: <CarDesignC reviews={reviews} />, d: <CarDesignD reviews={reviews} />, e: <CarDesignE reviews={reviews} />, f: <CarDesignE reviews={reviews} />, g: <CarDesignE reviews={reviews} />, h: <CarDesignE reviews={reviews} reviewsVariant="rating" /> }}>
      <CarBase reviews={reviews} />
    </PageDesigns>
  );
}

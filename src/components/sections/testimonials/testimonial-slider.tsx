"use client";

import useEmblaCarousel from "embla-carousel-react";

import TestimonialCard from "./testimonial-card";
import { testimonials } from "./testimonials-data";

export default function TestimonialSlider() {
  const [emblaRef] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  return (
    <div
      className="mt-20 overflow-hidden"
      ref={emblaRef}
    >
      <div className="flex gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            className="min-w-0 flex-[0_0_360px]"
          >
            <TestimonialCard {...testimonial} />
          </div>
        ))}
      </div>
    </div>
  );
}

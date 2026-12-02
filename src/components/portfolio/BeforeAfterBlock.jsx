import React from "react";
import SectionHeader from "@/components/portfolio/SectionHeader";
import BeforeAfterSlider from "@/components/portfolio/BeforeAfterSlider";

// The "Before & After" section repeated on every case study: a header,
// the drag-to-compare slider, and an optional one-line caption under each
// side (only User Creation uses captions today; leave the prop off elsewhere).
export default function BeforeAfterBlock({
  beforeImage,
  afterImage,
  captions,
  subtitle = "Drag to compare before and after",
  headingSize = "standard",
}) {
  return (
    <section className="w-full py-14 md:py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader size={headingSize} title="Before & After" subtitle={subtitle} />
        <BeforeAfterSlider beforeImage={beforeImage} afterImage={afterImage} />
        {captions && (
          <div className="max-w-[1024px] mx-auto grid md:grid-cols-2 gap-6 md:gap-8 mt-6">
            <div className="flex items-start gap-2.5">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#94A3B8] shrink-0" />
              <span className="font-body text-sm text-[#94A3B8] leading-relaxed">{captions.before}</span>
            </div>
            <div className="flex items-start justify-end gap-2.5">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
              <span className="font-body text-sm text-[#94A3B8] leading-relaxed">{captions.after}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

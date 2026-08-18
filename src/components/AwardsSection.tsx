import { Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function AwardsSection() {
  return (
    <section className="bg-sage/40 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading label="Recognition" heading="Awards & Recognition" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex h-full flex-col items-start rounded-[20px] border border-dashed border-forest-900/20 bg-white/60 p-7">
                <Award className="h-8 w-8 text-gold" strokeWidth={1.4} />
                <h3 className="font-serif-display mt-5 text-[21px] text-forest-900">
                  Recognition Details
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-forest-900/60">
                  Award information will be added here.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

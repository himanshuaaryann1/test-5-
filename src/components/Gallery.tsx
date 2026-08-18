import { useState } from "react";
import { X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export const GALLERY_IMAGES = [
  {
    src: "https://images.pexels.com/photos/33971679/pexels-photo-33971679.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=900",
    alt: "Aerial view of green farmland",
  },
  {
    src: "https://images.pexels.com/photos/20527467/pexels-photo-20527467.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1300&w=900",
    alt: "Farm workers harvesting leafy greens",
  },
  {
    src: "https://images.pexels.com/photos/18135422/pexels-photo-18135422.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    alt: "Tractor working in a Punjab field",
  },
  {
    src: "https://images.pexels.com/photos/5451692/pexels-photo-5451692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=900",
    alt: "Ripe tomatoes on the vine",
  },
  {
    src: "https://images.pexels.com/photos/20458054/pexels-photo-20458054.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1300&w=900",
    alt: "Farmer in the field",
  },
  {
    src: "https://images.pexels.com/photos/20339279/pexels-photo-20339279.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    alt: "Greenhouse interior",
  },
  {
    src: "https://images.pexels.com/photos/9517807/pexels-photo-9517807.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
    alt: "Worker walking through green field",
  },
  {
    src: "https://images.pexels.com/photos/18121431/pexels-photo-18121431.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=900",
    alt: "Cauliflower crop on the farm",
  },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-offwhite px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          label="Gallery"
          heading="Life at Mann Organiculture"
          subtitle="Real moments from the fields, the people and the farm."
        />

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-4 [&>*]:mb-4">
          {GALLERY_IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 0.08}>
              <button
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-[18px]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-forest-950/0 transition-colors group-hover:bg-forest-950/10" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/92 p-6"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute right-6 top-6 text-cream/80 hover:text-cream"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={GALLERY_IMAGES[active].src}
            alt={GALLERY_IMAGES[active].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
}

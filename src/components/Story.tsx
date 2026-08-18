import Reveal from "./Reveal";

export default function Story() {
  return (
    <section className="bg-cream px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="label-tag">Our Story</span>
          <h2 className="font-serif-display mt-4 text-[36px] leading-[1.1] text-forest-900 sm:text-[48px]">
            From Our Farm to Your Family
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-forest-900/70">
            Mann Organiculture is an established farming business rooted in Salodi, Punjab,
            with more than 9 years of hands-on farming experience. The farm grows seasonal
            vegetables, fruits and pulses while also offering families the opportunity to
            grow their own food through rented farm plots.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-forest-900/70">
            Spread across 50 acres, our farm is part of Punjab's long-standing agricultural
            ecosystem — a place where land, seasons and tradition continue to shape the way
            we grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <div>
              <p className="font-serif-display text-4xl text-forest-900">50</p>
              <p className="mt-1 text-[13px] uppercase tracking-wide text-forest-900/55">
                Acre Farm
              </p>
            </div>
            <div>
              <p className="font-serif-display text-4xl text-forest-900">9+</p>
              <p className="mt-1 text-[13px] uppercase tracking-wide text-forest-900/55">
                Years of Experience
              </p>
            </div>
            <div>
              <p className="font-serif-display text-4xl text-forest-900">Salodi</p>
              <p className="mt-1 text-[13px] uppercase tracking-wide text-forest-900/55">
                Punjab, India
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/19137268/pexels-photo-19137268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=700"
              alt="Farm field being prepared in Punjab"
              className="h-64 w-full rounded-[20px] object-cover"
              loading="lazy"
            />
            <img
              src="https://images.pexels.com/photos/20527467/pexels-photo-20527467.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=700"
              alt="Farm workers harvesting produce"
              className="mt-8 h-64 w-full rounded-[20px] object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

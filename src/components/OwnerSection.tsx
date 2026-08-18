import Reveal from "./Reveal";

export default function OwnerSection() {
  return (
    <section className="bg-offwhite px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="label-tag">The Team</span>
          <h2 className="font-serif-display mt-4 max-w-2xl text-[36px] leading-[1.1] text-forest-900 sm:text-[48px]">
            The People Behind Mann Organiculture
          </h2>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 rounded-[28px] bg-cream p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px]">
              <img
                src="https://images.pexels.com/photos/32277759/pexels-photo-32277759.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1000"
                alt="Owner of Mann Organiculture placeholder"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="label-tag">Founder / Owner</p>
            <h3 className="font-serif-display mt-3 text-[30px] text-forest-900">
              Owner Name — Coming Soon
            </h3>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-forest-900/70">
              The founder of Mann Organiculture brings more than 9 years of hands-on
              farming experience to the 50-acre farm in Salodi, Punjab, overseeing daily
              operations, crop planning and the farm plot rental program.
            </p>

            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-wide text-forest-900/45">
                  Education
                </dt>
                <dd className="mt-1 text-[15px] text-forest-900/75">To be added</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-wide text-forest-900/45">
                  Agricultural Background
                </dt>
                <dd className="mt-1 text-[15px] text-forest-900/75">To be added</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-wide text-forest-900/45">
                  Farming Experience
                </dt>
                <dd className="mt-1 text-[15px] text-forest-900/75">9+ Years</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-wide text-forest-900/45">
                  Role
                </dt>
                <dd className="mt-1 text-[15px] text-forest-900/75">Founder &amp; Farm Owner</dd>
              </div>
            </dl>
            <p className="mt-6 text-[13px] italic text-forest-900/45">
              Photograph and full biography to be updated with details supplied by the owner.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

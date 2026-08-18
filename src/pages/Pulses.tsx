import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import CategoryCatalogue from "../components/CategoryCatalogue";
import Reveal from "../components/Reveal";
import { waLink, waMessages } from "../lib/whatsapp";

export default function Pulses() {
  return (
    <Layout>
      <PageHero
        image="https://images.pexels.com/photos/30688214/pexels-photo-30688214.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
        label="Pulses"
        heading="Wholesome Produce From Our Farm"
        subtitle="Black Chana, White Chana, Masoor Dal, Turmeric and Moringa Powder — grown and prepared close to the source."
      />

      <section className="bg-cream px-5 py-14 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[16px] leading-relaxed text-forest-900/70">
              Beyond fresh vegetables and fruits, our farm also grows pulses and select
              produce such as turmeric and moringa. These are grown, harvested and prepared
              with the same farm-first approach as everything else we offer.
            </p>
            <a
              href={waLink(waMessages.pulses)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-forest-900 px-7 py-3.5 text-[15px] font-semibold text-cream transition-colors hover:bg-forest-700"
            >
              Enquire About Pulses
            </a>
          </div>
        </Reveal>
      </section>

      <CategoryCatalogue category="pulse" />
    </Layout>
  );
}

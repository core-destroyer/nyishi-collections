import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export const CRAFT_STEPS = [
  {
    step: '01',
    title: 'Clay core',
    desc: 'The artisan shapes a fine core from riverbed clay and rice husk, setting the silhouette of the ornament.',
  },
  {
    step: '02',
    title: 'Beeswax threads',
    desc: 'Beeswax and tree resin are drawn into micro-threads and wrapped by hand into the ribbed Dokra texture.',
  },
  {
    step: '03',
    title: 'Lost-wax cast',
    desc: 'An outer clay shell takes molten brass and bell metal. The wax leaves, and the metal stays.',
  },
  {
    step: '04',
    title: 'The broken mould',
    desc: 'The clay has to be broken to free the piece. No second cast exists. The object is singular.',
  },
];

export function DokraStory({ compact = false }) {
  return (
    <section className="border-y border-gold-400/20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Living heritage"
            title={<><span className="italic text-gold-200">Four thousand years</span> in the metal</>}
            text="Dokra reaches back to the bronze Dancing Girl of Mohenjo-daro. It is India’s ancient non-ferrous lost-wax casting. A Nyishi piece is that lineage, worn or kept."
          />
        </Reveal>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 80}>
              <li className="border border-gold-400/25 bg-paper-100 p-6">
                <p className="font-serif text-4xl text-gold-400/80">{item.step}</p>
                <h3 className="mt-3 font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        {!compact && (
          <Reveal>
            <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-gold-400/30 bg-paper-200 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h3 className="font-serif text-3xl">The purchase reaches the guild</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-700">
                  Orders support tribal artisan families in Bengal and Jharkhand and keep a generational craft in practice.
                </p>
              </div>
              <Link to="/collection" className="btn-line shrink-0">Shop the pieces</Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/**
 * Chapter 2 of the GLP master class: /course/how-do-glp-1-medicines-work.
 * Text reviewed by Dr. Siddharth Garg on 19 December 2026 (his wording in the
 * intro, the trial paragraph and the who-should-not section) - change
 * clinical copy only after his review. The "who they are for" line quotes the
 * European approval; swap in the Indian criteria when Dr. Garg supplies them.
 */

const HOW = [
  {
    label: "THE HORMONE",
    value: "A gut signal",
    note: "GLP-1 is a hormone the gut releases after a meal. Semaglutide acts like it; tirzepatide acts on two signals.",
    bar: "#D7E3C2",
  },
  {
    label: "THE EFFECT",
    value: "Less hunger",
    note: "People feel fuller sooner, less hungry, and have fewer cravings.",
    bar: "#C9A34C",
  },
  {
    label: "THE STOMACH",
    value: "Slower emptying",
    note: "Food stays longer, so fullness lasts through the day.",
    bar: "#1F302B",
  },
];

const FAQS = [
  {
    q: "Is this medicine insulin?",
    a: "No. GLP-1 medicines are not insulin and do not replace it. They copy a gut hormone that signals fullness to the brain. Some people with diabetes use both, under their doctor’s care, but the two do different jobs.",
  },
  {
    q: "What exactly are semaglutide and tirzepatide?",
    a: "They are the generic (molecule) names of the two most studied GLP-1 medicines for weight management. Semaglutide mimics the GLP-1 hormone; tirzepatide acts on GLP-1 and a second gut hormone, GIP. Both are prescription-only weekly injections, and one form of semaglutide comes as a daily tablet.",
  },
];

export default function ChapterTwo() {
  return (
    <>
      <section className="w-full bg-background pt-14 pb-14 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest text-[#5a5f58]">
            <a href="/course" className="hover:text-[#1F302B]">GLP MASTER CLASS</a>
            <span aria-hidden="true">/</span>
            <span>CHAPTER 2 OF 14</span>
            <span className="rounded-full bg-[#D7E3C2] px-3 py-1 tracking-wide text-[#1F302B]">FREE COURSE</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl md:text-5xl leading-tight text-[#1F302B]">
            How do GLP-1 medicines work for weight loss, and are they safe?
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-[#E3DACB] bg-[#FBF8F3] px-5 py-4">
            <img
              src="/lp-assets/experts/siddharth.jpeg"
              alt="Dr. Siddharth Garg"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div className="text-sm leading-relaxed">
              <p className="font-bold text-[#1F302B]">Medically reviewed by Dr. Siddharth Garg</p>
              <p className="text-[#5a5f58]">Reviewed on 19 December 2026 · Updated December 2026</p>
            </div>
            <span className="ml-auto rounded-full border border-[#C9A34C] px-3 py-1.5 text-[11px] font-extrabold tracking-widest text-[#8a6a1f]">
              DOCTOR REVIEWED
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a href="/course" className="block w-full max-w-sm flex-none">
              <img
                src="/course/thumbs/chapter-02.webp"
                alt="Chapter 2 of the GLP master class: how these modern therapies work, and are they safe"
                width={1280}
                height={720}
                className="w-full rounded-2xl border border-[#1F302B]/10"
              />
              <span className="mt-2 block text-xs font-bold tracking-wider text-[#5B746F]">
                WATCH CHAPTER 2 IN THE FREE COURSE →
              </span>
            </a>
            <p className="min-w-[260px] max-w-2xl flex-1 text-lg leading-relaxed text-[#57534E]">
              GLP-1 analogues are medicines which mimic the natural hormone
              GLP-1, secreted by the human intestine, signalling the brain about
              the feeling of fullness and less hunger. The drugs have undergone
              massive trials with robust data supporting their use under a
              doctor&apos;s supervision, with obvious and scientifically
              verified benefits and side effects.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-[#1F302B]/10 bg-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-[#E3DACB] bg-white p-6 md:p-8">
            <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
              HOW THEY WORK
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {HOW.map((r) => (
                <div
                  key={r.label}
                  className="rounded-xl bg-[#FBF8F3] p-5"
                  style={{ borderTop: `4px solid ${r.bar}` }}
                >
                  <p className="text-[13px] font-bold text-[#5a5f58]">{r.label}</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#1F302B]">{r.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a5f58]">{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl text-[#1F302B]">
              How they work
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              GLP-1 is a hormone the gut releases after a meal. Semaglutide acts
              like this hormone: it helps control appetite, so people feel
              fuller, less hungry, and have fewer cravings. It also slows down
              how quickly the stomach empties. Tirzepatide acts on two hormone
              signals, GLP-1 and GIP.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Why they do more than a diet alone
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              In the main semaglutide trial, every person followed the same
              plan: 500 kcal less a day and 150 minutes of activity a week.
              Those on a dummy injection lost 2.4% of their weight over 68
              weeks. Those on semaglutide lost 14.9%. The medicine improves
              metabolism, increases metabolic rate, reduces cravings and hunger,
              which gives an additional benefit of weight loss.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              What the safety evidence shows
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              This group of medicines is not new: exenatide, an early medicine
              of this kind, was approved in the United States for type 2
              diabetes in April 2005. Heart safety has been tested. One trial
              followed 17,604 adults with excess weight and heart disease, but
              no diabetes, for an average of 40 months: a heart attack, a stroke
              or death from heart disease happened to 6.5% of those on
              semaglutide and 8.0% of those on a dummy injection. Side effects
              are common, though: in that trial 16.6% stopped semaglutide
              because of side effects, mostly in the stomach and gut, against
              8.2% on the dummy injection.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Known risks and open questions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              The official prescribing information warns of rare problems with
              the pancreas, gallbladder and kidneys, among others. In rats and
              mice, semaglutide caused thyroid tumours; it is not known whether
              this happens in people. Part of the weight lost is muscle: in one
              analysis from the main semaglutide trial, 38% of the weight lost
              was lean tissue. And the weight tends to return: in a follow-up of
              327 people, those who stopped semaglutide regained about
              two-thirds of the lost weight within a year.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Who they are for, and who should not take them
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              In Europe, semaglutide for weight management is approved for
              adults with a BMI of 30 or more, or 27 or more with a
              weight-related health problem.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              There are no absolute contraindications to the use of GLP-1
              agonists, and long-term adverse-effect data from human studies is
              still unavailable. However, from our comprehension of animal
              models, it is best advised that they be avoided in people with a
              history of cancer (thyroid, MEN and pancreatic cancer), in those
              with a history of pancreatitis, and by anyone allergic to them.
              Since pregnancy is an important physiological state which affects
              two lives at a time, and with no current data available, GLP-1
              medications are not used around and during pregnancy, and
              consequently in nursing mothers. The prescribing information says
              to stop at least 2 months before a planned pregnancy.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              These are prescription medicines: only a doctor who knows your
              history and your test results can say whether one is right for
              you.
            </p>
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl text-[#1F302B]">Common questions</h2>
            <div className="mt-4 rounded-2xl border border-[#E3DACB] bg-white px-5">
              {FAQS.map((f, i) => (
                <details key={f.q} className={"group py-4" + (i === 0 ? " border-b border-[#1F302B]/10" : "")}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#1F302B]">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="text-2xl font-bold text-[#C9A34C] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-[#57534E]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <a
              href="/course/which-weight-loss-methods-work"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                ← CHAPTER 1
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                Which weight-loss methods actually work?
              </p>
            </a>
            <a
              href="/course/how-much-weight-can-you-lose"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 text-right no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                CHAPTER 3 →
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                How much weight can you lose in 1, 3 and 6 months?
              </p>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#1F302B] p-8 text-white">
            <div className="max-w-xl">
              <p className="font-serif text-2xl">This is chapter 2 of the GLP master class</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#D8D2C6]">
                All 14 chapters are free. Short videos, plain language, and a
                doctor behind every page.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/course"
                className="rounded-full bg-[#C9A34C] px-6 py-3 text-[15px] font-extrabold text-[#1F302B] no-underline"
              >
                Open the course
              </a>
              <a
                href="https://enquire.leanprotocol.in/"
                className="rounded-full border border-[#5a6b5e] px-6 py-3 text-[15px] font-bold text-white no-underline"
              >
                Check my eligibility
              </a>
            </div>
          </div>

          <p className="mt-8 max-w-4xl text-[12.5px] leading-relaxed text-[#5a5f58]">
            GLP-1 medicines are prescription-only and are dispensed solely when a
            licensed physician determines they are clinically appropriate.
            Results vary and are not guaranteed. The information on this page is
            for general awareness and is not medical advice.
          </p>
        </div>
      </section>
    </>
  );
}

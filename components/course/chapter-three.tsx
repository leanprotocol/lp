/**
 * Chapter 3 of the GLP master class: /course/how-much-weight-can-you-lose.
 * Text reviewed by Dr. Siddharth Garg on 19 December 2026 (his wording in
 * "Why the first month looks slow"; the 3- and 6-month figures carry the
 * citation he asked for) - change clinical copy only after his review.
 */

const MONTHS = [
  {
    label: "MONTH 1",
    value: "Smallest",
    note: "Starting doses are low on purpose; the published trials give no average figure for week 4.",
    bar: "#D7E3C2",
  },
  {
    label: "MONTH 3",
    value: "~6%",
    note: "The dose has built up and appetite control is doing its work.",
    bar: "#C9A34C",
  },
  {
    label: "MONTH 6",
    value: "~11%",
    note: "The average in published studies. Individual results vary widely in both directions.",
    bar: "#1F302B",
  },
];

const FAQS = [
  {
    q: "How long does it take to start working?",
    a: "Appetite changes often begin in the first weeks: in the main trial, weight loss was already measurable at the first check, at week 4. But the dose takes three to four months to reach its working level, so the visible change builds slowly by design.",
  },
  {
    q: "Is losing faster better?",
    a: "Not by itself. Faster loss costs more muscle and is harder on the body. The pace that lasts is one a doctor supervises, with enough protein and strength exercise to keep the muscle while the fat goes.",
  },
];

export default function ChapterThree() {
  return (
    <>
      <section className="w-full bg-background pt-14 pb-14 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest text-[#5a5f58]">
            <a href="/course" className="hover:text-[#1F302B]">GLP MASTER CLASS</a>
            <span aria-hidden="true">/</span>
            <span>CHAPTER 3 OF 14</span>
            <span className="rounded-full bg-[#D7E3C2] px-3 py-1 tracking-wide text-[#1F302B]">FREE COURSE</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl md:text-5xl leading-tight text-[#1F302B]">
            How much weight can you lose on a GLP-1 medicine in 1, 3 and 6 months?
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
                src="/course/thumbs/chapter-03.webp"
                alt="Chapter 3 of the GLP master class: how much weight can you lose in 1, 3 and 6 months"
                width={1280}
                height={720}
                className="w-full rounded-2xl border border-[#1F302B]/10"
              />
              <span className="mt-2 block text-xs font-bold tracking-wider text-[#5B746F]">
                WATCH CHAPTER 3 IN THE FREE COURSE →
              </span>
            </a>
            <p className="min-w-[260px] max-w-2xl flex-1 text-lg leading-relaxed text-[#57534E]">
              In published studies, adults on weekly semaglutide lost about 6%
              of their body weight by 3 months and about 11% by 6 months, on
              average (Ghusn and colleagues, JAMA Network Open, 2022). The
              first month brings the smallest change, because the dose is still
              low. Results differ widely from person to person.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-[#1F302B]/10 bg-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-[#E3DACB] bg-white p-6 md:p-8">
            <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
              AVERAGE LOSS IN PUBLISHED STUDIES
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {MONTHS.map((r) => (
                <div
                  key={r.label}
                  className="rounded-xl bg-[#FBF8F3] p-5"
                  style={{ borderTop: `4px solid ${r.bar}` }}
                >
                  <p className="text-[13px] font-bold text-[#5a5f58]">{r.label}</p>
                  <p className="mt-1 text-3xl font-extrabold text-[#1F302B]">{r.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a5f58]">{r.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl text-[#1F302B]">
              The first month
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Treatment starts on the lowest dose for four weeks: 0.25 mg a
              week for semaglutide, 2.5 mg a week for tirzepatide. This dose
              lets the body get used to the medicine; for tirzepatide, the
              official prescribing information says 2.5 mg is not a maintenance
              dose. In the main semaglutide trial, weight loss was already seen
              at the first check, at week 4, though the published reports give
              no average figure for that point.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Why the first month looks slow
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              The treatment begins with the lowest dose as per protocol and is
              gradually uptitrated as per the tolerance and benefits of the
              drug, gauged by the physician in charge. Hence the effects of the
              medicine cannot solely be judged on the weighing scale, and
              especially not in the initial 4 to 6 weeks.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              By 3 months
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              In a study of 175 adults treated at a US clinic, the average loss
              at 3 months was 5.9% of body weight. For someone who weighs 90
              kg, that is about 5 kg. People with type 2 diabetes lost less:
              3.9%, against 6.3% for people without diabetes.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              By 6 months
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              In the same study, the average loss at 6 months was 10.9%. For
              someone who weighs 90 kg, that is about 10 kg. With type 2
              diabetes it was 7.2%; without diabetes, 11.8%. People who had
              reached the higher doses lost more: 12.1%, against 9.2% on the
              lower doses.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              After 6 months
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Weight keeps falling after six months. In the main semaglutide
              trial, 1,961 adults were followed for 68 weeks: the average loss
              was 14.9% on semaglutide 2.4 mg and 2.4% on a dummy injection,
              with weight lowest at about week 60. In the main tirzepatide
              trial, 2,539 adults were followed for 72 weeks: the average loss
              was 15.0% on 5 mg, 19.5% on 10 mg and 20.9% on 15 mg, against
              3.1% on a dummy injection. Everyone in the semaglutide trial also
              followed an eating plan with 500 kcal less a day and was
              encouraged to be active for 150 minutes a week.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Why your number may differ
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              People respond differently: in the semaglutide trial about 1 in 7
              people lost less than 5% of their weight, and about 1 in 3 lost
              20% or more. The dose matters, and it takes about four months to
              reach the full dose. Diabetes matters: people with type 2
              diabetes lose less on average. Stopping matters too: in a
              follow-up of 327 people, those who stopped semaglutide regained
              about two-thirds of the lost weight within a year.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              These figures are averages from studies. They are not a promise
              or a target. Your doctor decides the dose and judges your
              progress.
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
              href="/course/how-do-glp-1-medicines-work"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                ← CHAPTER 2
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                How do GLP-1 medicines work for weight loss, and are they safe?
              </p>
            </a>
            <a
              href="/course/why-am-i-not-losing-weight"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 text-right no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                CHAPTER 4 →
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                Why am I not losing weight on a GLP-1 medicine?
              </p>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#1F302B] p-8 text-white">
            <div className="max-w-xl">
              <p className="font-serif text-2xl">This is chapter 3 of the GLP master class</p>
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

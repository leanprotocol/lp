/**
 * Chapter 4 of the GLP master class: /course/why-am-i-not-losing-weight.
 * Text reviewed by Dr. Siddharth Garg on 19 December 2026 (his wording in
 * "The medicine is one part of the plan") - change clinical copy only after
 * his review.
 */

const REASONS = [
  {
    label: "DOSE",
    value: "Still rising",
    note: "The first three to four months are mostly a run-up to the working dose.",
    bar: "#D7E3C2",
  },
  {
    label: "TIME",
    value: "Too early",
    note: "The effects cannot be judged on the weighing scale in the first weeks.",
    bar: "#C9A34C",
  },
  {
    label: "BIOLOGY",
    value: "Varies widely",
    note: "In the main trial, 1 in 7 lost under 5%; 1 in 3 lost 20% or more.",
    bar: "#1F302B",
  },
  {
    label: "OTHER MEDICINES",
    value: "Can push up",
    note: "Some diabetes, mood and blood-pressure medicines are linked to weight gain.",
    bar: "#D7E3C2",
  },
];

const TELL_DOCTOR = [
  "how many weeks you have been on your current dose",
  "any doses you missed",
  "side effects that stop you eating normally",
  "every other medicine and supplement you take",
  "changes in your eating, sleep or activity",
];

const FAQS = [
  {
    q: "Is it normal to stall in the first months?",
    a: "Often, yes. The first three to four months are mostly a run-up to the working dose, and the published averages for that period are modest. A stall that continues once the dose has settled is worth a proper review with your doctor.",
  },
  {
    q: "Should the dose be increased?",
    a: "That is never a self-made decision. Doses rise on a fixed schedule only when the doctor judges that the response and side effects allow it, and some people do well and stay on a lower dose.",
  },
];

export default function ChapterFour() {
  return (
    <>
      <section className="w-full bg-background pt-14 pb-14 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest text-[#5a5f58]">
            <a href="/course" className="hover:text-[#1F302B]">GLP MASTER CLASS</a>
            <span aria-hidden="true">/</span>
            <span>CHAPTER 4 OF 14</span>
            <span className="rounded-full bg-[#D7E3C2] px-3 py-1 tracking-wide text-[#1F302B]">FREE COURSE</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl md:text-5xl leading-tight text-[#1F302B]">
            Why am I not losing weight on a GLP-1 medicine?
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
                src="/course/thumbs/chapter-04.webp"
                alt="Chapter 4 of the GLP master class: why am I not losing weight"
                width={1280}
                height={720}
                className="w-full rounded-2xl border border-[#1F302B]/10"
              />
              <span className="mt-2 block text-xs font-bold tracking-wider text-[#5B746F]">
                WATCH CHAPTER 4 IN THE FREE COURSE →
              </span>
            </a>
            <p className="min-w-[260px] max-w-2xl flex-1 text-lg leading-relaxed text-[#57534E]">
              The usual reasons are that the dose is still low, that only a few
              weeks have passed, or that your body responds less than average.
              A smaller group of people lose little even on the full dose. This
              is a question for your doctor, not a reason to change the dose
              yourself.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-[#1F302B]/10 bg-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-[#E3DACB] bg-white p-6 md:p-8">
            <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
              THE FOUR USUAL REASONS
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r) => (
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
              The dose is still being raised
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Semaglutide for weight management starts at 0.25 mg a week. It
              goes to 0.5 mg in week 5, 1 mg in week 9 and 1.7 mg in week 13;
              the usual long-term dose, 2.4 mg, starts in week 17. Tirzepatide
              starts at 2.5 mg a week for four weeks, then 5 mg, with further
              increases in steps of 2.5 mg at least four weeks apart. So the
              first three to four months are mostly a run-up. In a clinic
              study, people who had reached the higher doses of semaglutide
              lost 12.1% in six months, against 9.2% on the lower doses. Some
              people do respond well to a lower dose; whether to stay on one is
              the doctor&apos;s decision.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Bodies respond differently
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              In the main semaglutide trial, about 1 in 7 people lost less than
              5% of their weight over 68 weeks, while about 1 in 3 lost 20% or
              more. People with type 2 diabetes lose less on average: 9.6% in
              their trial, against 14.9% in the trial of people without
              diabetes.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Other medicines can push weight up
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              A guideline for doctors from the Endocrine Society lists
              medicines linked to weight gain. They include insulin,
              sulfonylureas and glitazones for diabetes, some antidepressants,
              antipsychotics, some medicines for epilepsy, steroids,
              beta-blockers and sedating antihistamines. Never stop a
              prescribed medicine on your own: ask your doctor whether an
              alternative exists.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              The medicine is one part of the plan
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              To rely solely on a GLP-1 for weight loss is a complete myth: all
              trials and studies have established the benefits only with the
              adjunct of an appropriate GLP-1 diet and an active lifestyle,
              with physical activity of 150 minutes every week. Protein and
              strength exercise help you keep muscle while the weight comes
              down. Our <a href="/protein-calculator" className="underline">protein calculator</a> gives
              a daily figure.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              When doctors review the treatment
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              An Endocrine Society guideline advises doctors to check progress
              every month for the first three months, then at least every three
              months, and counts a weight-loss medicine as working if the
              person has lost 5% or more by three months. That guideline dates
              from 2015, before these medicines: they take about four months to
              reach the full dose, so a doctor may judge the result later.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              What to tell your doctor
            </h2>
            <ul className="mt-4 space-y-2 text-lg leading-relaxed text-[#57534E] list-disc pl-6">
              {TELL_DOCTOR.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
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
              href="/course/how-much-weight-can-you-lose"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                ← CHAPTER 3
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                How much weight can you lose in 1, 3 and 6 months?
              </p>
            </a>
            <a
              href="/course"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 text-right no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                CHAPTER 5 →
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                Why has my weight loss stopped, and how do I keep muscle while losing fat?
              </p>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#1F302B] p-8 text-white">
            <div className="max-w-xl">
              <p className="font-serif text-2xl">This is chapter 4 of the GLP master class</p>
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

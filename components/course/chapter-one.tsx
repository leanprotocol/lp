/**
 * Chapter 1 of the GLP master class: /course/which-weight-loss-methods-work.
 * The text was reviewed by Dr. Siddharth Garg (his wording in the intro and
 * the supplements section) - change clinical copy only after his review.
 * The prev/next cards both point at /course until the sibling chapter
 * pages exist; later packs update the hrefs.
 */

const RESULTS = [
  {
    label: "LIFESTYLE ALONE",
    value: "2–3%",
    note: "Diet and activity targets without other help, at one year.",
    bar: "#D7E3C2",
  },
  {
    label: "WITH SUPPORT",
    value: "5–10%",
    note: "A coach, a plan and regular follow-up roughly doubles it.",
    bar: "#C9A34C",
  },
  {
    label: "GLP-1 MEDICINES",
    value: "15–21%",
    note: "Trial averages over about a year and a half, with lifestyle support.",
    bar: "#1F302B",
  },
  {
    label: "SURGERY",
    value: "25–30%",
    note: "For severe obesity, with screening, risks and lifelong follow-up.",
    bar: "#D7E3C2",
  },
];

const FAQS = [
  {
    q: "Do fat burners work?",
    a: "There is no reliable way to know. Fat burners, slimming teas and pills sold over the counter carry no authenticity about their constituents, so their effect is widely unknown and unreliable. Anything that changed weight reliably would be studied and prescribed as a medicine, with a doctor watching for side effects.",
  },
  {
    q: "Is surgery better than medicines?",
    a: "They answer different situations. Bariatric surgery produces the largest average losses, 25 to 30%, and doctors consider it for severe obesity or when other methods have failed; it is an operation, with screening, risks and lifelong follow-up. GLP-1 medicines reach 15 to 21% in trials without surgery, but they are prescription-only and not suitable for everyone. Which fits you, if either, is a decision a doctor makes on your health profile, not a ranking.",
  },
];

export default function ChapterOne() {
  return (
    <>
      <section className="w-full bg-background pt-14 pb-14 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest text-[#5a5f58]">
            <a href="/course" className="hover:text-[#1F302B]">GLP MASTER CLASS</a>
            <span aria-hidden="true">/</span>
            <span>CHAPTER 1 OF 14</span>
            <span className="rounded-full bg-[#D7E3C2] px-3 py-1 tracking-wide text-[#1F302B]">FREE COURSE</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl md:text-5xl leading-tight text-[#1F302B]">
            Which weight-loss methods actually work?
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
              <p className="text-[#5a5f58]">Reviewed on 14 December 2026 · Updated December 2026</p>
            </div>
            <span className="ml-auto rounded-full border border-[#C9A34C] px-3 py-1.5 text-[11px] font-extrabold tracking-widest text-[#8a6a1f]">
              DOCTOR REVIEWED
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a href="/course" className="block w-full max-w-sm flex-none">
              <img
                src="/course/thumbs/chapter-01.webp"
                alt="Chapter 1 of the GLP master class: decoding the top methods of weight loss"
                width={1280}
                height={720}
                className="w-full rounded-2xl border border-[#1F302B]/10"
              />
              <span className="mt-2 block text-xs font-bold tracking-wider text-[#5B746F]">
                WATCH CHAPTER 1 IN THE FREE COURSE →
              </span>
            </a>
            <p className="min-w-[260px] max-w-2xl flex-1 text-lg leading-relaxed text-[#57534E]">
              Most weight-loss methods fall into five groups: diet and lifestyle
              change, supplements, structured programmes, prescription medicines,
              and surgery. The results achieved vary with individual compliance,
              response and various clinico-metabolic parameters, which are backed
              by clinical research data and not solely by before-and-after photos.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-[#1F302B]/10 bg-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-[#E3DACB] bg-white p-6 md:p-8">
            <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
              AVERAGE RESULTS IN STUDIES, BY METHOD
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RESULTS.map((r) => (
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
              Diet and lifestyle change
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Eating less and moving more works, but less than most people expect
              on its own. In large trials, people given diet and activity targets
              without other help lose around 2 to 3% of their body weight in a
              year, and much of it tends to return. Structured support with a
              coach, a plan and regular follow-up roughly doubles that. Lifestyle
              change is also the foundation every other method stands on:
              medicines and surgery both work better alongside it, never instead
              of it.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Supplements and fat burners
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              With plenty of options available in the form of fat burners,
              slimming teas and pills taken over the counter with no authenticity
              about the constituents, the effect of these products is widely
              unknown and unreliable.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Prescription medicines
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Older weight-loss tablets produce modest results, typically 3 to 5%
              more than diet alone. The newer GLP-1 class is different: in trials
              lasting about a year and a half, adults on semaglutide lost about
              15% of their body weight on average, and on tirzepatide up to about
              21%, alongside diet and activity support. Averages hide a wide
              range, and these are prescription-only medicines with real side
              effects, so they belong inside a doctor&apos;s care, not bought
              loose online.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              Surgery
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              Bariatric surgery produces the largest losses, typically 25 to 30%,
              and is an option doctors consider for severe obesity or when other
              methods have failed. It is surgery, with everything that implies:
              screening, risks, permanent changes to how you eat, and lifelong
              follow-up.
            </p>

            <h2 className="mt-12 font-serif text-2xl md:text-3xl text-[#1F302B]">
              So which one works?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#57534E]">
              The one you can stay with safely. For most people the real choice
              is between properly supported lifestyle change and, where a doctor
              advises it, adding a GLP-1 medicine to that support. The method
              matters less than the structure around it: every result above came
              from a trial where someone was checking in on the participants, and
              that is the part people skip when they try alone.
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
              href="/course"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                ← THE COURSE
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                The GLP master class — all 14 chapters, free
              </p>
            </a>
            <a
              href="/course/how-do-glp-1-medicines-work"
              className="rounded-2xl border border-[#E3DACB] bg-white p-5 text-right no-underline"
            >
              <p className="text-xs font-extrabold tracking-widest text-[#5a5f58]">
                CHAPTER 2 →
              </p>
              <p className="mt-2 font-bold leading-snug text-[#1F302B]">
                How do GLP-1 medicines work for weight loss, and are they safe?
              </p>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#1F302B] p-8 text-white">
            <div className="max-w-xl">
              <p className="font-serif text-2xl">This is chapter 1 of the GLP master class</p>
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

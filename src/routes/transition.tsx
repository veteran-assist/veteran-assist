import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Check } from "lucide-react";
import { Disclaimer } from "@/components/disclaimer";
import { FeedbackPanel } from "@/components/feedback-panel";
import { LastChecked } from "@/components/last-checked";
import { pageTitle } from "@/lib/brand";
import { copyText } from "@/lib/clipboard";
import { rates, ratesWindowSentence } from "@/content/rates";

export const Route = createFileRoute("/transition")({
  component: TransitionPage,
  head: () => ({
    meta: [
      { title: pageTitle("What changed on 1 July 2026") },
      {
        name: "description",
        content:
          "What changed for veterans already in the system when the VETS Act commenced on 1 July 2026, with the official sources.",
      },
    ],
  }),
});

function AskThis({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await copyText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can fail in some previews */
    }
  }
  return (
    <blockquote className="mt-4 rounded-md border border-forest/30 bg-info-bg px-4 py-3">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold tracking-wide text-forest uppercase">Ask this</p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-forest"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="mt-1 type-body text-ink italic">{text}</p>
    </blockquote>
  );
}

function TransitionPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold tracking-wide text-forest uppercase">1 July 2026</p>
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight">
        What changed on 1 July 2026
      </h1>
      <p className="mt-4 text-lg leading-7 font-medium text-ink">
        The VETS Act closed the DRCA and the VEA to new claims. Everything new is decided under the
        MRCA.
      </p>
      <p className="mt-3 text-lg leading-7 text-ink-soft">
        Your accepted conditions did not disappear. Your payments did not stop. But{" "}
        <strong className="font-semibold text-ink">how future claims are assessed changed</strong>,
        and some of the changes affect how much is paid.
      </p>
      <p className="mt-3 type-body text-ink-soft">
        The list below summarises the main changes. Six sections follow.
      </p>
      <ol className="mt-6 list-decimal space-y-2 pl-5 type-body text-ink">
        <li>New claims from 1 July 2026 use one Act, the MRCA. The older Acts are closed to new claims.</li>
        <li>A payment you already receive continues.</li>
        <li>Where a person has an old VEA or DRCA accepted condition, GARP M 2026 measures a later MRCA permanent impairment claim from a baseline. The overall rating has to be at least five points above it.</li>
        <li>Being eligible for the Special Rate Disability Pension is not the same as choosing the payment. The choice cannot be undone.</li>
        <li>Converting weekly incapacity into a lump sum (MRCA section 138) is limited to weekly amounts at or below a ceiling.</li>
      </ol>
      <LastChecked
        className="mt-3"
        date={rates.lastChecked}
        sourceLabel={rates.sourceLabel}
        sourceHref={rates.sourceHref}
      />
      <p className="mt-2 text-sm leading-6 text-ink-soft">{ratesWindowSentence()}.</p>

      <nav aria-label="On this page" className="mt-8 rounded-md border border-rule bg-card p-4 text-sm">
        <p className="font-semibold text-ink">On this page</p>
        <ol className="mt-2 space-y-1 text-ink-soft">
          <li>
            <a className="text-forest underline underline-offset-2" href="#liability">
              1. Liability and impairment claims
            </a>
          </li>
          <li>
            <a className="text-forest underline underline-offset-2" href="#baseline">
              2. The baseline and the five-point requirement
            </a>
          </li>
          <li>
            <a className="text-forest underline underline-offset-2" href="#withdrew">
              3. A claim withdrawn before 1 July 2026
            </a>
          </li>
          <li>
            <a className="text-forest underline underline-offset-2" href="#redemption">
              4. Incapacity payment changes and the lump-sum ceiling
            </a>
          </li>
          <li>
            <a className="text-forest underline underline-offset-2" href="#redemption-srdp">
              5. Redemption and SRDP eligibility
            </a>
          </li>
          <li>
            <a className="text-forest underline underline-offset-2" href="#srdp">
              6. SRDP — eligibility and election are not the same
            </a>
          </li>
        </ol>
      </nav>

      <article className="mt-10 space-y-12">
        <section id="liability" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            1. Liability and impairment: separate steps under the MRCA, one claim under the DRCA
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            Under the MRCA, DVA decides these as separate steps.
          </p>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Initial liability</strong> asks: is this
              condition service related?
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Permanent impairment</strong> asks: how much
              impairment does it cause?
            </li>
          </ul>
          <p className="mt-3 type-body text-ink-soft">
            DVA’s MRCA permanent impairment page (updated 1 July 2026) says entitlement to payments is
            normally considered during the needs assessments carried out after DVA accepts liability,
            or at other times as circumstances change.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            The DRCA works differently. DVA’s legislation reform page on permanent impairment (updated
            29 May 2026, written before commencement) says the DRCA does not split liability and
            permanent impairment into separate steps. It says that where a claim was lodged under the
            DRCA before 1 July 2026 and the condition is accepted, before or after that date, DVA
            assesses the impairment and decides the DRCA lump sum, and that a later claim for
            increased impairment is assessed under the MRCA.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            The same page says all new permanent impairment claims from 1 July 2026 are determined
            under the MRCA. GARP M 2026 Chapter 26 applies where a person has an old VEA and/or old
            DRCA accepted condition and makes an MRCA permanent impairment claim on or after 1 July
            2026 (section 2).
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Asking DVA:</strong> a written question can ask DVA to{" "}
            <strong className="font-semibold text-ink">identify the provision it relies on</strong>.
            The question below is a template.
          </p>
          <AskThis text="Where liability for a condition was accepted under the DRCA on a claim lodged before 1 July 2026, which Act and which Guide determine the permanent impairment assessment, and does the Chapter 25 Step 2 requirement for an increase of at least five impairment points above the Chapter 26 baseline apply? Please identify the provision relied on." />
        </section>

        <section id="baseline" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            2. The baseline, and the five-point requirement
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            Under the <em>Guide to Determining Impairment and Compensation 2026</em> (GARP M 2026):
          </p>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Chapter 26</strong> sets out how a{" "}
              <strong className="font-semibold text-ink">Baseline Impairment Rating</strong> is
              calculated where a person has an old DRCA and/or old VEA accepted condition and an MRCA
              permanent impairment claim is made on or after 1 July 2026.
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Chapter 25, Step 2</strong> rejects the claim
              where the overall rating is not at least{" "}
              <strong className="font-semibold text-ink">five impairment points above that baseline</strong>.
            </li>
          </ul>
          <p className="mt-3 type-body text-ink-soft">
            DVA’s legislation reform page on permanent impairment (updated 29 May 2026) says historic
            DRCA assessments are converted to a GARP M assessment to create the baseline, and that a
            worsening is an increase from the assessed baseline.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Asking DVA:</strong> a written request can ask for the
            baseline and the working. The question below is a template.
          </p>
          <AskThis text="What is my baseline impairment rating under Chapter 26? Please identify the conditions and ratings used, the approved DRCA Guide rules table applied to each, and how the whole person impairment ratings were expressed as impairment points. Please provide the assessment worksheet." />
          <aside className="mt-4 rounded-md border border-warn/40 bg-warn-bg px-4 py-3">
            <p className="text-sm font-semibold tracking-wide uppercase">A warning about numbers</p>
            <p className="mt-1 type-body">
              A baseline figure that does not come from DVA, including one from this site or an AI,
              is not DVA’s figure. A baseline calculated from your own reading of your determination
              letters is a working estimate. Only DVA’s figure counts. The{" "}
              <Link to="/calculator" className="font-semibold text-forest underline">
                Impairment calculator
              </Link>{" "}
              does not calculate a Chapter 26 baseline.
            </p>
          </aside>
        </section>

        <section id="withdrew" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            3. A claim withdrawn before 1 July 2026
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            A claim lodged from 1 July 2026 is a new claim determined under the MRCA. DVA’s Veterans’
            Legislation Reform page (updated 1 July 2026) says claims received before that date continue
            under the VEA, DRCA and MRCA, and that all new claims are under the MRCA.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            GARP M 2026 Chapter 25’s baseline and five-point requirement apply where a person has an
            old VEA and/or old DRCA accepted condition and makes an MRCA permanent impairment claim on
            or after 1 July 2026.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Asking DVA:</strong> a written question can ask which Act
            and which Guide apply to a new claim for a condition withdrawn earlier. The question below
            is a template.
          </p>
          <AskThis text="I withdrew a claim for [condition] before 1 July 2026. If a new claim is lodged for that condition, which Act determines liability, and does Chapter 25 of GARP M apply to the permanent impairment assessment? Please identify the provision relied on." />
        </section>

        <section id="redemption" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            4. Incapacity payment changes and the lump-sum ceiling
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            Three things changed for people on incapacity payments:
          </p>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              The <strong className="font-semibold text-ink">ADF salary</strong> component is now
              paid at <strong className="font-semibold text-ink">current military salary rates</strong>,
              instead of being indexed by the Wage Price Index.
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              A <strong className="font-semibold text-ink">remuneration loading</strong> was added
              for discharged members.
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              The deduction representing a{" "}
              <strong className="font-semibold text-ink">notional superannuation contribution</strong>{" "}
              was removed.
            </li>
          </ul>
          <p className="mt-3 type-body text-ink-soft">
            These changes affect how the weekly figure is worked out. The arithmetic is on{" "}
            <a
              className="font-semibold text-forest underline"
              href="https://www.dva.gov.au/incapacity-payments"
              target="_blank"
              rel="noreferrer"
            >
              DVA’s incapacity payments page
            </a>
            .
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Two payments in the same fortnight.</strong>{" "}
            DVA’s incapacity page says a VEA Disability Compensation Payment you were already receiving continues, and you may also be eligible for MRCA incapacity — both at the same time. From 1 July 2026 only{" "}
            <strong className="font-semibold text-ink">above-general-rate</strong> DCP (Special Rate, Intermediate Rate, Temporary Special Rate, or a loss-of-earnings allowance) is reduced because of incapacity. The general-rate amount can still be paid. Veterans on Special / Intermediate / EDA can still have a portion offset; they keep a general-rate equivalent. CSC / MSBS invalidity is a different offset against incapacity and usually still applies.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">The workings:</strong> a written question can ask DVA for the workings behind the weekly figure. The question below asks for them.
          </p>
          <AskThis text="Please provide the calculation of my current weekly incapacity entitlement and of any VEA Disability Compensation Payment paid with it: normal weekly earnings, remuneration loading, superannuation deduction (if any), each offset (including CSC invalidity and above-general-rate DCP), and the weekly result. Identify the provisions applied from 1 July 2026." />
          <p className="mt-3 type-body text-ink-soft">
            MRCA section 138 (read in the Act, compilation of 29 September 2026) allows weekly
            incapacity compensation to be converted into a lump sum, called a redemption, where the
            weekly amount is at or below a ceiling that the Act indexes. The person must also be
            working or have a Commonwealth superannuation pension or lump sum, the Commission must be
            satisfied the degree of incapacity is unlikely to change, and the person must ask in
            writing. DVA’s incapacity policy manual (CLIK 11.5, no page date shown) adds that
            redemptions are only available after the first 45 weeks of incapacity. DVA’s MRCA rates page gives the indexed ceiling as{" "}
            <strong className="font-semibold text-ink">{rates.redemptionWeekly} gross per week</strong>{" "}
            <em>
              ({ratesWindowSentence()}; DVA’s rates page carries the current figure)
            </em>
            .
          </p>
          <p className="mt-3 type-body text-ink-soft">
            Where the weekly amount is above the ceiling, section 138 does not apply to it.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Asking DVA:</strong> a written question can ask for the
            current weekly entitlement and the redemption ceiling. The question below is a template.
          </p>
          <AskThis text="What is my current weekly incapacity entitlement, and what is the current redemption ceiling? Am I eligible for a redemption under MRCA section 138?" />
        </section>

        <section id="redemption-srdp" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            5. Redemption and SRDP eligibility
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            DVA’s Special Rate Disability Pension page (updated 1 July 2026) lists several
            requirements for being offered SRDP. One is being in receipt of MRCA incapacity payments,
            or having had them reduced to nil by Commonwealth superannuation offsetting or by a lump
            sum of MRCA incapacity payments. The page does not list a DRCA redemption.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            SRDP eligibility carries a Veteran Card – All Conditions and other benefits (section 6).
          </p>
          <p className="mt-3 type-body text-ink-soft">
            <strong className="font-semibold text-ink">Asking DVA:</strong> a written question can ask what a
            redemption does to SRDP eligibility. The question below is a template.
          </p>
          <AskThis text="If I accept a redemption, what effect does that have on my eligibility for the Special Rate Disability Pension under MRCA section 199?" />
        </section>

        <section id="srdp" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            6. SRDP — eligibility and election are not the same thing
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            DVA’s SRDP page (updated 1 July 2026) says that once a person is eligible for SRDP, even
            if they choose not to receive the payment, they receive a Veteran Card – All Conditions
            marked ‘TPI’ and the high rate of the MRCA Supplement, and their dependent children are
            eligible for education assistance through the MRCA Education and Training Scheme. It says
            a person who later becomes ineligible keeps those additional benefits.
          </p>
          <p className="mt-3 type-body text-ink-soft">
            The maximum weekly rate on DVA’s MRCA page is currently{" "}
            <strong className="font-semibold text-ink">{rates.srdpWeekly}</strong> (includes Energy
            Supplement). DVA’s SRDP page says the rate is offset dollar-for-dollar by the weekly value
            of any permanent impairment compensation that has been or is being paid, including MRCA
            permanent impairment payments, DRCA lump sums and VEA Disability Compensation Payment, and
            by 60 cents in the dollar of the Commonwealth-funded component of any superannuation. It
            says that for some former members the offsetting can leave the SRDP amount lower than
            their incapacity entitlement.
          </p>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">The election cannot be changed.</strong> DVA’s
              page says that once a person chooses SRDP, the choice cannot be changed later.
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">12 months</strong> from the date of the
              written offer to advise DVA (see the{" "}
              <Link to="/deadlines" className="font-semibold text-forest underline">
                Deadlines page
              </Link>
              ).
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Financial advice.</strong> DVA’s page says
              advice from an independent, suitably qualified financial adviser or lawyer is required
              before SRDP payment can commence, and is not mandatory for a person who does not wish to
              receive SRDP. DVA reimburses the cost up to a maximum amount (up to {rates.adviceCap}{" "}
              combined financial and legal advice on DVA’s MRCA rates page, {rates.currentFrom} –{" "}
              {rates.currentTo}).
            </li>
          </ul>
          <AskThis text="Please assess my eligibility for the Special Rate Disability Pension under MRCA section 199. I am asking for an eligibility determination, not a payment." />
        </section>

        <section id="unknown" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">What this page does not cover</h2>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-warn/50 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">
                Which impairment figure DVA tests against the 60-point, 50-point and 80-point
                thresholds where a Chapter 26 baseline applies.
              </strong>{" "}
              MRCA sections 281(1) and 199(1) refer to the impairment the Commission determines under
              Part 2 of Chapter 4. The pages read for this site do not explain how that works
              alongside a baseline.
            </li>
          </ul>
        </section>

        <section id="before-you-act" className="scroll-mt-28">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Before you act on any of this
          </h2>
          <ul className="mt-3 space-y-2">
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">Your own decision letter</strong> carries
              your review rights and your deadline. This page does not.{" "}
              <Link to="/deadlines" className="font-semibold text-forest underline">
                What clock am I on?
              </Link>
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              <strong className="font-semibold text-ink">ATDP-accredited advocates do not charge a fee for advocacy.</strong>{" "}
              They work with ex-service organisations and help with VRB and ART matters. DVA says
              they may ask for a small amount to cover incidental costs.{" "}
              <a
                className="font-semibold text-forest underline"
                href="https://www.advocateregister.org.au/"
              >
                Advocacy Register
              </a>
              .
            </li>
            <li className="relative border-l-2 border-forest/40 pl-4 type-body text-ink-soft">
              If this is weighing on you, Open Arms is{" "}
              <a className="font-semibold text-forest underline" href="tel:1800011046">
                1800 011 046
              </a>
              , 24 hours. In an emergency, 000.
            </li>
          </ul>
        </section>
      </article>

      <section className="mt-12 rounded-md border border-rule bg-card p-5">
        <h2 className="font-display text-2xl font-semibold">Official sources</h2>
        <ul className="mt-3 space-y-2 type-body">
          <li>
            <a
              className="text-forest underline underline-offset-2"
              href="https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/eligibility-for-disability-compensation-payments/special-rate-disability-pension"
              target="_blank"
              rel="noreferrer"
            >
              DVA — Special Rate Disability Pension
            </a>{" "}
            (quotes above; last updated 1 July 2026)
          </li>
          <li>
            <a
              className="text-forest underline underline-offset-2"
              href="https://www.dva.gov.au/access-benefits/payment-rates/compensation-payment-rates/compensation-payment-rates-for-mrca"
              target="_blank"
              rel="noreferrer"
            >
              DVA — Compensation payment rates for MRCA
            </a>{" "}
            (redemption {rates.redemptionWeekly}; current {rates.currentFrom} – {rates.currentTo})
          </li>
          <li>
            <a
              className="text-forest underline underline-offset-2"
              href="https://www.legislation.gov.au/F2026L00595/asmade/text"
              target="_blank"
              rel="noreferrer"
            >
              GARP M 2026 (legislation)
            </a>
          </li>
          <li>
            <Link
              to="/guides/$slug"
              params={{ slug: "vets-act-2026" }}
              className="text-forest underline underline-offset-2"
            >
              Field guide: the VETS Act
            </Link>
          </li>
          <li>
            <Link to="/calculator" className="text-forest underline underline-offset-2">
              Impairment calculator
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-10">
        <FeedbackPanel compact />
      </div>
      <div className="mt-8">
        <Disclaimer lastChecked={rates.lastChecked} />
      </div>
    </main>
  );
}

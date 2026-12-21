import type { Guide } from "./types";
import { rates, ratesWindowSentence } from "./rates";

export const guideCategories = [
  "Getting started",
  "Money and hardship",
  "Evidence",
  "Decisions and appeals",
  "Complaints and delay",
  "How DVA treats you",
] as const;

export const guides: Guide[] = [
  {
    slug: "start-here",
    title: "Start here: how DVA claims work",
    summary:
      "A plain map of liability, treatment, permanent impairment, incapacity, and hardship — and what changed on 1 July 2026.",
    category: "Getting started",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["MyService", "MRCA", "VETS Act", "liability", "overview"],
    related: [
      "vets-act-2026",
      "lodge-a-claim",
      "gold-card",
      "advocates",
      "helping-a-veteran",
      "household-services",
      "hardship-asp",
      "presumptive-liability",
      "asking-an-ai",
    ],
    officialLinks: [
      { label: "DVA MyService", href: "https://www.dva.gov.au/myservice" },
      { label: "Call 1800 VETERAN", href: "tel:1800838372" },
      { label: "What changed on 1 July 2026 (this site)", href: "/transition" },
      {
        label: "Legislation reform resources",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Your letter and the official page",
        text: "Time limits, eligibility and rates change. The decision letter and the official page state what applies. An ATDP-accredited advocate can help with a live claim.",
      },
      {
        type: "p",
        text: "DVA is not one claim. It is a stack of different decisions that look similar in MyService but do different jobs. Each has its own clock and its own payment.",
      },
      {
        type: "h3",
        text: "The five decisions that matter",
        id: "five-decisions",
      },
      {
        type: "ol",
        items: [
          "Liability — DVA accepts that a condition is related to service. DVA describes permanent impairment compensation and incapacity payments as payments for accepted service conditions.",
          "Treatment — gold/white card coverage, GP/specialist, pharmaceuticals, some allied health. The Minister’s statement of 17 September 2026 said the proposed $5,000 allied-health threshold is off the table, and DVA’s news item of 21 September 2026 says it will not proceed.",
          "Permanent impairment (PI) — a tax-free payment for non-economic loss once the impairment is stable. Assessed with GARP M from 1 July 2026.",
          "Incapacity payments — wage replacement while you cannot work because of accepted conditions. Offset against some other income. Different from PI.",
          "Support around the edges — Acute Support Package, household services (cleaning, laundry, meals, garden), attendant care, rehabilitation, Veteran Payment, and the CDDA scheme for detriment caused by defective administration. Household services are a separate claim.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "The Pathfinder",
        text: "The Pathfinder starts from a list of every live claim: its number, the date it was lodged, what it is actually for (liability / PI / incapacity / hardship), and the last time a person answered. Each claim type has its own path.",
      },
      {
        type: "h3",
        text: "What 1 July 2026 changed",
        id: "july-2026",
      },
      {
        type: "p",
        text: "New claims from 1 July 2026 use one Act. Payments you already have stay. The Veterans’ Entitlements, Treatment and Support (Simplification and Harmonisation) Act — the VETS Act — closed the VEA and DRCA to new rehabilitation and compensation claims from that date. New claims are considered under an improved MRCA. Worsening of old VEA/DRCA conditions can still be claimed, under the MRCA. DVA’s permanent impairment page says GARP M is the only impairment tool used from 1 July 2026. What changed on 1 July 2026, in the top menu, covers the Chapter 26 baseline, the five-point test, the redemption ceiling, and SRDP eligibility and election.",
      },
      {
        type: "p",
        text: "DVA’s reform page (updated 1 July 2026) says claims received before 1 July 2026 continue to be determined under the VEA, DRCA and MRCA, and that all new compensation and rehabilitation claims are determined under the MRCA. DVA’s permanent impairment page (29 May 2026) says current payments are not reduced.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Presumptive liability claims",
        text: "From 1 July 2026, listed conditions with a confirmed diagnosis can be accepted as service-related without proving a Statement of Principles factor. DVA’s processing-times page (updated 15 December 2026) gives 94 days as the average for MRCA initial liability claims received and determined in the last 12 months, and says an eligible presumptive-liability claim may be determined in less than two weeks. The Presumptive liability guide covers it.",
      },
      {
        type: "h3",
        text: "Who can help you for free",
        id: "help",
      },
      {
        type: "ul",
        items: [
          "ATDP-trained advocates work through ex-service organisations. The Advocacy Register (advocateregister.org.au) lists the organisations.",
          "Open Arms (1800 011 046) for counselling.",
          "DVA on 1800 VETERAN (1800 838 372) for process questions and the Acute Support Package (no form — it is a phone request).",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "The call sheet",
        text: "The [DVA call sheet](/call-sheet) prints a record of a phone call: the date, the time, who spoke, what was asked and what was said.",
      },
      {
        type: "h3",
        text: "Joining or re-joining the ADF is not a DVA question",
        id: "rejoin",
      },
      {
        type: "p",
        text: "DVA’s MRCA incapacity policy manual (section 2.7) describes a medical discharge as an administrative matter involving only the person and the Department of Defence. Chapter 1 of Defence’s Health Manual (Level 2, Part 5, released under FOI in August 2026) says it applies mainly to Defence Force Recruiting health staff assessing candidates on initial entry or re-entry into the ADF. ADF Careers (adfcareers.gov.au) lists a “Previously served” pathway, with a re-entry option for anyone who has previously served, for returning to a previous or new role in the ADF after leaving it.",
      },
      {
        type: "p",
        text: "DVA’s incapacity pages (updated 1 July 2026) say incapacity payments take earnings into account, and CSC’s ADF medical transition guide says DVA incapacity payments are offset by Invalidity Benefit payments from CSC.",
      },
    ],
  },
  {
    slug: "vets-act-2026",
    title: "The VETS Act and 1 July 2026",
    summary:
      "One Act for new claims, GARP M for impairment, grandfathered payments, and why old DRCA/VEA files still matter.",
    category: "Getting started",
    updated: "December 2026",
    lastChecked: "10 December 2026",
    tags: ["VETS Act", "MRCA", "GARP M", "grandparenting", "SRDP"],
    related: [
      "start-here",
      "permanent-impairment",
      "lodge-a-claim",
      "presumptive-liability",
      "incapacity-offsets",
    ],
    officialLinks: [
      { label: "What changed on 1 July 2026 (this site)", href: "/transition" },
      {
        label: "Conditions and claims processing times (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "Veterans’ legislation reform (DVA)",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform",
      },
      {
        label: "DVA permanent impairment reform page",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/permanent-impairment-compensation",
      },
      {
        label: "GARP M 2026 (legislation)",
        href: "https://www.legislation.gov.au/F2026L00595/asmade/text",
      },
      {
        label: "DVA — Disability Compensation Payment and compensation offsetting",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/what-to-know-about-multiple-claims/disability-compensation-payment-and-compensation-offsetting",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "warn",
        title: "More detail is on the What changed page",
        text: "This guide is the shape of the reform. Liability versus impairment lodgement dates, the Chapter 26 baseline, the five-point gate, the redemption ceiling, and SRDP eligibility versus election — are on What changed on 1 July 2026 (top menu). DVA’s reform page on permanent impairment (updated 29 May 2026) says a DRCA claim lodged before 1 July 2026 and accepted has its impairment lump sum decided under the DRCA, and a later claim for increased impairment is assessed under the MRCA.",
      },
      {
        type: "p",
        text: "From 1 July 2026, Australia no longer runs three live compensation systems for new claims. The VEA and DRCA closed to new rehabilitation and compensation claims. New claims are determined under an improved Military Rehabilitation and Compensation Act 2004 (MRCA). That is the practical core of the VETS Act.",
      },
      {
        type: "h3",
        text: "Which Act is my claim under?",
        id: "which-act",
      },
      {
        type: "ul",
        items: [
          "Claims lodged from 1 July 2026 are MRCA, regardless of when you served. DVA’s processing-times page (updated 15 December 2026) says the MRCA applies to all claims lodged from that date, irrespective of when you were injured or when you served.",
          "Initial liability and permanent impairment claims received before 1 July 2026 continue under the VEA, DRCA or MRCA rules that applied to them. DVA calls this the tri-Act system for those files.",
          "Lodgement dates, the Chapter 26 baseline, the five-point requirement and SRDP are covered on [What changed on 1 July 2026](/transition). This box does not repeat that page.",
        ],
      },
      {
        type: "p",
        text: "“DVA offered to assess under VEA or MRCA instead of DRCA: what about offsets?” DVA’s compensation offsetting page (updated 1 July 2026) sets out how other compensation reduces a VEA Disability Compensation Payment, and the [Incapacity and offsets guide](/guides/incapacity-offsets) summarises it. Which rule applies depends on the dates and Acts in the decision letter.",
      },
      {
        type: "p",
        text: "“Can points from different Acts combine for the Gold Card?” Confirm from source. The [Gold Card guide](/guides/gold-card) already sets out the DRCA paths DVA has published, including a new MRCA condition or a 5-point worsening.",
      },
      {
        type: "h3",
        text: "What is protected",
        id: "protected",
      },
      {
        type: "ul",
        items: [
          "Payments you were already receiving under VEA or DRCA continue. Periodic rates still index.",
          "Accepted conditions stay accepted. You do not re-prove liability for an old acceptance just because the Act changed.",
          "A DRCA lump sum already paid is not clawed back because of the reform.",
          "DVA’s permanent impairment page says that if a DRCA claim was lodged before 1 July 2026 and the condition is accepted before or after that date, DVA decides the PI lump sum under the DRCA, and any later claim for increased impairment is assessed under the MRCA.",
        ],
      },
      {
        type: "h3",
        text: "GARP M is now the impairment tool",
        id: "garp",
      },
      {
        type: "p",
        text: "Each old Act used a different impairment guide. From 1 July 2026 the Guide to Determining Impairment and Compensation 2026 (GARP M) is the single tool. It includes new chapters so prior VEA/DRCA ratings can be converted to a baseline, and any worsening is measured as an increase from that baseline rather than starting from zero.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "The converted baseline is what later worsening is measured from",
        text: "If DVA converts an old DRCA percentage into GARP M points, that converted figure becomes the baseline, and any later worsening is measured as an increase from it. The conversion table and the specialist report behind the original rating are the documents that show how the figure was reached.",
      },
      {
        type: "h3",
        text: "MRCA PI shape (weekly, lump, or mix)",
        id: "pi-shape",
      },
      {
        type: "p",
        text: "Under the improved MRCA, permanent impairment can be paid as a weekly amount (paid fortnightly), converted to an age-based lump sum, or a combination. Extra payment under MRCA section 80 can apply if you have at least 80 impairment points and an eligible young person, on a new accepted condition or a 5-point worsening. DVA’s page (updated 29 May 2026) says that from 1 July 2026 an instrument-making power will enable the Commission to determine the circumstances in which a vulnerable veteran must receive financial advice before a lump sum. It also says the legal personal representative of a deceased veteran can convert the PI entitlement (excluding the lifestyle components) to an age-based lump sum paid to the estate.",
      },
      {
        type: "h3",
        text: "What this site will not tell you",
        id: "limits",
      },
      {
        type: "p",
        text: "We will not pick your pathway election or invent a combined impairment score. Those turn on your actual determinations, medical reports, and the GARP M tables in force. Which Act each live claim sits under matters from 1 July 2026, because existing payments continue under the old rules while new claims go under the MRCA.",
      },
      {
        type: "p",
        text: "Presumptive liability is the other 1 July change that actually speeds some files: listed conditions with a confirmed diagnosis, lodged from that date, can be accepted without proving a SoP factor. That guide covers it.",
      },
    ],
  },
  {
    slug: "lodge-a-claim",
    title: "Lodging a claim: how the process works",
    summary:
      "How a claim is lodged: MyService, what DVA says a claim needs, presumptive liability, and Statements of Principles.",
    category: "Getting started",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["MyService", "SoP", "liability", "evidence", "lodgement"],
    related: ["medical-evidence", "start-here", "delays", "presumptive-liability"],
    officialLinks: [
      { label: "MyService", href: "https://www.dva.gov.au/myservice" },
      {
        label: "How to apply for Initial Liability in MyService",
        href: "https://www.dva.gov.au/about-myservice/how-to-apply-for-initial-liability-in-myservice",
      },
      { label: "RMA Statements of Principles", href: "https://www.rma.gov.au/" },
      { label: "DVA — Statements of principles", href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/laws-that-cover-claims/statements-of-principles" },
      {
        label: "DVA — Making a claim for a service-related condition",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/making-a-claim-for-a-service-related-condition",
      },
      {
        label: "DVA — Conditions and claims processing times",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "DVA — Permanent impairment payments under the MRCA",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/claims-if-you-were-injured/permanent-impairment-payments-under-the-mrca",
      },
      {
        label: "Presumptive liability (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/making-a-claim-for-a-service-related-condition/presumptive-liability",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "DVA says new claims from 1 July 2026 are assessed under the MRCA. Its claim page (updated 21 October 2026) says MyService is the quickest way to lodge a claim, that paper forms are available for veterans not using an advocate, that MyService is preferred for advocates but is not the only option, and that DVA can help with the form over the phone on 1800 VETERAN.",
      },
      {
        type: "steps",
        items: [
          {
            title: "What DVA asks for",
            text: "DVA’s claim page (updated 21 October 2026) says a claim needs a confirmed medical diagnosis from a GP or specialist for each condition claimed. It says not to arrange or pay for additional medical assessments before lodging unless DVA has requested and approved them.",
          },
          {
            title: "Presumptive liability, then the Statement of Principles",
            text: "DVA’s presumptive liability page (updated 20 November 2026) says a separate application is not needed. It says the claim needs a confirmed diagnosis of the condition, including a date of onset, from a treating doctor, psychiatrist or specialist, and that claims for mental health conditions other than depressive or anxiety disorders need a psychiatrist’s diagnosis. It says presumptive liability may not apply where clear evidence points to another cause. The presumptive-liability guide covers the list.",
          },
          {
            title: "Statements of Principles (SoPs)",
            text: "DVA’s Statements of Principles page (updated 23 September 2026) says SoPs are determined by the Repatriation Medical Authority and that at least one factor in the SoP must be related to service. It says SoPs did not apply to claims under the DRCA. Under the VEA and MRCA, the page lists cases where SoPs are not used, including where the Authority has not made a SoP for that injury, disease or kind of death and has not declared that it will not make one, and claims under presumptive liability or a Medical Event On Duty. It does not describe how those claims are decided.",
          },
          {
            title: "MyService: one condition per claim",
            text: "DVA’s MyService how-to (updated 18 September 2026) says an Initial Liability claim can be submitted for only one condition at a time, so more than one condition means multiple claims. It says a person with a PMKeys number does not need to provide service history, and that a diagnosis and proof of it is needed.",
          },
          {
            title: "Permanent impairment",
            text: "DVA’s MRCA permanent impairment page (updated 1 July 2026) says entitlement to PI payments is normally considered during the needs assessments carried out after DVA accepts liability for a condition, or at other times as circumstances change.",
          },
          {
            title: "Processing times after lodging",
            text: "DVA’s processing-times page (updated 15 December 2026) says a presumptive claim with a confirmed diagnosis may be determined in less than two weeks. It gives 94 days as the average for MRCA initial liability claims received and determined in the last 12 months.",
          },
        ],
      },
    ],
  },
  {
    slug: "delays",
    title: "When a claim is stuck: slow processing and defective administration",
    summary:
      "What DVA says about processing times and delay, how expedition is asked for, and where the CDDA scheme and the Ombudsman fit.",
    category: "Complaints and delay",
    updated: "December 2026",
    lastChecked: "10 December 2026",
    tags: ["delay", "expedition", "Ombudsman", "CDDA", "MyService"],
    related: ["cdda", "ombudsman", "foi", "hardship-asp", "pi-after-liability"],
    officialLinks: [
      {
        label: "DVA feedback and complaints",
        href: "https://www.dva.gov.au/about-us/contact-us/feedback-form/feedback",
      },
      { label: "Commonwealth Ombudsman", href: "https://www.ombudsman.gov.au/" },
      {
        label: "Conditions and claims processing times (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "CSC — retrospective invalidity (member guide)",
        href: "https://www.csc.gov.au/members/manage-super/Sickness-and-injury/ADF-medical-transition/Member-guide",
      },
      {
        label: "DVA claims processing data as at 30 November 2026 (PDF)",
        href: "https://www.dva.gov.au/sites/default/files/2026-12/claims-processing-data-30-november-2026.pdf",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "DVA publishes processing timeframes. A claim sitting inside those timeframes is slow and infuriating; it is not, by itself, defective administration. A claim that has been flagged for expedition because of financial hardship or deteriorating mental health, and then left untouched for weeks with no substantive action, is a different animal. The file has to show the flag, the date, and the silence.",
      },
      {
        type: "h3",
        text: "How long DVA says it takes",
        id: "how-long",
      },
      {
        type: "p",
        text: "These figures are averages, not a promise. Your file can be faster or much slower. DVA’s footnote says the “with DVA” figure includes time to allocate to a claims support officer and excludes time DVA is waiting for information from a veteran or third party. The total figure does not leave that waiting time out. “Age of files still waiting” is a different measure, so the two cannot be compared. As at 30 November 2026, from DVA’s conditions and claims processing times page (updated 15 December 2026).",
      },
      {
        type: "ul",
        items: [
          "MRCA initial liability: 13 days on average to allocate to a claims support officer. Claims received and determined in the last 12 months averaged 94 days in total: 23 days waiting for external information and 71 days with DVA. The average age of files still waiting is 203 days.",
          "MRCA permanent impairment: 148 days on average to allocate to a claims support officer, counted from the liability decision or from lodgement, whichever is later. Claims received and determined in the last 12 months averaged 171 days in total (47 days waiting for external information and 124 days with DVA). The average age of outstanding claims is 202 days. The step-by-step is on [Liability accepted. Now what?](/guides/pi-after-liability).",
          "Historical initial liability (DRCA and VEA still on hand): average age 343 days as at 30 November 2026. DVA does not publish a separate “to decision” average for this stream on that page.",
          "DRCA permanent impairment still on hand: average age 296 days as at 30 November 2026.",
          "Incapacity: DVA’s processing-times page gives no incapacity figure in its text. The data file linked from that page does. As at 30 November 2026, its Incapacity table (PDF page 7) lists an Average total Processing Time of 102 for November 2026, 106 for the 12 months to 30 November 2026 and 108 for 2026-27 so far. DVA defines that measure as the average time to complete a claim from start to finish, received date to finalised date. The table does not label the unit. It also shows 1,965 incapacity claims yet to be finalised at 30 November 2026. The 12-month column is marked with an asterisk. The only footnote on that page says September 2026 figures have been revised due to a change in methodology.",
          "Expedited claims, and the stages after allocation (for example from the last assessment to a decision): that page publishes no time for them.",
        ],
      },
      {
        type: "p",
        text: "An older DVA snapshot used different day counts and a different date range. Retrospective invalidity is decided by CSC, not DVA. CSC’s member guide says demand has increased, each assessment varies, and it does not publish a fixed number of days.",
      },
      {
        type: "h3",
        text: "The steps in a written follow-up",
        id: "chase",
      },
      {
        type: "ol",
        items: [
          "Many “delays” are a request sitting in MyService or a letter that has not been opened.",
          "A written follow-up to the allocated delegate or team gives the claim number, lodgement date, what needs deciding, and a question: “What is the current status, what is outstanding from me, and when will it next be actioned?”",
          "If there is no reply, the same letter can be sent again marked as a second request.",
          "If hardship or a mental health crisis is the reason it cannot wait, a written request for expedition can say so and attach evidence (medical certificate, overdue bills, notice of eviction, child support).",
          "If there is still nothing, there are three separate routes: a DVA complaint, the Commonwealth Ombudsman, and (if the delay itself caused extra loss) a CDDA claim. They are not substitutes for each other.",
        ],
      },
      {
        type: "callout",
        tone: "action",
        title: "What a request to expedite can include",
        text: "The [DVA call sheet](/call-sheet) has a line for the call reference. A written request can give the date lodged, the published timeframe, days elapsed, why the delay is causing harm now, the decision needed, and evidence of harm. The expedition letter on this site is a template.",
      },
      {
        type: "h3",
        text: "Backlog versus failure to prioritise",
        id: "two-stories",
      },
      {
        type: "p",
        text: "A reply of “there is a backlog” answers a different question from whether a file flagged as urgent was treated as urgent. They are different matters for the Commonwealth Ombudsman to look at.",
      },
      {
        type: "h3",
        text: "What delay is not",
        id: "not",
      },
      {
        type: "ul",
        items: [
          "A medical report DVA is still waiting on from your specialist is not DVA delay.",
          "A PI claim that cannot start because liability is not accepted yet is not a PI delay. It is a liability delay.",
          "A payment that was made, but you disagree with the rate, is a decision. That is a review matter, not a delay.",
        ],
      },
      {
        type: "quote",
        text: "A written question can ask DVA what the claim is waiting on and the date by which a decision is expected. The follow-up letter has wording for that.",
      },
    ],
  },
  {
    slug: "hardship-asp",
    title: "Hardship, the Acute Support Package, and needing money this month",
    summary:
      "What ASP funds, who is eligible after 1 July 2026, what it does not pay, and how it is requested (there is no form).",
    category: "Money and hardship",
    updated: "August 2026",
    lastChecked: "16 December 2026",
    tags: ["ASP", "hardship", "family", "incapacity", "crisis"],
    related: ["delays", "incapacity-offsets", "household-services", "cdda"],
    officialLinks: [
      {
        label: "Acute Support Package (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/get-urgent-support/acute-support-package",
      },
      { label: "Apply by calling 1800 VETERAN", href: "tel:1800838372" },
    ],
    blocks: [
      {
        type: "callout",
        tone: "crisis",
        title: "If you are in immediate danger",
        text: "Call 000. Open Arms is 1800 011 046 (24/7). ASP is not an emergency service and DVA says so on the page. Do not wait on a package if the house is unsafe tonight.",
      },
      {
        type: "p",
        text: "The Defence, Veterans’ and Families’ Acute Support Package is short-term, flexible support when a veteran or related person is in, or at risk of, crisis because of new and challenging life circumstances. From 1 July 2026 all new ASP requests are assessed under the MRCA. Existing packages continue until they expire.",
      },
      {
        type: "h3",
        text: "Who can get it (plain version)",
        id: "who",
      },
      {
        type: "ul",
        items: [
          "Veterans or serving members under 65 on (or eligible for) incapacity payments, SRDP, special/intermediate rate DCP, or Veteran Payment — including some nil-rate incapacity situations with a current medical certificate.",
          "Some former partners under 65, and a wide class of related persons (partners, parents, children, siblings, people in a parent-like role) who are in crisis connected to the veteran’s wellbeing. Related persons do not always have to live with the veteran.",
          "Some bereaved partners and bereaved parents, with higher caps, where the death was service-related (including suicide) and was less than two years ago.",
        ],
      },
      {
        type: "h3",
        text: "What it pays, and the caps",
        id: "caps",
      },
      {
        type: "p",
        text: "DVA pays providers directly. Typical funded services: help around the home, support for children (childcare, tutoring, sport), short courses or group activities to get someone back into the community, and some counselling for lifestyle or psychosocial issues. For veterans, former partners, or related persons the published maxima are $7,500 in the first 12 months and $5,000 in the second. Bereaved partners/parents have a much higher cap ($27,835 each 12 months over a continuous 24-month period). Extra child amounts apply in the early school years. These figures match DVA’s page as last updated on 19 August 2026.",
      },
      {
        type: "h3",
        text: "What it will not do",
        id: "wont",
      },
      {
        type: "ul",
        items: [
          "It is not cash in your account. It is not income support and it is not a substitute for incapacity payments.",
          "It does not pay medical or dental treatment, legal fees, or general cost-of-living pressure.",
          "The policy language is about a new or newly impactful situation you did not control, causing a breakdown in how the family functions. Long-standing hardship with no recent change of circumstances may not fit that description.",
        ],
      },
      {
        type: "callout",
        tone: "action",
        title: "There is no form",
        text: "ASP is requested by phone on 1800 VETERAN (1800 838 372). A request describes the new circumstance, who is affected (including children), what needs funding, and which providers are involved. A follow-up email repeating the request puts it in writing. If a delegate says they are “awaiting policy advice”, the complaint steps in the [Delays guide](/guides/delays) apply.",
      },
      {
        type: "p",
        text: "Per-child needs (education, care, extra-curricular) are what the package is built to fund, but they are not inferred, so a request names the child, the need and a provider.",
      },
      {
        type: "callout",
        tone: "info",
        title: "ASP is not household services",
        text: "ASP is short-term crisis support, requested by phone, paid to providers, with published dollar caps. Household services (and attendant care) are compensation for domestic or personal-care tasks you can no longer do because of accepted conditions. Different form, different mailbox (hhs@dva.gov.au), different weekly cap, and an initial assessment, after which DVA says the provider recommends the services.",
      },
    ],
  },
  {
    slug: "medical-evidence",
    title: "Medical evidence in a DVA claim",
    summary:
      "How GARP M rates impairment from medical material: the combining rule, the psychiatric tables, and when payments are interim.",
    category: "Evidence",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["WPI", "GARP M", "psychiatrist", "specialist"],
    related: ["permanent-impairment", "lodge-a-claim", "appeals-vrb-art", "contact-restrictions"],
    officialLinks: [
      { label: "GARP M 2026", href: "https://www.legislation.gov.au/F2026L00595/asmade/text" },
    ],
    blocks: [
      {
        type: "p",
        text: "GARP M 2026 (the Guide to Determining Impairment and Compensation, Federal Register F2026L00595) applies to MRCA claims for permanent impairment made on or after 1 July 2026. It says that once impairment ratings have been obtained for all accepted conditions, they are combined into a single value using Chapter 18 (Combined Values Chart), not by simple addition.",
      },
      {
        type: "h3",
        text: "The specialist briefing letter",
        id: "brief",
      },
      {
        type: "p",
        text: "GARP M says an assessment can only be made from the available medical and other material, which relates to a particular point or period in time. The specialist briefing letter in Letters is a template that sets out the claim number, DVA’s question, the relevant GARP M chapter, a one-page chronology and previous reports.",
      },
      {
        type: "h3",
        text: "Psychiatric reports",
        id: "psych",
      },
      {
        type: "ul",
        items: [
          "GARP M Chapter 4 (Emotional and Behavioural) applies only to accepted psychiatric conditions. It has eight tables: subjective distress, manifest distress, functional effects, occupation, domestic situation, social interaction, leisure activities and current therapy.",
          "The final rating is the sum of the Table 4.1 rating, the Table 4.2 rating and the three highest ratings from Tables 4.3 to 4.8. GARP M says Chapter 18 is not applied within this step.",
          "If the person has non-accepted psychiatric conditions, Chapter 19 (Partially Contributing Impairment) applies.",
        ],
      },
      {
        type: "h3",
        text: "Stability",
        id: "stable",
      },
      {
        type: "p",
        text: "GARP M says interim payments are made until the Commission is satisfied that the condition has stabilised at an impairment level, and that if the condition worsens after the last payment is made, the person may claim additional compensation for the worsening.",
      },
    ],
  },
  {
    slug: "gold-card",
    title: "Gold Card: how it is granted",
    summary:
      "Under 70, the Gold Card (Veteran Card – All Conditions) can come from impairment points rather than a form. The steps are: conditions accepted, conditions rated, and how the points combine.",
    category: "Getting started",
    updated: "24 October 2026",
    lastChecked: "16 December 2026",
    tags: ["Gold Card", "MRCA", "60 points", "SRDP", "ADA", "GARP M", "how to get", "points"],
    related: [
      "gold-card-concessions",
      "permanent-impairment",
      "lodge-a-claim",
      "vets-act-2026",
      "medical-evidence",
      "treatment-on-your-card",
    ],
    officialLinks: [
      {
        label: "Veteran Card – All Conditions (DVA)",
        href: "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions",
      },
      {
        label: "Permanent impairment compensation (DVA)",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/permanent-impairment-compensation",
      },
      {
        label: "Special Rate Disability Pension (DVA)",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/eligibility-for-disability-compensation-payments/special-rate-disability-pension",
      },
      {
        label: "Additional Disablement Amount (DVA)",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/additional-disablement-amount-ada",
      },
      {
        label: "DRCA veterans and the Gold Card (DVA)",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/drca-veterans",
      },
      {
        label: "Veteran Card changes from 1 July 2026 (DVA)",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/veteran-card",
      },
      {
        label: "Gold Card form for age 70 (D3057)",
        href: "https://www.dva.gov.au/about-us/dva-forms/apply-gold-card",
      },
      { label: "Impairment points calculator on this site", href: "/calculator" },
    ],
    blocks: [
      {
        type: "callout",
        tone: "action",
        title: "Start here",
        text: "On the impairment-points route you do not apply for the Gold Card separately. It arrives after DVA decides your service-related conditions add up to enough impairment points. So the card depends on three things: conditions accepted, conditions rated, and how the ratings combine. The four steps below follow that order.",
      },
      {
        type: "steps",
        items: [
          {
            title: "MyService shows what DVA already has",
            text: "MyService, registered through myGov, shows the conditions DVA has accepted as caused by your service (your accepted conditions). If you have a White Card, those are the conditions it covers. The points come from that list.",
          },
          {
            title: "A condition never claimed gives no points",
            text: "In MyService a condition is lodged one at a time. The [lodging a claim guide](/guides/lodge-a-claim) covers what a claim includes.",
          },
          {
            title: "Accepted conditions are rated",
            text: "Each accepted condition is given an impairment rating in points. DVA’s permanent impairment page (updated 29 May 2026) says this is considered in the needs assessment after DVA accepts a condition, and that you can also ask for it at any time in writing. The [permanent impairment guide](/guides/permanent-impairment) explains how ratings are built.",
          },
          {
            title: "The combined figure is on the decision letter",
            text: "DVA combines the ratings into one number. If that combined number is 60 or more under the MRCA (the Act that covers all new claims since 1 July 2026), DVA sends the card. 1800 VETERAN (1800 838 372) is DVA’s general number if a card has not arrived.",
          },
        ],
      },
      {
        type: "h3",
        text: "Points combine. They do not add up.",
        id: "combine",
      },
      {
        type: "p",
        text: "Ratings are combined using the method in DVA’s impairment guide (GARP M), largest first. Each new rating counts only against what is left of 100, so the total grows more slowly than adding them up.",
      },
      {
        type: "ul",
        items: [
          "44 and 40 combine to 66, not 84.",
          "If you are on 56 combined, a new 4-point condition takes you to about 58, not 60.",
          "On this site’s calculator, someone on 56 needs a new condition rated about 8 points to reach 60.",
          "A worsening of a condition you already have is different: the new rating replaces the old one, then everything is combined again.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Checking the numbers",
        text: "The [impairment points calculator](/calculator) does this maths on your device. It is an estimate: it does not know DVA’s tables or your lifestyle rating. Your decision letter is the real number.",
      },
      {
        type: "h3",
        text: "If you are short of 60",
        id: "short",
      },
      {
        type: "ul",
        items: [
          "A diagnosed condition that was never claimed adds nothing. Each condition that is accepted and rated adds to the combined figure.",
          "An accepted condition that has got worse can be reassessed. Since 1 July 2026, DVA measures a worsening from a starting rating (baseline) under GARP M, not from zero.",
          "[What changed on 1 July 2026](/transition) covers old VEA and DRCA files. A new claim can change which rules apply to you.",
        ],
      },
      {
        type: "h3",
        text: "Other ways to get the card",
        id: "other-ways",
      },
      {
        type: "p",
        text: "Points are one way, but not the only one. DVA’s [Veteran Card – All Conditions page](https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions) (updated 11 September 2026) also lists these:",
      },
      {
        type: "ul",
        items: [
          "Special Rate Disability Pension (SRDP): being eligible is enough. You do not have to take the payment (see below).",
          "Additional Disablement Amount (ADA), for veterans of age pension age with high impairment (see below).",
          "Qualifying service and over 70: DVA sends the card automatically. If it has not arrived, form D3057 (PDF) is the form for this route. It is only for the age-70 route, not for points.",
          "Under 70 and on a Service Pension, plus one of: blind in both eyes, at least 30 MRCA impairment points, a Disability Compensation Payment at 50% of the general rate or more, or income and assets under the limits on DVA’s page.",
          "Under the VEA: a Disability Compensation Payment at 100% of the general rate or more, or an extra amount for specific disabilities.",
          "Ex-prisoner of war, British Commonwealth Occupation Force service in Japan (16 August 1945 to 28 April 1952), or the British Nuclear Test program.",
          "Family: War Widow(er)’s Pension, the Orphan’s Pension, and some partners and children of a veteran whose death is accepted. The full list is in [who gets the Gold Card](/guides/gold-card-concessions#who).",
        ],
      },
      {
        type: "h3",
        text: "If you can no longer work: SRDP",
        id: "srdp",
      },
      {
        type: "p",
        text: "DVA’s [Special Rate Disability Pension page](https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/eligibility-for-disability-compensation-payments/special-rate-disability-pension) (updated 1 July 2026) says that once you are eligible for SRDP, even if you choose not to take the payment, you get a Gold Card printed TPI. DVA’s DRCA veterans page (updated 11 June 2026) lists the tests:",
      },
      {
        type: "ul",
        items: [
          "you are receiving MRCA incapacity payments;",
          "you have 50 or more impairment points;",
          "your treating specialists confirm you cannot work more than 10 hours a week; and",
          "they confirm rehabilitation is unlikely to improve your ability to work.",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Eligible is not the same as electing",
        text: "DVA offers the SRDP payment in writing. You then have 12 months from the date of the offer to accept. Independent financial advice is required first, and once SRDP is chosen it cannot be changed. The card comes with eligibility, so taking the payment is not needed to get the card.",
      },
      {
        type: "h3",
        text: "If you are age pension age: ADA",
        id: "ada",
      },
      {
        type: "p",
        text: "DVA’s [Additional Disablement Amount page](https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/additional-disablement-amount-ada) (updated 1 July 2026) says it is for veterans who are age pension age or older, have at least 70 impairment points and a lifestyle rating of at least 6, are not on MRCA incapacity payments, and are not receiving SRDP or the EDA, Special Rate (TPI), Temporary Special Rate or Intermediate Rate under the VEA. DVA can start the claim itself from what it already holds, or you can ask by email at ADApayments@dva.gov.au. The card that comes with it is printed EDA.",
      },
      {
        type: "h3",
        text: "If your conditions were accepted under the DRCA",
        id: "drca",
      },
      {
        type: "callout",
        tone: "warn",
        title: "60 points alone is not enough",
        text: "DVA’s DRCA veterans page (updated 11 June 2026) says a former DRCA veteran needs 60 or more impairment points and either a new condition accepted under the MRCA (claims from 1 July 2026), or an increase of at least 5 impairment points since the previous assessment. If neither has happened, the first step is a new claim or a reassessment, not a Gold Card request.",
      },
      {
        type: "h3",
        text: "Already have a Gold Card?",
        id: "already",
      },
      {
        type: "p",
        text: "DVA’s legislation reform page on the Veteran Card (updated 2 February 2026) says VEA Gold Card holders have no change to their entitlements, and MRCA eligibility stays the same. What the card pays for, and the car, transport and bill concessions, are in [Gold Card: what it covers](/guides/gold-card-concessions).",
      },
      {
        type: "h3",
        text: "The law, briefly",
        id: "law",
      },
      {
        type: "p",
        text: "The 60-point route is section 281 of the Military Rehabilitation and Compensation Act 2004. In plain terms: once DVA (for the Commission) has decided your impairment from one or more service conditions is 60 or more points, and it stays at 60 or more, you are entitled to treatment for any condition provided after that decision. Subsection (2) limits this when your only condition is a single aggravated injury or disease: then the impairment from the aggravation (or material contribution) itself has to be, and stay, 60 or more points.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Last checked 16 December 2026",
        text: "Sources: DVA Veteran Card – All Conditions (updated 11 September 2026); DVA permanent impairment compensation (updated 29 May 2026); DVA Special Rate Disability Pension (updated 1 July 2026); DVA Additional Disablement Amount (updated 1 July 2026); DVA DRCA veterans (updated 11 June 2026); DVA legislation reform Veteran Card page (updated 2 February 2026); MRCA section 281 on AustLII (accessed 24 October 2026). The worked examples use this site’s calculator and are estimates. If an official page says something different, the official page wins.",
      },
    ],
  },
  {
    slug: "permanent-impairment",
    title: "Permanent impairment, GARP M, and the 80-point questions",
    summary:
      "How PI is assessed after 1 July 2026, weekly versus lump sum, section 80, SRDP, and why combined ratings matter.",
    category: "Evidence",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["PI", "GARP M", "SRDP", "section 80", "lump sum", "gold card", "combined values"],
    related: [
      "gold-card",
      "vets-act-2026",
      "medical-evidence",
      "incapacity-offsets",
      "pi-after-liability",
    ],
    officialLinks: [
      {
        label: "DVA PI compensation (reform)",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/permanent-impairment-compensation",
      },
      { label: "What changed on 1 July 2026 (this site)", href: "/transition" },
      { label: "WPI calculator on this site", href: "/calculator" },
    ],
    blocks: [
      {
        type: "p",
        text: "DVA’s page (updated 29 May 2026) describes permanent impairment compensation as a tax-free, non-economic loss payment for permanent impairment from an accepted service condition. It says MRCA PI payments can be taken as weekly amounts (paid fortnightly), as an age-adjusted lump sum, or a combination of both, and that payments currently being received will not be reduced. It also says an instrument-making power from 1 July 2026 will enable the Commission to determine when a vulnerable veteran must receive financial advice before a lump sum.",
      },
      {
        type: "h3",
        text: "How a rating is built",
        id: "rating",
      },
      {
        type: "ol",
        items: [
          "DVA says the Guide to Determining Impairment and Compensation 2026 (GARP M) is the only assessment tool from 1 July 2026, with a new chapter 26 for impairment from previously compensated claims.",
          "Ratings are combined using the GARP M combining rules (not simple addition).",
          "DVA says there will be a process to convert historic DRCA assessments to a GARP M baseline, and that worsening is an increase from the assessed baseline.",
        ],
      },
      {
        type: "callout",
        tone: "action",
        title: "Combining ratings",
        text: "GARP M 2026 Chapter 18 says ratings for all accepted conditions are combined into a single value using its Combined Values Chart, not by simple addition. Its own example combines ratings of 60 and 30 to 72, not 90, because the second rating counts against the 40 points that remain. The impairment calculator on this site (top menu) combines ratings in the browser and gives an estimate only. DVA lists 60 or more impairment points as one of several MRCA pathways to the Gold Card (s 281). For DRCA veterans, DVA’s DRCA veterans page (updated 11 June 2026) adds a new condition accepted under the MRCA, or a worsening of at least 5 points since the previous assessment.",
      },
      {
        type: "h3",
        text: "Section 80 and children",
        id: "s80",
      },
      {
        type: "p",
        text: "MRCA section 80 is an additional PI payment. DVA says that from 1 July 2026 the primary carer or guardian of an eligible young person can be the recipient. For VEA and DRCA veterans, DVA gives the criteria as at least 80 impairment points, an eligible young person, and either a newly accepted condition under the MRCA or a 5-point worsening of compensable conditions since the last assessment.",
      },
      {
        type: "h3",
        text: "SRDP",
        id: "srdp",
      },
      {
        type: "p",
        text: "The Special Rate Disability Pension is a periodic MRCA payment for veterans with severe, ongoing incapacity who meet the statutory tests (including impairment and work tests). Eligibility and election are not the same thing. DVA’s own page (last updated 1 July 2026) says that once you are eligible for SRDP, even if you choose not to receive the SRDP payment, you get a Veteran Card — All Conditions embossed TPI, the high-rate MRCA Supplement, and MRCAETS for dependent children. Eligibility and the payment are separate. The election is irreversible and there are 12 months from the written offer. The What changed on 1 July 2026 page covers it.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "Lump sums and children",
        text: "DVA says that from 1 July 2026 the MRCA allows PI compensation to be paid as a lump sum to the estate of a deceased veteran where an initial liability or PI claim was lodged before death, and that legal personal representatives can convert the entitlement (excluding the lifestyle components) to an age-based lump sum for payment to the estate. This site gives no commutation figure.",
      },
    ],
  },
  {
    slug: "incapacity-offsets",
    title: "Incapacity payments, offsets, and the Douglas decision",
    summary:
      "How DVA calculates incapacity payments, what it offsets, and what the Douglas decision found.",
    category: "Money and hardship",
    updated: "December 2026",
    lastChecked: "10 December 2026",
    tags: [
      "incapacity",
      "incaps",
      "stop work",
      "Veteran Payment",
      "D1360",
      "offset",
      "Douglas",
      "MSBS",
      "CSC",
      "redemption",
    ],
    related: ["hardship-asp", "cdda", "permanent-impairment"],
    officialLinks: [
      {
        label: "DVA — What are incapacity payments and how to get them",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/what-are-incapacity-payments-and-how-to-get-them",
      },
      {
        label: "DVA — How to apply for incapacity payments in MyService",
        href: "https://www.dva.gov.au/about-myservice/how-to-apply-for-incapacity-payments-in-myservice",
      },
      {
        label: "DVA — Veteran Payment",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/veteran-payment",
      },
      {
        label: "DVA — Faster access to incapacity payments",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/what-are-incapacity-payments-and-how-to-get-them/faster-access-to-incapacity-payments",
      },
      { label: "DVA — Incapacity payments", href: "https://www.dva.gov.au/incapacity-payments" },
      {
        label: "DVA — Disability Compensation Payment and compensation offsetting",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/what-to-know-about-multiple-claims/disability-compensation-payment-and-compensation-offsetting",
      },
      {
        label: "Commissioner of Taxation v Douglas [2020] FCAFC 220",
        href: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/cth/FCAFC/2020/220.html",
      },
      {
        label: "DVA — How we calculate incapacity payments",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/support-when-you-cannot-work/what-are-incapacity-payments-and-how-to-get-them/how-we-calculate-incapacity-payments",
      },
      {
        label: "DVA — Laws protect veterans’ payments following the Douglas decision (VetAffairs)",
        href: "https://www.dva.gov.au/newsroom/vetaffairs/vetaffairs-vol-40-no3-december-2024/laws-protect-veterans-payments-following-douglas-decision",
      },
      {
        label: "DVA CLIK — Incapacity Policy Manual, 11.5 redemptions",
        href: "https://clik.dva.gov.au/military-compensation-mrca-manuals-and-resources-library/incapacity-policy-manual/11-reduction-suspension-and-cessation-incapacity-payments/115-conversion-small-amounts-compensation-lump-sum-paymentredemptions",
      },
      {
        label: "What changed on 1 July 2026 — incapacity (this site)",
        href: "/transition#redemption",
      },
      {
        label: "Conditions and claims processing times (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "DVA claims processing data as at 30 November 2026 (PDF)",
        href: "https://www.dva.gov.au/sites/default/files/2026-12/claims-processing-data-30-november-2026.pdf",
      },
      {
        label: "DVA — When you pay taxes on your payments",
        href: "https://www.dva.gov.au/access-benefits/pensions-and-payments/what-changes-your-payments/when-you-pay-taxes-on-your-payments",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "DVA describes incapacity payments as payments for economic loss when an injury or disease accepted as service-related means a person cannot work, or can work less. Its calculation page (updated 1 July 2026) says they are the difference between normal earnings and actual earnings: 100% of that difference for the first 45 weeks, then the difference between a percentage of normal earnings (75% to 100%, depending on the hours a person can work) and actual earnings. It says Commonwealth-funded superannuation reduces the payment dollar for dollar. DVA’s incapacity page (updated 3 September 2026) says that after 45 weeks, with no work, the rate falls to 75% of normal earnings.",
      },
      {
        type: "h3",
        text: "How long DVA says it takes",
        id: "how-long",
      },
      {
        type: "p",
        text: "DVA’s processing-times page gives no incapacity figure in its text. The data file linked from that page does. As at 30 November 2026, its Incapacity table (PDF page 7) lists an Average total Processing Time of 102 for November 2026, 106 for the 12 months to 30 November 2026 and 108 for 2026-27 so far, with 1,965 incapacity claims yet to be finalised. DVA defines the measure as the average time to complete a claim from start to finish, received date to finalised date. The table does not label the unit. The 12-month column is marked with an asterisk, and the only footnote on that page says September 2026 figures have been revised due to a change in methodology. If the condition is not yet accepted, the liability claim is decided first, and DVA’s liability times are on the [delays page](/guides/delays). DVA’s incapacity page says the claim is supported by medical evidence that the person is totally or partially unfit for service or work.",
      },
      {
        type: "h3",
        text: "Stopping work: how to start incapacity payments",
        id: "stop-work",
      },
      {
        type: "steps",
        items: [
          {
            title: "Accepted conditions",
            text: "DVA says incapacity payments are for economic loss from an injury or disease that has been accepted as service-related. A condition that is not yet accepted goes through an initial liability claim.",
          },
          {
            title: "Lodging the incapacity claim",
            text: "In MyService the path is Apply now, then Incapacity payments, and only one incapacity claim can be active at a time. DVA also lists Form D1360, returned to the nearest DVA office. DVA says that from 1 July 2026 all new claims for incapacity payments are assessed under the MRCA, even if the condition was accepted under the VEA or DRCA.",
          },
          {
            title: "The medical certificate",
            text: "DVA says current medical certificates, when requested, need to show whether the person is unfit for work, the conditions causing it, the degree of incapacity (for example wholly incapacitated for all work, partly incapacitated for all work, or capable of working with some restrictions), any restrictions, and the start and end dates of the period. DVA publishes a form, Medical Certification – Ability to Work. It says payments will cease if certification is not supplied when requested.",
          },
          {
            title: "Earnings and tax documents",
            text: "DVA’s pages list evidence of earnings (for example an employment contract, payslips, a tax return or a profit and loss statement), a tax file number declaration, and proof of service documents the first time a claim is submitted. DVA says it needs to know of all employment and income while payments are received, including full-time, part-time, contract, intermittent or self-employment, and any involvement in a business, whether as a sole trader, partner or company structure, paid or unpaid. It lists starting any course of study, part-time or full-time, among the changes to be advised, and says a D1352 Annual Review of Circumstances form is completed when requested.",
          },
          {
            title: "If the condition is mental health and not yet accepted",
            text: "The Veteran Payment is an interim payment while DVA assesses an MRCA liability claim for a mental health condition, if you cannot work more than 8 hours a week. It is income and assets tested, and is applied for after the liability claim is lodged. It cannot be paid at the same time as incapacity payments.",
          },
          {
            title: "If money is short while you wait",
            text: "The Acute Support Package has no application form. DVA’s page (updated 19 August 2026) says to call 1800 VETERAN (1800 838 372) to apply or to discuss circumstances. The hardship guide covers it.",
          },
        ],
      },
      {
        type: "p",
        text: "DVA’s faster access page (updated 1 July 2026) says veterans with an accepted MRCA mental health condition who have been in a rehabilitation plan with a return-to-work focus do not need to lodge a claim to have incapacity payments reinstated if they reduce their hours or stop working. It ties this to continuing in rehabilitation for up to 12 months after starting employment.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Reporting and CSC",
        text: "DVA says it needs to be told of all employment and income while incapacity payments are received. Its calculation page says a CSC Retrospective Invalidity assessment, or a reclassification of an Invalidity Benefit, affects incapacity benefits. The Advocacy Register (advocateregister.org.au) lists ex-service organisations with ATDP-trained advocates.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Payments from 1 July 2026",
        text: "DVA’s Incapacity payments page says that if VEA Disability Compensation Payments were being paid immediately before 1 July 2026, they continue and incapacity payments can be paid at the same time. DVA’s calculation page (updated 1 July 2026) says that from 1 July 2026 offsetting does not apply where the DCP is paid at the general rate, and applies to an above-general-rate DCP (including Special Rate, Intermediate Rate and Extreme Disablement Adjustment) up to the underlying general rate for the degree of incapacity. DVA’s incapacity page (updated 3 September 2026) says that if incapacity payments were being received under the DRCA on 30 June 2026, they have transitioned to MRCA payments and do not need to be re-claimed, unless they had already ceased. What changed on 1 July 2026 explains the rules.",
      },
      {
        type: "h3",
        text: "Tax",
        id: "tax",
      },
      {
        type: "p",
        text: "DVA’s tax page (updated 3 August 2026) says MRCA and DRCA incapacity payments are taxable, except where the earnings being replaced are non-taxable, for example incapacity payments that replace part-time Reserve earnings, and tax-exempt salary or allowances earned on warlike service. It lists these MRCA and DRCA payments as tax exempt: the MRCA Special Rate Disability Pension; the MRCA Additional Disablement Amount; DRCA permanent impairment payments; MRCA permanent impairment payments, whether taken as periodic payments or a lump sum; the MRCA supplement; and compensation for household services, attendant care services, funeral costs, financial advice, treatment costs and vehicle schemes. DVA’s incapacity page says incapacity payments are generally taxable, and that DVA recommends consulting the Australian Taxation Office or a tax professional about how incapacity entitlements, including lump sum arrears, affect tax.",
      },
      {
        type: "h3",
        text: "Other compensation and a VEA Disability Compensation Payment",
        id: "dcp-offset",
      },
      {
        type: "p",
        text: "A different set of rules applies to a VEA Disability Compensation Payment (DCP). DVA’s page on compensation offsetting (updated 1 July 2026) says it describes the rules in place before 1 July 2026. It says a DCP is reduced when you get other compensation, including DRCA or MRCA payments, for the same incapacity, so that you are not paid twice for it. To decide whether it is the same incapacity, DVA says it looks at the effects of the injuries, not what they are called. What DVA says about how it works:",
      },
      {
        type: "ul",
        items: [
          "Periodic payments reduce the DCP dollar for dollar, for the part of the DCP paid for that incapacity.",
          "A lump sum is turned into a fortnightly amount, using an actuarial table, and applied to the DCP. DVA says offsetting usually lasts for life.",
          "A DRCA permanent impairment lump sum can also reduce an above-general-rate DCP or allowance, on claims lodged from 1 July 2004 to before 1 July 2026. DVA says this applies whether or not the incapacity is the same.",
        ],
      },
      {
        type: "p",
        text: "DVA says offsetting can be complex and asks people to contact it for advice specific to their circumstances before making decisions. This site does not say how it applies to your case.",
      },
      {
        type: "h3",
        text: "Superannuation offsets",
        id: "fight",
      },
      {
        type: "p",
        text: "DVA’s calculation page (updated 1 July 2026) says incapacity benefits are reduced dollar-for-dollar by the Commonwealth-funded portion of any superannuation received, and that the part attributable to the person’s own contributions is not taken into account. It says a CSC Retrospective Invalidity assessment, or a reclassification of an Invalidity Benefit, affects incapacity benefits. The calculation sheet sent with a decision shows how DVA applied the offset.",
      },
      {
        type: "h3",
        text: "What the Douglas decision found",
        id: "douglas",
      },
      {
        type: "p",
        text: "Commissioner of Taxation v Douglas [2020] FCAFC 220 is a tax decision. DVA’s VetAffairs article (13 December 2024) says the Full Federal Court found that invalidity pensions under the DFRDB and MSB schemes starting on or after 20 September 2007 are superannuation lump sums, not superannuation income benefits, for tax purposes. It says laws passed in June 2023 kept the effect of the decision for these veterans and provided a tax offset, and that laws changed in May 2024 so the decision does not negatively affect the assessment of income support payments.",
      },
      {
        type: "h3",
        text: "Redemption (commutation)",
        id: "redemption",
      },
      {
        type: "p",
        text: "DVA’s incapacity policy manual (CLIK, section 11.5, no date shown) describes a redemption as a lump sum paid in place of future weekly payments. Under MRCA section 138(1)(d) the person advises the Commission that they want a lump sum rather than payments. The manual says redemptions are only available after the first 45 weeks of incapacity and only made with the person’s written consent, and that the delegate must be satisfied the degree of incapacity is unlikely to change and that the person is working, or receives or has received a Commonwealth superannuation pension or lump sum. It says the amount is not the weekly payment multiplied by the weeks to pension age: a formula in the legislation uses the years to pension age, the weekly amount payable for the week the person advises the Commission, and a number the Commission specifies, and the manual says the result is substantially less than continuing payments to pension age. The site’s three-scenario letters set out the figures with no offset, a partial offset, and DVA’s figure.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "Redemption has a weekly ceiling",
        text: `MRCA section 138 (compilation of 29 September 2026) allows redemption at a weekly amount of ${rates.redemptionWeekly} gross or less. ${ratesWindowSentence()}. The redemption heading on What changed on 1 July 2026 covers it. A DRCA redemption is not one of the three SRDP incapacity tests.`,
      },
      {
        type: "p",
        text: "DVA’s calculation page (updated 1 July 2026) says that for an injury in the Permanent Forces, normal earnings are based on the ADF salary being received at the time of incapacity. For Reserve service it says they are either Reserve ADF earnings plus civilian earnings or, for continuous full-time service, may be based on the full-time ADF salary.",
      },
    ],
  },
  {
    slug: "appeals-vrb-art",
    title: "Appeals: VRB first, then the Administrative Review Tribunal",
    summary:
      "The dispute runs in order: the decision letter, then the Veterans’ Review Board, then the Tribunal. Time limits are on the letter.",
    category: "Decisions and appeals",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["VRB", "ART", "appeal", "time limits", "review"],
    related: ["medical-evidence", "lodge-a-claim", "cdda"],
    officialLinks: [
      { label: "Veterans’ Review Board", href: "https://www.vrb.gov.au/" },
      { label: "VRB — How to apply", href: "https://www.vrb.gov.au/how-apply" },
      {
        label: "DVA single review pathway",
        href: "https://www.dva.gov.au/access-benefits/lodge-an-appeal/single-review-pathway",
      },
      { label: "What clock am I on? (this site)", href: "/deadlines" },
      {
        label: "ART — veterans’ entitlements",
        href: "https://www.dva.gov.au/access-benefits/lodge-an-appeal/administrative-review-tribunal",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "warn",
        title: "The rights paragraph on the decision letter",
        text: "Time limits are not folklore. They are on the letter. For many decisions made from 21 April 2025 you have 12 months to apply to the VRB, but VEA pension rate and attendant allowance are 3 months. For a VEA entitlement or death decision the limit is 12 months, but DVA says maximum arrears (backdating) only apply if you apply within 3 months. ART after VRB is 3 calendar months, not 90 days (DVA single review pathway, updated 3 July 2026). Older DRCA reconsideration can still be 30 days then 60 days to the ART. If the date on the letter has passed, the review-rights paragraph, or the body it names, says what applies. This site cannot say whether a late application is accepted. The Deadlines tool in the top menu counts the window.",
      },
      {
        type: "h3",
        text: "The dispute, in order",
        id: "dispute",
      },
      {
        type: "ol",
        items: [
          "The rights paragraph on the decision letter is the clock. It is not the same on every letter.",
          "Veterans’ Review Board (VRB). DVA’s single review pathway page (updated 3 July 2026) lists it as the first review outside DVA for most decisions made from 21 April 2025. The VRB describes its processes as informal and cost-free, and says lawyers cannot appear at its hearings.",
          "Administrative Review Tribunal (ART). After a VRB decision. DVA says VEA income support and qualifying service decisions go directly to the ART. It commenced on 14 October 2024 and replaced the AAT. DVA says 3 months from a VRB decision. That is three calendar months, not 90 days. If the date on the notice and the date you received it differ, the Deadlines tool shows both expiry dates.",
          "An appeal needs a decision, and a delay is not one. CDDA and an Ombudsman complaint are not VRB matters. Those are different pages on this site.",
        ],
      },
      {
        type: "h3",
        text: "Veterans’ Review Board",
        id: "vrb",
      },
      {
        type: "p",
        text: "DVA’s single review pathway page (updated 3 July 2026) lists the VRB as the first external review for most decisions made from 21 April 2025 on liability, compensation and incapacity claims. Its website says it takes a fresh look at decisions, informally and at no cost, and that lawyers cannot appear at hearings (they can help with written submissions). For a decision made on or after 21 April 2025, the VRB’s how-to-apply page (no date shown) says the application form emailed to reviews@vrb.gov.au is the easiest and safest way; post and in-person lodging at a registry are also listed. A VRB Justice Portal account is set up after the VRB has received an application, and the page describes online lodging through it as being worked on. The VRB says it has no power to extend its time limit.",
      },
      {
        type: "ul",
        items: [
          "The VRB asks for contact details, the DVA client number or unique identification number, the date the decision was received, the decision reference number, a copy of the decision, and brief reasons the decision is thought to be wrong.",
          "Without a copy of the decision, a description of it, its date and the decision reference number.",
        ],
      },
      {
        type: "h3",
        text: "Administrative Review Tribunal",
        id: "art",
      },
      {
        type: "p",
        text: "The ART commenced on 14 October 2024 and replaced the AAT. Under DVA’s single review pathway, most decisions made from 21 April 2025 go to the VRB first; VEA income support and qualifying service decisions go straight to the ART. The ART describes its processes as informal, and its veterans’ page says there is no fee for a review of a VEA, DRCA or MRCA decision. DVA’s wording (updated 3 July 2026): “For ART appeals, you have 3 months from a VRB decision.” That is three calendar months, not 90 days. DVA’s ART page (1 July 2026) says applications may be accepted up to 12 months after the decision at the ART’s discretion, and that late acceptance may affect backdating. Applications are made online on the ART site, or by phone, email, letter or at a Tribunal office.",
      },
      {
        type: "h3",
        text: "What not to appeal to VRB",
        id: "not",
      },
      {
        type: "p",
        text: "CDDA is not a VRB matter. Ombudsman complaints are not a VRB matter. A live delay with no decision yet has nothing to review. Some contact-restriction / SPOC decisions may have a different review path; the letter says which.",
      },
    ],
  },
  {
    slug: "cdda",
    title: "CDDA: compensation when DVA’s administration caused extra harm",
    summary:
      "What “defective administration” means under RMG 409, what counts as detriment, how DVA takes a claim, and why it is discretionary.",
    category: "Complaints and delay",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["CDDA", "RMG 409", "delay", "detriment", "Finance"],
    related: ["delays", "ombudsman", "hardship-asp", "contact-restrictions"],
    officialLinks: [
      {
        label: "Claims against the department (DVA)",
        href: "https://www.dva.gov.au/access-benefits/compensation-claims/when-and-how-take-legal-action-compensation/claims-against-department",
      },
      {
        label: "CDDA scheme (Finance)",
        href: "https://www.finance.gov.au/budget-and-financial-reporting/managing-public-money/discretionary-payments/scheme-compensation-detriment-caused-defective-administration",
      },
      {
        label: "RMG 409",
        href: "https://www.finance.gov.au/budget-and-financial-reporting/managing-public-money/discretionary-payments/rmg-409-scheme-compensation-detriment-caused-defective-administration",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Scheme for Compensation for Detriment caused by Defective Administration (CDDA) lets a Commonwealth agency compensate a person who has suffered detriment through its defective actions or inaction, where there is no legal liability to pay. DVA says the Scheme is discretionary and permissive: it does not oblige the decision-maker to approve a payment, and a mistake by an official does not automatically mean compensation is payable (DVA, updated 5 June 2024).",
      },
      {
        type: "h3",
        text: "What counts as defective administration",
        id: "defective",
      },
      {
        type: "p",
        text: "RMG 409 and DVA’s page give the same four definitions.",
      },
      {
        type: "ol",
        items: [
          "A specific and unreasonable lapse in complying with existing administrative procedures that would normally have applied to the claimant’s circumstances.",
          "An unreasonable failure to institute appropriate administrative procedures to cover a claimant’s circumstances.",
          "Giving advice that was, in all the circumstances, incorrect or ambiguous.",
          "An unreasonable failure to give the proper advice that was within the official’s power and knowledge to give, or reasonably capable of being obtained.",
        ],
      },
      {
        type: "h3",
        text: "Detriment caused by the defect",
        id: "detriment",
      },
      {
        type: "p",
        text: "DVA says detriment means quantifiable financial loss, and may relate to a personal injury including mental injury, to pure economic loss, or to damage to property. Finance’s scheme page says the entity will generally require a calculation of the amount claimed, an explanation of how it was calculated, and the steps taken to minimise or contain the loss. RMG 409 says the aim is to restore the claimant to the position they would have been in. DVA says claims for personal time spent resolving an issue, for stress, anxiety or inconvenience, and for the costs of making a claim generally cannot be considered. It lists reasonable professional fees (with evidence of payment) and bank or administrative fees caused by DVA’s actions as losses it can consider.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "Other avenues come first",
        text: "Finance’s RMG 409 (updated 17 November 2022) says that if other avenues exist to remedy the defective administration, such as existing Commonwealth legislation or schemes, those options must be investigated before a matter is considered under the CDDA Scheme. It also says a person who is entitled to other payments related to their injury is unlikely to be considered to be suffering detriment, and that a CDDA payment may not be appropriate if it would supplement another entitlement related to an injury. DVA’s own page calls the Scheme generally an avenue of last resort.",
      },
      {
        type: "h3",
        text: "How DVA takes a claim",
        id: "how",
      },
      {
        type: "steps",
        items: [
          {
            title: "The form",
            text: "DVA’s page says to complete the CDDA application form. An application should address the criteria for defective administration, explain how DVA’s actions or inactions were defective, give details of the detriment including how the amount claimed is calculated, and explain how the defective administration directly caused the loss. Relevant documents are attached, such as correspondence with DVA.",
          },
          {
            title: "Where it goes",
            text: "By email to cdda@dva.gov.au, or by post to Department of Veterans’ Affairs, GPO Box 9998, Brisbane QLD 4001, Attention: Discretionary Claims and External Reviews, Dispute Resolution Branch, Legal and Audit Division.",
          },
          {
            title: "After it is lodged",
            text: "DVA says it aims to acknowledge a claim in writing within two business days, that claims are often complex and lengthy, and that it will not consider a claim until the original issue is resolved. It says other dispute resolution processes, including VRB or tribunal proceedings, need to be resolved first.",
          },
          {
            title: "Review",
            text: "DVA says there is no automatic right of administrative review of a CDDA decision. It offers a chance to provide new information after a preliminary assessment and before a final decision. For a complaint about DVA in regard to the Scheme, or dissatisfaction with its decision, DVA names the Commonwealth Ombudsman. RMG 409 says the Ombudsman reviews complaints about CDDA decisions.",
          },
        ],
      },
    ],
  },
  {
    slug: "foi",
    title: "Your file: FOI and personal information requests",
    summary:
      "The file shows what DVA recorded about a delay, a SPOC or a medical override. PIR is faster. FOI is the path with review rights. Both are ways to get the papers.",
    category: "Complaints and delay",
    updated: "August 2026",
    lastChecked: "16 December 2026",
    tags: [
      "FOI",
      "PIR",
      "OAIC",
      "file",
      "call recordings",
      "exemptions",
      "D8601",
      "internal review",
      "IC review",
    ],
    related: ["delays", "cdda", "ombudsman", "contact-restrictions"],
    officialLinks: [
      {
        label: "What clock am I on? (this site)",
        href: "/deadlines",
      },
      {
        label: "FOI request webform",
        href: "https://www.dva.gov.au/node/22523",
      },
      {
        label: "Personal Information Request webform",
        href: "https://www.dva.gov.au/personal-information-request-form",
      },
      {
        label: "Form D8601 — Information Access Application (PDF)",
        href: "https://www.dva.gov.au/sites/default/files/2023-10/d8601.pdf",
      },
      {
        label: "DVA FOI requests (process page)",
        href: "https://www.dva.gov.au/what-we-help-with/accessing-information/freedom-of-information/freedom-of-information-requests",
      },
      {
        label: "Personal information requests (PIR)",
        href: "https://www.dva.gov.au/what-we-help-with/accessing-information/personal-information-requests",
      },
      { label: "Information Access email", href: "mailto:Information.Access@dva.gov.au" },
      {
        label: "OAIC — Information Commissioner review",
        href: "https://www.oaic.gov.au/freedom-of-information/your-freedom-of-information-rights/freedom-of-information-reviews/information-commissioner-review",
      },
      {
        label: "Freedom of Information Act 1982",
        href: "https://www.legislation.gov.au/C2004A02562/latest/text",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "action",
        title: "Two doors, one mailbox",
        text: "For your own file, DVA wants you to try a Personal Information Request first — it is administrative, aims for 30 days, and has no charge. It has no OAIC review. A Freedom of Information request is a legal right under the FOI Act 1982: 14 days to acknowledge, 30 days to decide (extensions happen), and review rights if they refuse, delay, or over-redact. Requests go through the DVA FOI webform, the PIR webform, by email to Information.Access@dva.gov.au, or by post to Information Access Unit, GPO Box 9998, Brisbane QLD 4001. Form D8601 is the paper application if you are not using a webform.",
      },
      {
        type: "h3",
        text: "What MyService already holds",
        id: "myservice",
      },
      {
        type: "p",
        text: "Decision letters, some medical reports, and claim status can already be in MyService. File notes, internal emails, call recordings, position numbers and the papers behind a SPOC are among the records an FOI or PIR request can name.",
      },
      {
        type: "h3",
        text: "PIR or FOI?",
        id: "which",
      },
      {
        type: "ul",
        items: [
          "Your own claim file, payments history, records of contact, impairment reports — can be requested by PIR. DVA says no fees, aim 30 days, and no statement of reasons. PIR itself cannot be taken to the OAIC; an FOI request carries review rights.",
          "You need review rights, call recordings, names and position numbers, SPOC/behaviour papers, or you already tried PIR — lodge FOI. Your own personal information under FOI is also free of charges.",
          "Policy, expedition criteria, how a team decides offsets — that can be a non-personal FOI request. Non-personal FOI can attract processing charges. DVA must quote an estimate before they bill you.",
        ],
      },
      {
        type: "h3",
        text: "Named documents rather than “everything”",
        id: "ask",
      },
      {
        type: "ul",
        items: [
          "The complete claim file for listed claim numbers, including file notes, emails, attachments, and briefs, for a date range.",
          "Call recordings and metadata for calls involving your number in that range.",
          "Names and position numbers of officers who actioned those files in that range.",
          "Any SPOC, communication plan, challenging-behaviour or mutually respectful behaviour protocol that applies to you, and the documents considered.",
          "Internal advice about offsets, ASP, expedition, or a specific decision — expecting some s 47C / 47E redactions.",
        ],
      },
      {
        type: "p",
        text: "A scoped request is faster and more usable. “All documents DVA has ever held about me” is how you get a 12-month consultation and a folder you cannot read.",
      },
      {
        type: "h3",
        text: "How to lodge",
        id: "lodge",
      },
      {
        type: "steps",
        items: [
          {
            title: "Proof of identity",
            text: "DVA will not release your personal information without it. The FOI and PIR webforms collect identity and consent up front. If you email or post, complete form D8601 (Information Access Application) and attach copies of ID as the form asks. An advocate or family member needs your consent on file, or legal authority if the veteran has died.",
          },
          {
            title: "Ways to send the request",
            text: "DVA calls the webform the easiest route. An email to Information.Access@dva.gov.au leaves a sent item. 1800 VETERAN (1800 838 372) reaches the Information Access team; a phone call does not replace the written request.",
          },
          {
            title: "The clocks",
            text: "FOI: acknowledgement within 14 days; decision within 30 days unless they notify an extension (you agree, the request is large, or they must consult third parties). PIR: DVA aims to finish within 30 days and will contact you if the scope is unclear. For an FOI request, a missed decision date leads to internal review and the OAIC. A PIR has no OAIC review.",
          },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "Practical refusal (s 24AB) is a 14-day trap",
        text: "If DVA sends a practical refusal notice, you have 14 days after the day you are given the notice to consult. If you do not respond within the consultation period, your FOI request is taken to have been withdrawn. Doing nothing loses the whole request. A reply narrowing the request keeps it alive. The Deadlines tool counts the 14 days.",
      },
      {
        type: "h3",
        text: "Charges (only some FOI)",
        id: "charges",
      },
      {
        type: "p",
        text: "No application fee. Your own personal information — FOI or PIR — is not charged. Other FOI requests may be. DVA’s published processing rates (as at the October 2025 FOI page): search and retrieval $15/hour; decision-making free for the first five hours then $20/hour; photocopying 10c/page. If they intend to charge, they must write with an estimate and a deposit before processing. You can contend the charge. DVA’s live FOI page carries the current figures.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Exemptions you will see",
        text: "Section 47C (deliberative), 47F (personal privacy of other people), and 47E(d) (certain operations of agencies) are exemption sections an agency can cite when it redacts a document. Partial release is still useful. Third-party consultation can extend time, and those people may infer that you asked even if DVA does not name you.",
      },
      {
        type: "h3",
        text: "If they refuse, delay, or over-redact",
        id: "review",
      },
      {
        type: "ol",
        items: [
          "Internal review — email Information Access and ask another officer to remake the FOI decision. DVA and the OAIC treat this as the faster first step. Agencies have 30 days to decide an internal review.",
          "Information Commissioner review (OAIC) — no fee. OAIC’s published limits: 60 days after written notice of an access refusal or a charge decision, and 30 days if you object to access being given to someone else. OAIC does not publish a shorter limit for an internal review decision. The decision letter is the clock. You can ask OAIC for more time, but it only gives it for valid reasons. Applications are made on the OAIC site. Deemed refusal (no decision in time) can also go to the OAIC.",
          "PIR has no OAIC review. DVA’s PIR page says that if the information supplied is inadequate, an FOI request may be submitted for a more formal review.",
        ],
      },
      {
        type: "p",
        text: "Wrong personal information on the file can be corrected under the Privacy Act (APP 13). That is a separate ask: what is wrong, what it should say, and the evidence. It is not a VRB appeal.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "Do not paste the file into an AI",
        text: "The letter generator stays in this browser. Feedback blocks claim numbers and dates of birth. If you use your own AI, do not paste the letter or your file into it. Copy the finished letter yourself to DVA.",
      },
    ],
  },
  {
    slug: "ombudsman",
    title: "Complaining to the Commonwealth Ombudsman",
    summary:
      "How DVA takes complaints, when the Ombudsman comes in, what it says it can do, and what it asks a complaint to contain.",
    category: "Complaints and delay",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["Ombudsman", "complaint", "delay", "investigation"],
    related: ["delays", "cdda", "foi"],
    officialLinks: [
      { label: "Commonwealth Ombudsman — How to make a complaint", href: "https://www.ombudsman.gov.au/complaints/how-to-make-a-complaint" },
      { label: "Commonwealth Ombudsman — Using AI to make a complaint", href: "https://www.ombudsman.gov.au/complaints/how-to-make-a-complaint/using-ai-to-make-a-complaint" },
      { label: "Commonwealth Ombudsman — Our role", href: "https://www.ombudsman.gov.au/about/our-role" },
      {
        label: "DVA feedback form",
        href: "https://www.dva.gov.au/about-us/contact-us/feedback-form/feedback",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "The Commonwealth Ombudsman’s how-to-complain page says to raise a formal complaint with the agency first and wait for a response, and that it will not, and in some cases cannot, accept a complaint if that has not been done. It says it can investigate the process if the agency does not change its decision or give a better explanation, and that it does not investigate every complaint. Its Our role page says it considers the way decisions are made by agencies and makes recommendations on how a decision or process could be improved. None of these Ombudsman pages shows a date.",
      },
      {
        type: "h3",
        text: "DVA’s complaint step",
        id: "dva",
      },
      {
        type: "p",
        text: "DVA’s feedback page (updated 29 July 2026) lists MyService, an online form, 1800 VETERAN (1800 838 372) and feedback@dva.gov.au, or post to Feedback Management Team, GPO Box 9998, Brisbane QLD 4001. DVA says it aims to resolve complaints within 28 working days and, if it cannot, names the Commonwealth Ombudsman, the OAIC and the AHRC as other options. DVA separates the two: a review is asked for when DVA has made a decision, and a complaint is made when DVA has not met its obligations.",
      },
      {
        type: "h3",
        text: "What the Ombudsman asks a complaint to contain",
        id: "write",
      },
      {
        type: "ul",
        items: [
          "What happened, when it happened, and who was involved.",
          "How it affected the person.",
          "The steps already taken to resolve it, and the outcome sought.",
          "The Ombudsman says simple and plain is best, and that legal or legislative references are not needed.",
          "A complaint is made on the Ombudsman’s online form or by phone on 1300 362 072. For someone else, the Ombudsman needs their permission and its permission form.",
          "Its page on using AI says it would rather hear from the person than from an AI tool, and recommends not putting personal or confidential information into one.",
        ],
      },
    ],
  },
  {
    slug: "contact-restrictions",
    title: "Single points of contact, behaviour protocols, and reasonable adjustments",
    summary:
      "What a DVA communication plan or single point of contact is, and what the documents, a representative and the Disability Discrimination Act provide.",
    category: "How DVA treats you",
    updated: "December 2026",
    lastChecked: "2 December 2026",
    tags: ["SPOC", "DDA", "reasonable adjustments", "welfare check", "communication"],
    related: ["cdda", "foi", "medical-evidence", "advocates"],
    officialLinks: [
      {
        label: "Disability Discrimination Act 1992",
        href: "https://www.legislation.gov.au/C2004A04426/latest/text",
      },
      {
        label: "What is a representative? (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-is-a-representative",
      },
      {
        label: "DVA feedback and complaints",
        href: "https://www.dva.gov.au/about-us/contact-us/feedback-form/feedback",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "DVA can put a communication plan in place. A letter may set a single point of contact (SPOC), limit contact to scheduled calls or to email, and say that disclosures of self-harm may be referred to police or DVA Security. The letter may cite a “mutually respectful behaviour” policy, and it may say the arrangement follows contact DVA treated as abusive or threatening toward staff. The letter is the document that sets out what applies, including any review date.",
      },
      {
        type: "h3",
        text: "What the documents and the law provide",
        id: "five",
      },
      {
        type: "ul",
        items: [
          "The documents behind a restriction: the Freedom of Information Act 1982 gives a right to request documents DVA holds, which can include the file notes and emails that led to a restriction, its review date and the decision-maker’s role. A written question can also ask DVA for these directly. The [FOI guide](/guides/foi) covers both routes.",
          "A second contact: DVA’s What is a representative page says more than one person can be authorised to enquire on someone’s behalf, and form D9325 appoints a representative. An advocate or support person can be added this way. The [Advocates guide](/guides/advocates) explains what advocates do.",
          "Reasonable adjustments: under the Disability Discrimination Act 1992, it is unlawful for a person administering a Commonwealth law or program to discriminate because of disability (s 29), and not making reasonable adjustments can be discrimination (s 5(2)). An adjustment is not required if it would impose unjustifiable hardship (s 4 and s 29A). A written request can name the adjustment, for example written communication instead of calls, extra time, a support person on the line, or contact during nominated hours. A treating clinician’s letter can describe the disability and the adjustment it relates to.",
          "Scheduled calls: the [DVA call sheet](/call-sheet) is a log for one claim per call, with the questions in order. Where contact is email only, the same questions can go in an email.",
          "A police welfare check: a written note of the date and what was said is a record of it. Whether the event affected someone’s health is a question for their treating doctor. The [CDDA guide](/guides/cdda) explains the scheme for detriment caused by defective administration.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Where a restriction can be raised",
        text: "A restriction can be raised with DVA in writing, through DVA’s feedback and complaints page, or with the Commonwealth Ombudsman. The [Delays guide](/guides/delays) and the [Ombudsman guide](/guides/ombudsman) explain each route.",
      },
      {
        type: "callout",
        tone: "crisis",
        title: "Crisis support is separate from the claims channel",
        text: "Open Arms is free and open 24 hours on 1800 011 046. In an emergency, call 000. A DVA communication-plan letter can say that self-harm disclosures to claims staff may be referred to police.",
      },
    ],
  },
  {
    slug: "household-services",
    title: "Household services, attendant care, and help at home",
    summary:
      "DVA can pay for cleaning, laundry, meals, shopping, and some garden work if accepted conditions stop you doing them. VEA veterans can claim from 1 July 2026.",
    category: "Money and hardship",
    updated: "November 2026",
    lastChecked: "2 November 2026",
    tags: [
      "HHS",
      "household services",
      "attendant care",
      "VHC",
      "OT",
      "ADL",
      "cleaning",
      "laundry",
      "gardening",
      "domestic",
      "D9319",
    ],
    related: ["hardship-asp", "medical-evidence", "delays", "start-here"],
    officialLinks: [
      {
        label: "Household services compensation (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/household-services-compensation",
      },
      {
        label: "Attendant care (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/attendant-care",
      },
      {
        label: "Help with cleaning and housekeeping (HHS vs VHC)",
        href: "https://www.dva.gov.au/what-we-help-with/care-at-home-and-aged-care-services/living-independently/help-with-cleaning-and-housekeeping",
      },
      {
        label: "Form D9319 — Claim for Household Services (PDF)",
        href: "https://www.dva.gov.au/sites/default/files/dvaforms/d9319.pdf",
      },
      {
        label: "Form D1351 — Attendant Care Services (PDF)",
        href: "https://www.dva.gov.au/sites/default/files/dvaforms/d1351.pdf",
      },
      { label: "Email the claim to hhs@dva.gov.au", href: "mailto:hhs@dva.gov.au" },
      { label: "Veterans’ Home Care assessment — 1300 550 450", href: "tel:1300550450" },
      {
        label: "1 July 2026 reform: HHS, attendant care, and VHC",
        href: "https://www.dva.gov.au/about-us/inquiries-and-reviews/veterans-legislation-reform/veterans-legislation-reform-resources/household-services-attendant-care-and-veterans-home-care",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "action",
        title: "Household services is a compensation claim",
        text: "If accepted conditions stop you doing domestic work such as cleaning, laundry, ironing, shopping, meals, lawns or gardening, DVA can pay for help. DVA’s page (updated 10 August 2026) ties it to an accepted service-related injury or condition. It is not a Gold Card benefit. From 1 July 2026, veterans with conditions accepted under the VEA can claim too. The form is D9319, emailed to hhs@dva.gov.au.",
      },
      {
        type: "p",
        text: "DVA runs three programs that can look alike. Household services and attendant care are compensation, tied to accepted conditions. Veterans’ Home Care (VHC) is a card-holder program, tied to functional limitation. Acute Support Package (ASP) is short-term crisis support.",
      },
      {
        type: "h3",
        text: "The three programs",
        id: "three",
      },
      {
        type: "ul",
        items: [
          "Household services (HHS): compensation for domestic tasks you can no longer manage because of an accepted service-related condition. DVA lists cleaning, shopping, laundry, ironing, lawn mowing, gardening, meal preparation, and childcare in some short-term and crisis circumstances. Form D9319 to hhs@dva.gov.au. There is a weekly maximum.",
          "Attendant care: compensation for regular, essential personal care you can no longer do: bathing, toileting, grooming, dressing, feeding. It does not pay for nursing or medical care. Form D1351 (your medical provider completes part of it) to the same mailbox. It has its own weekly maximum.",
          "Veterans’ Home Care (VHC): domestic assistance, home and garden maintenance, personal care and respite for Gold Card or White Card holders who live at home and have a functional limitation. The number is 1300 550 450. Co-payments and service limits apply. Respite is only through VHC.",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "VHC and compensation do not overlap",
        text: "DVA says you cannot receive VHC Domestic Assistance or Home and Garden Maintenance while you receive Household Services, or VHC Personal Care while you receive Attendant Care. Respite Care is only available through VHC (DVA reform page, updated 11 December 2025). Attendant care is personal care of you; DVA’s position is that childcare and domestic duties are not attendant care, so they fall under household services.",
      },
      {
        type: "h3",
        text: "Who can claim household services after 1 July 2026",
        id: "who",
      },
      {
        type: "p",
        text: "DVA’s published test (household services page, updated 10 August 2026) is: you are unable to manage household tasks because of your accepted service-related injury or condition, and you are assessed as having a reasonable requirement for household services. New claims lodged on or after 1 July 2026 are determined under the improved MRCA, regardless of when or where you served, when the injury occurred, or which Act first accepted the condition.",
      },
      {
        type: "ul",
        items: [
          "MRCA veterans: no change to the pathway.",
          "DRCA veterans: existing household services compensation continues without interruption until the renewal date on the determination letter, then is reviewed under the MRCA.",
          "VEA veterans: from 1 July 2026 you can lodge household services and attendant care claims on the strength of VEA-accepted conditions.",
          "A Gold Card is not part of DVA’s test. It asks for accepted conditions and a reasonable requirement. For household services, DVA’s reform page also says you must have been responsible for the specific domestic tasks before the injury or illness.",
          "Attendant care requires that you live at home.",
        ],
      },
      {
        type: "h3",
        text: "What is paid, and what is not",
        id: "what",
      },
      {
        type: "p",
        text: "Support can be short-term (for example recovery from surgery) or ongoing if the condition is lasting. DVA can reimburse you or pay the provider directly. Household services do not include nursing care, which is Community Nursing, not HHS.",
      },
      {
        type: "ul",
        items: [
          "DVA’s page says that, as a general rule, it cannot pay family to provide household services. DVA says it must consider whether it is reasonable for a member of your household to help with specific tasks without being paid.",
          "DVA lists childcare only in some short-term and crisis circumstances. ASP is the separate short-term crisis program; see [Hardship and ASP](/guides/hardship-asp).",
          "Once a claim is approved, you choose the provider. DVA’s page says it must hold an ABN and have completed Working with Children, Working with Vulnerable People and police checks. Providers send invoices through DVA’s Provider Upload Page.",
        ],
      },
      {
        type: "h3",
        text: "Weekly maximums",
        id: "caps",
      },
      {
        type: "p",
        text: `Household services and attendant care each have a legislated weekly maximum, and DVA cannot approve more. The two limits are separate. ${ratesWindowSentence()}.`,
      },
      {
        type: "ul",
        items: [
          `Household services, MRCA (all new claims from 1 July 2026): ${rates.hhsWeekly} a week (current ${rates.currentFrom} to ${rates.currentTo}).`,
          `Attendant care, MRCA: ${rates.attendantWeekly} a week (current ${rates.currentFrom} to ${rates.currentTo}). DVA’s own attendant care page still shows the 2025–26 limit; its MRCA rates page and its household services page show the 2026–27 figure.`,
          "DVA’s household services page also gives the DRCA maximum and the standard maximum hourly rate that providers may charge for the calendar year.",
        ],
      },
      {
        type: "h3",
        text: "How a claim runs",
        id: "lodge",
      },
      {
        type: "p",
        text: "From DVA’s household services and attendant care pages (both updated 10 August 2026):",
      },
      {
        type: "ol",
        items: [
          "Complete the claim form: D9319 for household services, D1351 for attendant care (your medical provider completes part of D1351). The accepted conditions are listed in MyService, or ask on 1800 VETERAN (1800 838 372).",
          "The form goes to hhs@dva.gov.au, or by post to GPO Box 9998, Brisbane QLD 4001. The site’s [household services letter](/letters/household-services) is a template for a cover note.",
          "DVA confirms eligibility and may refer you for an assessment. The assessor recommends the services and the level of support.",
          "DVA tells you whether it is approved. DVA’s page says it reimburses you or pays the provider directly, and that you should keep receipts from providers.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "If you hold a Veteran Card and have no household services claim",
        text: "VHC starts with an assessment through the VHC Assessment Agency on 1300 550 450. DVA’s published wording for the call is that you hold a Veteran Card, need help with a task around the home, and are asking for an assessment. 1800 VETERAN can tell you which program applies.",
      },
      {
        type: "h3",
        text: "Reviews and changes",
        id: "reviews",
      },
      {
        type: "ul",
        items: [
          "DVA says services are reviewed regularly. The end date of an approval is on the determination letter.",
          "DVA says to tell it if the help you need changes, you plan to move, you close a rehabilitation plan, you are hospitalised, enter respite care or go on holidays, plan to move overseas, or are receiving or applying for NDIS or My Aged Care services.",
          "The determination letter states your review rights and time limit. DVA’s single review pathway page lists the VRB as the first external review for most decisions made from 21 April 2025, and for MRCA decisions from 1 July 2026: see [Appeals](/guides/appeals-vrb-art).",
        ],
      },
    ],
  },
  {
    slug: "advocates",
    title: "Working with an advocate",
    summary:
      "ATDP advocates, what they can and cannot do, and what an advocate needs from the person and the file.",
    category: "Getting started",
    updated: "August 2026",
    lastChecked: "1 November 2026",
    tags: ["ATDP", "ESO", "advocate", "VRB"],
    related: ["start-here", "appeals-vrb-art", "lodge-a-claim"],
    officialLinks: [
      { label: "ATDP Advocacy Register", href: "https://www.advocateregister.org.au/" },
      {
        label: "What is an advocate? (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-is-an-advocate",
      },
      {
        label: "What to consider if you are looking for help (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-to-consider-if-youre-looking-for-help",
      },
      {
        label: "ATDP program (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/for-advocates-ex-service-organisations/the-advocacy-training-and-development-program",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "ATDP-trained advocates work through ex-service organisations that do not charge a fee for advocacy. The Advocacy Register lists the organisations, not individual advocates. Compensation advocates help with claims and VRB. Wellbeing advocates help with the rest of life. They are not your lawyer and they are not DVA.",
      },
      {
        type: "h3",
        text: "Finding one",
        id: "finding",
      },
      {
        type: "p",
        text: "DVA’s “What is an advocate?” page (updated 13 October 2026) says to use the Advocacy Register. The register lists ex-service organisations with their address, contact details and the level of advocate they have. It does not list individual advocates, so the contact is the organisation. DVA says those organisations will try to assist you even if you do not meet their membership rules. ATDP training is only for advocates at organisations that do not charge a fee for advocacy. They may ask a small amount for incidental costs. The [postcode tool](/postcode) finds a local organisation.",
      },
      {
        type: "h3",
        text: "Free or paid?",
        id: "paid",
      },
      {
        type: "p",
        text: "DVA’s page on looking for help (updated 27 August 2024) says using a provider that charges fees does not guarantee results or faster processing. This site will not add fee rules that are not on an official page.",
      },
      {
        type: "h3",
        text: "If your advocate leaves",
        id: "leaves",
      },
      {
        type: "p",
        text: "The organisation can change who is listed against it on the register. To change who can act for you with DVA, appoint the new person. DVA’s MyService representation page (updated 4 December 2025) says that needs a D9325 signed by both of you.",
      },
      {
        type: "h3",
        text: "What can be handed to an advocate",
        id: "brief",
      },
      {
        type: "ul",
        items: [
          "One-page chronology.",
          "List of live claim numbers and what each is for.",
          "The decision you want changed, and by when.",
          "The three best medical reports, not the whole box.",
          "Any SPOC or communication limit, so they can be the channel.",
        ],
      },
      {
        type: "p",
        text: "You can self-represent.",
      },
      {
        type: "callout",
        tone: "info",
        title: "Lawyers",
        text: "For ART, complex offset litigation, DDA, or estate/super questions, you may need a lawyer. Advocacy and legal work are different.",
      },
    ],
  },
  {
    slug: "abuse-support",
    title: "If you were sexually or physically abused in service",
    summary:
      "What DVA’s pages say about mental health treatment, compensation claims and the other avenues for people who experienced sexual or physical abuse in the ADF.",
    category: "How DVA treats you",
    updated: "December 2026",
    lastChecked: "2 December 2026",
    tags: [
      "abuse",
      "sexual assault",
      "physical abuse",
      "NLHC",
      "Open Arms",
      "Ombudsman",
      "redress",
    ],
    related: [
      "hardship-asp",
      "medical-evidence",
      "lodge-a-claim",
      "advocates",
      "contact-restrictions",
    ],
    officialLinks: [
      {
        label: "DVA — Support if you were abused",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/injury-or-health-treatments/support-if-you-were-abused",
      },
      {
        label: "Non-Liability Health Care (mental health)",
        href: "https://www.dva.gov.au/what-we-help-with/your-mental-wellbeing/non-liability-health-care-mental-health-for-veterans",
      },
      { label: "Open Arms", href: "https://www.openarms.gov.au/" },
      { label: "1800RESPECT", href: "https://www.1800respect.org.au/" },
      {
        label: "Commonwealth Ombudsman — making a complaint about abuse",
        href: "https://www.ombudsman.gov.au/complaints/defence-force-complaints/reporting-abuse",
      },
      { label: "National Redress Scheme", href: "https://www.nationalredress.gov.au/" },
      {
        label: "DVA — Independent review of abuse claim processes",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/injury-or-health-treatments/support-if-you-were-abused/independent-review-of-processes-for-physical-and-sexual-abuse-claims-made-between-2015-and-2024",
      },
      {
        label: "DVA claims policy — sexual and physical abuse (CLIK)",
        href: "https://clik.dva.gov.au/military-compensation-mrca-manuals-and-resources-library/policy-manual/ch-3-liability/34-investigating-claim/347-claims-related-sexual-and-physical-abuse",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "crisis",
        title: "If you are unsafe now",
        text: "Call 000. Open Arms 1800 011 046 is free and confidential counselling for veterans and families, open 24 hours a day, 7 days a week. 1800RESPECT (1800 737 732) is the national sexual assault and family violence line. A DVA claim does not have to be started tonight.",
      },
      {
        type: "p",
        text: "DVA’s page on support if you were abused (updated 27 November 2026) describes mental health treatment, a compensation process, and other avenues for abuse experienced in the ADF. They are separate processes. This page sets out what DVA’s pages and the Defence Force Ombudsman’s page say, in plain words.",
      },
      {
        type: "h3",
        text: "1. Treatment — Non-Liability Health Care",
        id: "nlhc",
      },
      {
        type: "p",
        text: "DVA can pay for treatment of any mental health condition, whether or not ADF service caused it. This is Non-Liability Health Care (NLHC), and DVA’s page says it is separate from any compensation claim. DVA’s page also says anyone who has ever served in the full-time ADF, even for as little as one day, may receive this treatment, regardless of when they served. Reservists can be eligible through continuous full-time service, or through Reserve service days on disaster relief, border protection or a serious service-related training accident.",
      },
      {
        type: "p",
        text: "DVA’s NLHC page (updated 20 August 2026) says the treatment is paid through a Veteran Card – Specific Conditions that covers mental health, and that Veteran Card – All Conditions holders are already eligible. DVA’s abuse page says there is no need to apply for NLHC mental health treatment if a White Card came automatically on transitioning from the ADF, and that MyService shows whether the card covers mental health treatment. The ways DVA gives to access NLHC are 1800 VETERAN (1800 838 372), NLHC@dva.gov.au, an application form and an online application.",
      },
      {
        type: "h3",
        text: "2. Compensation — DVA’s dedicated team",
        id: "claim",
      },
      {
        type: "p",
        text: "DVA’s page says a dedicated team manages all new claims relating to sexual and other forms of abuse, and that its members have been trained by Phoenix Australia – Centre for Post-traumatic Mental Health. A social worker provides advice and can act as a single point of contact between the claimant and claims assessors, where that is the claimant’s preference. DVA’s page gives 1800 VETERAN (1800 838 372) as the number for applying for compensation. How claims are lodged is in the [Lodge a claim guide](/guides/lodge-a-claim).",
      },
      {
        type: "p",
        text: "DVA’s page says that for a compensation claim to be successful, DVA must be satisfied that the abuse occurred, that it was linked to service, and that it caused or contributed to a diagnosed medical condition.",
      },
      {
        type: "ul",
        items: [
          "Statutory declaration. DVA’s page says a claimant may submit a statutory declaration to help establish that an incident of abuse occurred, and that DVA will always accept a credible statutory declaration as sufficient evidence of abuse, after considering all the circumstances of the case and all the available evidence, and in the absence of contradictory information. DVA’s claims policy (read 2 December 2026) says a statutory declaration is not the only way to establish that abuse occurred.",
          "Earlier redress or reparation payments. DVA’s claims policy says that where a veteran has received a payment from the Defence Abuse Response Taskforce, the Defence Force Ombudsman or the National Redress Scheme in relation to abuse in the ADF, a streamlining policy can treat that payment as evidence that a service-related stressor occurred. The delegate must still be satisfied about the diagnosis and that onset fell within the timeframe in the relevant Statement of Principles.",
          "Compensation is not a reparation or redress payment. DVA’s page says compensation relates to a legal obligation and redress to a moral one, and that receiving a redress payment does not necessarily mean DVA compensation will be granted.",
        ],
      },
      {
        type: "p",
        text: "DVA’s independent review page (updated 25 November 2026) describes an independent review of DVA’s processes for physical and sexual abuse claims made between 2015 and 2024. DVA says the review examines systems, processes and support arrangements, does not reconsider individual claim decisions, and does not delay or suspend existing claims. [DVA’s independent review page](https://www.dva.gov.au/what-we-help-with/health-support/injury-or-health-treatments/support-if-you-were-abused/independent-review-of-processes-for-physical-and-sexual-abuse-claims-made-between-2015-and-2024) has the detail.",
      },
      {
        type: "h3",
        text: "3. Ombudsman complaints and National Redress",
        id: "redress",
      },
      {
        type: "p",
        text: "DVA’s page says reparation and redress payments for abuse were available from the Defence Abuse Response Taskforce and the Defence Force Ombudsman, and that those schemes are now closed. The Defence Force Ombudsman’s page (read 2 December 2026) describes a separate, independent avenue for serving and former ADF members to make a complaint about abuse. Historical and current complaints can be made, and there is no requirement to go through Defence or DVA first. The outcomes the page lists include helping resolve the complaint with Defence, a Restorative Engagement Conference (an acknowledgement and apology from Defence), and recommendations to Defence about systemic issues. It also says a complaint can be made without personal details, but that the Ombudsman is unlikely to be able to progress an investigation without them.",
      },
      {
        type: "p",
        text: "DVA’s page says the National Redress Scheme for institutional childhood sexual abuse began on 1 July 2018. The Ombudsman’s page says a person who experienced sexual abuse before 1 July 2018, while under 18, may be eligible for a reparation payment from that scheme. DVA’s page says the redress schemes have operated a different standard of proof from DVA legislation.",
      },
      {
        type: "callout",
        tone: "warn",
        title: "This page is process, not counselling",
        text: "Veteran Assist does not investigate abuse and does not lodge for you. This site does not collect incident detail, so please do not type it into the feedback form or into an AI tool. Open Arms provides free and confidential counselling on 1800 011 046.",
      },
    ],
  },
  {
    slug: "presumptive-liability",
    title: "Presumptive liability and the Statements of Principles",
    summary:
      "Claims lodged from 1 July 2026 for a listed condition, with a confirmed diagnosis, can be accepted as service-related without proving a Statement of Principles factor. Not every claim. Not a skip of the diagnosis.",
    category: "Getting started",
    updated: "December 2026",
    lastChecked: "10 December 2026",
    tags: ["presumptive", "liability", "SoP", "MyService", "diagnosis", "VETS Act"],
    related: ["lodge-a-claim", "start-here", "medical-evidence", "delays", "abuse-support"],
    officialLinks: [
      {
        label: "DVA — Presumptive liability",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/making-a-claim-for-a-service-related-condition/presumptive-liability",
      },
      {
        label: "DVA — Conditions and claims processing times",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "Presumptive Liability Determination 2026 (F2026L00740)",
        href: "https://www.legislation.gov.au/F2026L00740/latest/text",
      },
      {
        label: "How to apply for Initial Liability in MyService",
        href: "https://www.dva.gov.au/about-myservice/how-to-apply-for-initial-liability-in-myservice",
      },
      {
        label: "CLIK — Injury and sequelae (2.1.20)",
        href: "https://clik.dva.gov.au/military-compensation-mrca-manuals-and-resources-library/policy-manual/ch-2-claims/21-making-claim/2120-injury-and-sequelae",
      },
      {
        label: "CLIK — Propagation and SOPs (3.4.6)",
        href: "https://clik.dva.gov.au/military-compensation-mrca-manuals-and-resources-library/policy-manual/ch-3-liability/34-investigating-claim/346-propagation-and-sops",
      },
      {
        label: "CLIK — Sequelae streamlining policy (3.4.5.2)",
        href: "https://clik.dva.gov.au/military-compensation-mrca-manuals-and-resources-library/policy-manual/ch-3-liability/34-investigating-claim/345-applying-streamlining-procedures/3452-sequelae-streamlining-policy",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "warn",
        title: "This is not “automatic, no evidence”",
        text: "A presumption is not automatic acceptance. DVA’s own page (last updated 20 November 2026) still requires a confirmed diagnosis, and the service/onset tests for that condition. Clear evidence that something other than service caused it can knock the presumption out. Pre-1 July claims stay on the old path.",
      },
      {
        type: "p",
        text: "From 1 July 2026, the improved MRCA lets DVA accept listed injuries and diseases as service-related without you proving a Statement of Principles factor. That is presumptive liability. You do not lodge a separate “presumptive” form. If the claim is eligible, DVA assesses it that way.",
      },
      {
        type: "h3",
        text: "Who it can apply to",
        id: "who",
      },
      {
        type: "ul",
        items: [
          "The claim was lodged on or after 1 July 2026.",
          "You have a confirmed diagnosis of a condition on the Commission’s list.",
          "Your service meets the criteria written for that condition (type of service, length, onset window — they are not all the same).",
        ],
      },
      {
        type: "p",
        text: "DVA’s public categories (not a complete list of names — confirm on the official page and the Determination) include: cancers prescribed for ADF firefighters; 30 or more conditions for Point Cook firefighters (1957–1986); 30 or more for F-111 deseal/reseal workers; 40 or more linked to specified workplace exposures; 80 or more common service-related conditions, including some sequelae of an already accepted condition (see Sequelae below); and some conditions linked to veterans who have experienced abuse.",
      },
      {
        type: "callout",
        tone: "info",
        title: "We will not paste 247 condition names here",
        text: "The live list is the Determination and DVA’s presumptive-liability page. If this site and those pages disagree, those pages win. An advocate or the RMA SoP is still the check if you are not sure you are on the list.",
      },
      {
        type: "h3",
        text: "Sequelae (conditions caused by an accepted condition)",
        id: "sequelae",
      },
      {
        type: "p",
        text: "DVA’s MRCA Policy Manual, as at 10 December 2026, defines sequelae as medical conditions that are clearly distinguishable from the original injury but arose as a consequence of it. Its example is osteoarthritis in a knee joint arising from an earlier traumatic injury to that knee. It says a separate determination for each sequela is required.",
      },
      {
        type: "h3",
        text: "How a sequela claim is decided",
        id: "sequelae-decision",
      },
      {
        type: "p",
        text: "When a sequela is claimed, the manual says the Statements of Principles for any causal conditions leading to the sequela, and the Statement of Principles for the sequela itself, are all considered, even where the causal condition has already been accepted.",
      },
      {
        type: "p",
        text: "There are 44 sequelae with a streamlining policy. For those, the manual says the decision to accept the causal condition is not revisited. The delegate needs to be satisfied that there is a diagnosis of the sequela, and that the corresponding causal condition was present before, or at the time of, the clinical onset of the sequela, depending on the Statement of Principles. The causal conditions listed for that policy must have been accepted as service-related. From 1 July 2026 the conditions in that policy are prescribed by legislative instrument under section 27A of the MRCA.",
      },
      {
        type: "p",
        text: "Where limited liability has been accepted for the causal condition under MRCA section 30 (aggravation of signs or symptoms), the manual says the claim must fail, because the injury or disease proper is not related to service. It says aggravation of signs or symptoms is not a valid consideration in propagation.",
      },
      {
        type: "h3",
        text: "How long it can take",
        id: "time",
      },
      {
        type: "p",
        text: "DVA’s Conditions and claims processing times page (last updated 15 December 2026) says: if you are claiming an eligible presumptive-liability condition and provide a confirmed diagnosis from an appropriately qualified medical practitioner, your claim may be determined in less than two weeks as part of the allocation process. That is a “may”. The same page still publishes 94 days as the last-12-months average for all MRCA initial liability. Two weeks is not a guarantee, and 94 days is an average across all MRCA initial liability claims, not a figure for a claim on the list with a diagnosis attached.",
      },
      {
        type: "h3",
        text: "Lodging a presumptive claim",
        id: "do",
      },
      {
        type: "ol",
        items: [
          "The claim carries a confirmed diagnosis in writing from an appropriately qualified practitioner.",
          "The claim is lodged from 1 July 2026 as an MRCA initial-liability claim. In MyService that is one condition per claim (DVA how-to, 18 September 2026).",
          "A presumptive-liability claim still needs a confirmed diagnosis from an appropriately qualified medical practitioner. DVA’s processing-times page says so.",
        ],
      },
      {
        type: "callout",
        tone: "action",
        title: "If the claim was lodged before 1 July 2026",
        text: "Presumption does not apply to that lodgement. DVA says those claims follow the arrangements that applied then. Re-lodging the same condition after 1 July to “get on the list” can restart the clock and is not advice this site will give you.",
      },
    ],
  },
  {
    slug: "allied-health",
    title: "Allied health: the $5,000 cap is off the table",
    summary:
      "On 17 September 2026 the Minister for Veterans’ Affairs said the Government is taking the proposed $5,000 allied health threshold off the table. DVA’s page of 21 September 2026 says eligible Veteran Card holders continue under the current arrangements and the provider fee increase remains.",
    category: "How DVA treats you",
    updated: "December 2026",
    lastChecked: "9 December 2026",
    tags: ["allied health", "physio", "psychology", "treatment cycle", "Veteran Card", "cap"],
    related: ["start-here", "hardship-asp", "household-services", "treatment-on-your-card"],
    officialLinks: [
      {
        label: "Minister Keogh — statement on veteran allied health changes (17 September 2026)",
        href: "https://minister.dva.gov.au/news-and-media/minister/statement-veteran-allied-health-changes",
      },
      {
        label: "DVA — Proposed allied health threshold will not proceed (21 September 2026)",
        href: "https://www.dva.gov.au/news/latest-stories/proposed-allied-health-threshold-will-not-proceed",
      },
      {
        label: "DVA — 2026–27 Budget measures for health providers (28 May 2026, describes the original proposal)",
        href: "https://www.dva.gov.au/providers/provider-news/2026-27-federal-budget-new-measures-for-health-providers",
      },
      {
        label: "MEPI — reimbursement of privately incurred medical expenses",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/help-to-cover-healthcare-costs/medical-expenses-privately-incurred-mepi",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "The proposed $5,000 threshold",
        text: "The 2026–27 Budget proposed a $5,000 annual limit on allied health services for Veteran Card holders from 1 July 2027. On 17 September 2026 the Minister for Veterans’ Affairs said the Government is taking the proposed threshold off the table. DVA’s page of 21 September 2026 says the Government has decided not to proceed with it and that eligible Veteran Card holders will continue to access allied health treatment under the current arrangements.",
      },
      {
        type: "p",
        text: "DVA’s provider news of 28 May 2026 describes two measures announced in the 2026–27 Budget: an increase in the fees DVA pays allied health providers from 1 July 2027, and a $5,000 annual monetary limit for Veteran Card holders from the same date, with a mechanism to consider funding above the limit where there is a valid clinical need. It says psychology and counselling delivered through Open Arms do not count towards the limit.",
      },
      {
        type: "h3",
        text: "What is still true",
        id: "still",
      },
      {
        type: "ul",
        items: [
          "DVA says eligible Veteran Card holders will continue to access allied health treatment under the current arrangements.",
          "DVA’s page of 21 September 2026 says the allied health fee increase announced in the Budget remains. The 28 May 2026 provider news gives the start date as 1 July 2027.",
          "DVA’s MEPI page (updated 20 August 2026) says out-of-pocket medical expenses may be reimbursed in two situations: ‘in-time’, before the person is notified of their entitlement, and ‘out-of-time’, after it, where exceptional circumstances prevented use of the Veteran Card. It says the quickest way to apply is the MEPI webform, and that people who cannot lodge online can use form D1181 with itemised invoices or receipts.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Last checked 9 December 2026",
        text: "If DVA or the Minister publishes a different rule after this date, the official page wins. This site will not keep a campaign page about a cap that has been withdrawn.",
      },
    ],
  },
  {
    slug: "gold-card-concessions",
    title: "Gold Card: what it covers and the concessions it can unlock",
    summary:
      "DVA now calls it the Veteran Card – All Conditions. It pays for treatment. Car, rego, transport and bill concessions are set by the ATO and each state, and eligibility for some depends on how the card was obtained.",
    category: "Money and hardship",
    updated: "24 October 2026",
    lastChecked: "16 December 2026",
    tags: [
      "Gold Card",
      "Veteran Card",
      "All Conditions",
      "concession",
      "concessions",
      "discount",
      "car",
      "vehicle",
      "registration",
      "rego",
      "stamp duty",
      "GST",
      "NSW",
      "Victoria",
      "Queensland",
      "Opal",
      "myki",
      "energy rebate",
      "TPI",
      "expired card",
    ],
    related: [
      "gold-card",
      "permanent-impairment",
      "incapacity-offsets",
      "hardship-asp",
      "treatment-on-your-card",
    ],
    officialLinks: [
      {
        label: "DVA — Veteran Card – All Conditions (the Gold Card)",
        href: "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions",
      },
      {
        label: "DVA — Veteran Cards and the 2026 reissue",
        href: "https://www.dva.gov.au/access-benefits/veteran-card",
      },
      {
        label: "DVA — Discounts and concessions (links to every state)",
        href: "https://www.dva.gov.au/what-we-help-with/discounts-and-concessions",
      },
      {
        label: "DVA — Supply of cars or car parts GST-free",
        href: "https://www.dva.gov.au/what-we-help-with/vehicle-costs-and-benefits/supply-of-cars-or-car-parts-gst-free",
      },
      {
        label: "ATO — Tax concessions on cars for people with disability",
        href: "https://www.ato.gov.au/people-with-disability/tax-concessions-on-cars-for-people-with-disability",
      },
      {
        label: "ATO — GST declaration for disabled veterans",
        href: "https://www.ato.gov.au/forms-and-instructions/gst-free-car-disabled-veterans",
      },
      {
        label: "NSW — Registration concessions for pensioners and veterans",
        href: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/vehicle-registration/renewing-vehicle-registration/pensioner-concessions-and-renewals",
      },
      { label: "Service NSW — Veterans", href: "https://www.service.nsw.gov.au/guide/veterans" },
      {
        label: "Victoria — Concessions and discounts for veterans",
        href: "https://www.vic.gov.au/concessions-veterans",
      },
      {
        label: "Queensland — Concessions for veterans",
        href: "https://www.qld.gov.au/community/getting-support-health-social-issue/veterans/financial-and-legal-support/concessions",
      },
      {
        label: "VicRoads — Registration concessions",
        href: "https://www.vicroads.vic.gov.au/registrations/manage-registrations/concession-discounts/concession-holder-discounts",
      },
      {
        label: "Queensland — Registration concession for veterans",
        href: "https://www.qld.gov.au/transport/registration/costs/concession/senior",
      },
      {
        label: "DVA — Motor Vehicle Compensation Scheme",
        href: "https://www.dva.gov.au/what-we-help-with/vehicle-costs-and-benefits/motor-vehicle-compensation-scheme",
      },
    ],
    blocks: [
      {
        type: "callout",
        tone: "info",
        title: "Same card, new name, new look",
        text: "DVA now calls the Gold Card the Veteran Card – All Conditions, and the White Card the Veteran Card – Specific Conditions. DVA’s [Veteran Card page](https://www.dva.gov.au/access-benefits/veteran-card) (updated 29 October 2026) says new-look cards started going out in July 2026 and some people may not get theirs until October. Current cards stay valid until the new one arrives, even if they read expired. DVA asks card holders to keep their postal address up to date in MyService.",
      },
      {
        type: "p",
        text: "The Gold Card is a treatment card. Discounts on cars, rego, transport and bills come from the ATO, each state and territory, and councils, and each sets its own rule. Some accept any Gold Card. Others want it printed TPI, EDA or War Widow(er), or want a DVA letter showing your impairment points or pension percentage.",
      },
      {
        type: "h3",
        text: "What the card covers, and how people get it",
        id: "covers",
      },
      {
        type: "ul",
        items: [
          "Cover: clinically needed treatment for all conditions in Australia. [Using your Veteran Card](/guides/treatment-on-your-card) covers it.",
          "How people qualify: see [Gold Card: how it is granted](/guides/gold-card), and DVA’s [Veteran Card – All Conditions page](https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions) (updated 11 September 2026).",
          "Unless the card is printed TPI, EDA, POW or War Widow(er), it does not show how you qualified. Many concessions turn on that reason: TPI, SRDP, impairment points, a disability pension percentage, or age and qualifying service. Your DVA decision letters and MyService show what you receive.",
        ],
      },
      {
        type: "h3",
        text: "Showing it to a concession provider",
        id: "proof",
      },
      {
        type: "ul",
        items: [
          "Some offices accept the card. Some want a DVA letter, for example one showing impairment points, and some want those points to come from overseas war service.",
          "DVA says you can produce some of these letters yourself in MyService, or call 1800 VETERAN (1800 838 372) and DVA will email or post one.",
          "The card is in MyService and can be added to the myGov wallet in the myGov app. Some offices check online through Services Australia, using the Veteran File Number on your card.",
          "Your Veteran File Number starts with the state you lived in when it was issued: N for NSW, Q for Queensland, and so on. DVA says some states want that letter to match where you live now. If you get income support from DVA, DVA says you must tell it you moved. Otherwise you can still ask DVA for a new number and card.",
        ],
      },
      {
        type: "h3",
        text: "Buying a car GST-free (all states)",
        id: "gst",
      },
      {
        type: "p",
        text: "This is not about the Gold Card itself. The ATO lets an eligible veteran buy or lease a car, or buy car parts, without GST. Because of your ADF service (or service in another Commonwealth armed force), you must have lost a leg or both arms, have total and permanent loss of use of a leg or both arms, receive a TPI pension, or receive (or be assessed as eligible for) SRDP. A Gold Card from 60 points or age 70 does not on its own meet that test.",
      },
      {
        type: "ul",
        items: [
          "DVA says the dealer has to agree to supply the car GST-free.",
          "The ATO form is the [Declaration for an exemption of GST on a car or car parts – disabled veterans](https://www.ato.gov.au/forms-and-instructions/gst-free-car-disabled-veterans). It goes to the dealer with a Gold Card printed TPI, or a DVA letter confirming eligibility.",
          "The ATO says the exemption does not apply if the car is bought jointly with anyone else, a partner included, or leased under a full novation arrangement.",
          "You must intend to use the car for personal transport for at least 2 years or 40,000 km.",
          "GST still applies to the part of the price above the ATO car limit. Modifications made only to adapt the car for your disability are not counted. There is no luxury car tax exemption for veterans.",
          "If GST was paid that should not have been, the dealer refunds it on the completed declaration. The ATO cannot refund it directly.",
          "DVA’s page lists the ATO on 13 28 66. A motorcycle is different: DVA runs a separate Motorcycle GST Rebate Scheme for serious service-related conditions.",
        ],
      },
      {
        type: "h3",
        text: "New South Wales",
        id: "nsw",
      },
      {
        type: "p",
        text: "Registration ([Transport for NSW](https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/vehicle-registration/renewing-vehicle-registration/pensioner-concessions-and-renewals), updated 1 July 2026). You must live in NSW. You pay no registration fee, motor vehicle tax or conditional registration fee on one vehicle if you have any of these:",
      },
      {
        type: "ul",
        items: [
          "A Gold Card printed TPI, EDA or War Widow(er).",
          "A DVA statement showing a Disability Compensation Payment of 70% or more, an Intermediate or EDA pension, an Additional Disablement Amount, or 50 or more impairment points under the MRCA.",
          "A Pensioner Concession Card (including one from DVA) with a NSW address.",
        ],
      },
      {
        type: "p",
        text: "Stamp duty and the transfer fee are waived only for DVA clients with a Disability Compensation Payment of 70% or more, an Intermediate, TPI or EDA pension, an Additional Disablement Amount, or 50 or more MRCA impairment points. War Widow(er)s are not on that list. NSW asks for points assessed under the MRCA, so points assessed under the DRCA may not count. A Gold Card that came only from age and qualifying service is not on the NSW list. Service NSW checks eligibility electronically at renewal, and interstate concession cards are not accepted.",
      },
      {
        type: "p",
        text: "Other NSW concessions are on the [Service NSW veterans page](https://www.service.nsw.gov.au/guide/veterans): a Gold Opal card (senior and pensioner fares, open to any Gold Card holder, per [Transport for NSW](https://transportnsw.info/tickets-fares/eligibility-concessions/dva-veteran-gold-cards)); energy bill rebates and e-toll concessions, which Gold Card holders may qualify for; and driver, fishing and boat licences and the Spectacles Program, which say “eligible DVA card” without saying which cards count (Service NSW: 13 77 88).",
      },
      {
        type: "h3",
        text: "Victoria",
        id: "vic",
      },
      {
        type: "p",
        text: "From the Victorian Government’s [concessions for veterans page](https://www.vic.gov.au/concessions-veterans) (updated 26 October 2026).",
      },
      {
        type: "ul",
        items: [
          "Registration: a Gold Card qualifies unless it is marked Dependant. Cards marked War Widow or War Widower qualify. [VicRoads](https://www.vicroads.vic.gov.au/registrations/manage-registrations/concession-discounts/concession-holder-discounts) says it covers one personal vehicle used privately, and to apply in myVicRoads (Vehicles & Registration) at least 5 days before rego is due. The Victorian page gives VicRoads on 13 11 71. The Victorian page also accepts written DVA confirmation of 40 or more MRCA impairment points, or of a VEA entitlement under section 22 (at the 100% rate), 23, 24, 25 or 104.",
          "Buying a vehicle: a motor vehicle duty (stamp duty) exemption with that same DVA written confirmation, limited to one vehicle per concession card (VicRoads: 13 11 71). The page also lists a stamp duty concession on low-cost new homes and part discounts on mid-range homes for Gold Card holders (State Revenue Office: 13 21 61).",
          "Energy and water: the electricity, gas, water and sewerage concessions are open to all Gold Card holders.",
          "Council rates concession: only cards marked TPI, War Widow(er), EDA or POW. The fire services property levy concession: only TPI and War Widow(er).",
          "Public transport: a concession myki pass for cards printed TPI or EDA. Other veteran myki concessions need proof of overseas service.",
          "The Veterans Card – Victoria is separate. Any Victorian who served in the ADF can get it, with or without a Gold Card. The state page lists $100 off one vehicle’s registration.",
        ],
      },
      {
        type: "h3",
        text: "Queensland",
        id: "qld",
      },
      {
        type: "p",
        text: "Registration ([Queensland Transport](https://www.qld.gov.au/transport/registration/costs/concession/senior), page dated 20 December 2023). You must live in Queensland and be assessed at a 70% degree of incapacity or more under the VEA, or 50 or more impairment points under the MRCA. The concession covers 1 vehicle and 1 recreational boat, and only 1 concession per spousal couple. The form is F3937. A Gold Card printed TPI or EDA is accepted on its own. Any other Gold Card, or a White Card, needs a DVA letter confirming your incapacity or impairment as well.",
      },
      {
        type: "p",
        text: "From Queensland’s [concessions for veterans page](https://www.qld.gov.au/community/getting-support-health-social-issue/veterans/financial-and-legal-support/concessions) (updated 6 November 2025). That page says your DVA card needs the Q prefix.",
      },
      {
        type: "ul",
        items: [
          "Electricity and gas rebates: Gold Card holders may be eligible. Criteria apply.",
          "Council rates subsidy: may be up to 20% off, capped at $200 a year. South East Queensland water subsidy: may be up to $120 a year. Emergency Management Levy: 20% off on the home you own and live in.",
          "Queensland Rail long-distance travel: Gold Card holders marked War Widow or War Widower get four pension rail entitlements a calendar year. TPI or EDA Gold Card holders with a Translink TPI/EDA Veteran Travel Card get one free return trip a fortnight (1300 131 722).",
          "Translink: free travel for TPI and EDA Gold Card holders with a TPI/EDA Veteran Travel Card. The old 50% veteran concession fare is gone; Translink now charges a flat 50-cent fare.",
        ],
      },
      {
        type: "h3",
        text: "Other states and territories",
        id: "states",
      },
      {
        type: "p",
        text: "Each one sets its own list. These are the official pages DVA links to. Councils and private businesses run their own discounts.",
      },
      {
        type: "ul",
        items: [
          "[Western Australia](https://www.wa.gov.au/organisation/department-of-communities/concessions-available-western-australia)",
          "[South Australia](https://www.sa.gov.au/topics/care-and-support/concessions)",
          "[Tasmania](https://www.concessions.tas.gov.au/)",
          "[ACT](https://www.act.gov.au/money-and-tax/cost-of-living-support)",
          "[Northern Territory](https://nt.gov.au/community/concessions-and-payments)",
        ],
      },
      {
        type: "h3",
        text: "If a service-related condition affects your driving",
        id: "mvcs",
      },
      {
        type: "p",
        text: "DVA’s [Motor Vehicle Compensation Scheme](https://www.dva.gov.au/what-we-help-with/vehicle-costs-and-benefits/motor-vehicle-compensation-scheme) (updated 24 September 2026) can pay part or all of the cost of modifying a car, or a modified car, if an accepted condition means you cannot drive or be driven safely without changes. DVA’s eligibility rules for it do not mention the Gold Card. It is requested through the compensation claim form (vehicle modifications, Part G) or through your needs or rehabilitation assessor, and a driver-trained occupational therapist assesses what is needed. The older Vehicle Assistance Scheme is closed to new claims.",
      },
    ],
  },
  {
    slug: "asking-an-ai",
    title: "Using an AI tool for DVA questions",
    summary:
      "A prompt you can paste into any AI. It cannot make an answer verified. It can stop the model pretending it checked.",
    category: "Getting started",
    updated: "9 December 2026",
    lastChecked: "9 December 2026",
    tags: ["AI", "prompt", "Grok", "ChatGPT", "check the page"],
    related: ["start-here", "lodge-a-claim", "appeals-vrb-art", "advocates"],
    officialLinks: [
      { label: "DVA — the page that wins", href: "https://www.dva.gov.au/" },
      { label: "Terms of this site", href: "/terms" },
      { label: "Privacy (this site)", href: "/privacy" },
    ],
    blocks: [
      {
        type: "callout",
        tone: "warn",
        title: "A prompt is not verification",
        text: "A prompt does not verify an answer. This one instructs the model to write “Not checked” when it has not opened the official page. The decision letter and the official page still decide.",
      },
      {
        type: "p",
        text: "A chat model can state an entitlement, a rate or a time limit with confidence and no source: “You are entitled.” “The rate is definitely.” “This case means DVA must.” The prompt below tells the model to name the official page and the date printed on it, or write “Not checked”.",
      },
      {
        type: "h3",
        text: "What to paste, and what to leave out",
      },
      {
        type: "p",
        text: "The prompt is written to sit above a general process question. It tells the model not to ask for or repeat a name, claim number, date of birth, address or medical file, and to answer the process only.",
      },
      {
        type: "h3",
        text: "Copy this into the AI",
        id: "prompt",
      },
      {
        type: "prompt",
        title: "The prompt",
        text: `You are helping an Australian veteran understand a Department of Veterans' Affairs (DVA) process. You are not DVA, not Defence, not a lawyer, and not a financial adviser. You do not decide claims and you do not lodge anything.

Rules:
- Do not say "you are entitled", "you will win", or "DVA must". State the test and who decides.
- Every dollar figure, time limit, form number, and office-holder name must name the official page and the date printed on that page. If you have not opened that page, write "Not checked" and stop. Do not estimate.
- A date on a letter and the date the letter arrived are different clocks. Use the letter. Do not treat 12 months, 3 months, or 60 days as universal.
- For most decisions made from 21 April 2025, DVA's single review pathway page puts the Veterans' Review Board first. The Administrative Review Tribunal comes after a VRB decision. Do not skip the Board. Do not call the old Administrative Appeals Tribunal the current path. Do not invent the time limit. If you have not opened the decision letter and DVA's single review pathway, write "Not checked".
- Liability and permanent impairment are different claims. Being eligible for the Special Rate Disability Pension is not the same as choosing to take the payment.
- Do not guess which Act applies (MRCA, DRCA, or VEA). If the decision letter and the lodgement date are not in the question, say you cannot tell.
- Do not use a Facebook post, another veteran's outcome, or a tax case as the rule for a DVA payment.
- Do not ask for a name, claim number, date of birth, address, or medical file. If one is pasted, do not repeat it. Answer the process only.
- If you are unsure, say so in one sentence and point to https://www.dva.gov.au/

Answer in plain Australian English. Then list the official page to open, the date on that page, and the one next step. If you cannot list the page and the date, you have not answered.`,
      },
      {
        type: "h3",
        text: "Statements a chat model cannot settle",
      },
      {
        type: "ul",
        items: [
          "“DVA must” or “you will win.” A chat window does not decide that.",
          "“The rate is definitely” with no page and no date. That number may be from last year.",
          "“This case settles it.” A tax case, or another veteran’s outcome, is not your letter.",
          "“I have calculated your payment.” The model does not have the file.",
          "A time limit stated as if every letter uses it. The letter is the clock.",
          "“Skip the VRB and go to the Tribunal.” DVA’s single review pathway page puts the Board first for most decisions made from 21 April 2025.",
        ],
      },
      {
        type: "h3",
        text: "The dispute, on its own page",
        id: "dispute",
      },
      {
        type: "p",
        text: "The order of appeal is already set, so there is nothing for a model to design. The full page is Appeals: VRB first, then the Administrative Review Tribunal, linked below. Deadlines, in the top menu, counts the window. The letter still wins.",
      },
      {
        type: "ol",
        items: [
          "The rights paragraph on the decision is the clock. It is not the same for every letter.",
          "Veterans’ Review Board (VRB). DVA’s single review pathway page lists it as the first review outside DVA for most decisions made from 21 April 2025. The VRB describes its processes as informal and cost-free.",
          "Administrative Review Tribunal (ART). After a VRB decision. It replaced the AAT. DVA says 3 months of receiving the VRB decision. If the notice date and the day it was received differ, the Deadlines tool shows both expiry dates.",
          "Some matters are not on this path. CDDA and the Ombudsman are not VRB appeals. VEA pension rate and attendant allowance can be a shorter clock. Older DRCA letters can still say 30 days, then 60.",
        ],
      },
      {
        type: "h3",
        text: "Checking the answer",
      },
      {
        type: "ol",
        items: [
          "If it says “Not checked”, it has not answered. The official page is the source.",
          "If it names a page, the date printed on that page is the date that counts. If the date and the model’s date disagree, the page wins.",
          "For a time limit, the dates that count are the date on the letter and the date it was received, not the model’s calendar.",
          "The prompt does not replace an accredited advocate for a live claim.",
        ],
      },
    ],
  },
  {
    slug: "helping-a-veteran",
    title: "Helping a veteran with their DVA file",
    summary:
      "For a partner, family member, or friend doing the administration. DVA will not discuss the file until the veteran appoints you on form D9325.",
    category: "Getting started",
    updated: "24 October 2026",
    lastChecked: "16 December 2026",
    tags: [
      "representative",
      "D9325",
      "D9378",
      "family",
      "partner",
      "wife",
      "husband",
      "carer",
      "helping",
      "paperwork",
      "power of attorney",
      "advocate",
      "MyService",
    ],
    related: ["advocates", "lodge-a-claim", "foi", "start-here"],
    officialLinks: [
      {
        label: "What is a representative (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-is-a-representative",
      },
      {
        label: "How to apply for representation in MyService (DVA)",
        href: "https://www.dva.gov.au/about-myservice/myservice-for-advocates/how-to-apply-for-representation-in-myservice",
      },
      {
        label: "Form D9325 (DVA)",
        href: "https://www.dva.gov.au/about-us/dva-forms/appointing-third-party-represent-dva-client",
      },
      {
        label: "What is consent (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-is-consent",
      },
      {
        label: "Form D9378 Partner Declaration and Consent (DVA)",
        href: "https://www.dva.gov.au/about-us/dva-forms/partner-declaration-and-consent",
      },
      {
        label: "What to consider if you are looking for help (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/advocacy-representation-advice/what-to-consider-if-youre-looking-for-help",
      },
      { label: "Advocacy Register", href: "https://www.advocateregister.org.au/" },
    ],
    blocks: [
      {
        type: "callout",
        tone: "warn",
        title: "DVA will not talk to you yet",
        text: "Until the veteran appoints you, DVA will not discuss the file, the claim, or the payments with you. That is the privacy rule, not a refusal of the claim. The appointment is form D9325, signed by both of you. This page is for the helper. It is not legal advice.",
      },
      {
        type: "h3",
        text: "The first step",
        id: "first",
      },
      {
        type: "steps",
        items: [
          {
            title: "Choosing the permission together",
            text: "DVA has four. Enquire: DVA can tell you about payments, debts and where a claim is up to. Act: you can lodge claims, sign forms, report changes and book travel. Act – health: the same, but only for medical treatment matters. Receive payments: the veteran’s DVA money is paid to you. More than one person can enquire. Only one person can act or receive payments.",
          },
          {
            title: "D9325, signed by both",
            text: "The form is the same whichever way you hand it in. The veteran fills in their part, you fill in yours, and you sign the acceptance and declaration. DVA says a representative should be over 18. DVA may ask you for proof of identity.",
          },
          {
            title: "Handing it in",
            text: "Online, in MyService, the path is Representation, then Represent me (the veteran) or I represent (you), with the signed D9325 uploaded. MyService can pre-fill the form. On paper, the form is posted to Department of Veterans’ Affairs, GPO Box 9998, Brisbane QLD 4001, or taken to a VAN office.",
          },
          {
            title: "DVA actions it",
            text: "Until then, DVA still cannot tell you anything. Once it is done, the arrangement shows on the Representation screen in both of your MyService accounts. If the veteran said yes to online access, you then reach their record through Select client, in your own name.",
          },
        ],
      },
      {
        type: "callout",
        tone: "warn",
        title: "“Receive payments”",
        text: "The D9325 form says that giving account details means the veteran agrees for their payments to be sent to you. Enquire is enough to chase a claim. Act is needed to lodge and sign for the veteran.",
      },
      {
        type: "h3",
        text: "What you agree to",
        id: "agree",
      },
      {
        type: "p",
        text: "DVA’s representative page (updated 16 November 2026) says a person permitted to act must:",
      },
      {
        type: "ul",
        items: [
          "act in the veteran’s best interests, taking their wishes into account;",
          "tell DVA about changes in the veteran’s circumstances within 14 days (28 days if outside Australia);",
          "answer DVA’s notices about the veteran’s pension. If you do not, DVA treats it as the veteran not meeting their obligations, and it can lead to an overpayment.",
        ],
      },
      {
        type: "h3",
        text: "What you can do while you wait",
        id: "before",
      },
      {
        type: "ul",
        items: [
          "A chronology: service, the condition, the first symptom, the diagnosis, every letter and its date.",
          "The medical reports and the decision letters, photographed or scanned.",
          "The accepted conditions and the claim numbers, from the letters already in the house.",
          "A draft of the letter or the claim answers. The veteran still signs, or the helper lodges only after the appointment is in place.",
          "The [DVA call sheet](/call-sheet), for the first call after the appointment is in place. It keeps the claim number, the questions and the call reference on one page.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        title: "Do not share the MyService login",
        text: "The shortcut people take is to use the veteran’s myGov and MyService password. That is not an appointment. It leaves no record of who did what, and it fails the moment the veteran changes the password or DVA asks who is on the call. D9325 is the path that lets you act in your own name.",
      },
      {
        type: "h3",
        text: "Couples: the partner consent form",
        id: "couples",
      },
      {
        type: "p",
        text: "D9378 Partner Declaration and Consent is a different form. DVA uses it so both members of a couple agree to share personal and financial information, and its examples are claims for income support pensions and the Commonwealth Seniors Health Card. It does not appoint you to act on the veteran’s claims. That is still D9325.",
      },
      {
        type: "h3",
        text: "You are not the advocate",
        id: "not-advocate",
      },
      {
        type: "p",
        text: "An ATDP-trained advocate works through an ex-service organisation that does not charge for advocacy. The Advocacy Register (advocateregister.org.au) lists the organisations. A partner doing the filing is a representative, not an advocate. DVA’s page on looking for help (updated 27 August 2024) says using a provider that charges fees does not guarantee results or faster processing. You can have an advocate and still be the person who keeps the papers.",
      },
      {
        type: "h3",
        text: "If the veteran can no longer manage their affairs",
        id: "cannot-sign",
      },
      {
        type: "p",
        text: "DVA’s representative page says the person representing them must provide legal and medical evidence. It gives these examples: an enduring power of attorney; a guardianship or administration order from a court or tribunal; or a certified letter or report from a medical professional confirming the veteran has lost decision-making capacity. This is Part C of D9325. Whether a particular document is valid is a state law question for a solicitor. D9325 only covers DVA. Other agencies and banks have their own processes.",
      },
      {
        type: "h3",
        text: "What this does not do",
        id: "limits",
      },
      {
        type: "ul",
        items: [
          "It does not pay you for helping. DVA’s household services page says that, as a general rule, it cannot pay family to provide household services. That rule is on the household-services guide.",
          "It is not the whole file. With online access you can see what is in the veteran’s MyService. A copy of the full DVA file is still a personal information request or an FOI request.",
          "It does not cover other departments. D9325 is DVA only.",
        ],
      },
    ],
  },
  {
    slug: "pi-after-liability",
    title: "After liability is accepted: the permanent impairment claim",
    summary:
      "Liability and permanent impairment are two claims. This is the order of events, DVA’s published waits, and what happens while you wait.",
    category: "Getting started",
    updated: "December 2026",
    lastChecked: "10 December 2026",
    tags: ["PI", "permanent impairment", "liability", "wait", "tinnitus", "lifestyle", "delegate"],
    related: ["permanent-impairment", "delays", "medical-evidence", "gold-card", "advocates"],
    officialLinks: [
      {
        label: "Conditions and claims processing times (DVA)",
        href: "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
      },
      {
        label: "Interim PI compensation (DVA policy manual)",
        href: "https://clik.dva.gov.au/book/export/html/19392",
      },
      {
        label: "Interim PI for five mental health conditions (DVA policy manual)",
        href: "https://clik.dva.gov.au/book/export/html/19379",
      },
      {
        label: "Recalculation once an interim condition stabilises (DVA policy manual)",
        href: "https://clik.dva.gov.au/book/export/html/19374",
      },
      {
        label: "Tinnitus pilot (DVA news, 10 March 2026)",
        href: "https://www.dva.gov.au/news/latest-stories/improving-access-to-early-assessment-and-treatment-for-tinnitus",
      },
      {
        label: "Tinnitus pilot FAQ (DVA PDF)",
        href: "https://www.dva.gov.au/sites/default/files/2026-08/Frequently-Asked-Questions-Improved-Acces-to-Treatment-for-Tinnitus-Pilot.pdf",
      },
      {
        label: "Hearing services, including the tinnitus program (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/hearing-services",
      },
      { label: "How a rating is built (this site)", href: "/guides/permanent-impairment" },
    ],
    blocks: [
      {
        type: "p",
        text: "Liability says the condition is service-related. Permanent impairment (PI) pays for lasting loss once DVA assesses it. They are two claims. If liability is not accepted, a PI claim cannot finish. The map of the stack is on [Start here](/guides/start-here). How points combine is on the [permanent impairment guide](/guides/permanent-impairment). This page is the order of events and the waits.",
      },
      {
        type: "h3",
        text: "The order of events",
        id: "order",
      },
      {
        type: "ol",
        items: [
          "The PI claim is lodged in MyService. Without an advocate, the paper claim is D2051 with a D2049 details sheet for each condition. An advocate must lodge online.",
          "DVA allocates the claim. The published wait is to a claims support officer, not a promise of when a delegate will decide.",
          "They may ask for medical evidence, or book an assessment. The [medical evidence guide](/guides/medical-evidence), the [playbook for when DVA wants more](/playbooks/dva-wants-more-medical) and the [specialist briefing letter](/letters/specialist-brief) cover this.",
          "They may send a lifestyle questionnaire. It is about how the condition affects daily life. This site will not say which answer scores higher.",
          "You get a determination letter. Where the Act allows a choice, the letter or a later offer sets out weekly, lump sum, or a mix. The shape of that choice is on the permanent impairment guide. The letter is the clock for any review.",
        ],
      },
      {
        type: "h3",
        text: "How long DVA says it takes",
        id: "waits",
      },
      {
        type: "p",
        text: "As at 30 November 2026, on DVA’s conditions and claims processing times page (updated 15 December 2026). These are averages, not a promise. Individual waits vary widely.",
      },
      {
        type: "ul",
        items: [
          "MRCA PI averaged 148 days to allocate to a claims support officer after the liability decision or lodgement, whichever is later.",
          "MRCA PI claims received and determined in the last 12 months averaged 171 days in total. DVA splits that as 47 days waiting for external information and 124 days with DVA.",
          "The average age of outstanding MRCA PI claims is 202 days.",
          "DRCA PI claims still on hand averaged 296 days of age.",
          "The page publishes no time for the stages after allocation, such as from the last medical assessment to a decision, or from a claims support officer to a delegate. It also publishes no time for claims DVA has expedited.",
        ],
      },
      {
        type: "h3",
        text: "Treatment and stability",
        id: "treatment",
      },
      {
        type: "p",
        text: "DVA’s tinnitus-pilot news (10 March 2026) says that when DVA judges whether an impairment is likely to continue indefinitely (MRCA section 73), it looks at how long it has lasted, the likelihood of improvement, and whether all reasonable rehabilitative treatment has been undertaken. So refusing treatment, including surgery, can come up. The effect of a refusal is decided on the individual file.",
      },
      {
        type: "p",
        text: "DVA’s policy manual (CLIK, no page date shown) says section 75 of the MRCA allows an interim PI payment where the impairment is permanent but its final degree cannot be set because a condition is not yet stable. “Stable” means unlikely to improve to any major degree. Once the condition stabilises, the manual says PI is recalculated at the weekly rate applying on the date of the final assessment, and an increase of any amount is paid.",
      },
      {
        type: "p",
        text: "For people who have not previously received MRCA PI compensation and have PTSD, depressive disorder, anxiety disorder, substance use disorder or alcohol use disorder, the manual says an interim payment must be offered at a minimum of 10 points where the person is engaged with rehabilitative treatment that is not finished (or finished, with the condition not yet stable) and the current impairment is 10 points or more under GARP M chapter 4. Those points are combined with other conditions. If the final degree stabilises lower, the manual says the rating stays as determined and the difference is not recovered.",
      },
      {
        type: "h3",
        text: "The tinnitus pilot",
        id: "tinnitus",
      },
      {
        type: "p",
        text: "The pilot started in April 2026. DVA’s FAQ says it currently applies to veterans under 60 with an undetermined MRCA PI claim for tinnitus. If you are in it, DVA sends a letter referring you to Hearing Australia for a fully funded assessment and treatment. Booking is on the number in that letter. The FAQ publishes no public booking line, and says calling the number on the letter is how Hearing Australia identifies you as a pilot participant. Being referred is not a rejection, and treatment under the pilot needs no separate prior-approval request. Outside the pilot, [Using your Veteran Card](/guides/treatment-on-your-card) covers it.",
      },
      {
        type: "p",
        text: "DVA’s FAQ says Hearing Australia has a network of more than 180 hearing centres across metropolitan, regional and remote Australia, that telehealth is also available in some circumstances, and that the same care is available at whichever centre is visited. Treatment depends on individual needs and may include hearing assessments, tinnitus education and counselling, strategies to manage tinnitus, sound therapy, hearing devices, sleep strategies, and psychological approaches such as tinnitus-focused cognitive behavioural therapy. The FAQ does not state a required number of those sessions. It says a person treated by Hearing Australia under the pilot remains under its care until that course of treatment is complete, and that anyone already receiving tinnitus treatment from another provider can complete their scheduled treatment with that provider.",
      },
      {
        type: "h3",
        text: "Adding conditions, and increases",
        id: "later",
      },
      {
        type: "p",
        text: "Points combine. The [calculator](/calculator) gives an estimate, and the [Gold Card guide](/guides/gold-card) explains the thresholds. A worsening is measured from the baseline, not from zero. The [permanent impairment guide](/guides/permanent-impairment) has the combining rule. For a new condition or a reassessment on paper, D2051 is still DVA’s “Claim for Liability and/or Reassessment of Compensation”, and only if an advocate is not lodging it for you. The letter names the form that applies.",
      },
      {
        type: "h3",
        text: "If it stalls",
        id: "stalls",
      },
      {
        type: "p",
        text: "A published average is not a reason to leave a flagged file untouched. The [delays guide](/guides/delays), the [claim is stuck playbook](/playbooks/claim-is-stuck), the [expedition letter](/letters/expedition) and the [call sheet](/call-sheet) cover this.",
      },
    ],
  },
  {
    slug: "treatment-on-your-card",
    title: "Using your Veteran Card for treatment: cover, prior approval, and reimbursement",
    summary:
      "What the two cards cover, when a provider needs approval first, and how to claim money you already paid.",
    category: "How DVA treats you",
    updated: "November 2026",
    lastChecked: "1 November 2026",
    tags: [
      "Veteran Card",
      "Gold Card",
      "White Card",
      "prior approval",
      "MEPI",
      "treatment",
      "pharmacy",
    ],
    related: [
      "gold-card",
      "gold-card-concessions",
      "allied-health",
      "household-services",
      "travel-for-treatment",
      "pi-after-liability",
    ],
    officialLinks: [
      {
        label: "Veteran Card – Specific Conditions (DVA)",
        href: "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-specific-conditions",
      },
      {
        label: "Veteran Card – All Conditions (DVA)",
        href: "https://www.dva.gov.au/access-benefits/veteran-card/veteran-card-all-conditions",
      },
      {
        label: "Approvals for providers (DVA)",
        href: "https://www.dva.gov.au/providers/fees-claims/approvals-for-providers",
      },
      {
        label: "Medical expenses privately incurred (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/help-to-cover-healthcare-costs/medical-expenses-privately-incurred-mepi",
      },
      {
        label: "Hearing services (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/hearing-services",
      },
      {
        label: "Health services for the veteran community (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/health-services-for-the-veteran-community",
      },
      {
        label: "Processing times for funded services (DVA)",
        href: "https://www.dva.gov.au/about-us/what-we-do/overview-of-dva-benefits-and-services/processing-times-for-access-to-dva-funded-services",
      },
      {
        label: "Medicinal cannabis (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/help-to-cover-healthcare-costs/manage-medicine-and-keep-costs-down/medicinal-cannabis",
      },
      {
        label: "Concessional medicines under the RPBS (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/help-to-cover-healthcare-costs/manage-medicine-and-keep-costs-down/concessional-medicines-under-the-rpbs",
      },
    ],
    blocks: [
      {
        type: "h3",
        text: "Two cards, two scopes",
        id: "cards",
      },
      {
        type: "ul",
        items: [
          "Veteran Card – All Conditions (Gold) covers clinically necessary treatment for all conditions. How people get that card is on the [Gold Card guide](/guides/gold-card).",
          "Veteran Card – Specific Conditions (White) covers accepted conditions. DVA’s Specific Conditions page lists what else can sit on a White Card, including some mental health treatment.",
          "Accepted conditions are listed in MyService. You can also ask on 1800 VETERAN (1800 838 372).",
        ],
      },
      {
        type: "h3",
        text: "Is a nearby condition covered?",
        id: "nearby",
      },
      {
        type: "p",
        text: "A new problem next to an accepted one (bursitis beside an accepted joint is the usual example) is DVA’s decision. It may fall under the accepted condition, or it may need its own claim. If the provider or DVA says it is not covered, it can be lodged as its own condition: see [Lodge a claim](/guides/lodge-a-claim).",
      },
      {
        type: "h3",
        text: "Prior approval",
        id: "approval",
      },
      {
        type: "p",
        text: "DVA’s approvals page for providers (updated 20 November 2026) says DVA must approve some services before it will pay. They include services with no MBS item, fees above the DVA schedule, some medicines, some dental, and admission to a non-contracted hospital. Your provider asks, not you. Approval is needed each time, even if the same service was approved before. On DVA’s times page (updated 16 December 2026), approvals took a median of 50 days and an average of 69 days in November 2026. DVA notes that these figures include Mental Health Care Plans, which it says have been finalised within 10 days since 1 July 2026, and that the average is affected by work on some of the oldest outstanding requests. DVA says the time depends on the clinical information supplied.",
      },
      {
        type: "p",
        text: "The [call sheet](/call-sheet) and the [delays guide](/guides/delays) cover an approval that sits. A phone promise is not an approval.",
      },
      {
        type: "h3",
        text: "Got a bill? Paid it yourself?",
        id: "mepi",
      },
      {
        type: "p",
        text: "DVA will not reimburse repeat visits to a provider who does not accept the Veteran Card, unless exceptional circumstances apply.",
      },
      {
        type: "p",
        text: "If you paid yourself, DVA’s MEPI page (updated 20 August 2026) says it may reimburse items on the MBS, a DVA fee schedule, the RPBS or the Rehabilitation Appliances Program, if you hold a Veteran Card. There are two cases:",
      },
      {
        type: "ul",
        items: [
          "In time: you paid after your condition’s date of eligibility but before DVA told you it was accepted. DVA will consider the reasonable cost.",
          "Out of time: you paid after DVA told you. DVA considers this only in exceptional circumstances.",
        ],
      },
      {
        type: "p",
        text: "MEPI is applied for on the MEPI webform, with paper form D1181 as the fallback. Services, investigations or treatments linked to a compensation claim do not go through MEPI: DVA names the Initial Liability Claims Delegate as the contact.",
      },
      {
        type: "p",
        text: "DVA commits to approving webform claims within 14 days when all documents are supplied. In November 2026 the webform average was 13 days. Across all claims, including paper and email, the median was 44 days and the average 88 days (DVA’s times page, updated 16 December 2026).",
      },
      {
        type: "h3",
        text: "Travel, providers, tinnitus, and allied health",
        id: "elsewhere",
      },
      {
        type: "ul",
        items: [
          "Travel for treatment, including flights and accommodation: [Travel for treatment](/guides/travel-for-treatment).",
          "A provider who accepts the card can be found by asking before booking, or through 1800 VETERAN (1800 838 372). DVA’s medicinal cannabis page points people who need a new doctor to Healthdirect’s Service Finder.",
          "Tinnitus treatment outside a PI claim: DVA’s hearing services page (updated 30 September 2026) says it may be available on an All Conditions card, or a Specific Conditions card with tinnitus accepted. Your GP refers you to an audiologist or an ear, nose and throat specialist, and the provider needs DVA approval first. The PI pilot is separate: see [Liability accepted. Now what?](/guides/pi-after-liability).",
          "Allied health still uses the treatment cycle until DVA says otherwise. The [allied health guide](/guides/allied-health) covers it.",
          "What DVA funds: DVA’s health services page (updated 19 August 2026) lists acupuncture by Medicare-registered GPs among the services it funds where clinically required. It says DVA does not fund alternative therapies, and names naturopathy, iridology and homeopathy. On a White Card, cover depends on your accepted conditions. DVA’s number is 1800 838 372.",
        ],
      },
      {
        type: "h3",
        text: "Medicinal cannabis",
        id: "cannabis",
      },
      {
        type: "p",
        text: "A doctor prescribes it. DVA’s medicinal cannabis page (updated 1 September 2026) says funding is decided case by case, and only where DVA already has liability for a condition on its list and standard treatments have not worked. The list is chronic pain, chemotherapy-induced nausea and vomiting, palliative care indications, anorexia and wasting associated with chronic illness, spasticity from neurological conditions, and refractory paediatric epilepsy. DVA says it cannot fund it where use is not proven, and gives treatment of a mental health condition as an example.",
      },
      {
        type: "p",
        text: "DVA says it funds medicinal cannabis only through the RPBS, on an authority prescription your doctor gets approved first, from a pharmacy that can dispense RPBS items. If you paid privately, DVA says reimbursement is not guaranteed and is not a way to fund ongoing treatment. Its page names form D1181 with the pharmacy receipt, sent to pharmacy.reimbursement@dva.gov.au. For a product not supplied on an RPBS authority prescription, it also asks for form D9546 from your treating doctor. DVA says it cannot name doctors who prescribe it or recommend providers. To look for one, its page points to Healthdirect’s Service Finder, or 1800 838 372.",
      },
      {
        type: "h3",
        text: "Other medicines",
        id: "medicines",
      },
      {
        type: "p",
        text: "DVA’s page on concessional medicines under the RPBS (last updated 1 January 2024) says a White Card covers a script for a condition the card covers, and a Gold Card any assessed clinical need. It says some items need DVA’s approval before prescribing, and any item not on the PBS or RPBS schedules does, and that your provider can ask DVA’s pharmacy advisory line on 1800 552 580. That page does not mention weight-loss medicines, and this site has not found a DVA page that sets rules for them. Your doctor can ask DVA whether a particular item is available.",
      },
    ],
  },
  {
    slug: "travel-for-treatment",
    title: "Travel for treatment: what DVA covers and how a claim works",
    summary:
      "Who can claim, the kilometre rate, flights and accommodation, and what DVA says about a MyService travel claim that has not been decided.",
    category: "Money and hardship",
    updated: "November 2026",
    lastChecked: "1 November 2026",
    tags: ["travel", "D0800", "kilometre", "flights", "accommodation", "taxi", "reimbursement"],
    related: ["treatment-on-your-card", "delays"],
    officialLinks: [
      {
        label: "Claim travel expenses under the improved MRCA (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/claim-travel-expenses-under-the-improved-mrca",
      },
      {
        label: "Travel for treatment (DVA)",
        href: "https://www.dva.gov.au/what-we-help-with/health-support/travel-for-treatment",
      },
      {
        label: "Closest appropriate provider (DVA, 30 September 2026)",
        href: "https://www.dva.gov.au/news/latest-stories/choose-the-closest-appropriate-healthcare-provider-when-you-travel-for-treatment",
      },
      {
        label: "What changed for travel from 1 July 2026 (DVA)",
        href: "https://www.dva.gov.au/news/latest-stories/claiming-travel-reimbursements-from-1-july-2026",
      },
      {
        label: "Processing times for funded services, including travel (DVA)",
        href: "https://www.dva.gov.au/about-us/what-we-do/overview-of-dva-benefits-and-services/processing-times-for-access-to-dva-funded-services",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "From 1 July 2026, travel for treatment is assessed under the improved MRCA. DVA’s travel page (updated 16 September 2026) says the program helps clients and an attendant with transport to treatment covered by the Veteran Card, inside Australia. The dollar rules below are from DVA’s “Claim travel expenses under the improved MRCA” page (updated 9 July 2026) unless another date is named.",
      },
      {
        type: "h3",
        text: "Who can claim",
        id: "who",
      },
      {
        type: "ul",
        items: [
          "A Veteran Card – All Conditions or Specific Conditions, for treatment that card covers.",
          "Also, on that page: a medical examination DVA asks for, gathering evidence for a Veterans’ Review Board hearing, or attending that hearing.",
          "Not covered, on that page: Administrative Review Tribunal hearings, treatment outside Australia, and regular rehabilitation program activities.",
          "Some older travel, including travel for a service pension claim or a disability compensation claim lodged before 1 July 2026, stays under the VEA. The letter says which Act applies.",
        ],
      },
      {
        type: "h3",
        text: "Private vehicle",
        id: "car",
      },
      {
        type: "p",
        text: "Reimbursement is 68 cents a kilometre. Parking and road tolls can be reimbursed. DVA’s 2 June 2026 notice says that from 1 July 2026 the old 50 kilometre minimum no longer applies to MRCA and DRCA private-vehicle travel, so short trips can be claimed. You do not need a receipt for the kilometres themselves.",
      },
      {
        type: "h3",
        text: "Public transport, taxis, and car hire",
        id: "other-transport",
      },
      {
        type: "p",
        text: "DVA says it can reimburse public transport (bus, train, ferry), taxi or rideshare, and air travel, which may need prior approval. If you are travelling to the place where appropriate treatment is available, the full fare is reimbursed. DVA’s page gives no rule for car hire, so ask DVA before you hire one.",
      },
      {
        type: "h3",
        text: "Interstate and air travel",
        id: "air",
      },
      {
        type: "p",
        text: "Travel is assessed to the Place Where Appropriate Treatment is Available (PWATA): the closest approved provider who can give the treatment you need. You can still see a provider further away, but if they are not the PWATA, DVA may not pay the full cost. DVA’s 30 September 2026 notice says to email transport.claims@dva.gov.au before you book a long trip, and that treatment approval and travel compensation are separate decisions. DVA’s claims page says only that air travel “may need prior approval”, so ask before you buy a ticket.",
      },
      {
        type: "h3",
        text: "Accommodation, meals, and an attendant",
        id: "stay",
      },
      {
        type: "p",
        text: "If an overnight stay was reasonable, you and a travel attendant can be reimbursed. An attendant is a responsible person who helps with physical, emotional or practical needs. A partner, family member or friend qualifies, and they need no medical qualification. DVA may reimburse their transport, accommodation and meals the same way as yours. Standard rates from 1 July 2026:",
      },
      {
        type: "ul",
        items: [
          "Subsidised accommodation: $141.00 a night per person.",
          "Private accommodation: $59.60 a night per person.",
          "Meals: $19.10 per person for a 101 to 400 kilometre round trip; $38.80 for 400 kilometres or more; $108.50 with an overnight stay.",
          "Commercial accommodation: receipts required. DVA uses Australian Taxation Office rates as a guide, and capital cities are higher (the page lists Sydney at $230). You can ask DVA to pay above the guide if you explain the extra cost.",
          "Private accommodation and meals at these rates need no receipt up front.",
        ],
      },
      {
        type: "h3",
        text: "How to claim, and a claim that sits",
        id: "claim",
      },
      {
        type: "p",
        text: "Travel claims are lodged in MyService after the trip. The paper fallback is [D0800](/forms), Claim for Travelling Expenses. DVA’s travel page publishes no time limit for lodging, and a date on a letter applies. DVA’s funded-services page (updated 16 December 2026) says travel reimbursements lodged in MyService will generally be processed within 14 days, and mail or email within 30 days. In November 2026 the average was 14 days and the median 3 days. DVA does not define MyService status words such as “not complete”. The [call sheet](/call-sheet) and the [delays guide](/guides/delays) cover a claim that sits past those times.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export function guidesByCategory() {
  const map = new Map<string, Guide[]>();
  for (const g of guides) {
    const list = map.get(g.category) ?? [];
    list.push(g);
    map.set(g.category, list);
  }
  return map;
}

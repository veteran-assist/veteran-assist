import type { Playbook } from "./types";

export const playbooks: Playbook[] = [
  {
    slug: "claim-is-stuck",
    title: "My claim has gone quiet",
    summary: "A short sequence for finding out whether DVA is waiting on you, waiting on a doctor, or has not acted on the file.",
    when: "No meaningful update inside the published timeframe, or a hardship flag with no action.",
    minutes: "45 minutes plus waiting time",
    relatedGuides: ["delays", "foi", "ombudsman", "cdda"],
    relatedLetters: ["expedition", "follow-up", "foi-request"],
    steps: [
      { title: "MyService and the email junk folder", detail: "An information request, a medical appointment letter or an unopened decision can be sitting in either." },
      { title: "A three-line status request", detail: "Claim number, date lodged, and one question: what is outstanding, and when will it next be actioned? It goes to the allocated contact. The follow-up letter is a template." },
      { title: "Hardship and expedition", detail: "Overdue bills, a medical certificate, or a notice about housing or children can be attached to a request for expedition." },
      { title: "A reply that gives no date", detail: "If the reply is “backlog” with no date, a second letter can ask for the date of the next action or a decision." },
      { title: "The next steps are a DVA complaint, then the Ombudsman", detail: "Both take a timeline. A CDDA application is separate: it covers loss the delay itself caused, and it does not replace the claim." },
    ],
    watchOuts: [
      "The Contact restrictions guide covers what can lead to a contact restriction.",
      "A request sitting with a specialist is not DVA delay.",
    ],
  },
  {
    slug: "need-my-file",
    title: "I need the documents DVA is holding",
    summary:
      "MyService, PIR or FOI, the scope of the request, identity, and the statutory clock.",
    when: "You need file notes, emails, call recordings, position numbers, or the papers behind a SPOC or delay.",
    minutes: "45 minutes to write; weeks to wait",
    relatedGuides: ["foi", "delays", "contact-restrictions", "cdda"],
    relatedLetters: ["foi-request", "foi-24ab", "foi-internal-review"],
    steps: [
      {
        title: "The FOI clocks",
        detail:
          "The Deadlines page counts them. Practical refusal (s 24AB) is 14 days and silence withdraws the request. The OAIC says the agency must decide an internal review within 30 days of receiving the application. After that decision, the OAIC window is 60 days, not 30. Your letter is the source.",
      },
      {
        title: "MyService and the letter pile",
        detail: "Decision letters and some reports are already in MyService, so a request can be limited to the rest.",
      },
      {
        title: "The two routes",
        detail: "PIR webform: your own file, quicker, no review right. FOI webform: review rights, recordings, SPOC papers, or where PIR was thin. One letter can ask for both. Policy or “how they decide” is non-personal FOI, and charges can apply.",
      },
      {
        title: "A request names what it wants",
        detail: "Claim numbers, date range, call recordings on your number, names and position numbers, SPOC/behaviour file. The FOI letter is a template.",
      },
      {
        title: "Identity and lodging",
        detail: "Webforms collect identity. By email or post, the form is D8601 plus ID, sent to Information.Access@dva.gov.au.",
      },
      {
        title: "The 14-day and 30-day clocks",
        detail: "FOI acknowledgement 14 days, decision 30 days unless they notify an extension. PIR aims at 30 days.",
      },
      {
        title: "If they refuse, delay, or over-redact",
        detail: "FOI: internal review (another officer, 30 days), then the OAIC — 60 days from the internal review decision, not 30. The letter is the clock. PIR: no OAIC; an FOI request for the same documents is the route to a formal review.",
      },
    ],
    watchOuts: [
      "PIR has no Information Commissioner review.",
      "Your own personal information is free. Other FOI can be charged, and DVA must send an estimate first.",
      "Third-party consultation can extend time. A partial release still gives dates for a timeline.",
      "Do not paste claim numbers into an AI tool. Copy the letter to DVA yourself.",
    ],
  },
  {
    slug: "need-money-now",
    title: "I need support this month",
    summary: "Income, ASP, household services and crisis services are different programs. Each pays for different things.",
    when: "Rent, food, children, or household function is breaking because of accepted (or claimed) conditions and delayed payments.",
    minutes: "1–2 hours to prepare, then a phone call",
    relatedGuides: ["hardship-asp", "household-services", "incapacity-offsets"],
    relatedLetters: ["expedition", "specialist-brief", "household-services"],
    steps: [
      { title: "If anyone is unsafe, call 000 or Open Arms first", detail: "1800 011 046. ASP will not arrive tonight." },
      { title: "Different needs go to different programs", detail: "Income (incapacity / veteran payment), services DVA can pay to a provider (ASP, HHS), and one-off child costs are different DVA programs." },
      { title: "Acute Support Package is requested on 1800 VETERAN", detail: "There is no form. A request describes the new circumstance, who is affected, and the providers. The Hardship and ASP guide sets out eligibility. A written note of the call (date, who you spoke to, what was asked) is a record of it." },
      { title: "If incapacity is nil or tiny because of an offset", detail: "A written question can ask DVA for its workings. The incapacity guide explains offsets and redemption offers. If the amount jumped after 1 July 2026, that can be the lawful VETS Act change." },
      { title: "Treatment you paid for yourself is a MEPI claim", detail: "Veteran Card holders can claim Medical Expenses Privately Incurred on DVA’s webform (D1181). Itemised receipts, not quotes. That is reimbursement of treatment your card should have covered — different from ASP." },
      { title: "Household services is a separate claim", detail: "Form D9319 to hhs@dva.gov.au. That is compensation for domestic tasks, not ASP. The household-services playbook sets it out." },
      { title: "Unpaid invoices are a record", detail: "A later CDDA application can rely on them if a flagged request is not actioned." },
    ],
    watchOuts: [
      "ASP is not cash and will not pay legal fees or general cost of living.",
      "Eligibility turns on crisis plus a new or newly impactful circumstance.",
      "A PI lump paid months later does not mean the hardship request was resolved.",
    ],
  },
  {
    slug: "disagree-with-decision",
    title: "I disagree with a DVA decision",
    summary: "The time limit, written reasons, and a comparison of the medical evidence for the VRB.",
    when: "You have a determination letter you think is wrong.",
    minutes: "Half a day to lodge a holding appeal, longer to brief it",
    relatedGuides: ["appeals-vrb-art", "medical-evidence", "permanent-impairment"],
    relatedLetters: ["vrb-holding", "written-reasons", "specialist-brief"],
    steps: [
      {
        title: "The time limit is on the letter",
        detail:
          "The Deadlines page takes the decision type and the date on the letter. The time limit runs from the letter, not from a forum post. The VRB holding letter is a short template for an application that can be added to later. ART after VRB is 3 calendar months, not 90 days. The Deadlines tool counts from both the notice date and the date it was received.",
      },
      { title: "Written reasons", detail: "The written-reasons letter asks for the table, the rating, and why the specialist was not followed." },
      { title: "A one-page comparison", detail: "DVA rating | specialist rating | GARP M descriptor | quote from the report. It sets the medical evidence side by side." },
      { title: "Lodging with the VRB", detail: "By email to reviews@vrb.gov.au, by post, or in person at a registry, with the DVA client number, the decision reference number and date, a copy of the decision and brief reasons. The comparison and the report can be attached." },
      { title: "An ATDP advocate", detail: "Through an ex-service organisation that does not charge a fee for advocacy, including when you lodge yourself. DVA says they may ask for a small amount to cover incidental costs. The register is advocateregister.org.au." },
    ],
    watchOuts: [
      "A missed deadline can cost the right to review. The letter is the clock.",
      "CDDA will not substitute for an appeal of the rating itself.",
      "New evidence can be given to the VRB.",
    ],
  },
  {
    slug: "dva-wants-more-medical",
    title: "DVA has asked for more medical evidence",
    summary: "DVA’s question, the specialist’s brief, and an index for the report.",
    when: "You have an information request, a medical questionnaire, or a letter saying the claim will be decided on current information.",
    minutes: "2 hours to brief, then the appointment",
    relatedGuides: ["medical-evidence", "lodge-a-claim", "delays"],
    relatedLetters: ["specialist-brief", "follow-up"],
    steps: [
      { title: "DVA’s question goes at the top of the brief", detail: "The briefing letter on this site has a place for it." },
      { title: "The tables and the chronology go to the specialist", detail: "The briefing letter is the template. Prior reports can be attached so the new report is consistent with them." },
      { title: "Five headings: diagnosis, nexus, function, stability, treatment already tried", detail: "If PI is live, the report can speak to the descriptors, not just “moderate impairment”." },
      { title: "The report goes in with an index", detail: "“Attached: Dr X report 12 Aug 2026, 8 pages, addressing your letter of 5 May.”" },
      { title: "If DVA asks for the same thing again", detail: "A reply can give the date and the way it was sent." },
    ],
    watchOuts: [
      "A GP letter that restates your history without a diagnosis does not address the PI tables.",
      "DVA’s “we will decide on current information” date is the cut-off for a new report to be considered.",
      "A rating that differs from the specialist’s is something the VRB can review.",
    ],
  },
  {
    slug: "restricted-contact",
    title: "DVA has restricted how I can contact them",
    summary: "The documents behind the decision, reasonable adjustments, and an advocate as an additional contact.",
    when: "You have a SPOC, scheduled-contact only, or a mutually respectful behaviour letter.",
    minutes: "An afternoon",
    relatedGuides: ["contact-restrictions", "foi", "advocates", "cdda"],
    relatedLetters: ["foi-request", "follow-up"],
    steps: [
      { title: "The restriction letter in full", detail: "It states the review date, the allowed channel and any emergency-services warning." },
      { title: "An FOI request can ask for the documents that led to it", detail: "File notes, emails, the protocol." },
      { title: "Reasonable adjustments can be requested in writing", detail: "Clinician letter + specific asks (email not phone, support person, nominated hours)." },
      { title: "An advocate can be an additional contact", detail: "They can deal with DVA on the claim when you cannot." },
      { title: "The restriction letter sets the channel", detail: "The Contact restrictions guide covers what can lead to a restriction, including abusive or threatening contact with staff." },
    ],
    watchOuts: [
      "A welfare check is a clinical matter and, later, can be part of a CDDA application.",
      "Do not discuss self-harm with the delegate — use Open Arms or 000.",
      "The routes the guides cover are FOI, DDA reasonable adjustments, a written request to DVA, and the Ombudsman.",
    ],
  },
  {
    slug: "need-household-help",
    title: "I cannot keep the house going",
    summary:
      "Household services, attendant care, VHC and ASP are different programs with different forms.",
    when: "Cleaning, laundry, meals, shopping, lawns, or personal care have slipped because of accepted conditions — or you never knew DVA paid for this.",
    minutes: "2 hours to prepare the task list and form",
    relatedGuides: ["household-services", "hardship-asp", "medical-evidence"],
    relatedLetters: ["household-services", "follow-up"],
    steps: [
      {
        title: "The Confirmation of Accepted Conditions",
        detail: "MyService or 1800 VETERAN. HHS is written against accepted conditions, not claimed ones.",
      },
      {
        title: "A task list matches the form to the tasks",
        detail: "Each line: task, how often, what you used to do, what you can do now, which accepted condition stops you, who else lives in the house and whether they can reasonably do it unpaid.",
      },
      {
        title: "Which program fits",
        detail: "Domestic tasks you used to do: D9319 Household Services to hhs@dva.gov.au. Personal care (bathing, dressing, feeding): D1351 Attendant Care, same mailbox, a doctor completes part of the form. Gold or White Card holders: VHC is assessed on 1300 550 450. A crisis with children or a sudden breakdown: ASP, requested on 1800 VETERAN.",
      },
      {
        title: "The form and the cover letter",
        detail: "The form goes by email to hhs@dva.gov.au, or by post to GPO Box 9998 Brisbane QLD 4001.",
      },
      {
        title: "The assessment",
        detail: "DVA says the provider who does the initial assessment recommends the services. The assessor’s report goes to DVA, and an FOI request can get a copy of it.",
      },
    ],
    watchOuts: [
      "DVA says you cannot receive VHC Domestic Assistance or Home and Garden Maintenance while you receive Household Services, or VHC Personal Care while you receive Attendant Care.",
      "DVA says that, as a general rule, it cannot pay family to provide household services.",
      "Childcare is not attendant care. DVA’s household services wording covers childcare only in some short-term and crisis circumstances.",
      "A lapsed approval is a gap. The end date is on the determination letter.",
    ],
  },
  {
    slug: "build-cdda",
    title: "I want compensation for how the claim was handled",
    summary: "A CDDA application as DVA describes it: defective administration, detriment and how it is calculated, causation. CDDA does not replace the underlying claim.",
    when: "The administration — not just the decision — has cost you money or health.",
    minutes: "Several sessions",
    relatedGuides: ["cdda", "delays", "foi"],
    relatedLetters: ["cdda-application"],
    steps: [
      { title: "CDDA sits alongside the statutory claim", detail: "CDDA does not replace PI, incapacity, or ASP." },
      { title: "FOI for the file notes", detail: "The file notes show which incidents are on record." },
      { title: "The timeline and RMG 409 table", detail: "Each row: date, event, which RMG 409 category, document." },
      { title: "Costing the loss", detail: "Invoices, extra treatment, a defined period of lost earnings, interest where it can be shown. Workings are attached." },
      { title: "Lodging with DVA", detail: "DVA takes CDDA claims at cdda@dva.gov.au or by post to GPO Box 9998, Brisbane QLD 4001, and says it will not consider a claim until the original issue, including any VRB or tribunal proceedings, is resolved. The CDDA letter on this site is a template. DVA names the Ombudsman for complaints about the Scheme." },
    ],
    watchOuts: [
      "Discretionary. Defect plus detriment still may not pay.",
      "RMG 409: a person entitled to other payments for an injury is unlikely to be suffering detriment.",
      "A claim is built from line items, not a round figure.",
    ],
  },
];

export function getPlaybook(slug: string) {
  return playbooks.find((p) => p.slug === slug);
}

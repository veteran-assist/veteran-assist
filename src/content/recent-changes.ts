export type RecentChange = {
  date: string;
  text: string;
  href?: string;
};

/** Newest lines shown on the front page. The rest stay in this list, on /changes. */
export const HOME_RECENT_LIMIT = 5;

/** Newest first. One line each. Dates are when the change shipped. */
export const recentChanges: RecentChange[] = [
  {
    date: "21 December 2026",
    text: "The front page, About, Feedback and search no longer describe who runs the site. About now says how pages are written: from official sources, each guide listing the sources it relies on and the date they were last read.",
    href: "/about",
  },
  {
    date: "21 December 2026",
    text: "Appeals, Asking an AI and the incapacity guide now say that DVA’s single review pathway page puts the VRB first for most decisions made from 21 April 2025, instead of an unattributed “most”. The household services and attendant care rates now show the window they apply to.",
    href: "/guides/appeals-vrb-art",
  },
  {
    date: "18 December 2026",
    text: "The site now keeps a daily count of page loads for each page. Only the page, the date and the number are stored, nothing about the visitor. The privacy page says so.",
    href: "/privacy",
  },
  {
    date: "18 December 2026",
    text: "After liability is accepted now sets out the DVA policy manual’s interim payment rules, including the 10-point minimum for five named conditions. Lodge a claim now lists the cases where DVA says a Statement of Principles is not used.",
    href: "/guides/pi-after-liability",
  },
  {
    date: "18 December 2026",
    text: "Wait times on the front page, Start here, Lodge a claim, Delays, Presumptive liability, After liability is accepted and Incapacity and offsets now use DVA’s figures as at 30 November 2026. The front page now says its total matches DVA’s own summary figure.",
    href: "/guides/delays",
  },
  {
    date: "18 December 2026",
    text: "Treatment on your card and Travel for treatment now use DVA’s November 2026 times for prior approval, medical expenses and travel reimbursements. The call sheet no longer says to use the follow-up letter or to diary a date.",
    href: "/guides/treatment-on-your-card",
  },
  {
    date: "17 December 2026",
    text: "Glossary, Pathfinder, front page, Forms and call sheet re-read. Advice-style lines recast as statements, an unsupported claim about travel claims removed, the call sheet cites DVA’s Contact us page of 14 December 2026, and the Acute Support Package figures name their DVA page.",
    href: "/glossary",
  },
  {
    date: "16 December 2026",
    text: "Five guides re-read against their official pages (acute support, Veteran Card, FOI, helping a veteran, concessions) and their checked dates moved. Two Sydney members are shown as Independent, as the Parliament of Australia lists them. The publisher lines on the privacy, about and footer text no longer describe the publisher.",
  },
  {
    date: "14 December 2026",
    text: "DVA’s MRCA rates page (updated 7 December 2026) now gives the same dollar figures as current from 1 January 2027 to 19 March 2027. The site’s rate dates follow it. Four moved links now use their current addresses.",
    href: "/transition",
  },
  {
    date: "10 December 2026",
    text: "The site no longer loads Vercel Web Analytics. No visit counts are collected. The privacy page now says so.",
    href: "/privacy",
  },
  {
    date: "10 December 2026",
    text: "What changed on 1 July 2026 was rewritten from DVA’s MRCA, SRDP and reform pages and the GARP M chapters. Lines with no DVA source were removed, and redemption is now described as at or below the ceiling, as MRCA section 138 says. The Advocacy Register is described as listing organisations, as DVA says.",
    href: "/transition",
  },
  {
    date: "10 December 2026",
    text: "Guide titles, the call sheet, the Pathfinder labels, the forms list and several letter summaries were reworded as statements of what a process or page says. The VRB, Ombudsman and Statements of Principles pages the guides describe are now linked, and two moved Finance pages use their current addresses.",
    href: "/guides",
  },
  {
    date: "10 December 2026",
    text: "Delays and Incapacity and offsets: these pages said DVA publishes no incapacity processing time. DVA’s data file as at 31 October 2026 does list one, and both pages now give the figures and DVA’s definition. The delays page also states the 103-day MRCA initial-liability figure as 27 days waiting and 76 days with DVA.",
    href: "/guides/delays",
  },
  {
    date: "10 December 2026",
    text: "Presumptive liability: added what DVA’s policy manual says about sequelae (conditions caused by an accepted condition).",
    href: "/guides/presumptive-liability",
  },
  {
    date: "10 December 2026",
    text: "Incapacity and offsets now includes DVA’s tax list and what it says about work, a business and study. The VETS Act page points to the offsetting rules instead of declining to say. The permanent-impairment page adds the tinnitus-pilot FAQ on centres, telehealth and treatment.",
    href: "/guides/incapacity-offsets",
  },
  {
    date: "9 December 2026",
    text: "Ten guides and the impairment calculator were re-read against DVA’s pages, the Federal Register and CLIK. The Douglas decision is now described as what the Federal Court found, with the case name corrected, and the lines that attributed a DVA position on it were removed. The allied-health guide follows DVA’s 21 September news item, the permanent impairment and medical-evidence guides follow GARP M’s own text and examples, and the lodging guide follows DVA’s claim page. Advice-style lines and lines no page supported were removed.",
  },
  {
    date: "2 December 2026",
    text: "Sentences that told readers what to do (“check”, “use”, “lodge”, “keep”, “ask”) were recast as descriptions of DVA’s process, or removed where no official page supported them, across the guides, playbooks, Pathfinder, glossary and deadlines text. Crisis numbers and privacy warnings were left as they were.",
  },
  {
    date: "2 December 2026",
    text: "Lines that said “usually”, “generally” or “often” about permanent impairment, the Gold Card, household services, Freedom of Information and the CDDA scheme now say what DVA, the OAIC and Finance’s pages say. Lines that no page supported were removed.",
  },
  {
    date: "2 December 2026",
    text: "The abuse-support guide was rewritten against DVA’s abuse, NLHC and independent-review pages, DVA’s claims policy and the Ombudsman’s page. It no longer says the Defence Force Ombudsman can make a reparation payment, because DVA says those schemes are closed, and it now states what each page says. The front-page card, Pathfinder result, glossary and contacts list match.",
    href: "/guides/abuse-support",
  },
  {
    date: "2 December 2026",
    text: "More lines that read as advice, or said “usually” or “often” without a source, were reworded or removed in several guides and in three glossary entries.",
  },
  {
    date: "2 December 2026",
    text: "The Contact restrictions guide now sets out what a DVA communication plan is and what FOI, a representative and the Disability Discrimination Act provide, instead of telling readers what to do.",
    href: "/guides/contact-restrictions",
  },
  {
    date: "2 December 2026",
    text: "The appeals guide no longer suggests asking for an extension. Like the Deadlines tool, it now says the letter, or the body it names, states what applies once a date has passed. Several lines that read as advice, or said “usually” or “often” without a source, were reworded.",
    href: "/guides/appeals-vrb-art",
  },
  {
    date: "23 November 2026",
    text: "Wait times in the Delays, Liability accepted, Presumptive liability, Veteran Card treatment and Travel guides now use DVA’s October 2026 figures, so they match the front page.",
    href: "/guides/delays",
  },
  {
    date: "14 November 2026",
    text: "Deadlines: the “Extension?” row is gone. The page now says the letter, or the body it names, states what applies once a date has passed, and no longer says a missed deadline always ends the right. Several guide, glossary and contacts lines now say what DVA’s pages say rather than what to do. Reading times are now worked out from each guide’s text.",
    href: "/deadlines",
  },
  {
    date: "12 November 2026",
    text: "Using your Veteran Card: what DVA’s pages say about medicinal cannabis (RPBS funding, listed conditions, reimbursement forms) and other medicines. Incapacity and offsets: how DVA says other compensation reduces a VEA Disability Compensation Payment. Delays: DVA publishes no time for the stages after allocation.",
    href: "/guides/treatment-on-your-card",
  },
  {
    date: "6 November 2026",
    text: "Glossary: added the Veteran Health Check and the Education Scheme (the VCES became part of the MRCAETS on 1 July 2026). Search now finds travel, reimbursement and provider questions more easily.",
    href: "/glossary",
  },
  {
    date: "2 November 2026",
    text: "Call sheet: download it as a two-page A4 PDF that prints the same on any device.",
    href: "/call-sheet",
  },
  {
    date: "2 November 2026",
    text: "Call sheet now prints as two full A4 pages: the questions and notes on page 1, two call logs on page 2.",
    href: "/call-sheet",
  },
  {
    date: "2 November 2026",
    text: "Pathfinder results and Playbooks now state DVA’s process and offer templates, and say they are general information, not advice.",
    href: "/pathfinder",
  },
  {
    date: "2 November 2026",
    text: "Household services and Gold Card concessions guides shortened to what DVA and the state pages say. Advice-style lines removed site-wide; the Pathfinder now says “Next steps”.",
    href: "/guides/household-services",
  },
  {
    date: "2 November 2026",
    text: "Using your Veteran Card: MEPI and prior-approval wait times from DVA, the in-time and out-of-time MEPI rule, and acupuncture. Three guides also shortened.",
    href: "/guides/treatment-on-your-card",
  },
  {
    date: "1 November 2026",
    text: "New guide: what happens after liability is accepted, including DVA’s PI waits and the tinnitus pilot.",
    href: "/guides/pi-after-liability",
  },
  {
    date: "1 November 2026",
    text: "New guide: using a Veteran Card for treatment, prior approval, and claiming money back.",
    href: "/guides/treatment-on-your-card",
  },
  {
    date: "1 November 2026",
    text: "New guide: travel for treatment, including the kilometre rate, flights, and accommodation.",
    href: "/guides/travel-for-treatment",
  },
  {
    date: "30 October 2026",
    text: "Terms and Privacy updated: where your information is held, how to report a problem, and what to do if a deadline is close.",
    href: "/terms",
  },
  {
    date: "30 October 2026",
    text: "Forms page: removed D2582, because DVA has closed the VEA to new compensation claims. The paper MRCA claim form now says an advocate must lodge online.",
    href: "/forms",
  },
  {
    date: "29 October 2026",
    text: "Forms page now includes the main claim, Service Pension, qualifying service and funeral forms.",
    href: "/forms",
  },
  {
    date: "25 October 2026",
    text: "After an FOI internal review, you have 60 days to go to the OAIC, not 30.",
    href: "/guides/foi",
  },
  {
    date: "24 October 2026",
    text: "Front page shows DVA’s published wait times, and the sum of claims yet to be finalised.",
    href: "/guides/delays",
  },
  {
    date: "24 October 2026",
    text: "Printable call sheet for when you ring DVA.",
    href: "/call-sheet",
  },
  {
    date: "24 October 2026",
    text: "Guide for the person helping a veteran.",
    href: "/guides/helping-a-veteran",
  },
  {
    date: "24 October 2026",
    text: "Forms page with official download links, including D3057, D1360, D0800 and D9325.",
    href: "/forms",
  },
  {
    date: "24 October 2026",
    text: "Gold Card is the first link, including on a phone, and the guide starts with what you do first.",
    href: "/guides/gold-card",
  },
];

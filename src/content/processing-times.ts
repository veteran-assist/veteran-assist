export type ProcessingStream = {
  type: string;
  onHand: number;
  veterans: number | null;
  allocateDays: number | null;
  processDays: number | null;
  dvaDays: number | null;
  externalDays: number | null;
  outstandingAgeDays: number;
  /** Claims received in the last 12 months, where DVA publishes it. */
  intake12m?: number | null;
  /** Claims determined in the last 12 months, where DVA publishes it. */
  determined12m?: number | null;
  note?: string;
};

export const processingTimes = {
  asAt: "30 November 2026",
  pageUpdated: "15 December 2026",
  lastChecked: "18 December 2026",
  sourceLabel: "DVA Conditions and claims processing times",
  sourceHref:
    "https://www.dva.gov.au/access-benefits/claims-and-compensation-for-illness-or-injury/conditions-and-claims-processing-times",
  headlineType: "MRCA initial liability",
  headlineDays: 94,
  streams: [
    {
      type: "MRCA initial liability",
      onHand: 33591,
      veterans: 24151,
      allocateDays: 13,
      processDays: 94,
      dvaDays: 71,
      externalDays: 23,
      outstandingAgeDays: 203,
      intake12m: 32843,
      determined12m: 23120,
    },
    {
      type: "MRCA permanent impairment",
      onHand: 19405,
      veterans: 19405,
      allocateDays: 148,
      processDays: 171,
      dvaDays: 124,
      externalDays: 47,
      outstandingAgeDays: 202,
      intake12m: 19218,
      determined12m: 9787,
      note: "Allocation is after initial liability is determined, or lodgement, whichever is later.",
    },
    {
      type: "Historical initial liability (DRCA / VEA)",
      onHand: 22456,
      veterans: 14561,
      allocateDays: null,
      processDays: null,
      dvaDays: null,
      externalDays: null,
      outstandingAgeDays: 343,
      intake12m: null,
      determined12m: 26599,
      note: "252 of these (1.24%) are over 800 days old. DVA did not publish a last-12-months process time for this stream.",
    },
    {
      type: "DRCA permanent impairment",
      onHand: 30983,
      veterans: 9002,
      allocateDays: null,
      processDays: null,
      dvaDays: null,
      externalDays: null,
      outstandingAgeDays: 296,
      intake12m: null,
      determined12m: 18006,
      note: "DVA did not publish a last-12-months process time for this stream.",
    },
  ] satisfies ProcessingStream[],
  caveat:
    "Copied from DVA’s 30 November 2026 data (page last updated 15 December 2026, read 18 December 2026). DVA now publishes averages, not a single all-claims median. For MRCA initial liability, 94 days is the average total time for claims received and determined in the last 12 months: 23 days waiting for external information and 71 days with DVA. DVA says the “with DVA” figure includes time to allocate to a claims support officer and excludes time it is waiting for information from a veteran or third party. MRCA permanent impairment is 171 days in total: 47 waiting and 124 with DVA. Your claim can be faster or slower. If this site and the official page disagree, the official page wins.",
  presumptiveNote:
    "From 1 July 2026, if you are claiming an eligible presumptive-liability condition and provide a confirmed diagnosis from an appropriately qualified medical practitioner, DVA says the claim may be determined in less than 2 weeks as part of the allocation process. That is not the 94-day average, and it is not a guarantee.",
};

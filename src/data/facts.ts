export const PORTFOLIO_FACTS = {
  academics: {
    cumulativeGpa: 7.9,
    gpaScale: 10,
  },
  portfolio: {
    documentedBuilds: 4,
  },
  innofashion: {
    competitionRegistrations: 300,
    competitionApproved: 280,
    eventParticipants: 200,
    eventCheckIns: [200, 30, 80],
  },
  tokokaret: {
    historicalCustomers: 4_000,
    historicalMarketplaceItems: 50_000,
  },
} as const;

export const FORMATTED_FACTS = {
  cumulativeGpa: PORTFOLIO_FACTS.academics.cumulativeGpa.toFixed(1),
  gpaScale: PORTFOLIO_FACTS.academics.gpaScale.toFixed(1),
} as const;

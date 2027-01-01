export const processStages = [
  {
    number: "01",
    label: "Business research",
    title: "Who’s ready to buy?",
    description: "We talk to your sales team, review existing enquiries and look at how buyers search. The result is a brief that identifies who to reach, what is holding them back and what the website or campaign needs to answer.",
    collaborationNote: "Compare two buyers for the same showroom.",
  },
  {
    number: "02",
    label: "Competitor analysis",
    title: "Why did they choose the other shop?",
    description: "We walk through your site and a competitor’s as the same buyer. We compare the offer, the information that’s missing, and how much effort it takes to enquire or buy. Then we prioritise a fix you can test.",
    collaborationNote: "Try the action on each site to see where the buyer gets stuck.",
  },
  {
    number: "03",
    label: "Weekly implementation plan",
    title: "A week you can see.",
    description: "A weekly plan gives each task an owner and a clear next step. In this showroom example, the week moves from confirming stock or delivery dates to launching the campaign and reviewing customer responses.",
    collaborationNote: "Open a day to see who owns the task and what they’ll do. Mark it done to try tracking progress through the week.",
  },
  {
    number: "04",
    label: "Fortnightly report",
    title: "What did your investment return?",
    description: "Every two weeks, we show what changed, what each channel cost, and what it brought in. When sales and margin data are available, we connect marketing spend to profit and agree on what to scale or fix next.",
    collaborationNote: "",
  },
];

export const showroomReport = {
  workCosts: [8000, 8000],
  revenue: [60000, 75000],
  grossProfit: [24000, 30000],
  channels: [
    { name: "Meta Ads", change: "Tested a showroom visit ad", spend: [6000, 6500], impressions: [18000, 22600], bookings: [8, 12] },
    { name: "Google Ads", change: "Removed irrelevant searches", spend: [6000, 5500], impressions: [9000, 10500], bookings: [12, 15] },
    { name: "Organic search", change: "Updated local showroom pages", spend: [0, 0], impressions: [3500, 4600], bookings: [4, 5] },
  ],
} as const;

export const briefs = [
  {
    goal: "Showroom visits", buyer: "Homeowner", place: "Baner", search: "armchairs near me",
    question: "Can I try this chair on Saturday?",
    action: "Show local shoppers which chairs they can try this weekend.",
    gap: "Your page says “Contact us”. The other shop lets people book a Saturday visit on the spot.",
    headline: "Try it this Saturday.", offer: "On display in Aundh", button: "Book a visit",
    week: [
      ["Check stock", "Sales", "Confirm which chairs customers can try at the showroom this weekend."],
      ["Photograph the range", "Design", "Pair each chair with a photo and the showroom address."],
      ["Open up bookings", "Web", "Add a time picker and test a Saturday booking on a phone."],
      ["Launch local ads", "Marketing", "Once you approve the page, send nearby shoppers straight to the available times."],
      ["Check the bookings", "Sales", "Match appointments to search terms and remove searches for chair repairs."],
    ],
  },
  {
    goal: "Trade orders", buyer: "Café owner", place: "Kothrud", search: "restaurant chairs in bulk near me",
    question: "Can you deliver 40 chairs before we open?",
    action: "Show café owners bulk prices and delivery dates before they call.",
    gap: "Your page lists a price per chair. The other supplier shows when 40 chairs can arrive.",
    headline: "40 chairs in 10 days.", offer: "Bulk orders for cafés", button: "Get a quote",
    week: [
      ["Check delivery times", "Sales", "Find out which finishes can ship in batches of 40 within ten days."],
      ["Design a trade catalogue", "Design", "Show finishes, prices by quantity and delivery times together."],
      ["Build the quote form", "Web", "Ask for chair count and opening date so sales can confirm availability."],
      ["Reach café owners", "Marketing", "After your approval, promote the catalogue to restaurant owners on LinkedIn."],
      ["Read the requests", "Sales", "Count requests with a quantity and a delivery date the showroom can meet."],
    ],
  },
] as const;

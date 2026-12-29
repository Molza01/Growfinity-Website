export const processStages = [
  {
    number: "01",
    label: "Business research",
    title: "Who’s ready to buy?",
    description: "We ask your sales team what customers call about. Then we check what those same buyers search for online. That tells us who to reach and what to show them.",
    collaborationNote: "Switch buyers to see how the plan changes.",
  },
  {
    number: "02",
    label: "Competitor analysis",
    title: "Why did they choose the other shop?",
    description: "We try to buy from you and a competitor. When their site answers a question yours leaves open, we know what to fix first.",
    collaborationNote: "Switch sites and try each button as a buyer.",
  },
  {
    number: "03",
    label: "Weekly implementation plan",
    title: "A week you can see.",
    description: "Every Monday, you know what we’re building and who’s doing it. You review the work before we launch. By Friday, we check what customers actually did.",
    collaborationNote: "Open a day to see the work behind it.",
  },
  {
    number: "04",
    label: "Fortnightly report",
    title: "Did the work pay off?",
    description: "Every two weeks, we show you what you spent, how many people you reached and how many took the next step. Then we agree on what to try next.",
    collaborationNote: "Move along the chart to compare the two fortnights.",
  },
];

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
    metric: "Booked visits", reach: [8400, 10200], spend: [12000, 12000],
    previous: [1,3,4,5,6,9,12,13,14,16,17,18,21,24],
    current: [1,2,4,6,8,12,15,16,18,19,21,24,29,32],
    insight: "Eight more bookings on the same budget. Next, try an extra Saturday slot.",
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
    metric: "Viable quote requests", reach: [7200, 6100], spend: [9000, 9600],
    previous: [0,1,2,3,4,4,4,5,6,8,9,10,10,10],
    current: [0,1,3,4,6,6,6,8,10,12,13,15,16,16],
    insight: "Fewer people saw the ads, but six more orders were possible. Next, offer finish samples with each quote.",
  },
] as const;

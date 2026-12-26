export type ProcessStage = {
  number: string;
  title: string;
  description: string;
  collaborationNote: string;
};

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We ask how customers hear about you, what they need and what usually leads to a sale.",
    collaborationNote:
      "Bring a recent enquiry or a question you hear all the time.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We choose a goal, a budget and the best place to start.",
    collaborationNote:
      "You can see what we recommend and why before you commit.",
  },
  {
    number: "03",
    title: "Create & Execute",
    description:
      "We write the copy, design the creative and build the pages your campaign needs.",
    collaborationNote:
      "You review the work before anything goes live.",
  },
  {
    number: "04",
    title: "Learn & Grow",
    description:
      "We compare the results with the goal we agreed on.",
    collaborationNote:
      "If an ad gets clicks but no calls, we check the offer and the page before spending more.",
  },
];

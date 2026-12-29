export const messages = {
  site: {
    name: "ideaprint",
    title: "Ideaprint",
    description: "Turn a rough product idea into a clear PRD.",
    unavailable: "Not available yet",
  },
  header: {
    navLabel: "Main",
    scrolledNavLabel: "Main, while scrolling",
    links: [{ label: "How it works", href: "#how-it-works" }, { label: "Sample PRD" }, { label: "Pricing" }],
    signIn: "Sign in",
    action: "Write your idea",
  },
  hero: {
    headlineStart: "Rough idea in.",
    headlineEnd: "Clear PRD out.",
    intro:
      "Describe your product in plain words. Ideaprint asks what's missing, then writes requirements your team can build from.",
    footnote: "Try it without an account. You sign in only when your draft is ready to be written.",
    notes: ["patients hate waiting!!", "SMS or WhatsApp??"],
    preview: {
      title: "Clinic queue PRD",
      problemLabel: "Problem",
      problem: "Patients can't see how long they'll wait, so they crowd the front desk.",
      storiesLabel: "User stories",
      stories: ["Patient sees a live queue position", "Reception moves urgent cases up", "Doctor marks a visit as done"],
    },
  },
  ideaForm: {
    ideaLabel: "Your product idea",
    placeholder:
      "An app for small clinics so patients know when it's their turn, without sitting in a crowded waiting room…",
    productTypeLabel: "Product type",
    productTypes: {
      web_app: "Web app",
      mobile_app: "Mobile app",
      saas: "SaaS",
      marketplace: "Marketplace",
      internal_tool: "Internal tool",
      other: "Other",
    },
    languageLabel: "PRD language",
    languages: { id: "Indonesian", en: "English" },
    detailLabel: "Level of detail",
    detailLevels: { concise: "Concise", full: "Full detail" },
    submit: "Start the interview",
    problems: {
      idea_too_short: "Tell us a little more. Characters still needed: {count}.",
      idea_too_long: "That's too long. Characters to remove: {count}.",
    },
    notConnected: "The interview isn't connected yet. Your idea stays here and hasn't been sent.",
  },
  ask: {
    title: "It asks before it writes.",
    intro: "Vague words get a question, not a guess.",
    examples: [
      {
        before: "Patients shouldn't wait ",
        vague: "too long",
        after: "",
        question: "How long is too long?",
        options: ["15 minutes", "30 minutes", "1 hour"],
      },
      {
        before: "Reception can ",
        vague: "manage",
        after: " the queue",
        question: "Can they move an urgent patient up?",
        options: ["Yes, with a reason", "Only the doctor", "No"],
      },
      {
        before: "Maybe send ",
        vague: "notifications",
        after: "",
        question: "How should patients hear from you?",
        options: ["WhatsApp", "SMS", "Waiting room screen"],
      },
    ],
    footnote: "Skip a question and it goes on a list of assumptions. Nothing is made up behind your back.",
  },
  steps: {
    title: "Each answer brings it into focus.",
    intro: "Five steps from a loose thought to a plan you can hand over.",
    idea: { title: "Idea", text: "Type it, or paste a client's messy brief." },
    interview: { title: "Interview", text: "Answer 5 to 12 questions, one at a time." },
    outline: { title: "Outline", text: "Approve the features and assumptions." },
    draft: { title: "Draft", text: "Ten sections appear while you watch." },
    check: { title: "Check", text: "Gaps and contradictions get flagged." },
  },
  handoff: {
    title: "Ready for whoever builds it.",
    intro:
      "Every requirement has an ID, a priority, and a test for done. Send it to a developer, or straight to an AI coding agent.",
    exportLabel: "Export as",
    formats: ["Markdown", "PDF", "DOCX", "AI coding agent"],
    requirement: {
      code: "REQ-02",
      priority: "P0, must have",
      text: "Reception can move an urgent patient to the front of the queue, with a reason.",
      given: { label: "Given", text: "a patient marked as urgent" },
      when: { label: "When", text: "reception moves them to the front" },
      then: { label: "Then", text: "everyone else's waiting time updates, and the reason is saved" },
    },
    note: "testable!",
  },
  closing: {
    title: "Print yours.",
    text: "Your next PRD starts with one sentence.",
    action: "Write your idea",
    note: "my big idea!!",
    document: "PRD",
  },
  footer: {
    navLabel: "Footer",
    privacyNote: "Your PRDs stay private unless you share them.",
    links: [{ label: "Privacy" }, { label: "Terms" }],
  },
};

export type Messages = typeof messages;

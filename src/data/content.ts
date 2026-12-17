export const content = {
  team: "NSU CEC Logistics & Operations",
  shortName: "CEC",
  navigation: [
    { label: "About", href: "#about" },
    { label: "Responsibilities", href: "#responsibilities" },
    { label: "Timeline", href: "#timeline" },
    { label: "Missions", href: "#missions" },
    { label: "Team", href: "#team" },
  ],
  hero: {
    kicker: "Computer & Engineering Club · Operations desk",
    title: "Make the moment",
    accent: "run smoothly.",
    description:
      "The people behind the plan. We bring the venue, equipment, resources, and on-ground coordination together so every event is ready to go.",
    eventLabel: "Demo countdown · placeholder event",
    eventName: "Sample event (placeholder)",
    eventDate: "2027-01-15T09:00:00+06:00",
    eventNote: "Replace the event name and date in data/content.ts",
  },
  statuses: [
    { label: "Venue", value: "Set status" },
    { label: "Equipment", value: "Set status" },
    { label: "Volunteers", value: "Set status" },
  ],
  about: {
    eyebrow: "01 / Who we are",
    title: "The calm behind the curtain.",
    description:
      "Logistics & Operations turns an event idea into a space people can step into. We plan the details, line up what is needed, and keep the day moving as one team.",
    note: "Team details placeholder — edit this introduction before publishing.",
  },
  responsibilities: [
    {
      number: "01",
      title: "Event planning",
      description:
        "Map the work, timing, people, and details that help an event come together.",
      icon: "plan",
    },
    {
      number: "02",
      title: "Venue arrangements",
      description:
        "Coordinate the space, layout, access, and setup requirements.",
      icon: "venue",
    },
    {
      number: "03",
      title: "Equipment",
      description:
        "Prepare and track the equipment needed for the event.",
      icon: "equipment",
    },
    {
      number: "04",
      title: "Resources",
      description:
        "Organize supplies and shared resources so they are where they need to be.",
      icon: "resources",
    },
    {
      number: "05",
      title: "On-ground coordination",
      description:
        "Work across the event floor and help the team respond as plans unfold.",
      icon: "coordination",
    },
  ],
  timeline: [
    {
      label: "Plan",
      code: "PLAN",
      description: "Turn the idea into a clear run of show.",
      tasks: [
        "Confirm the event brief and priorities.",
        "Outline the schedule, roles, and requirements.",
        "Check open questions with the event team.",
      ],
    },
    {
      label: "Book",
      code: "BOOK",
      description: "Line up the space and resources.",
      tasks: [
        "Confirm venue and access details.",
        "Coordinate equipment and resource needs.",
        "Share setup requirements with collaborators.",
      ],
    },
    {
      label: "Set up",
      code: "SETUP",
      description: "Prepare the room before doors open.",
      tasks: [
        "Arrange the venue according to the agreed layout.",
        "Check equipment and supplies against the plan.",
        "Walk through the space with the team.",
      ],
    },
    {
      label: "Run",
      code: "RUN",
      description: "Keep the day moving and the team connected.",
      tasks: [
        "Coordinate on-ground roles and handoffs.",
        "Track timing and respond to changing needs.",
        "Keep the event team updated.",
      ],
    },
    {
      label: "Wrap up",
      code: "WRAP",
      description: "Close the room and capture what comes next.",
      tasks: [
        "Return equipment and shared resources.",
        "Leave the venue in the agreed condition.",
        "Collect notes for the next event.",
      ],
    },
  ],
  missions: [
    {
      title: "Mission title placeholder",
      description: "Add a completed event and a short logistics summary here.",
      tag: "Completed mission · placeholder",
    },
    {
      title: "Mission title placeholder",
      description: "Replace this card with a real team activity when available.",
      tag: "Completed mission · placeholder",
    },
    {
      title: "Mission title placeholder",
      description: "Keep the description factual and ready for your next update.",
      tag: "Completed mission · placeholder",
    },
  ],
  roster: [
    { role: "Team lead", name: "Name placeholder" },
    { role: "Venue coordination", name: "Name placeholder" },
    { role: "Equipment & resources", name: "Name placeholder" },
    { role: "On-ground operations", name: "Name placeholder" },
  ],
  join: {
    title: "Ready to make things happen?",
    description:
      "Like planning ahead, solving practical problems, or keeping a team in sync? There is a place for you in Logistics & Operations.",
    contactLabel: "Team contact",
    contact: "[team contact placeholder]",
    note: "Replace the contact placeholder before publishing.",
  },
} as const;

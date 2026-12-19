// data.js - all fictional messages and red flags live here.
// Everything is made up for teaching. No real organisations or links.

// The four red-flag questions. Every message is checked against these.
const QUESTIONS = [
  {
    id: "urgency",
    text: "Does it create urgency or a deadline?",
    warningTitle: "False urgency",
    warningText: "Scammers rush you so you skip thinking."
  },
  {
    id: "login",
    text: "Does it ask for your password or login?",
    warningTitle: "Asks for your login",
    warningText: "Real organisations never ask for your password by message."
  },
  {
    id: "tooGood",
    text: "Does it promise something too good to be true?",
    warningTitle: "Too good to be true",
    warningText: "Big rewards for little effort are a classic trick."
  },
  {
    id: "unfamiliar",
    text: "Is the sender or link unfamiliar?",
    warningTitle: "Unfamiliar sender or link",
    warningText: "If you don't know who is writing, don't trust it."
  }
];

// The fictional messages.
// "flags" = which questions are really TRUE for that message.
// "flagNotes" = message-specific explanation shown in the result.
const MESSAGES = [
  {
    id: "laptop",
    title: "Free laptop giveaway",
    from: "UniRewards Team",
    icon: "gift",
    preview:
      "Congratulations! You won a free laptop. Verify your university login within 10 minutes to claim it.",
    flags: ["urgency", "login", "tooGood"],
    flagNotes: {
      urgency: "A 10 minute deadline is meant to make you panic and skip thinking.",
      login: "Real universities never ask for your password by message.",
      tooGood: "You cannot win a prize in a contest you never entered."
    },
    advice: [
      "Do not click the link",
      "Never share your password or codes",
      "Tell your university IT desk",
      "Delete the message"
    ]
  },
  {
    id: "library",
    title: "Library fine reminder",
    from: "Library Services",
    icon: "card",
    preview:
      "A small fine is due on 15 Dec. Pay at the front desk or on the university portal.",
    flags: [],
    flagNotes: {},
    advice: [
      "Check the fine by logging in yourself on the official portal",
      "Or ask at the library front desk",
      "Never use a link from a message if you are unsure"
    ]
  },
  {
    id: "internship",
    title: "Remote internship offer",
    from: "Global Careers",
    icon: "briefcase",
    preview:
      "Earn $500/week from home. Send a small registration fee to start today.",
    flags: ["urgency", "tooGood", "unfamiliar"],
    flagNotes: {
      urgency: "\"Start today\" pushes you to act before you can check anything.",
      tooGood: "$500/week from home with no interview is far too good to be true.",
      unfamiliar: "You never applied to Global Careers, and real jobs do not charge a fee to start."
    },
    advice: [
      "Do not send any money",
      "Search the company name with the word scam",
      "Ask your career office if the offer is real",
      "Block the sender and delete the message"
    ]
  }
];
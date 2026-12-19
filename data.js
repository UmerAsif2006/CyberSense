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

// categories part

const CATEGORIES = [
  {
    id: "phishing",
    title: "Phishing & Suspicious Links",
    summary: "Spot fake emails and risky links.",
    keywords: ["phishing", "email", "link", "fake", "click", "attachment", "sender", "url"],
    overview: "Phishing is when someone pretends to be a trusted person or organisation to trick you into clicking a link or sharing private details. These messages often look real, but small details give them away.",
    tips:
    [
      "Hover over a link before clicking to see where it really goes.",
      "Check the sender's address carefully. One changed letter can mean a fake.",
      "Be careful with unexpected attachments, even from people you know.",
      "When unsure, open the official website yourself instead of using the link."
    ],
    example: "A fictional email says your university account will be locked in 1 hour unless you click a link and log in. The link leads to a look-alike page made to steal your password."
  },
  {
    id: "scams",
    title: "Online Scams",
    summary: "Recognise common tricks and fake offers.",
    keywords: ["scam", "fake", "offer", "prize", "money", "fee", "giveaway", "payment"],
    overview: "An online scam is a trick to take your money or personal information, often using a fake offer, prize or emergency. Scammers rely on excitement and pressure so that you act before you think.",
    tips: 
    [
      "If an offer sounds too good to be true, it probably is.",
      "Never pay a fee to receive a prize, job or loan.",
      "Don't send money or gift cards to someone you have only met online.",
      "Search the offer's name with the word 'scam' before trusting it."
    ],
    example: "A fictional message says you won a phone in a contest you never entered, and asks for a small delivery fee before it can be sent."
  },
  {
    id: "passwords",
    title: "Password Safety",
    summary: "Build strong, unique passwords.",
    keywords: ["password", "login", "account", "strong", "unique", "two-step", "code", "hacked"],
    overview: "Your password is the key to your accounts. A weak or reused password lets an attacker get into one account and then try the same password everywhere else.",
    tips:
    [
      "Use a long password, such as several random words joined together.",
      "Use a different password for every important account.",
      "Turn on two-step verification wherever it is offered.",
      "Never share your password or one-time codes, even with someone who claims to be support."
    ],
    example: "A fictional student uses the same short password for email and social media. One site is hacked, and the attacker then logs in to the student's email too."
  },
  {
    id: "social",
    title: "Social Media Safety",
    summary: "Protect your privacy and profile.",
    keywords: ["social", "media", "privacy","profile", "post", "friends", "location", "settings", "stranger"],
    overview: "Whatever you share on social media can be seen, copied and used by others. Good privacy settings and thinking before you post keep your personal information safer.",
    tips:
    [
      "Make your profile private and review who can see your posts.",
      "Don't post your phone number, home address or live location.",
      "Think before accepting friend requests from people you don't know.",
      "Be careful with quizzes and links that ask for personal details."
    ],
    example: "A fictional student posts a photo of a new student ID card. Someone copies the details and uses them to pretend to be that student."
  },
  {
    id: "opportunities",
    title: "Safe Online Opportunities",
    summary: "Tell real internships from traps.",
    keywords: ["internship", "job", "opportunity", "scholarship", "offer", "fee", "interview", "remote"],
    overview: "Real internships, jobs and scholarships do exist online, but so do fake ones made to take your money or documents. Knowing how real opportunities usually work helps you tell them apart.",
    tips:
    [
      "Real employers do not ask you to pay a fee to get hired.",
      "Check that the company has a real website and contact details.",
      "Be cautious if you get an offer without applying or having an interview.",
      "Share documents like your ID only after you have confirmed the opportunity is real."
    ],
    example: "A fictional company offers a high-paying remote job with no interview, then asks for a registration fee before you can start."
  }
];
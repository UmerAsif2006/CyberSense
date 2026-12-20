// ============================================================================
// data.js  -  Person C's Data Section (Learning Zone & Topic Detail)
// ============================================================================
// NOTE FOR TEAM:
// When merging with the main team folder (lab/data.js):
//   - Keep Person B's QUESTIONS and MESSAGES arrays at the top of data.js.
//   - Paste QUIZ_TOPICS, QUIZ_QUESTIONS, and QUICK_TF_QUESTIONS below them.
//   - For TOPICS below, Person A owns the real category/topic data. Once
//     Person A adds her real TOPICS array, remove this sample TOPICS array
//     (just keep the same property names or adjust topicdetail.js).
// ============================================================================


// ----------------------------------------------------------------------------
// 1. QUIZ TOPICS (Used by learningzone.js to build the top tab buttons)
// ----------------------------------------------------------------------------
const QUIZ_TOPICS = [
  { id: "phishing",  title: "Phishing Basics" },
  { id: "password",  title: "Password Power" },
  { id: "scams",     title: "Scam Spotter" },
  { id: "social",    title: "Social Media" },
  { id: "truefalse", title: "True / False" }
];


// ----------------------------------------------------------------------------
// 2. QUIZ QUESTIONS (5 simple questions for each of the 5 quiz topics)
//    - correctAnswer: the index of the right option (0 = A, 1 = B, 2 = C, 3 = D)
//                     For True/False: 0 = "True", 1 = "False"
//    - explanation:   shown right away as instant feedback after answering
// ----------------------------------------------------------------------------
const QUIZ_QUESTIONS = {
  phishing: [
    {
      question: "A message says your student account will be locked in 1 hour unless you tap a link. What is the safest move?",
      options: [
        "Tap the link quickly before the account locks",
        "Open the official university website yourself and check your account",
        "Reply with your password so they can verify you",
        "Forward it to all your friends as a warning"
      ],
      correctAnswer: 1,
      explanation: "Scammers use urgency to rush you. Always go to the official site yourself instead of using the link."
    },
    {
      question: "What is phishing?",
      options: [
        "A programming language",
        "An attempt to trick you into sharing personal information",
        "A type of computer screen",
        "A safe way to update apps"
      ],
      correctAnswer: 1,
      explanation: "Phishing uses fake emails, texts, or websites to steal passwords, codes, or bank details."
    },
    {
      question: "Which of these is a clear sign of a phishing email?",
      options: [
        "A normal class schedule from your teacher",
        "An unexpected message asking for your password or OTP code",
        "A reminder you set in your own calendar",
        "An offline document saved on your laptop"
      ],
      correctAnswer: 1,
      explanation: "Real schools, banks, and companies never ask for your password or one-time code by email or text."
    },
    {
      question: "What should you do if you receive a link that looks slightly misspelled (like g00gle.com)?",
      options: [
        "Click it to see where it goes",
        "Share it in your class group",
        "Do not click it — delete or report it",
        "Type in your email to test it"
      ],
      correctAnswer: 2,
      explanation: "Scammers swap letters and numbers in web addresses to copy real websites."
    },
    {
      question: "Who should you tell if you accidentally click a suspicious link at university?",
      options: [
        "Nobody, hope nothing happens",
        "The sender of the message",
        "Your university IT desk right away",
        "A stranger online offering to fix it"
      ],
      correctAnswer: 2,
      explanation: "Reporting quickly lets IT help protect your account and warn other students."
    }
  ],

  password: [
    {
      question: "Which of these is the strongest password?",
      options: [
        "12345678",
        "myname2005",
        "Blue!Tiger_Cloud#92",
        "password1"
      ],
      correctAnswer: 2,
      explanation: "Strong passwords are long and mix uppercase, lowercase, numbers, and symbols."
    },
    {
      question: "Why should you use a different password for each important account?",
      options: [
        "So websites load faster",
        "If one website leaks your password, your other accounts stay safe",
        "Because phones do not allow matching passwords",
        "It makes logging in harder for you"
      ],
      correctAnswer: 1,
      explanation: "If you reuse one password everywhere, a single leak puts all of your accounts at risk."
    },
    {
      question: "What is two-factor authentication (2FA)?",
      options: [
        "Writing your password twice",
        "An extra safety step, like a code sent to your phone, after your password",
        "Sharing your account with a friend",
        "Using two different browsers"
      ],
      correctAnswer: 1,
      explanation: "Even if someone steals your password, 2FA stops them from logging in without your second code."
    },
    {
      question: "What is the safest place to keep track of many different passwords?",
      options: [
        "On a sticky note stuck to your monitor",
        "In a public notes app",
        "In a trusted password manager",
        "In a message sent to yourself on social media"
      ],
      correctAnswer: 2,
      explanation: "A password manager locks all your passwords behind one strong master password."
    },
    {
      question: "Who is it safe to share your email password with?",
      options: [
        "Your best friend",
        "Someone claiming to be tech support on chat",
        "A website offering free game coins",
        "No one — keep your password private"
      ],
      correctAnswer: 3,
      explanation: "Your password is personal. Even real support teams will never ask you to tell them your password."
    }
  ],

  scams: [
    {
      question: "You get a message saying: 'Congratulations! You won a free laptop, claim in 10 minutes.' What is this?",
      options: [
        "A lucky surprise",
        "A classic online scam using urgency and a fake prize",
        "A normal store receipt",
        "A university scholarship"
      ],
      correctAnswer: 1,
      explanation: "You cannot win a contest you never entered, and real prizes never force a 10-minute panic."
    },
    {
      question: "A remote job offers $500/week with no interview, but asks for a 'small registration fee.' What should you do?",
      options: [
        "Pay quickly before someone else takes the job",
        "Send your ID card first",
        "Refuse and block the sender — real jobs do not charge fees to apply",
        "Tell your friends to pay together"
      ],
      correctAnswer: 2,
      explanation: "Scammers often target students with fake easy-money internships that ask for upfront payment."
    },
    {
      question: "Why do scammers ask you to pay using gift cards or wire transfers?",
      options: [
        "They are the safest way to shop",
        "Those payments are very hard to trace or get back",
        "Banks recommend gift cards for bills",
        "They give you a discount"
      ],
      correctAnswer: 1,
      explanation: "Once money is sent by gift card or wire transfer, it is almost impossible to recover."
    },
    {
      question: "What should you do before trusting an unfamiliar online store or offer?",
      options: [
        "Send a small test payment",
        "Search the name online along with the word 'scam' or 'reviews'",
        "Click every pop-up on the site",
        "Ignore your doubts"
      ],
      correctAnswer: 1,
      explanation: "A quick search often reveals complaints from other people if an offer is fake."
    },
    {
      question: "Which greeting is more common in scam messages?",
      options: [
        "Your full name from your official teacher",
        "Vague greetings like 'Dear User' with spelling mistakes",
        "A message inside your official university portal",
        "A handwritten note at the library desk"
      ],
      correctAnswer: 1,
      explanation: "Scammers send the same fake message to thousands of people, so they rarely know your real name."
    }
  ],

  social: [
    {
      question: "Why should you keep your social media profile settings private?",
      options: [
        "To make your phone battery last longer",
        "So only people you trust can see your personal info and photos",
        "To get more random followers",
        "Because public accounts cannot post photos"
      ],
      correctAnswer: 1,
      explanation: "Privacy settings stop strangers and scammers from collecting personal details about you."
    },
    {
      question: "Which detail is risky to post publicly while you are away on vacation?",
      options: [
        "A picture of the sky",
        "Your favorite book title",
        "Your home address and exact travel dates",
        "A drawing you made"
      ],
      correctAnswer: 2,
      explanation: "Posting live locations or travel dates tells strangers where you are and that your home is empty."
    },
    {
      question: "What should you do if a stranger sends you a friend request with no mutual friends?",
      options: [
        "Accept everyone right away",
        "Ignore or decline the request if you do not know them",
        "Send them your phone number to ask who they are",
        "Share your school schedule"
      ],
      correctAnswer: 1,
      explanation: "Fake accounts often add students to run scams or collect personal information."
    },
    {
      question: "A friend's account suddenly sends a weird message asking for urgent money. What should you do first?",
      options: [
        "Send the money immediately",
        "Check with your friend through a different method, like calling them",
        "Reply with your bank card number",
        "Click the payment link they sent"
      ],
      correctAnswer: 1,
      explanation: "Their account may be hacked. Always confirm through a real phone call or in person first."
    },
    {
      question: "Before sharing a dramatic news post or giveaway on social media, what is a good habit?",
      options: [
        "Share it fast before it disappears",
        "Pause and check if it comes from a real, trusted source",
        "Tag 20 friends in the comments",
        "Believe it because it has many likes"
      ],
      correctAnswer: 1,
      explanation: "Many fake posts spread quickly because people share them without checking first."
    }
  ],

  truefalse: [
    {
      question: "It is safe to share your one-time password (OTP) code if someone says they work for your bank.",
      options: ["True", "False"],
      correctAnswer: 1,
      explanation: "Real banks and apps never ask for your OTP code over phone, text, or chat."
    },
    {
      question: "Updating your phone and laptop software helps fix security weaknesses.",
      options: ["True", "False"],
      correctAnswer: 0,
      explanation: "Software updates often include security patches that block new attacks."
    },
    {
      question: "Public Wi-Fi at a cafe is the safest place to log in to online banking without extra protection.",
      options: ["True", "False"],
      correctAnswer: 1,
      explanation: "Public Wi-Fi networks are less secure. Avoid sensitive logins or use mobile data instead."
    },
    {
      question: "If a website address starts with https:// and shows a padlock, it guarantees the site is 100% honest and never a scam.",
      options: ["True", "False"],
      correctAnswer: 1,
      explanation: "HTTPS encrypts your connection, but even fake scam sites can use it. Always check the spelling of the domain name."
    },
    {
      question: "Checking who sent an email before clicking its attachment is a smart cybersecurity habit.",
      options: ["True", "False"],
      correctAnswer: 0,
      explanation: "Unexpected attachments can carry harmful files, so always verify the sender first."
    }
  ]
};


// ----------------------------------------------------------------------------
// 3. QUICK TRUE / FALSE CARD (Shown on the right sidebar of Learning Zone)
// ----------------------------------------------------------------------------
const QUICK_TF_QUESTIONS = [
  {
    statement: "It is fine to reuse one strong password on every website.",
    answer: false,
    explanation: "Right! If one site leaks it, every account is at risk."
  },
  {
    statement: "Turning on two-factor authentication makes your account much safer.",
    answer: true,
    explanation: "Yes! Even with your password, a stranger still needs your second code."
  },
  {
    statement: "You should always click urgent links right away so your account is not deleted.",
    answer: false,
    explanation: "Scammers use urgency to rush you. Visit the official website yourself instead."
  }
];


// ----------------------------------------------------------------------------
// 4. SAMPLE TOPICS DATA (Temporary placeholder for Module 6 - Topic Detail)
//    Agreed team category IDs: phishing, scams, passwords, social, opportunities
//    Replace this array with Person A's final TOPICS array when merging!
// ----------------------------------------------------------------------------
const TOPICS = [
  {
    id: "phishing",
    number: 1,
    quizId: "phishing",
    title: "Phishing & Suspicious Links",
    shortDesc: "Spot fake emails, texts, and risky links before you click.",
    overview:
      "Phishing is when scammers pretend to be someone you trust — like your university, bank, or delivery service — to trick you into clicking a bad link or sharing your password.",
    tips: [
      "Always check the sender's real email address, not just the display name.",
      "Hover over links (on a computer) before clicking to inspect the real website address.",
      "Watch for urgent deadlines like 'Act in 10 minutes or lose your account!'",
      "Never type your password after clicking a link in an unexpected message.",
      "Open the official website or app yourself in a new browser tab.",
      "Report suspicious emails to your university IT desk."
    ],
    warningSigns: [
      "Misspelled domain names (for example: uni-login-verify.net)",
      "Generic greetings like 'Dear Customer' instead of your name",
      "Unexpected attachments or requests for OTP codes",
      "Threats that your account will be locked immediately"
    ],
    example:
      "\"Congratulations! You won a free laptop. Verify your university login within 10 minutes to claim it.\" — A real university never asks for your password through a prize message."
  },
  {
    id: "scams",
    number: 2,
    quizId: "scams",
    title: "Online Scams",
    shortDesc: "Recognize common tricks, fake prizes, and payment traps.",
    overview:
      "Online scams try to steal your money or personal details using believable stories — such as fake giveaways, fake shopping discounts, or emergency messages.",
    tips: [
      "If an offer sounds too good to be true, it probably is.",
      "Never pay for a 'prize' or 'free giveaway' shipping fee to an unknown sender.",
      "Avoid paying strangers with gift cards, crypto, or wire transfers.",
      "Search the company or offer name with the word 'scam' before sending money.",
      "Pause and ask a trusted friend, parent, or teacher before acting quickly."
    ],
    warningSigns: [
      "Big prizes for contests you never entered",
      "Pressure to pay right now before an offer expires",
      "Requests for gift cards or unusual payment methods",
      "Poor grammar or copy-pasted text"
    ],
    example:
      "A text says you received a refund by mistake and must buy a gift card to return the extra money. Real companies never ask for refunds in gift cards."
  },
  {
    id: "passwords",
    number: 3,
    quizId: "password",
    title: "Password Safety",
    shortDesc: "Build strong, unique passwords and keep your accounts private.",
    overview:
      "Your password is like the key to your digital home. Weak or reused passwords make it easy for attackers to break into your email, social media, and university accounts.",
    tips: [
      "Use at least 12 characters with uppercase, lowercase, numbers, and symbols.",
      "Never use your name, birthday, phone number, or '123456'.",
      "Use a different password for every important account.",
      "Turn on two-factor authentication (2FA) wherever it is available.",
      "Use a trusted password manager instead of writing passwords on sticky notes.",
      "Never share your password or login codes with anyone."
    ],
    warningSigns: [
      "Using the exact same password on every website",
      "Saving passwords in a public or unencrypted note",
      "Logging in to private accounts on public cafe Wi-Fi without care",
      "Leaving your account signed in on shared lab computers"
    ],
    example:
      "Instead of 'ali2005', a passphrase like 'Blue!River_Piano#84' is much longer, harder to guess, and easier to remember."
  },
  {
    id: "social",
    number: 4,
    quizId: "social",
    title: "Social Media Safety",
    shortDesc: "Protect your privacy, profile, and friend list online.",
    overview:
      "Everything you post online can be copied, saved, or seen by more people than you expect. Good privacy habits help protect your identity and safety.",
    tips: [
      "Review your privacy settings and keep personal profiles set to Friends Only.",
      "Think before you post — avoid sharing your address, phone number, or student ID.",
      "Do not share live travel dates when your home is empty.",
      "Ignore friend requests from strangers with no mutual friends.",
      "If a friend asks for urgent money on chat, call them directly to verify.",
      "Log out of social media when using shared or library computers."
    ],
    warningSigns: [
      "Unknown accounts asking for personal photos or private info",
      "Quiz games that ask for your mother's name, pet name, or first school",
      "Duplicate accounts pretending to be one of your friends",
      "Shocking news posts with no trustworthy source"
    ],
    example:
      "A profile copying your friend's photo messages you asking for an emergency transfer. Calling your real friend confirms their account was impersonated."
  },
  {
    id: "opportunities",
    number: 5,
    quizId: "scams",
    title: "Safe Online Opportunities",
    shortDesc: "Tell real internships, scholarships, and jobs from traps.",
    overview:
      "Students looking for internships, remote jobs, or scholarships are common targets for scammers. Checking a few basic details keeps your time and money safe.",
    tips: [
      "Apply through your university career office or official company websites.",
      "Remember: real employers never charge a registration or training fee.",
      "Do not share bank details or government ID scans before a verified offer.",
      "Research the company website, email domain, and real reviews.",
      "Be careful of interviews done only by text message with instant hiring."
    ],
    warningSigns: [
      "High pay promised for almost no work or experience",
      "Requests to pay a fee to 'unlock' your internship or certificate",
      "Recruiters using free personal emails for big companies",
      "No real interview or pressure to start the same day"
    ],
    example:
      "\"Earn $500/week from home. Send a small registration fee to start today.\" — Always verify job offers with your career office before replying."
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
    keywords: ["social", "media", "privacy", "profile", "post", "friends", "location", "settings", "stranger"],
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


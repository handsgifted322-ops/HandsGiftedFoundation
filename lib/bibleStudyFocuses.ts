// Main focus pathways for the public Bible & Faith studies.
export type StudyFocus = [id: string, title: string, references: string[], principle: string, question: string, application: string];
const focuses: Record<string, StudyFocus[]> = {
  "biblical-foundation": [
    [
      "faith-trust",
      "Faith and trust in the Most High",
      [
        "Proverbs 3:5–6",
        "Hebrews 11:1–6",
        "Ecclesiasticus 2:6–10"
      ],
      "Study how trust is expressed through patience and action rather than certainty about every outcome.",
      "What does trusting the Most High look like when circumstances are uncertain?",
      "Choose a decision you are facing; write down one wise action and one prayer."
    ],
    [
      "commandments",
      "Commandments and obedience",
      [
        "Deuteronomy 6:4–9",
        "Ecclesiastes 12:13",
        "John 14:15"
      ],
      "Explore the relationship between loving the Most High, learning the commandments and practicing obedience.",
      "How does Deuteronomy describe teaching the commandments in daily life?",
      "Read one passage with your family and choose an applicable action."
    ],
    [
      "repentance",
      "Repentance and renewal",
      [
        "Psalm 51:10–12",
        "Isaiah 55:6–7",
        "Acts 3:19"
      ],
      "Study repentance as turning away from wrongdoing and pursuing a changed course.",
      "What does a change of heart look like beyond an apology?",
      "Identify one behavior to correct and a realistic step toward change."
    ],
    [
      "prayer",
      "Prayer and thanksgiving",
      [
        "Matthew 6:5–13",
        "Philippians 4:6–7",
        "Psalm 100"
      ],
      "Compare instructions about prayer, gratitude and humility.",
      "What does the Lord’s Prayer teach about priorities?",
      "Set aside a few minutes to pray, give thanks and reflect."
    ],
    [
      "sabbath",
      "Sabbath and rest",
      [
        "Genesis 2:1–3",
        "Exodus 20:8–11",
        "Exodus 16:22–30"
      ],
      "Read the Sabbath passages in context and consider preparation, rest and remembrance.",
      "What preparation and rest are described in Exodus 16?",
      "Plan household duties ahead of the Sabbath according to your family's observance."
    ],
    [
      "applying-scripture",
      "Hearing and doing the word",
      [
        "2 Timothy 3:16–17",
        "James 1:22–25",
        "Matthew 7:24–27"
      ],
      "Study the difference between knowing instruction and practicing it.",
      "What difference does Jesus describe between hearing and doing?",
      "Choose one principle from your reading and put it into practice this week."
    ]
  ],
  "women-in-scripture": [
    [
      "proverbs-31",
      "Proverbs 31 and virtuous character",
      [
        "Proverbs 31:10–31",
        "Proverbs 11:16",
        "Proverbs 19:14"
      ],
      "Examine wisdom, kindness, work, stewardship and care in the description of a virtuous woman.",
      "Which qualities in Proverbs 31 are about character rather than outward appearance?",
      "Choose one quality to cultivate and name a specific action."
    ],
    [
      "modesty",
      "Modesty and dignity",
      [
        "1 Timothy 2:9–10",
        "1 Peter 3:3–4",
        "Proverbs 31:25"
      ],
      "Study modest apparel and inward character with attention to the context of each passage.",
      "How do these readings connect outward choices with inward character?",
      "Reflect on a clothing choice that expresses your convictions and dignity."
    ],
    [
      "women-faith",
      "Women of faith and courage",
      [
        "Ruth 1:16–18",
        "Esther 4:13–16",
        "Judges 4:4–9"
      ],
      "Compare the choices of Ruth, Esther and Deborah in their distinct circumstances.",
      "What forms of courage and loyalty do their stories illustrate?",
      "Read one complete story and record a lesson in your notebook."
    ],
    [
      "marriage-character",
      "Marriage, wisdom and respect",
      [
        "Ephesians 5:21–33",
        "Colossians 3:18–19",
        "Ecclesiasticus 26:1–4"
      ],
      "Consider responsibilities, love and respect in marriage. No teaching should be used to justify harm or coercion.",
      "How can love and respect be expressed in everyday interactions?",
      "Discuss one mutually agreed way to improve communication or household support."
    ],
    [
      "motherhood-mentorship",
      "Motherhood and mentoring",
      [
        "Titus 2:3–5",
        "Proverbs 31:26–28",
        "2 Timothy 1:5"
      ],
      "Explore how women can teach, encourage and model wisdom across generations.",
      "What is one constructive lesson older women can pass on?",
      "Share an age-appropriate skill or scripture lesson with a willing learner."
    ],
    [
      "restoration",
      "Restoration, perseverance and hope",
      [
        "Psalm 34:18",
        "Isaiah 40:29–31",
        "Ecclesiasticus 2:1–6"
      ],
      "Study perseverance in adversity and the value of seeking support during difficult seasons.",
      "What does patience mean when circumstances are difficult?",
      "Identify one healthy support and one manageable step toward stability."
    ]
  ],
  "family-home": [
    [
      "marriage-unity",
      "Marriage, unity and loving conduct",
      [
        "Genesis 2:18–24",
        "Ephesians 5:21–33",
        "Colossians 3:12–15, 18–19"
      ],
      "Explore companionship, mutual responsibilities and a peaceful household.",
      "What does loving conduct require of each family member?",
      "Agree on one respectful household communication practice."
    ],
    [
      "parenting",
      "Parenting and teaching children",
      [
        "Deuteronomy 6:4–9",
        "Proverbs 22:6",
        "Ephesians 6:1–4"
      ],
      "Study consistent instruction alongside patience and nurturing guidance.",
      "How can instruction be part of ordinary daily activities?",
      "Choose an age-appropriate routine for teaching and encouragement."
    ],
    [
      "household-order",
      "Household order and routines",
      [
        "Proverbs 24:3–4",
        "Proverbs 31:27",
        "1 Corinthians 14:40"
      ],
      "Explore wisdom and planning; read the Corinthians passage in its worship context before applying the broader principle.",
      "What household responsibility would benefit from better organization?",
      "Create a simple repeating checklist with realistic tasks."
    ],
    [
      "stewardship",
      "Household stewardship and provision",
      [
        "Proverbs 21:5",
        "Proverbs 27:23–27",
        "Luke 14:28–30"
      ],
      "Study thoughtful planning and care for household resources without equating wealth with righteousness.",
      "What does careful planning help a household avoid?",
      "Review a meal plan, supplies list or another practical household need."
    ],
    [
      "family-sabbath",
      "Family Sabbath preparation",
      [
        "Exodus 16:22–30",
        "Exodus 20:8–11",
        "Nehemiah 13:15–22"
      ],
      "Read the passages on preparation and keeping the Sabbath; discuss your household's observance.",
      "What practical preparations help make room for rest?",
      "Make a preparation checklist before the Sabbath begins."
    ],
    [
      "family-peace",
      "Family peace and conflict resolution",
      [
        "Proverbs 15:1",
        "Ephesians 4:29–32",
        "Colossians 3:12–15"
      ],
      "Consider patient speech, forgiveness, boundaries and respectful disagreement.",
      "How can we respond wisely when a disagreement begins?",
      "Practice a calm way to ask for a pause or seek safe support."
    ]
  ],
  "work-skills": [
    [
      "diligence",
      "Diligence and work ethic",
      [
        "Proverbs 14:23",
        "Proverbs 22:29",
        "Colossians 3:23–24"
      ],
      "Study diligent effort and the value of learning through practice.",
      "How does purposeful effort differ from simply talking about goals?",
      "Choose one manageable task and complete it with care."
    ],
    [
      "sewing",
      "Sewing, clothing and mending",
      [
        "Proverbs 31:13, 19–22",
        "Exodus 35:25–26",
        "Acts 9:36–39"
      ],
      "Explore biblical examples of spinning, textile work and caring for others through useful skills.",
      "How can textile skills serve a household or community?",
      "Practice a safe basic sewing or mending technique."
    ],
    [
      "cooking",
      "Cooking and food stewardship",
      [
        "Proverbs 31:14–15",
        "John 6:12",
        "Proverbs 21:20"
      ],
      "Discuss food preparation, avoiding waste and using provisions responsibly.",
      "What does John 6:12 teach about gathering what remains?",
      "Plan one practical meal using food already available."
    ],
    [
      "gardening",
      "Gardening and growing food",
      [
        "Genesis 2:15",
        "Proverbs 28:19",
        "Ecclesiastes 3:1–2"
      ],
      "Study cultivation, patient work and the value of understanding seasons.",
      "How does gardening demonstrate patience and consistent care?",
      "Choose a suitable plant and research its basic growing conditions."
    ],
    [
      "crafts",
      "Creativity, gifts and craftsmanship",
      [
        "Exodus 31:1–6",
        "Exodus 35:30–35",
        "Ecclesiasticus 38:27–34"
      ],
      "Explore the dignity of skilled work and the purposeful development of gifts.",
      "What qualities were associated with craftsmanship in Exodus?",
      "Pick a creative skill to practice, record your progress and share what you learned."
    ],
    [
      "service",
      "Service and responsible use of resources",
      [
        "1 Peter 4:10",
        "Proverbs 11:25",
        "Galatians 6:9–10"
      ],
      "Study how abilities and resources can be used for the good of others with realistic boundaries.",
      "How can a skill become a form of service?",
      "Offer a small, mutually agreed task that uses a skill you have."
    ]
  ],
  "character-wisdom": [
    [
      "patience",
      "Patience and endurance",
      [
        "Ecclesiasticus 2:1–6",
        "James 1:2–4",
        "Romans 12:12"
      ],
      "Consider the difference between patience, passivity and constructive perseverance.",
      "How does James describe the development of patience?",
      "Name one situation in which a slower, thoughtful response may help."
    ],
    [
      "anger",
      "Anger and self-control",
      [
        "Ephesians 4:26–27",
        "Proverbs 16:32",
        "James 1:19–20"
      ],
      "Study managing anger without causing harm to yourself or others.",
      "What is the difference between experiencing anger and acting harmfully?",
      "Practice an agreed pause, breathing or leaving an unsafe situation."
    ],
    [
      "speech",
      "Wise speech and listening",
      [
        "Proverbs 15:1",
        "Proverbs 18:13",
        "Proverbs 31:26"
      ],
      "Explore timing, gentleness, listening and thoughtful words.",
      "How can listening first change the outcome of a conversation?",
      "Before responding to someone today, summarize what you heard."
    ],
    [
      "forgiveness",
      "Forgiveness and reconciliation",
      [
        "Matthew 18:15–17, 21–22",
        "Colossians 3:13",
        "Ephesians 4:32"
      ],
      "Study forgiveness and reconciliation while recognizing that repair requires accountability and safety.",
      "How do forgiveness and restored trust differ?",
      "Consider a safe step toward resolution or a boundary that protects well-being."
    ],
    [
      "integrity",
      "Integrity and accountability",
      [
        "Proverbs 11:3",
        "Luke 16:10",
        "Ephesians 4:25"
      ],
      "Explore honesty, reliability, and taking responsibility for actions.",
      "What does being faithful in small things look like?",
      "Keep one small promise or correct an honest mistake."
    ],
    [
      "wisdom",
      "Seeking wisdom and discernment",
      [
        "Proverbs 2:1–6",
        "James 1:5",
        "Ecclesiasticus 6:32–37"
      ],
      "Study the value of seeking guidance, listening and weighing information carefully.",
      "What habits help a person grow in understanding?",
      "Write a question you have, examine relevant scripture and seek trustworthy counsel."
    ]
  ],
  "scripture-resources": [
    [
      "context",
      "Reading scripture in context",
      [
        "Acts 17:11",
        "2 Timothy 3:16–17",
        "Luke 24:25–27"
      ],
      "Read the surrounding verses and identify who is speaking, to whom and why.",
      "What changes when you read a verse within its full passage?",
      "Read a chapter and summarize its context before highlighting a verse."
    ],
    [
      "precepts",
      "Connecting scripture and precepts",
      [
        "Isaiah 28:9–13",
        "Luke 24:27",
        "Acts 17:11"
      ],
      "Compare related passages carefully. Isaiah 28's surrounding rebuke should be considered rather than treated as a standalone study formula.",
      "How can a supporting passage clarify or qualify your first reading?",
      "Choose two related passages and record their similarities and differences."
    ],
    [
      "apocrypha",
      "Studying the Apocrypha",
      [
        "Ecclesiasticus 2:1–6",
        "Ecclesiasticus 6:32–37",
        "Ecclesiasticus 38:27–34"
      ],
      "Use a KJV edition containing the Apocrypha, note the book and chapter, and compare themes with other passages.",
      "What principle appears in your selected Apocrypha reading?",
      "Read one complete passage and record its context and practical lesson."
    ],
    [
      "memorization",
      "Scripture memorization and reflection",
      [
        "Psalm 119:11",
        "Psalm 1:2",
        "Deuteronomy 6:6–9"
      ],
      "Study remembering scripture and reflecting on its meaning rather than memorizing words alone.",
      "How can understanding a verse help you remember it?",
      "Choose one short passage, learn it carefully and review its context."
    ],
    [
      "study-notebook",
      "Study notebook and reference organization",
      [
        "Proverbs 4:7",
        "2 Timothy 2:15",
        "Proverbs 2:1–5"
      ],
      "Organize passages, questions, references, observations and possible applications in a notebook.",
      "How can organized notes help you avoid confusing scripture with interpretation?",
      "Use headings for passage, context, precepts, principle, question and application."
    ],
    [
      "study-plans",
      "Personal and family study plans",
      [
        "Deuteronomy 6:7",
        "Psalm 119:15–16",
        "Acts 17:11"
      ],
      "Build a realistic, repeatable schedule of reading, discussion and review.",
      "What study rhythm would be manageable for your household?",
      "Choose a short reading for each of the next seven days and review at week's end."
    ]
  ]
};
export function getStudyFocuses(slug:string): StudyFocus[] { return focuses[slug] ?? []; }
export function studyFocusId(id:string): string { return "focus-"+id; }

// Public study resources; no personal information or server-side storage.
export type StudyQuizQuestion = [question: string, choices: string[], correct: number, explanation: string];
export type StudyArea = {
 slug: string; title: string; summary: string; action: string; goal: string;
 readings: [reference: string, excerpt: string, note: string][];
 apocrypha: [reference: string, note: string];
 precepts: string[]; principle: string; application: string[]; questions: string[];
 quiz: StudyQuizQuestion[];
};
export const studyAreas: StudyArea[] = [
  {
    "slug": "biblical-foundation",
    "title": "Biblical Foundation",
    "summary": "Explore scripture and biblical principles that can inform everyday life.",
    "action": "Study the foundation",
    "goal": "Learn to read scripture in context, understand its instruction, and put sound principles into practice.",
    "readings": [
      [
        "2 Timothy 3:16",
        "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
        "Scripture teaches, corrects and instructs; approach it with a willingness to learn."
      ],
      [
        "Psalm 119:105",
        "Thy word is a lamp unto my feet, and a light unto my path.",
        "The word provides guidance for the choices before us."
      ],
      [
        "James 1:22",
        "But be ye doers of the word, and not hearers only, deceiving your own selves.",
        "Hearing and reading should be followed by responsible action."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 2:1–6",
      "Read the full passage about patience and preparation when serving the Lord. Verse 2 says, “Set thy heart aright, and constantly endure, and make not haste in time of trouble.”"
    ],
    "precepts": [
      "Deuteronomy 6:4–9",
      "Psalm 1:1–3",
      "Matthew 7:24–27"
    ],
    "principle": "Read the whole passage first. Compare related scripture, consider the audience and circumstances, and let what you learn guide your conduct.",
    "application": [
      "Choose a passage to read together this week.",
      "Write one principle in your own words and discuss how it applies today.",
      "Choose one action to review at the end of the week."
    ],
    "questions": [
      "What does 2 Timothy 3:16 say scripture is profitable for?",
      "How does Psalm 119:105 describe the word?",
      "What is one way to become a doer of the word?"
    ],
    "quiz": [
      [
        "According to James 1:22, what should readers do?",
        [
          "Only hear the word",
          "Do the word",
          "Ignore difficult passages"
        ],
        1,
        "James 1:22 encourages doing, not merely hearing."
      ],
      [
        "Psalm 119:105 compares the word to what?",
        [
          "A lamp and light",
          "A crown",
          "A field"
        ],
        0,
        "The verse describes guidance for our path."
      ],
      [
        "What is a helpful first step in study?",
        [
          "Select a verse without its context",
          "Assume every passage has the same audience",
          "Read the passage in context"
        ],
        2,
        "Context helps us understand what the passage actually teaches."
      ]
    ]
  },
  {
    "slug": "women-in-scripture",
    "title": "Women in Scripture",
    "summary": "Study biblical examples involving women, wisdom, character, service, and faith.",
    "action": "Study women in scripture",
    "goal": "Explore examples of faithful women and the everyday practice of wisdom, kindness and diligence.",
    "readings": [
      [
        "Proverbs 31:26",
        "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
        "Wisdom and kindness shape the words we speak."
      ],
      [
        "Ruth 1:16",
        "thy people shall be my people, and thy God my God:",
        "Ruth expresses loyalty to Naomi and commitment to her God. Read verses 6–18 for the situation."
      ],
      [
        "Titus 2:3–5",
        "",
        "Read the full passage on good conduct and teaching what is good. Consider its historical and household context."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 26:1–4",
      "Read about the commendation of a virtuous wife and the blessings of a harmonious household. Discuss character and mutual respect without treating the passage as permission for mistreatment."
    ],
    "precepts": [
      "Proverbs 31:10–31",
      "Ruth 2:8–12",
      "Acts 18:24–26"
    ],
    "principle": "Biblical examples of women invite thoughtful study of wisdom, courage, faithful service and character. No one should be pressured to tolerate abuse.",
    "application": [
      "Practice speaking with wisdom and kindness during a difficult conversation.",
      "Select one useful skill to learn or share with someone.",
      "Read Ruth’s story and identify one act of loyalty and one act of support."
    ],
    "questions": [
      "What two qualities appear together in Proverbs 31:26?",
      "What decision does Ruth make in Ruth 1?",
      "How can women encourage and teach one another in daily life?"
    ],
    "quiz": [
      [
        "What does Proverbs 31:26 emphasize?",
        [
          "Wisdom and kindness",
          "Wealth alone",
          "Perfect appearance"
        ],
        0,
        "The verse focuses on wisdom and kindness in speech."
      ],
      [
        "To whom does Ruth express loyalty in Ruth 1?",
        [
          "Esther",
          "Naomi",
          "Deborah"
        ],
        1,
        "Ruth speaks to Naomi."
      ],
      [
        "What is a concrete application of the study?",
        [
          "Avoid learning from others",
          "Judge someone by appearance",
          "Practice kind, wise speech"
        ],
        2,
        "Kind and wise speech translates the principle into practice."
      ]
    ]
  },
  {
    "slug": "family-home",
    "title": "Family & Home",
    "summary": "Explore scripture connected with family life, household responsibility, and stewardship.",
    "action": "Study family & home",
    "goal": "Study how a household can practice love, teaching, responsibility and orderly routines.",
    "readings": [
      [
        "Deuteronomy 6:7",
        "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
        "Teaching is woven into ordinary family life."
      ],
      [
        "Ephesians 6:4",
        "And, ye fathers, provoke not your children to wrath: but bring them up in the nurture and admonition of the Lord.",
        "Caregivers are called to nurture and guide rather than provoke children."
      ],
      [
        "1 Corinthians 14:40",
        "Let all things be done decently and in order.",
        "The verse addresses order in worship; consider the broader value of thoughtful organization without imposing its context on every household decision."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 7:23–28",
      "Read the counsel related to children, family responsibilities and care for parents in its historical context. Discuss age-appropriate guidance and respectful care."
    ],
    "precepts": [
      "Psalm 127:3–5",
      "Proverbs 22:6",
      "Colossians 3:12–15, 20–21"
    ],
    "principle": "Household order should support learning, patience, mutual respect and care. Good routines help family members participate without fear or excessive burden.",
    "application": [
      "Set aside ten minutes for a family reading and discussion.",
      "Choose an age-appropriate responsibility for each willing household member.",
      "Review which routine makes the day easier and adjust it together."
    ],
    "questions": [
      "When does Deuteronomy 6:7 describe teaching children?",
      "What does Ephesians 6:4 caution against?",
      "How can a routine support both responsibility and kindness?"
    ],
    "quiz": [
      [
        "Deuteronomy 6:7 connects teaching with which setting?",
        [
          "Only formal school",
          "Everyday family life",
          "Only special occasions"
        ],
        1,
        "The passage describes teaching throughout ordinary daily life."
      ],
      [
        "Ephesians 6:4 encourages caregivers to do what?",
        [
          "Nurture and guide children",
          "Provoke children to wrath",
          "Avoid teaching altogether"
        ],
        0,
        "The verse calls for nurture and admonition."
      ],
      [
        "What does a helpful household routine support?",
        [
          "Fear",
          "Unreasonable burdens",
          "Order and care"
        ],
        2,
        "Order should serve the well-being of family members."
      ]
    ]
  },
  {
    "slug": "work-skills",
    "title": "Work & Skills",
    "summary": "Connect diligence, useful work, learning, and skills of the hands with biblical principles.",
    "action": "Study work & skills",
    "goal": "Explore diligent work, skill-building and responsible stewardship of time and resources.",
    "readings": [
      [
        "Colossians 3:23",
        "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;",
        "The passage encourages sincere effort; read its original household context."
      ],
      [
        "Proverbs 14:23",
        "In all labour there is profit: but the talk of the lips tendeth only to penury.",
        "Action and diligent practice matter more than empty talk."
      ],
      [
        "Proverbs 31:13",
        "She seeketh wool, and flax, and worketh willingly with her hands.",
        "This example connects practical creativity with willing work."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 38:27–34",
      "Read the description of craftspeople and workers. Discuss how their skilled labor supports the community."
    ],
    "precepts": [
      "Exodus 31:1–6",
      "Proverbs 22:29",
      "Ecclesiastes 9:10"
    ],
    "principle": "Skills grow through patient practice, useful work and responsible stewardship; dignity is not measured solely by earnings or productivity.",
    "application": [
      "Choose a skill such as sewing, cooking, gardening or mending.",
      "Gather safe supplies and practice one beginner task.",
      "Record what worked and one thing to improve next time."
    ],
    "questions": [
      "What does Colossians 3:23 say about the way we work?",
      "How does Proverbs 14:23 contrast labor and talk?",
      "What everyday skill could you practice to benefit your household?"
    ],
    "quiz": [
      [
        "Proverbs 31:13 describes what materials?",
        [
          "Wool and flax",
          "Gold and silver",
          "Stone and iron"
        ],
        0,
        "The verse describes seeking wool and flax."
      ],
      [
        "Proverbs 14:23 contrasts labor with what?",
        [
          "Rest",
          "The talk of the lips",
          "Learning"
        ],
        1,
        "The proverb contrasts productive labor and empty talk."
      ],
      [
        "Which action helps a skill develop?",
        [
          "Purchasing supplies without practicing",
          "Expecting perfection immediately",
          "Patient, repeated practice"
        ],
        2,
        "Practice builds experience over time."
      ]
    ]
  },
  {
    "slug": "character-wisdom",
    "title": "Character & Wisdom",
    "summary": "Study wisdom, patience, discipline, integrity, responsibility, and growth.",
    "action": "Study character",
    "goal": "Practice thoughtful speech, patience and self-control through scripture and everyday reflection.",
    "readings": [
      [
        "Proverbs 15:1",
        "A soft answer turneth away wrath: but grievous words stir up anger.",
        "A gentle response can de-escalate some conflicts; safety and boundaries still matter."
      ],
      [
        "Proverbs 16:32",
        "He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",
        "The proverb values patience and self-control."
      ],
      [
        "James 1:19",
        "Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath:",
        "Listening carefully can help us respond thoughtfully rather than react immediately."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 2:1–6",
      "Read about patience in adversity. Verse 2 says, “Set thy heart aright, and constantly endure, and make not haste in time of trouble.”"
    ],
    "precepts": [
      "Ephesians 4:26–32",
      "Proverbs 3:5–6",
      "Colossians 3:12–15"
    ],
    "principle": "Wisdom includes listening, slowing down, managing reactions and seeking help when needed. Patience does not require accepting unsafe treatment.",
    "application": [
      "Pause and take a breath before responding to a difficult situation.",
      "Choose a calm, respectful phrase to practice.",
      "Reflect on one example of patience or growth at the end of the day."
    ],
    "questions": [
      "How does Proverbs 15:1 contrast different kinds of speech?",
      "What kind of strength does Proverbs 16:32 praise?",
      "What might being swift to hear and slow to speak look like today?"
    ],
    "quiz": [
      [
        "What does Proverbs 15:1 say can turn away wrath?",
        [
          "A harsh response",
          "A soft answer",
          "Mockery"
        ],
        1,
        "The proverb contrasts a soft answer with grievous words."
      ],
      [
        "Proverbs 16:32 values what?",
        [
          "Self-control",
          "Taking a city above all else",
          "Speed of retaliation"
        ],
        0,
        "The verse praises being slow to anger and ruling one’s spirit."
      ],
      [
        "James 1:19 says to be swift to do what?",
        [
          "Speak",
          "Become angry",
          "Hear"
        ],
        2,
        "Listening comes before a rushed response."
      ]
    ]
  },
  {
    "slug": "scripture-resources",
    "title": "Scripture Resources",
    "summary": "Use organized scripture references and study resources to continue learning.",
    "action": "Find scripture resources",
    "goal": "Learn a repeatable study method using the KJV, supporting precepts, the Apocrypha and a study notebook.",
    "readings": [
      [
        "Acts 17:11",
        "they received the word with all readiness of mind, and searched the scriptures daily, whether those things were so.",
        "The Bereans receive teaching and examine scripture for themselves."
      ],
      [
        "2 Timothy 2:15",
        "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
        "Careful study requires diligence and attention to meaning."
      ],
      [
        "Proverbs 4:7",
        "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
        "Understanding matters as much as collecting references."
      ]
    ],
    "apocrypha": [
      "Ecclesiasticus (Sirach) 6:32–37",
      "Read the counsel on listening, learning and meditating on the Lord’s commandments. Use this as a prompt for consistent study."
    ],
    "precepts": [
      "Psalm 119:9–16",
      "Luke 24:27",
      "Isaiah 28:9–13 (read the surrounding rebuke before drawing conclusions)"
    ],
    "principle": "Start with a passage, read its context, identify related references, and distinguish what the text states from your interpretation or application.",
    "application": [
      "Choose a KJV Bible with the Apocrypha if studying those readings.",
      "Create a notebook page with passage, context, precepts, principle and application.",
      "Review your notes and return to the full passage when questions arise."
    ],
    "questions": [
      "What did the Bereans do in Acts 17:11?",
      "Why does understanding matter in Proverbs 4:7?",
      "What five headings would you use in a study notebook?"
    ],
    "quiz": [
      [
        "What did the Bereans search daily?",
        [
          "The scriptures",
          "A list of opinions",
          "A household budget"
        ],
        0,
        "Acts 17:11 describes their daily search of scripture."
      ],
      [
        "A supporting precept should be examined in what way?",
        [
          "Only as a slogan",
          "In its own context",
          "Without reading it"
        ],
        1,
        "Study each passage in context before connecting it."
      ],
      [
        "What is useful to record in a study notebook?",
        [
          "Only the conclusion",
          "Only the chapter number",
          "Passage, context, related references, principle and application"
        ],
        2,
        "Those headings support a repeatable and thoughtful study."
      ]
    ]
  }
];
export function getStudyArea(slug: string) { return studyAreas.find(area => area.slug === slug); }

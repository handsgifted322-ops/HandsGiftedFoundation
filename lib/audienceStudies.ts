export type Lesson = [slug:string,title:string,summary:string,readings:string,principle:string,steps:string[],question:string,relatedHref:string,relatedLabel:string];
export type Audience = {label:string;route:string;topics:Lesson[]};
export const audiences: Record<string,Audience> = {
  "women": {
    "label": "Women",
    "route": "/women",
    "topics": [
      [
        "faith-womanhood",
        "Faith & Womanhood",
        "Build wisdom, character, stewardship, and everyday faith.",
        "Proverbs 31:10–31; Titus 2:3–5; Ecclesiasticus 26:1–4",
        "Dignity and wisdom grow through study and practice. Read the passages in context; focus on character rather than comparing yourself with someone else.",
        [
          "Read Proverbs 31:26 and identify the two qualities in her speech.",
          "Write one example of a difficult conversation where kindness and wisdom could help.",
          "Choose one action for this week and review it after seven days."
        ],
        "What is the difference between appearing virtuous and practicing wisdom?",
        "/bible-faith/women-in-scripture",
        "Continue the Women in Scripture study"
      ],
      [
        "skills-hands",
        "Skills of the Hands",
        "Practice useful skills and build competence one step at a time.",
        "Exodus 35:30–35; Proverbs 31:19",
        "Skills develop through repetition, care and patience; start with one manageable project.",
        [
          "Choose sewing, cooking, gardening, or hair care.",
          "List the tools you already have and one safe beginner task.",
          "Set 20 minutes to practice; record what you learned."
        ],
        "How can a useful skill serve another person?",
        "/skills",
        "Explore the skills library"
      ],
      [
        "home-family",
        "Home & Family",
        "Strengthen routines, meals, organization and family care.",
        "Proverbs 31:27; Deuteronomy 6:6–7",
        "A sustainable household routine should support the people who live in it, not require perfection.",
        [
          "Choose morning, meals or evening as your first routine.",
          "Write three essential tasks and assign them fairly.",
          "Practice for three days; simplify anything that does not work."
        ],
        "Which routine would reduce stress for your household?",
        "/family-home",
        "Explore family and home lessons"
      ],
      [
        "develop-gifts",
        "Develop My Gifts",
        "Discover an interest, choose a learning goal and practice.",
        "1 Peter 4:10; Proverbs 22:29",
        "A gift can become useful through learning and serving. You do not have to turn every interest into a business.",
        [
          "List three activities you enjoy or do well.",
          "Select one and describe a small project you can finish.",
          "Ask someone you trust for feedback and record a next step."
        ],
        "What evidence would show you are improving?",
        "/skills",
        "Choose a skill to develop"
      ],
      [
        "learn-new",
        "Learn Something New",
        "Study a beginner topic, apply it and review your learning.",
        "Proverbs 4:7; Proverbs 1:5",
        "Learning is active: read or watch carefully, practice, and explain what you understand.",
        [
          "Pick one short beginner guide from the resources.",
          "Write three key points and one question.",
          "Try a safe example and explain it in your own words."
        ],
        "How can you tell whether a resource is trustworthy?",
        "/resources",
        "Browse learning resources"
      ],
      [
        "start-where",
        "Start Where I Am",
        "Choose a manageable step without trying to fix everything at once.",
        "Ecclesiasticus 2:1–6; Proverbs 16:3",
        "Patience, planning and support help us move forward. A setback does not mean you have failed.",
        [
          "Name the area that needs attention today: faith, home, family, skills or support.",
          "Pick one task that takes 15 minutes or less.",
          "Write down who or what could help with the next step."
        ],
        "What is realistic to do today, rather than everything you hope to do this month?",
        "/women#start",
        "Return to the starting-point choices"
      ]
    ]
  },
  "children": {
    "label": "Children",
    "route": "/children",
    "topics": [
      [
        "learning-school",
        "Learning & School",
        "Practice a simple routine to learn something well.",
        "Proverbs 4:7; Proverbs 2:6",
        "You can learn by asking questions, practicing and explaining what you know.",
        [
          "Choose a book or school topic. Read or review it for ten minutes.",
          "Tell a caregiver three things you learned.",
          "Write or draw one question you still have."
        ],
        "What helps you remember a new idea?",
        "/resources/kids-learning",
        "Find learning resources"
      ],
      [
        "character-responsibility",
        "Character & Responsibility",
        "Practice honesty, kindness and responsibility.",
        "Ephesians 4:32; Luke 16:10",
        "Small choices show character. If a mistake happens, tell the truth and try to repair it.",
        [
          "Choose a helpful task you can do without reminders.",
          "Practice kind words when someone disagrees with you.",
          "Tell a trusted adult what went well and what was hard."
        ],
        "What can you do when you make a mistake?",
        "/activities",
        "Try a family activity"
      ],
      [
        "life-skills",
        "Practical Life Skills",
        "Learn a safe everyday task with family guidance.",
        "Colossians 3:23; Proverbs 6:6–8",
        "Practice one task until you can explain its steps. Ask an adult before using tools, heat or cleaners.",
        [
          "Choose folding towels, sorting laundry or setting the table.",
          "Ask a caregiver to demonstrate.",
          "Try it yourself when safe and show what you finished."
        ],
        "Why is it helpful to learn the steps in order?",
        "/resources/practical-life-skills",
        "Explore practical life skills"
      ],
      [
        "creativity-gifts",
        "Creativity & Gifts",
        "Discover and practice a creative interest.",
        "Exodus 35:30–35; 1 Peter 4:10",
        "Gifts can take many forms. Learning is more important than being perfect.",
        [
          "Choose drawing, making, music, writing or another interest.",
          "Spend 15 minutes making something with safe materials.",
          "Share it with a trusted adult and name one thing to try next."
        ],
        "How could your creativity help someone else?",
        "/activities",
        "Find creative activities"
      ],
      [
        "faith-learning",
        "Faith & Biblical Learning",
        "Read scripture with a caregiver and connect it to a kind action.",
        "Deuteronomy 6:6–7; Ephesians 4:32",
        "Read a short passage together; ask what the words mean and how you can use them.",
        [
          "Ask a caregiver to read Ephesians 4:32 with you.",
          "Name one way to be kind at home or school.",
          "Practice that action today and talk about what happened."
        ],
        "What does kindness look like when somebody is upset?",
        "/bible-faith/character-wisdom",
        "Read more about character and wisdom"
      ],
      [
        "activities-resources",
        "Activities & Resources",
        "Complete an activity and reflect on what you learned.",
        "Proverbs 1:5; James 1:22",
        "Learn by doing, with a trusted adult nearby when you need help.",
        [
          "Choose an activity appropriate for your age and materials.",
          "Gather supplies with a caregiver and follow its steps.",
          "Show your work, clean up, and say what you learned."
        ],
        "What would you change the next time you try it?",
        "/activities",
        "Browse the activity library"
      ]
    ]
  },
  "family-home": {
    "label": "Family & Home",
    "route": "/family-home",
    "topics": [
      [
        "household-routines",
        "Household Routines",
        "Create a repeatable morning or evening routine.",
        "Proverbs 21:5; 1 Corinthians 14:40",
        "Order can reduce confusion. A routine should be clear, flexible and shared.",
        [
          "Pick one transition that is usually rushed.",
          "List three essential tasks, who does them and when.",
          "Try it for three days, then adjust it together."
        ],
        "What could you prepare the evening before?",
        "/resources/household-management",
        "Explore household management"
      ],
      [
        "meals-food",
        "Meals & Food",
        "Plan a few family meals using food you have.",
        "Proverbs 31:14–15; John 6:12",
        "Stewardship includes preparing food responsibly and avoiding waste.",
        [
          "Check the refrigerator, freezer and pantry together.",
          "Plan three meals with a protein, a grain or starch, and fruit or vegetables as available.",
          "Make a short shopping list for missing ingredients and use older safe food first."
        ],
        "Which meal could use ingredients you already have?",
        "/skills/cooking",
        "Explore cooking skills"
      ],
      [
        "home-care",
        "Home Care",
        "Build an easy approach to maintaining shared spaces.",
        "Proverbs 31:27; Colossians 3:23",
        "Care for the home is shared work; assignments should fit age, ability and safety.",
        [
          "Choose one shared area and set a 15-minute timer.",
          "Put items back, collect laundry and clean safe surfaces.",
          "Ask a caregiver to handle cleaning chemicals and other hazards; review how to keep the area tidy."
        ],
        "What small daily habit would prevent clutter?",
        "/resources/household-management",
        "Explore home management resources"
      ],
      [
        "family-connection",
        "Family Connection",
        "Practice listening and cooperative problem-solving.",
        "James 1:19; Ephesians 4:32",
        "Respectful listening makes room for each person. Everyone deserves safety and dignity.",
        [
          "Set aside ten quiet minutes without devices.",
          "Take turns sharing one good thing and one challenge without interrupting.",
          "Choose one way to support each other this week."
        ],
        "What helps someone feel heard even when you disagree?",
        "/bible-faith/family-home",
        "Study family and home in scripture"
      ],
      [
        "children-family",
        "Children & Family Life",
        "Support children through predictable routines and shared learning.",
        "Deuteronomy 6:6–7; Proverbs 22:6",
        "Children learn through instruction, encouragement, example and repeated practice.",
        [
          "Choose a five-minute reading or learning activity together.",
          "Let each child choose one age-appropriate responsibility.",
          "Give specific encouragement for effort and adjust tasks when needed."
        ],
        "How can adults model the behavior they want children to practice?",
        "/children",
        "Explore children's lessons"
      ],
      [
        "stability-stewardship",
        "Stability & Stewardship",
        "Identify needs, plan resources and take one practical step.",
        "Luke 16:10; Proverbs 21:5",
        "Good stewardship starts with understanding what you have and what you need. Seeking help is a responsible option.",
        [
          "List essential household needs for the coming week.",
          "Separate what you have from what you still need.",
          "Choose one realistic action, such as comparing costs, asking a trusted resource or making a basic plan."
        ],
        "Which need is most urgent, and what help is available?",
        "/resources/family-stability",
        "Explore stability resources"
      ]
    ]
  }
};
export const studyHref=(audience:string,topic:string)=>"/learn/"+audience+"/"+topic;

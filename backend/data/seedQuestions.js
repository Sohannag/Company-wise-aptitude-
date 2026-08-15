export const sampleQuestions = [
  // ==========================================
  // QUANTITATIVE APTITUDE (12 Questions)
  // ==========================================
  {
    text: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train in meters?",
    options: ["120 metres", "150 metres", "180 metres", "324 metres"],
    correctAnswer: 1,
    category: "quant",
    companyTags: ["TCS", "Infosys", "Wipro"],
    difficulty: "easy",
    explanation: "Speed in m/sec = 60 * (5/18) = 50/3 m/sec. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    text: "If a person sells an article for Rs. 650 gaining 30%, what was the cost price of the article?",
    options: ["Rs. 450", "Rs. 500", "Rs. 520", "Rs. 550"],
    correctAnswer: 1,
    category: "quant",
    companyTags: ["Infosys", "Cognizant"],
    difficulty: "easy",
    explanation: "Cost Price = (Selling Price * 100) / (100 + Gain%) = (650 * 100) / 130 = Rs. 500."
  },
  {
    text: "Two pipes A and B can fill a tank in 20 minutes and 30 minutes respectively. If both pipes are opened together, the time taken to fill the tank is:",
    options: ["50 minutes", "25 minutes", "15 minutes", "12 minutes"],
    correctAnswer: 3,
    category: "quant",
    companyTags: ["TCS", "Wipro", "Accenture"],
    difficulty: "medium",
    explanation: "Part filled by A and B in 1 min = (1/20 + 1/30) = 5/60 = 1/12. Hence, tank will be filled in 12 minutes."
  },
  {
    text: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:",
    options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"],
    correctAnswer: 2,
    category: "quant",
    companyTags: ["TCS", "Infosys"],
    difficulty: "medium",
    explanation: "S.I. for 1 year = Rs. (854 - 815) = Rs. 39. S.I. for 3 years = Rs. (39 * 3) = Rs. 117. Principal = Rs. (815 - 117) = Rs. 698."
  },
  {
    text: "In how many different ways can the letters of the word 'LEADING' be arranged in such a way that the vowels always come together?",
    options: ["360", "480", "720", "5040"],
    correctAnswer: 2,
    category: "quant",
    companyTags: ["Accenture", "Cognizant", "Wipro"],
    difficulty: "medium",
    explanation: "Vowels in 'LEADING' are E, A, I (3 vowels). Consonants: L, D, N, G (4 consonants). Treat 3 vowels as 1 unit. Total units = 4 + 1 = 5 units, arrangeable in 5! = 120 ways. The 3 vowels can arrange among themselves in 3! = 6 ways. Total ways = 120 * 6 = 720."
  },
  {
    text: "A batsman scores 87 runs in the 17th inning and thus increases his average by 3. Find his average after the 17th inning.",
    options: ["36", "39", "42", "45"],
    correctAnswer: 1,
    category: "quant",
    companyTags: ["Infosys", "TCS"],
    difficulty: "medium",
    explanation: "Let previous average be x. Total runs in 16 innings = 16x. (16x + 87) / 17 = x + 3 => 16x + 87 = 17x + 51 => x = 36. Average after 17th inning = 36 + 3 = 39."
  },
  {
    text: "What is the probability of getting a sum 9 from two throws of a standard 6-sided dice?",
    options: ["1/6", "1/8", "1/9", "1/12"],
    correctAnswer: 2,
    category: "quant",
    companyTags: ["TCS", "Accenture"],
    difficulty: "easy",
    explanation: "Total outcomes = 6 * 6 = 36. Favorable outcomes for sum 9: (3,6), (4,5), (5,4), (6,3) = 4 pairs. Probability = 4/36 = 1/9."
  },
  {
    text: "A boat can travel with a speed of 13 km/hr in still water. If the speed of the stream is 4 km/hr, find the time taken by the boat to go 68 km downstream.",
    options: ["2 hours", "3 hours", "4 hours", "5 hours"],
    correctAnswer: 2,
    category: "quant",
    companyTags: ["Wipro", "Cognizant"],
    difficulty: "easy",
    explanation: "Downstream speed = 13 + 4 = 17 km/hr. Time taken = Distance / Speed = 68 / 17 = 4 hours."
  },
  {
    text: "Three numbers are in the ratio of 3 : 4 : 5 and their L.C.M. is 2400. Their H.C.F. is:",
    options: ["40", "80", "120", "200"],
    correctAnswer: 0,
    category: "quant",
    companyTags: ["TCS", "Infosys"],
    difficulty: "medium",
    explanation: "Let the numbers be 3x, 4x and 5x. Their LCM = 60x. Given 60x = 2400 => x = 40. Since HCF of (3x, 4x, 5x) is x, HCF = 40."
  },
  {
    text: "A man can row 9 1/3 kmph in still water and finds that it takes him thrice as much time to row up than as to row down the same distance in the river. The speed of the current is:",
    options: ["3 1/3 kmph", "4 2/3 kmph", "5 kmph", "6 1/3 kmph"],
    correctAnswer: 1,
    category: "quant",
    companyTags: ["Infosys", "Wipro"],
    difficulty: "hard",
    explanation: "Let current speed be y. Speed downstream = 28/3 + y, Speed upstream = 28/3 - y. Time up = 3 * Time down => (28/3 + y) = 3 * (28/3 - y) => 4y = 56/3 => y = 14/3 = 4 2/3 kmph."
  },
  {
    text: "A and B invest in a business in the ratio 3 : 2. If 5% of the total profit goes to charity and A's share is Rs. 855, what is the total profit?",
    options: ["Rs. 1425", "Rs. 1500", "Rs. 1537.50", "Rs. 1575"],
    correctAnswer: 1,
    category: "quant",
    companyTags: ["Accenture", "TCS"],
    difficulty: "hard",
    explanation: "Let total profit be P. Profit distributed = 0.95 P. A's share = (3/5) * 0.95 P = 0.57 P. 0.57 P = 855 => P = 855 / 0.57 = Rs. 1500."
  },
  {
    text: "The difference between simple and compound interest on a sum of money for 2 years at 10% per annum is Rs. 65. The sum is:",
    options: ["Rs. 6500", "Rs. 6000", "Rs. 7000", "Rs. 7500"],
    correctAnswer: 0,
    category: "quant",
    companyTags: ["Cognizant", "TCS"],
    difficulty: "medium",
    explanation: "Formula for difference for 2 years: Diff = P * (R/100)^2. 65 = P * (10/100)^2 = P * (1/100) => P = 65 * 100 = Rs. 6500."
  },

  // ==========================================
  // LOGICAL REASONING (12 Questions)
  // ==========================================
  {
    text: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
    options: ["(1/3)", "(1/8)", "(2/8)", "(1/16)"],
    correctAnswer: 1,
    category: "logical",
    companyTags: ["TCS", "Infosys", "Wipro"],
    difficulty: "easy",
    explanation: "This is a simple division series; each number is one-half of the previous number. (1/4) / 2 = (1/8)."
  },
  {
    text: "Pointing to a photograph of a boy, Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
    options: ["Brother", "Uncle", "Cousin", "Father"],
    correctAnswer: 3,
    category: "logical",
    companyTags: ["TCS", "Wipro", "Accenture"],
    difficulty: "easy",
    explanation: "The only son of Suresh's mother is Suresh himself. So, the boy in the photograph is Suresh's son, meaning Suresh is the father."
  },
  {
    text: "In a certain code, COMPUTER is written as RFUVQNPC. How is MEDICINE written in that code?",
    options: ["MFEDJJOE", "EOJDEJFM", "EOJDJEFM", "MFEJDJOE"],
    correctAnswer: 2,
    category: "logical",
    companyTags: ["Infosys", "Cognizant"],
    difficulty: "medium",
    explanation: "Reverse the word COMPUTER -> RETUPMOC, then add 1 to inner letters (E->F, T->U, U->V, P->Q, M->N, O->P) while preserving first and last: R F U V Q N P C. For MEDICINE: Reverse is ENICIDEM, inner letters shifted by +1 -> E (N->O, I->J, C->D, I->J, D->E, E->F) M = EOJDJEFM."
  },
  {
    text: "Statements: All mangoes are golden in color. No golden-colored things are cheap.\nConclusions:\nI. All mangoes are cheap.\nII. Golden-colored mangoes are not cheap.",
    options: ["Only conclusion I follows", "Only conclusion II follows", "Either I or II follows", "Neither I nor II follows"],
    correctAnswer: 1,
    category: "logical",
    companyTags: ["TCS", "Infosys"],
    difficulty: "easy",
    explanation: "Since all mangoes are golden and golden things are not cheap, mangoes are definitely not cheap. Thus II follows directly."
  },
  {
    text: "A is father of C and D is son of B. E is brother of A. If C is sister of D, how is B related to E?",
    options: ["Daughter", "Sister-in-law", "Husband", "Brother"],
    correctAnswer: 1,
    category: "logical",
    companyTags: ["Accenture", "Wipro"],
    difficulty: "medium",
    explanation: "A is father of C and C is sister of D, so A is also father of D. Since D is son of B, B must be the mother of D and wife of A. E is brother of A, so B is Sister-in-law to E."
  },
  {
    text: "Find the odd one out from the given options:\n3, 5, 11, 14, 17, 21",
    options: ["21", "17", "14", "3"],
    correctAnswer: 2,
    category: "logical",
    companyTags: ["Infosys", "Cognizant"],
    difficulty: "easy",
    explanation: "14 is the only even number in the group; all others are odd numbers."
  },
  {
    text: "If SOUTH-EAST becomes NORTH, NORTH-EAST becomes WEST and so on. What will WEST become?",
    options: ["NORTH-EAST", "NORTH-WEST", "SOUTH-EAST", "SOUTH-WEST"],
    correctAnswer: 2,
    category: "logical",
    companyTags: ["TCS", "Accenture"],
    difficulty: "medium",
    explanation: "The directions are rotated by 135 degrees anti-clockwise. Rotating West 135 degrees anti-clockwise gives South-East."
  },
  {
    text: "Five girls are sitting on a bench to be photographed. Seema is to the left of Rani and to the right of Bindu. Mary is to the right of Rani. Reeta is between Rani and Mary. Who is sitting immediately right to Reeta?",
    options: ["Bindu", "Rani", "Mary", "Seema"],
    correctAnswer: 2,
    category: "logical",
    companyTags: ["Wipro", "Infosys"],
    difficulty: "medium",
    explanation: "Arrangement from left to right: Bindu -> Seema -> Rani -> Reeta -> Mary. The person immediately to the right of Reeta is Mary."
  },
  {
    text: "Which number replaces the question mark in the sequence: 7, 26, 63, 124, 215, ?",
    options: ["342", "343", "511", "512"],
    correctAnswer: 0,
    category: "logical",
    companyTags: ["TCS", "Cognizant"],
    difficulty: "medium",
    explanation: "Pattern is (n^3 - 1): 2^3 - 1 = 7, 3^3 - 1 = 26, 4^3 - 1 = 63, 5^3 - 1 = 124, 6^3 - 1 = 215, 7^3 - 1 = 343 - 1 = 342."
  },
  {
    text: "Assertion (A): Leaves are green in color.\nReason (R): Chlorophyll is a green pigment present in plants.",
    options: [
      "Both A and R are true and R is the correct explanation of A",
      "Both A and R are true but R is NOT the correct explanation of A",
      "A is true but R is false",
      "A is false but R is true"
    ],
    correctAnswer: 0,
    category: "logical",
    companyTags: ["Infosys", "TCS"],
    difficulty: "easy",
    explanation: "Leaves appear green due to the presence of chlorophyll, which absorbs blue and red light and reflects green light."
  },
  {
    text: "In a clock, the time is 3:40. What is the angle between the hour hand and the minute hand?",
    options: ["120 degrees", "130 degrees", "140 degrees", "150 degrees"],
    correctAnswer: 1,
    category: "logical",
    companyTags: ["Accenture", "Wipro"],
    difficulty: "hard",
    explanation: "Angle = |(30 * H) - (11/2 * M)| = |(30 * 3) - (11/2 * 40)| = |90 - 220| = |-130| = 130 degrees."
  },
  {
    text: "Six friends A, B, C, D, E and F are sitting in a circle facing the center. B is between F and C. A is between E and D. F is to the immediate left of D. Who is sitting opposite to A?",
    options: ["B", "C", "D", "F"],
    correctAnswer: 0,
    category: "logical",
    companyTags: ["TCS", "Infosys"],
    difficulty: "hard",
    explanation: "Arranging clockwise with D at top: D -> F -> B -> C -> E -> A. Opposite pairs are (D, C), (F, E), (B, A). Therefore, B sits opposite to A."
  },

  // ==========================================
  // VERBAL ABILITY (12 Questions)
  // ==========================================
  {
    text: "Select the synonym of the word 'CANDID':",
    options: ["Secretive", "Frank", "Deceptive", "Arrogant"],
    correctAnswer: 1,
    category: "verbal",
    companyTags: ["TCS", "Infosys", "Wipro"],
    difficulty: "easy",
    explanation: "'Candid' means truthful, straightforward, and frank."
  },
  {
    text: "Select the antonym of the word 'EPHEMERAL':",
    options: ["Transient", "Permanent", "Fleeting", "Fragile"],
    correctAnswer: 1,
    category: "verbal",
    companyTags: ["Infosys", "Cognizant"],
    difficulty: "medium",
    explanation: "'Ephemeral' means lasting for a very short time. Its opposite is 'Permanent'."
  },
  {
    text: "Fill in the blank: The manager was so ________ with his work that he did not notice the fire alarm.",
    options: ["engrossed", "neglectful", "confused", "distracted"],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["Accenture", "TCS"],
    difficulty: "easy",
    explanation: "'Engrossed' means having all one's attention absorbed by something."
  },
  {
    text: "Identify the part of the sentence containing an error: 'Neither of the two candidates (A) / were shortlisted (B) / for the final interview (C) / No error (D)'",
    options: ["A", "B", "C", "D"],
    correctAnswer: 1,
    category: "verbal",
    companyTags: ["TCS", "Infosys", "Wipro"],
    difficulty: "medium",
    explanation: "'Neither of' takes a singular verb. The correct phrase is 'was shortlisted' instead of 'were shortlisted'."
  },
  {
    text: "Choose the correct idiom meaning: 'To bite the bullet'",
    options: ["To accept a difficult situation with fortitude", "To get into an argument", "To eat quickly", "To make a foolish decision"],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["Wipro", "Cognizant"],
    difficulty: "easy",
    explanation: "'To bite the bullet' means to face a difficult or unpleasant situation with courage and endurance."
  },
  {
    text: "Change into Passive Voice: 'The chef cooked a sumptuous dinner.'",
    options: [
      "A sumptuous dinner was cooked by the chef.",
      "A sumptuous dinner had been cooked by the chef.",
      "A sumptuous dinner is cooked by the chef.",
      "A sumptuous dinner was cooking by the chef."
    ],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["TCS", "Accenture"],
    difficulty: "easy",
    explanation: "Simple past active 'cooked' changes to 'was cooked' in passive voice."
  },
  {
    text: "Select the correctly spelt word:",
    options: ["Accomodation", "Accommodation", "Acommodation", "Accomadation"],
    correctAnswer: 1,
    category: "verbal",
    companyTags: ["Infosys", "Wipro"],
    difficulty: "easy",
    explanation: "The correct spelling is 'Accommodation' (double 'c' and double 'm')."
  },
  {
    text: "One who possesses many talents is called a:",
    options: ["Versatile", "Dexterous", "Polyglot", "Virtuoso"],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["Cognizant", "TCS"],
    difficulty: "easy",
    explanation: "'Versatile' describes someone able to adapt or do many different things with great competence."
  },
  {
    text: "Select the sentence with correct punctuation and grammar:",
    options: [
      "Although he worked hard, he could not qualify the exam.",
      "Although he worked hard but he could not qualify the exam.",
      "Although he worked hard yet he could not qualify the exam.",
      "Because he worked hard, he could not qualify the exam."
    ],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["TCS", "Infosys"],
    difficulty: "medium",
    explanation: "When 'Although' begins a dependent clause, do not use conjunctions like 'but' or 'yet' in the main clause."
  },
  {
    text: "Choose the word closest in meaning to 'UBIQUITOUS':",
    options: ["Omnipresent", "Rare", "Magnificent", "Ambiguous"],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["Infosys", "Accenture"],
    difficulty: "medium",
    explanation: "'Ubiquitous' means present, appearing, or found everywhere (omnipresent)."
  },
  {
    text: "Fill in the blank with the appropriate preposition: She has been living in this city ________ 2018.",
    options: ["for", "since", "from", "during"],
    correctAnswer: 1,
    category: "verbal",
    companyTags: ["Wipro", "Cognizant"],
    difficulty: "easy",
    explanation: "'Since' is used with specific point in time (2018) in present perfect continuous tense."
  },
  {
    text: "Rearrange the jumbled sentence into meaningful order:\nP: of artificial intelligence\nQ: in modern healthcare diagnostics\nR: the widespread adoption\nS: has revolutionized patient care",
    options: ["R - P - Q - S", "P - Q - R - S", "R - S - P - Q", "Q - P - R - S"],
    correctAnswer: 0,
    category: "verbal",
    companyTags: ["TCS", "Infosys", "Accenture"],
    difficulty: "hard",
    explanation: "The coherent sentence is: 'The widespread adoption (R) of artificial intelligence (P) in modern healthcare diagnostics (Q) has revolutionized patient care (S)'."
  }
];

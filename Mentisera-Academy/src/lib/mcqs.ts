
export type Question = {
  question: string;
  options: string[];
  correctAnswer: number;
};

export type Subject = {
  name: string;
  slug: string;
  href: string;
};

export type Quiz = {
  subjectSlug: string;
  questions: Question[];
};

export const mcqSubjects: Subject[] = [
    { name: "Biology (200+)", slug: "biology", href: "/fpsc-prep/mcqs/biology" },
    { name: "Chemistry (200+)", slug: "chemistry", href: "/fpsc-prep/mcqs/chemistry" },
    { name: "Computer Science (500+)", slug: "computer-science", href: "/fpsc-prep/mcqs/computer-science" },
    { name: "Economics (300+)", slug: "economics", href: "/fpsc-prep/mcqs/economics" },
    { name: "Education (300+)", slug: "education", href: "/fpsc-prep/mcqs/education" },
    { name: "English (300+)", slug: "english", href: "/fpsc-prep/mcqs/english" },
    { name: "Geography (250+)", slug: "geography", href: "/fpsc-prep/mcqs/geography" },
    { name: "Health & Physical Education (200+)", slug: "hpe", href: "/fpsc-prep/mcqs/hpe" },
    { name: "Home Economics (150+ each)", slug: "home-economics", href: "/fpsc-prep/mcqs/home-economics" },
    { name: "History (200+)", slug: "history", href: "/fpsc-prep/mcqs/history" },
    { name: "Islamic Studies (300+)", slug: "islamic-studies", href: "/fpsc-prep/mcqs/islamic-studies" },
    { name: "Mass Communication (200+)", slug: "mass-communication", href: "/fpsc-prep/mcqs/mass-communication" },
    { name: "Mathematics (300+)", slug: "mathematics", href: "/fpsc-prep/mcqs/mathematics" },
    { name: "Pakistan Studies (300+)", slug: "pakistan-studies", href: "/fpsc-prep/mcqs/pakistan-studies" },
    { name: "Philosophy (200+)", slug: "philosophy", href: "/fpsc-prep/mcqs/philosophy" },
    { name: "Physics (400+)", slug: "physics", href: "/fpsc-prep/mcqs/physics" },
    { name: "Political Science (300+)", slug: "political-science", href: "/fpsc-prep/mcqs/political-science" },
    { name: "Sociology (300+)", slug: "sociology", href: "/fpsc-prep/mcqs/sociology" },
    { name: "Statistics (250+)", slug: "statistics", href: "/fpsc-prep/mcqs/statistics" },
    { name: "Urdu (320+)", slug: "urdu", href: "/fpsc-prep/mcqs/urdu" }
];

const quizzes: Quiz[] = [
  {
    subjectSlug: "computer-science",
    questions: [
      {
        question: "What does 'CPU' stand for?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Computer Processing Unit"],
        correctAnswer: 0
      },
      {
        question: "In object-oriented programming, what is encapsulation?",
        options: ["The process of creating new classes from existing ones.", "The bundling of data with the methods that operate on that data.", "The ability of a variable to take on many forms.", "The process of hiding the implementation details of a class."],
        correctAnswer: 1
      },
      {
        question: "Which of the following is a primary key in a database?",
        options: ["A key that is used to uniquely identify a record in a table.", "A key that can have null values.", "A key that is a foreign key in another table.", "A key that is used for sorting data."],
        correctAnswer: 0
      },
      {
        question: "What is the function of an operating system?",
        options: ["To manage computer hardware and software resources.", "To provide a user interface.", "To run application software.", "All of the above."],
        correctAnswer: 3
      },
      {
        question: "Which data structure uses LIFO (Last-In, First-Out)?",
        options: ["Queue", "Stack", "Linked List", "Tree"],
        correctAnswer: 1
      },
      {
        question: "What is the time complexity of a binary search algorithm?",
        options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
        correctAnswer: 1
      },
      {
        question: "Which protocol is used for sending emails?",
        options: ["FTP", "HTTP", "SMTP", "TCP"],
        correctAnswer: 2
      },
      {
        question: "What is the main purpose of a firewall?",
        options: ["To protect a computer network from unauthorized access.", "To increase the speed of a network connection.", "To store website data.", "To manage user accounts."],
        correctAnswer: 0
      },
      {
        question: "Which of these is NOT a type of cloud computing service?",
        options: ["Infrastructure as a Service (IaaS)", "Platform as a Service (PaaS)", "Software as a Service (SaaS)", "Hardware as a Service (HaaS)"],
        correctAnswer: 3
      },
      {
        question: "What is the hexadecimal equivalent of the decimal number 10?",
        options: ["A", "B", "C", "D"],
        correctAnswer: 0
      },
      {
        question: "What is the role of RAM in a computer?",
        options: ["Long-term storage", "Temporary storage for data and programs being actively used", "Processing instructions", "Connecting to the internet"],
        correctAnswer: 1
      },
      {
        question: "Which of the following is a compiled language?",
        options: ["Python", "JavaScript", "C++", "Ruby"],
        correctAnswer: 2
      },
      {
        question: "What is an IP Address?",
        options: ["A physical address of a computer", "A number that uniquely identifies a device on a network", "A type of computer memory", "A programming language"],
        correctAnswer: 1
      },
      {
        question: "In CSS, what property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "font-style"],
        correctAnswer: 2
      },
      {
        question: "What is a 'foreign key' in a database?",
        options: ["A key that uniquely identifies a record", "A key used to link two tables together", "A key that is not from the current country", "A primary key from another database"],
        correctAnswer: 1
      },
      {
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Instruction", "Application Process Integration", "Automated Program Interface"],
        correctAnswer: 0
      },
      {
        question: "What is the main difference between TCP and UDP?",
        options: ["TCP is faster than UDP", "UDP is more reliable than TCP", "TCP is connection-oriented, while UDP is connectionless", "There is no difference"],
        correctAnswer: 2
      },
      {
        question: "A data structure where elements are added to one end and removed from the other is called a:",
        options: ["Stack", "Queue", "Array", "Tree"],
        correctAnswer: 1
      },
      {
        question: "What is the purpose of a constructor in object-oriented programming?",
        options: ["To destroy an object", "To initialize a new object", "To create a copy of an object", "To perform a calculation"],
        correctAnswer: 1
      },
      {
        question: "Which of the following is a version control system?",
        options: ["Photoshop", "Git", "Node.js", "Docker"],
        correctAnswer: 1
      },
      {
        question: "HTML is used for:",
        options: ["Programming", "Web designing", "Operating system", "Compiler"],
        correctAnswer: 1
      },
      {
        question: "1 Byte = ?",
        options: ["4 bits", "8 bits", "12 bits", "16 bits"],
        correctAnswer: 1
      },
      {
        question: "Linux is a:",
        options: ["Hardware", "Operating System", "Browser", "Software virus"],
        correctAnswer: 1
      }
    ]
  },
  {
    subjectSlug: "physics",
    questions: [
      {
        question: "What is the unit of electric current?",
        options: ["Volt", "Watt", "Ampere", "Ohm"],
        correctAnswer: 2
      },
      {
        question: "Which of Newton's laws is also known as the law of inertia?",
        options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"],
        correctAnswer: 0
      },
      {
        question: "What type of energy is stored in a stretched rubber band?",
        options: ["Kinetic Energy", "Potential Energy", "Thermal Energy", "Chemical Energy"],
        correctAnswer: 1
      },
      {
        question: "The phenomenon of light bending as it passes from one medium to another is called:",
        options: ["Reflection", "Refraction", "Diffraction", "Interference"],
        correctAnswer: 1
      },
      {
        question: "What is the formula for calculating work done?",
        options: ["Force x Distance", "Mass x Acceleration", "Pressure / Area", "Power x Time"],
        correctAnswer: 0
      },
      {
        question: "Which color of light has the longest wavelength?",
        options: ["Violet", "Green", "Yellow", "Red"],
        correctAnswer: 3
      },
      {
        question: "What is the escape velocity of Earth?",
        options: ["9.8 m/s", "11.2 km/s", "3.0 x 10^8 m/s", "100 km/h"],
        correctAnswer: 1
      },
      {
        question: "Sound waves are what type of waves?",
        options: ["Transverse", "Longitudinal", "Electromagnetic", "Radio"],
        correctAnswer: 1
      },
      {
        question: "The theory of relativity was proposed by:",
        options: ["Isaac Newton", "Galileo Galilei", "Albert Einstein", "Stephen Hawking"],
        correctAnswer: 2
      },
      {
        question: "What is the primary function of a transformer?",
        options: ["To store electrical energy.", "To convert AC to DC.", "To change the voltage of an alternating current.", "To generate electricity."],
        correctAnswer: 2
      },
       {
        question: "Speed of light is:",
        options: ["1.5 × 10^6 m/s", "3 × 10^8 m/s", "9.8 m/s²", "2 × 10^5 m/s"],
        correctAnswer: 1
      },
      {
        question: "SI unit of Force:",
        options: ["Watt", "Newton", "Joule", "Pascal"],
        correctAnswer: 1
      },
      {
        question: "Ohm is unit of:",
        options: ["Voltage", "Current", "Resistance", "Power"],
        correctAnswer: 2
      },
      {
        question: "Instrument used to measure pressure:",
        options: ["Ammeter", "Barometer", "Hydrometer", "Manometer"],
        correctAnswer: 1
      },
      {
        question: "1 kWh is a unit of:",
        options: ["Force", "Current", "Energy", "Pressure"],
        correctAnswer: 2
      }
    ]
  },
  {
    subjectSlug: "education",
    questions: [
      {
        question: "Who is known as the Father of Modern Education?",
        options: ["Pestalozzi", "Froebel", "John Dewey", "Horace Mann"],
        correctAnswer: 3
      },
      {
        question: "Bloom’s Taxonomy originally had how many levels?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 3
      },
      {
        question: "“Learning by Doing” is associated with:",
        options: ["Bruner", "Dewey", "Skinner", "Thorndike"],
        correctAnswer: 1
      },
      {
        question: "Continuous and Comprehensive Evaluation (CCE) focuses on:",
        options: ["Only cognitive skills", "Only psychomotor skills", "Holistic development", "Rote learning"],
        correctAnswer: 2
      },
      {
        question: "The primary purpose of lesson planning is to:",
        options: ["Impress administration", "Maintain attendance", "Organize instructional process", "Reduce teacher workload"],
        correctAnswer: 2
      },
      {
        question: "Pedagogy refers to:",
        options: ["Examination", "Measurement", "Teaching methodology", "Classroom discipline"],
        correctAnswer: 2
      },
      {
        question: "Formative assessment is done:",
        options: ["At the end", "Before learning", "During learning", "After exams"],
        correctAnswer: 2
      },
      {
        question: "Curriculum is best defined as:",
        options: ["Collection of textbooks", "Planned learning experiences", "List of subjects", "Teacher activities"],
        correctAnswer: 1
      },
      {
        question: "IQ stands for:",
        options: ["Intellectual Quantity", "Intelligence Quotient", "Intellect Quality", "Integrated Questions"],
        correctAnswer: 1
      },
      {
        question: "Microteaching cycle includes how many minutes?",
        options: ["5–10 minutes", "15–20 minutes", "25 minutes", "40 minutes"],
        correctAnswer: 0
      }
    ]
  },
   {
    subjectSlug: "islamic-studies",
    questions: [
        {
            question: "The first revelation came in which cave?",
            options: ["Thawr", "Hira", "Mina", "Arafat"],
            correctAnswer: 1
        },
        {
            question: "The Treaty of Hudaybiyyah was signed in:",
            options: ["5 AH", "6 AH", "7 AH", "8 AH"],
            correctAnswer: 1
        },
        {
            question: "Total number of Makki Surahs:",
            options: ["86", "28", "30", "114"],
            correctAnswer: 0
        },
        {
            question: "“Tauheed” means:",
            options: ["Fasting", "Oneness of Allah", "Zakat", "Prophethood"],
            correctAnswer: 1
        },
        {
            question: "The Battle of Uhud took place in:",
            options: ["1 AH", "2 AH", "3 AH", "4 AH"],
            correctAnswer: 2
        },
        {
            question: "Zakat is what pillar of Islam?",
            options: ["First", "Second", "Third", "Fourth"],
            correctAnswer: 2
        },
        {
            question: "Which surah is called “Heart of Quran”?",
            options: ["Surah Fatiha", "Surah Rahman", "Surah Yaseen", "Surah Ikhlas"],
            correctAnswer: 2
        },
        {
            question: "Who was the first Muazzin?",
            options: ["Abu Bakr", "Umar", "Bilal (R.A)", "Ali (R.A)"],
            correctAnswer: 2
        },
        {
            question: "The literal meaning of “Sunnah” is:",
            options: ["Way / Practice", "Order", "Law", "Worship"],
            correctAnswer: 0
        },
        {
            question: "Hazrat Usman (R.A) belonged to which tribe?",
            options: ["Banu Hashim", "Banu Umayyah", "Banu Tameem", "Banu Quraish"],
            correctAnswer: 1
        }
    ]
  },
  {
    subjectSlug: "pakistan-studies",
    questions: [
        {
            question: "Pakistan came into being on:",
            options: ["14 August 1947", "15 August 1947", "23 March 1940", "3 June 1947"],
            correctAnswer: 0
        },
        {
            question: "Objective Resolution was passed in:",
            options: ["1949", "1950", "1952", "1956"],
            correctAnswer: 0
        },
        {
            question: "First Governor General of Pakistan:",
            options: ["Quaid-e-Azam", "Liaquat Ali Khan", "Iskander Mirza", "Ayub Khan"],
            correctAnswer: 0
        },
        {
            question: "The largest province by area:",
            options: ["Sindh", "KP", "Balochistan", "Punjab"],
            correctAnswer: 2
        },
        {
            question: "All India Muslim League was formed in:",
            options: ["1906", "1910", "1920", "1935"],
            correctAnswer: 0
        },
        {
            question: "Lahore Resolution was later called:",
            options: ["Islamabad Resolution", "Pakistan Resolution", "Muslim Resolution", "Freedom Resolution"],
            correctAnswer: 1
        },
        {
            question: "First Prime Minister of Pakistan:",
            options: ["Nazimuddin", "Liaquat Ali Khan", "Suhrawardy", "Ayub"],
            correctAnswer: 1
        },
        {
            question: "Capital of Pakistan until 1967:",
            options: ["Karachi", "Lahore", "Peshawar", "Islamabad"],
            correctAnswer: 0
        },
        {
            question: "The highest civil award in Pakistan:",
            options: ["Tamgha-e-Imtiaz", "Nishan-e-Haider", "Hilal-e-Pakistan", "Nishan-e-Pakistan"],
            correctAnswer: 3
        },
        {
            question: "Current Constitution of Pakistan enforced in:",
            options: ["1956", "1962", "1973", "1985"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "english",
    questions: [
        {
            question: "Synonym of “Vague”:",
            options: ["Clear", "Explicit", "Uncertain", "Precise"],
            correctAnswer: 2
        },
        {
            question: "Antonym of “Scarcity”:",
            options: ["Shortage", "Plenty", "Rare", "Less"],
            correctAnswer: 1
        },
        {
            question: "Identify the correct spelling:",
            options: ["Accomodation", "Accommodation", "Acomodation", "Accomadation"],
            correctAnswer: 1
        },
        {
            question: "Passive voice: “He wrote a letter.”",
            options: ["A letter is written by him", "A letter was written by him", "A letter is being written", "A letter has written"],
            correctAnswer: 1
        },
        {
            question: "Indirect: “She said, ‘I am happy.’”",
            options: ["She said she was happy", "She says she is happy", "She said I am happy", "She said that she happy"],
            correctAnswer: 0
        },
        {
            question: "Choose the correct preposition: “He is angry ___ me.”",
            options: ["at", "on", "with", "of"],
            correctAnswer: 2
        },
        {
            question: "Meaning of idiom: “Break the ice”",
            options: ["Freeze water", "Start a conversation", "Stop talking", "Fight"],
            correctAnswer: 1
        },
        {
            question: "Correct article: “___ honest man.”",
            options: ["A", "An", "The", "No article"],
            correctAnswer: 1
        },
        {
            question: "Opposite gender of “Duke”:",
            options: ["Duchess", "Lady", "Countess", "Princess"],
            correctAnswer: 0
        },
        {
            question: "“He runs fast.” — Identify adverb:",
            options: ["He", "Runs", "Fast", "None"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "biology",
    questions: [
        {
            question: "The powerhouse of the cell is:",
            options: ["Ribosome", "Nucleus", "Mitochondria", "Golgi body"],
            correctAnswer: 2
        },
        {
            question: "Study of fungi is called:",
            options: ["Mycology", "Bryology", "Virology", "Zoology"],
            correctAnswer: 0
        },
        {
            question: "Which vitamin is produced in human skin by sunlight?",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            correctAnswer: 3
        },
        {
            question: "The basic structural unit of kidney is:",
            options: ["Alveolus", "Nephron", "Neuron", "Villi"],
            correctAnswer: 1
        },
        {
            question: "DNA stands for:",
            options: ["Deoxyribonucleic Acid", "Dextrose Nitric Acid", "Dual Nitrogen Acid", "None"],
            correctAnswer: 0
        },
        {
            question: "Blood is pumped by:",
            options: ["Liver", "Heart", "Kidney", "Lungs"],
            correctAnswer: 1
        },
        {
            question: "The longest bone in human body:",
            options: ["Tibia", "Humerus", "Femur", "Fibula"],
            correctAnswer: 2
        },
        {
            question: "Insulin is produced in:",
            options: ["Liver", "Pancreas", "Kidney", "Heart"],
            correctAnswer: 1
        },
        {
            question: "Normal human blood pH is:",
            options: ["5–6", "6–7", "7.35–7.45", "8–9"],
            correctAnswer: 2
        },
        {
            question: "Father of Genetics is:",
            options: ["Darwin", "Pasteur", "Mendel", "Lamarck"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "chemistry",
    questions: [
        {
            question: "Atomic number represents:",
            options: ["Neutrons", "Protons", "Electrons only", "Mass number"],
            correctAnswer: 1
        },
        {
            question: "pH < 7 indicates:",
            options: ["Neutral", "Base", "Acid", "Salt"],
            correctAnswer: 2
        },
        {
            question: "Avogadro’s number is:",
            options: ["6.02 × 10²³", "9.8 m/s²", "3 × 10⁸", "1.6 × 10⁻¹⁹"],
            correctAnswer: 0
        },
        {
            question: "Rusting is:",
            options: ["Oxidation", "Reduction", "Sublimation", "Neutralization"],
            correctAnswer: 0
        },
        {
            question: "H₂O is called a universal solvent because:",
            options: ["It is acidic", "It dissolves many substances", "It is organic", "It reacts with metals"],
            correctAnswer: 1
        }
    ]
  },
  {
    subjectSlug: "mathematics",
    questions: [
        {
            question: "The value of π (pi) is approximately:",
            options: ["2.12", "3.14", "4.12", "5.14"],
            correctAnswer: 1
        },
        {
            question: "Square root of 144:",
            options: ["10", "11", "12", "14"],
            correctAnswer: 2
        },
        {
            question: "A triangle has how many degrees?",
            options: ["90", "180", "270", "360"],
            correctAnswer: 1
        },
        {
            question: "log 1 = ?",
            options: ["0", "1", "10", "-1"],
            correctAnswer: 0
        },
        {
            question: "Derivative of sin x is:",
            options: ["cos x", "-cos x", "-sin x", "tan x"],
            correctAnswer: 0
        }
    ]
  },
  {
    subjectSlug: "economics",
    questions: [
        {
            question: "Father of Economics:",
            options: ["Marshall", "Smith", "Keynes", "Ricardo"],
            correctAnswer: 1
        },
        {
            question: "Demand curve generally:",
            options: ["Rises upward", "Falls downward", "Horizontal", "Vertical"],
            correctAnswer: 1
        },
        {
            question: "GDP stands for:",
            options: ["Gross Domestic Product", "General Domestic Price", "Government Development Plan", "None"],
            correctAnswer: 0
        },
        {
            question: "Monopoly is:",
            options: ["Many sellers", "One seller", "Two sellers", "Unlimited sellers"],
            correctAnswer: 1
        },
        {
            question: "Budget deficit occurs when:",
            options: ["Income > expenditure", "Income = expenditure", "Income < expenditure", "None"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "sociology",
    questions: [
        {
            question: "Founder of Sociology:",
            options: ["Comte", "Durkheim", "Weber", "Marx"],
            correctAnswer: 0
        },
        {
            question: "Ethnocentrism means:",
            options: ["Respect for all cultures", "Superiority of one’s own culture", "Cultural decline", "Cultural equality"],
            correctAnswer: 1
        },
        {
            question: "Socialization begins at:",
            options: ["School", "Mosque", "Home", "Workplace"],
            correctAnswer: 2
        },
        {
            question: "Role conflict arises when:",
            options: ["Roles match", "Roles clash", "No roles", "Roles end"],
            correctAnswer: 1
        },
        {
            question: "Primary group concept by:",
            options: ["Spencer", "Sumner", "Cooley", "Weber"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "political-science",
    questions: [
        {
            question: "The Father of Political Science:",
            options: ["Plato", "Aristotle", "Cicero", "Hobbes"],
            correctAnswer: 1
        },
        {
            question: "“Leviathan” was written by:",
            options: ["Locke", "Rousseau", "Hobbes", "Bentham"],
            correctAnswer: 2
        },
        {
            question: "Parliamentary system means:",
            options: ["President is head of state", "PM is head of government", "King rules", "No elections"],
            correctAnswer: 1
        }
    ]
  },
  {
    subjectSlug: "philosophy",
    questions: [
        {
            question: "“Cogito ergo sum” was said by:",
            options: ["Plato", "Descartes", "Aristotle", "Socrates"],
            correctAnswer: 1
        },
        {
            question: "“Theory of Forms” is by:",
            options: ["Aristotle", "Locke", "Plato", "Kant"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "mass-communication",
    questions: [
        {
            question: "Father of Modern Journalism:",
            options: ["William Hearst", "Marshall McLuhan", "Walter Lippmann", "Joseph Pulitzer"],
            correctAnswer: 3
        },
        {
            question: "“The medium is the message” is said by:",
            options: ["Shannon", "Lasswell", "McLuhan", "Schramm"],
            correctAnswer: 2
        }
    ]
  },
  {
    subjectSlug: "geography",
    questions: [
        {
            question: "Longitudes determine:",
            options: ["Time", "Seasons", "Climate", "Altitude"],
            correctAnswer: 0
        },
        {
            question: "The deepest ocean trench is:",
            options: ["Tonga", "Mariana", "Philippine", "Java"],
            correctAnswer: 1
        }
    ]
  },
  {
    subjectSlug: "statistics",
    questions: [
        {
            question: "Mean of 2, 4, 6, 8 is:",
            options: ["4", "5", "6", "7"],
            correctAnswer: 1
        }
    ]
  }
];

// Initially, other subjects will have no quiz.
const placeholderQuiz: Question[] = [
    {
        question: "Quizzes for this subject are being prepared.",
        options: ["Check back soon!", "Explore other subjects.", "Thank you for your patience.", "Join our prep program for full access."],
        correctAnswer: 0
    }
];

export function getQuizFor(subjectSlug: string): Quiz | undefined {
  const foundQuiz = quizzes.find(q => q.subjectSlug === subjectSlug);
  if (foundQuiz) {
    return foundQuiz;
  }
  
  const subjectExists = mcqSubjects.some(s => s.slug === subjectSlug);
  if (subjectExists) {
    // If the subject exists but has no defined quiz, return a placeholder.
    return { subjectSlug, questions: placeholderQuiz };
  }

  return undefined;
}

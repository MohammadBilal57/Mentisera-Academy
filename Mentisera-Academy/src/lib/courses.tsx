

import { BookOpenCheck, BarChart3, Computer, DraftingCompass, Crown, Briefcase, BrainCircuit, ShieldCheck, UserCheck, Share2, Lightbulb, Users, School, Bookmark, Ribbon, Award, Laptop, FileText, Store } from "lucide-react";

type CourseModule = {
    title: string;
    objectives: string[];
    topics: string[];
    activity: string;
};

export type Course = {
  slug: string;
  title: string;
  description:string;
  longDescription: string;
  icon: JSX.Element;
  category: CourseCategory;
  duration: string;
  targetAudience: string;
  focusArea: string;
  prerequisite?: string;
  chartData?: {
      labels: string[];
      data: number[];
  };
  learningOutcomes: string[];
  courseData?: CourseModule[];
  faqs?: { question: string; answer: string; }[];
};

type CourseCategory = "Core Teacher Skills" | "Institutional Development" | "Technology & AI" | "Advanced Skills" | "Test Preparation";

export const courses: Course[] = [
  {
    slug: "fpsc-lecturer-prep",
    title: "FPSC Lecturer BS-17 Test Preparation",
    description: "Our program gives you a strategic edge with complete syllabus coverage for your subject, tons of practice MCQs, a step-by-step preparation plan, and a clear guide to the shortlisting criteria.",
    longDescription: "Get fully prepared for the FPSC Lecturer (Female) BS-17 test (Case No. F.4-153/2025-R). Our program gives you a strategic edge with complete syllabus coverage for your subject, tons of practice MCQs, a step-by-step preparation plan, and a clear guide to the shortlisting criteria and competition you’ll face.",
    icon: <FileText className="w-8 h-8 text-primary" />,
    category: "Test Preparation",
    duration: "Self-Paced",
    targetAudience: "Aspiring Female Lecturers for FPSC",
    focusArea: "FPSC Exam Success",
    learningOutcomes: [
        "Master the subject-wise syllabus for your chosen category.",
        "Practice with an extensive bank of MCQs relevant to the FPSC lecturer test.",
        "Follow a complete and strategic preparation plan.",
        "Understand the shortlisting criteria to maximize your chances.",
        "Analyze category-wise competition to focus your efforts effectively."
    ],
  },
  {
    slug: "teacher-training",
    title: "International Professional Diploma in Teaching",
    description: "This foundational 8-week program gives you the complete pedagogical knowledge you need to be a modern educator.",
    longDescription: "This foundational 8-week program gives you the complete pedagogical knowledge you need to be a modern educator. The curriculum is built to meet the teacher license requirements of all major Pakistani and international bodies, preparing you for a successful teaching career anywhere in the world.",
    icon: <BookOpenCheck className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring & Current Teachers",
    focusArea: "Global Pedagogy",
    prerequisite: "Bachelor's Degree",
    chartData: {
      labels: ['Psychology & Foundations (W1-2)', 'Management & Methods (W3-4)', 'Curriculum & Planning (W5)', 'Assessment & Global Context (W6-8)'],
      data: [25, 25, 12.5, 37.5],
    },
    learningOutcomes: [
        "Analyze major theories of child development and apply them to your teaching.",
        "Implement effective classroom management, instructional planning, and assessment strategies.",
        "Master various teaching methods, including student-centered and inquiry-based approaches.",
        "Understand the professional and ethical role of a teacher in a global context.",
        "Design valid tests and performance-based assessments with appropriate rubrics."
    ],
    courseData: [
        {
            title: "Child Development & Educational Psychology",
            objectives: [
                "Analyze major theories and domains of child development (e.g., Piaget, Vygotsky).",
                "Develop age-appropriate teaching strategies based on developmental theory.",
                "Differentiate between various learning theories: behaviorism, cognitivism, constructivism, and humanism.",
                "Understand the role of motivation and basic needs in learning."
            ],
            topics: [
                "Major Theories and Domains of Child Development",
                "Characteristics of Various Developmental Stages",
                "Factors Influencing the Learning Process",
                "Individual Differences & Children with Special Needs",
                "Basics of Educational Psychology & Learning Theories",
                "Learning and Motivation in Home, School, and Community"
            ],
            activity: "Quiz on developmental stages and learning theories."
        },
        {
            title: "Foundations of Education",
            objectives: [
                "Explain the ideological, philosophical, sociological, and historical foundations of modern education.",
                "Analyze the role of education in a globalized society.",
                "Understand key international professional standards and frameworks for teachers."
            ],
            topics: [
                "Ideological & Philosophical Foundations",
                "Sociological & Psychological Foundations",
                "Historical Foundations of Education",
                "International Teaching Standards & Frameworks"
            ],
            activity: "Short essay on the philosophical foundations of education."
        },
        {
            title: "Classroom Management",
            objectives: [
                "Design an effective physical and social classroom environment for diverse learners.",
                "Implement routines, schedules, and time management strategies for international classrooms.",
                "Develop strategies for creating shared values, community, and differentiated learning."
            ],
            topics: [
                "Learning Theories and Classroom Management",
                "Designing the Classroom Environment (Physical & Social)",
                "Routines, Schedules, and Time Management",
                "Creating Shared Values and Community",
                "Strategies for Classroom Management & Differentiated Learning"
            ],
            activity: "Submission of a detailed Classroom Management Plan."
        },
        {
            title: "Methods of Teaching",
            objectives: [
                "Differentiate between teacher-centered and student-centered instructional approaches (e.g., inquiry-based learning).",
                "Apply cooperative learning and effective questioning strategies.",
                "Master the application of Bloom's Taxonomy in creating educational objectives."
            ],
            topics: [
                "Instructional Approaches and Strategies",
                "Teacher-Centred vs. Student-Centred Approaches",
                "Cooperative Learning & Inquiry-Based Models",
                "Effective Questioning Strategy",
                "Bloom’s Taxonomy of Educational Objectives"
            ],
            activity: "Develop a lesson plan incorporating a student-centered approach."
        },
        {
            title: "Curriculum & Instructional Planning",
            objectives: [
                "Relate curriculum design to effective classroom management and student engagement.",
                "Develop lesson plans with embedded assessment strategies.",
                "Align instructional planning with international curriculum standards and learning domains."
            ],
            topics: [
                "Principles of Curriculum Design",
                "Developing Assessment-Embedded Lesson Plans",
                "Domains of Learning, International Standards, and Frameworks",
                "Connecting Curriculum to Instruction"
            ],
            activity: "Submission of a lesson plan with integrated assessments."
        },
        {
            title: "Classroom Assessment",
            objectives: [
                "Distinguish between assessment, evaluation, and testing in a global context.",
                "Implement formative and summative classroom assessments effectively.",
                "Utilize performance-based, portfolio, and rubric-based assessments."
            ],
            topics: [
                "Definitions: Assessment, Evaluation, Testing",
                "Formative vs. Summative Assessment",
                "Feedback: Characteristics and Benefits",
                "Global Trends & Policies in Classroom Assessment",
                "Performance-Based Assessments, Portfolio Assessment, and Rubrics"
            ],
            activity: "Design a performance-based assessment with a detailed rubric."
        },
        {
            title: "Test Development and Evaluation",
            objectives: [
                "Understand the principles of testing, including validity and reliability.",
                "Develop high-quality test questions of various types.",
                "Follow a systematic process for test development and review."
            ],
            topics: [
                "Tests and Measurement Principles",
                "Validity, Reliability, and Characteristics of Tests",
                "Types of Test Questions",
                "Test Development and Review Process",
                "Significance of Teacher-Made Tests"
            ],
            activity: "Create a balanced test paper for a specific subject and grade."
        },
        {
            title: "The Professional Teacher in a Global Context",
            objectives: [
                "Analyze the relationship between the school, the local community, and global society.",
                "Understand the impact of culture on education and learning.",
                "Reflect on the professional working context and ethics of an international educator."
            ],
            topics: [
                "The School as a Community Hub",
                "Impact of Education on Society",
                "Cultural Competence and Global Awareness",
                "Relationship Between School and Community",
                "Social Institutions: Family and Their Role",
                "The Professional Role and Ethics of a Global Teacher"
            ],
            activity: "Final reflective essay on the teacher's role in a global context."
        }
    ],
  },
  {
    slug: "primary-teacher-license",
    title: "Primary Teacher License Program (Grades 1-5)",
    description: "Get the essential skills for teaching grades 1-5 and meet all requirements from provincial and national authorities to ace the certification exam.",
    longDescription: "This fully online program is your direct path to earning a primary teacher license in Pakistan. We equip you with the essential skills for teaching grades 1-5, ensuring you meet all requirements from provincial and national authorities and are ready to ace the certification exam.",
    icon: <School className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring & Current Primary School Teachers",
    focusArea: "Primary Education",
    chartData: {
        labels: ['Child Development & Classroom Environment', 'Core Subject Instruction (Literacy/Numeracy)', 'Assessment & Integrated Learning'],
        data: [37.5, 37.5, 25],
    },
    learningOutcomes: [
      "Master instructional strategies for foundational literacy and numeracy.",
      "Design a positive, safe, and engaging classroom environment for young children.",
      "Apply age-appropriate assessment techniques, including observation and portfolios.",
      "Integrate play-based learning and technology to enhance instruction.",
      "Develop effective communication strategies for parents and the school community."
    ],
    faqs: [
      {
          question: "What is a teacher license in Pakistan?",
          answer: "A teacher's license in Pakistan is a mandatory certification to ensure only qualified and skilled teachers are in the profession. It aims to raise the standard of education across schools and promote professionalism. The implementation is in progress across the country, with some provinces like Punjab making it mandatory starting in 2025."
      },
      {
          question: "How do I get a teacher license?",
          answer: "The process generally involves meeting basic qualifications (such as a B.Ed. degree), passing a licensing test that assesses subject knowledge and pedagogical skills, and sometimes an interview. Some provinces have online portals for registration where you submit documents and pay fees."
      },
      {
          question: "What does the licensing test include?",
          answer: "The test typically involves a written examination based on the school curriculum (e.g., Classes 1-8 for primary level), which assesses your understanding, application, and analysis skills. This program is designed to prepare you for all aspects of this examination."
      },
      {
          question: "Why is this program important for my license?",
          answer: "Our program is specifically designed to cover the core competencies required for the license, from child development and subject-specific pedagogy to assessment techniques. We prepare you not just to pass the test, but to excel as a professional teacher."
      }
    ],
    courseData: [
        {
            title: "Child Development & Learning (Ages 5-10)",
            objectives: [
                "Understand key developmental theories (Piaget, Vygotsky, Erikson) for primary grades.",
                "Identify cognitive, social, and emotional milestones in early childhood.",
                "Recognize individual differences and the needs of diverse learners."
            ],
            topics: [
                "Theories of Child Development.",
                "Cognitive Growth in Primary Years.",
                "Social and Emotional Learning (SEL).",
                "Factors Influencing Learning."
            ],
            activity: "Create a profile of a Grade 3 student, outlining their developmental stage and learning needs."
        },
        {
            title: "Foundations of Primary Literacy",
            objectives: [
                "Master methods for teaching phonics and phonemic awareness.",
                "Implement effective strategies for reading comprehension.",
                "Develop techniques to encourage early writing and storytelling."
            ],
            topics: [
                "The Science of Reading.",
                "Phonics and Word Recognition.",
                "Building Vocabulary and Comprehension.",
                "Emergent Writing Skills."
            ],
            activity: "Design a 30-minute reading lesson plan for a Grade 2 class."
        },
        {
            title: "Foundations of Primary Numeracy",
            objectives: [
                "Build a strong understanding of number sense and place value.",
                "Utilize manipulatives to teach basic mathematical operations.",
                "Develop problem-solving and critical thinking skills in math."
            ],
            topics: [
                "Developing Number Sense.",
                "Addition, Subtraction, Multiplication, and Division Concepts.",
                "Using Concrete & Visual Aids.",
                "Introduction to Geometry and Measurement."
            ],
            activity: "Create a hands-on math center activity using common manipulatives."
        },
        {
            title: "Creating a Positive Primary Classroom",
            objectives: [
                "Establish effective classroom routines and procedures.",
                "Implement positive behavior management strategies.",
                "Design a physical and emotionally safe learning environment."
            ],
            topics: [
                "Classroom Routines and Time Management.",
                "Positive Reinforcement Systems.",
                "Physical Classroom Setup (Learning Centers).",
                "Building a Classroom Community."
            ],
            activity: "Draw a layout for an ideal Grade 1 classroom and justify your design choices."
        },
        {
            title: "Inquiry-Based Science & Social Studies",
            objectives: [
                "Foster curiosity and scientific thinking through simple experiments.",
                "Design project-based learning activities for social studies.",
                "Integrate both subjects to create meaningful learning experiences."
            ],
            topics: [
                "The Inquiry-Based Learning Cycle.",
                "Hands-On Science Exploration.",
                "Teaching about Community, Culture, and History.",
                "Project-Based Learning (PBL) in Primary."
            ],
            activity: "Outline a project-based learning unit on 'Our Community Helpers'."
        },
        {
            title: "Assessment in the Early Grades",
            objectives: [
                "Differentiate between formative, summative, and diagnostic assessments.",
                "Use observation, checklists, and portfolios to track student progress.",
                "Provide effective and constructive feedback to young learners."
            ],
            topics: [
                "Types of Classroom Assessment.",
                "Anecdotal Records and Checklists.",
                "Portfolio Assessment.",
                "Giving Feedback That Fosters Growth."
            ],
            activity: "Develop a simple assessment rubric for a Grade 4 oral presentation."
        },
        {
            title: "Integrating Arts, Play, and Technology",
            objectives: [
                "Understand the importance of play-based learning for development.",
                "Incorporate music, drama, and visual arts into core subjects.",
                "Select and use age-appropriate educational technology."
            ],
            topics: [
                "The Power of Play-Based Learning.",
                "Arts Integration Strategies.",
                "Music and Movement in the Classroom.",
                "Evaluating and Using EdTech Tools."
            ],
            activity: "Plan a one-hour lesson that integrates art and technology to teach a science concept."
        },
        {
            title: "The Professional Primary Teacher & Capstone",
            objectives: [
                "Develop strategies for effective parent-teacher communication.",
                "Understand the National Curriculum for primary grades.",
                "Synthesize course learning into a cohesive teaching plan."
            ],
            topics: [
                "Building Strong School-Community Relationships.",
                "Parent-Teacher Conferences.",
                "Navigating the Primary Curriculum.",
                "Professional Ethics and Standards."
            ],
            activity: "Develop a comprehensive, cross-curricular lesson plan for one full day in a Grade 3 classroom."
        }
    ],
  },
   {
    slug: "elementary-teacher-license",
    title: "Elementary Teacher License Program (Grades 6–8)",
    description: "Get the skills to manage a middle school classroom and help your students thrive while meeting all official requirements for the elementary teacher license.",
    longDescription: "This online program is designed for teachers of Grades 6-8, a critical transition period for students. The curriculum is specifically built to meet all official requirements for the elementary teacher license in Pakistan, giving you the skills to manage a middle school classroom and help your students thrive.",
    icon: <Bookmark className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring & Current Middle School Teachers (Gr. 6-8)",
    focusArea: "Middle Grades Education",
    chartData: {
      labels: ['Adolescent Development & Management', 'Subject-Specific Pedagogy', 'Differentiated Instruction', 'Assessment & Professionalism'],
      data: [25, 25, 25, 25],
    },
    learningOutcomes: [
      "Master subject-specific instructional strategies for middle grades.",
      "Apply knowledge of adolescent development to create a supportive classroom culture.",
      "Implement advanced classroom management and restorative justice techniques.",
      "Design differentiated instruction to meet the diverse needs of learners.",
      "Utilize performance-based assessments to measure complex skills."
    ],
    faqs: [
      {
          question: "What is a teacher license in Pakistan?",
          answer: "A teacher's license in Pakistan is a mandatory certification to ensure only qualified and skilled teachers are in the profession. It aims to raise the standard of education across schools and promote professionalism. The implementation is in progress across the country, with some provinces like Punjab making it mandatory starting in 2025."
      },
      {
          question: "How do I get an elementary teacher license?",
          answer: "The process generally involves meeting basic qualifications (such as a B.Ed. degree), and passing a licensing test that assesses your subject knowledge and pedagogical skills for the elementary level (grades 6-8). This program is designed to cover all required competencies."
      },
      {
          question: "What does the licensing test include?",
          answer: "The test typically involves a written examination based on the elementary school curriculum (Classes 6-8), which assesses your understanding, application, and analysis skills in core subjects. Some provinces may also require an interview. "
      },
      {
          question: "Why is this program important for my license?",
          answer: "Our program is specifically designed to cover the competencies required for the elementary license, focusing on adolescent development, subject-specific pedagogy for middle grades, and advanced classroom management. We prepare you not just to pass the test, but to excel as a professional middle grades teacher."
      }
    ],
    courseData: [
        {
            title: "The Adolescent Learner (Ages 11-14)",
            objectives: [
                "Analyze the cognitive, social, and emotional development of early adolescents.",
                "Understand the impact of puberty and identity formation on learning and behavior.",
                "Develop strategies to create a supportive and motivating middle school environment."
            ],
            topics: [
                "Adolescent Brain Development.",
                "Identity vs. Role Confusion (Erikson).",
                "Peer Relationships and Social Dynamics.",
                "Motivation and Engagement for Middle Graders."
            ],
            activity: "Develop a case study of a Grade 7 student, identifying potential developmental challenges and support strategies."
        },
        {
            title: "Advanced Literacy & Reading in the Content Areas",
            objectives: [
                "Implement strategies for teaching disciplinary literacy (reading like a historian, scientist, etc.).",
                "Teach students to analyze complex texts, identify arguments, and evaluate evidence.",
                "Develop vocabulary and academic language across all subjects."
            ],
            topics: [
                "Disciplinary Literacy Strategies.",
                "Close Reading and Text-Dependent Questions.",
                "Argumentative and Expository Writing.",
                "Academic Vocabulary Instruction."
            ],
            activity: "Create a disciplinary literacy activity for a science or social studies text."
        },
        {
            title: "Subject-Specific Pedagogy for Middle Grades",
            objectives: [
                "Explore best practices for teaching math, science, English, and social studies to grades 6-8.",
                "Design hands-on, inquiry-based labs and activities for science.",
                "Develop strategies for teaching abstract mathematical concepts.",
                "Facilitate Socratic seminars and debates in humanities classes."
            ],
            topics: [
                "Inquiry-Based Science Instruction.",
                "Problem-Solving and Conceptual Understanding in Math.",
                "Facilitating Discussion in English and Social Studies.",
                "Interdisciplinary Project-Based Learning (PBL)."
            ],
            activity: "Outline an interdisciplinary PBL unit connecting at least two subject areas."
        },
        {
            title: "Advanced Classroom Management & Positive Behavior",
            objectives: [
                "Implement restorative practices to manage conflict and build community.",
                "Develop systems for managing a more complex, multi-period schedule.",
                "Address challenging behaviors common in early adolescence."
            ],
            topics: [
                "Restorative Justice Circles and Conflict Mediation.",
                "Building Positive Teacher-Student Relationships.",
                "Managing Transitions and Multiple Groups.",
                "Tiered Systems of Behavior Support (PBIS)."
            ],
            activity: "Role-play a restorative conversation with a student who has disrupted class."
        },
        {
            title: "Differentiated Instruction for Diverse Learners",
            objectives: [
                "Use pre-assessments to diagnose student readiness levels.",
                "Design tiered assignments and flexible grouping strategies.",
                "Adapt curriculum materials for students with varying learning needs, including gifted and struggling learners."
            ],
            topics: [
                "Understanding Learner Variability.",
                "Pre-assessment and Formative Data.",
                "Tiered Lessons and Menus/Choice Boards.",
                "Strategies for Scaffolding and Extension."
            ],
            activity: "Create a tiered assignment for a specific learning objective in your subject area."
        },
        {
            title: "Assessment and Data-Driven Instruction",
            objectives: [
                "Design authentic, performance-based assessments (e.g., presentations, portfolios).",
                "Analyze assessment data to identify trends and inform re-teaching.",
                "Prepare students for standardized testing without sacrificing deep learning."
            ],
            topics: [
                "Performance-Based Assessment Design.",
                "Creating and Using Rubrics for Complex Tasks.",
                "Data Analysis for Instructional Grouping.",
                "Test-Taking Strategies and Anxiety Reduction."
            ],
            activity: "Develop a performance-based assessment for a unit, complete with a detailed rubric."
        },
        {
            title: "Technology for the 21st Century Middle Schooler",
            objectives: [
                "Evaluate and integrate digital tools for research, collaboration, and creation.",
                "Teach digital citizenship, including media literacy and online safety.",
                "Utilize a Learning Management System (LMS) to organize and deliver content."
            ],
            topics: [
                "SAMR Model for Meaningful Tech Integration.",
                "Collaborative Tools (Google Workspace, etc.).",
                "Teaching Media Literacy and Source Evaluation.",
                "Effective Use of an LMS (e.g., Google Classroom)."
            ],
            activity: "Design a lesson that uses technology to move learning from 'Substitution' to 'Modification' or 'Redefinition' on the SAMR model."
        },
        {
            title: "The Professional Educator & Community Advocate",
            objectives: [
                "Develop effective communication strategies for middle school parents.",
                "Collaborate effectively with colleagues in professional learning communities (PLCs).",
                "Understand the National Curriculum for elementary grades and advocate for student needs."
            ],
            topics: [
                "Communicating with Parents of Adolescents.",
                "The Role of the Teacher in a PLC.",
                "Navigating the Elementary (6-8) Curriculum Framework.",
                "Advocacy and Professional Ethics."
            ],
            activity: "Draft a sample email to a parent about a student's academic or behavioral progress and present a final capstone project."
        }
    ],
  },
  {
    slug: "secondary-teacher-license",
    title: "Secondary Teacher License Program (Grades 9–12)",
    description: "Prepare to teach your subject at an advanced level and guide students toward their future careers while meeting all requirements for the secondary teacher license.",
    longDescription: "This advanced online program is for educators who are, or want to become, subject specialists in high school (Grades 9-12). Our curriculum is designed to meet all requirements for the secondary teacher license in Pakistan, preparing you to teach your subject at an advanced level and guide students toward their future careers.",
    icon: <Ribbon className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring & Current High School Subject Teachers",
    focusArea: "High School Specialization",
    chartData: {
      labels: ['Advanced Pedagogy & Curriculum', 'Assessment & Exam Prep', 'Critical Thinking & Technology', 'Counseling & Professionalism'],
      data: [37.5, 25, 25, 12.5],
    },
    learningOutcomes: [
      "Master advanced instructional strategies in a chosen subject specialization.",
      "Design curriculum and assessments aligned with high school examination boards.",
      "Foster critical thinking, inquiry, and academic rigor among older students.",
      "Provide foundational college and career guidance to high schoolers.",
      "Prepare students effectively for university entrance and standardized tests."
    ],
    faqs: [
      {
          question: "What is a teacher license in Pakistan?",
          answer: "A teacher's license in Pakistan is a mandatory certification to ensure only qualified and skilled teachers are in the profession. It aims to raise the standard of education across schools and promote professionalism. The implementation is in progress across the country, with some provinces like Punjab making it mandatory starting in 2025."
      },
      {
          question: "How do I get a secondary teacher license?",
          answer: "The process generally involves meeting basic qualifications (such as a B.Ed. or relevant Master's degree), and passing a licensing test that assesses your advanced subject-specific knowledge and pedagogical skills for the secondary level (grades 9-12). This program is designed to cover all required competencies."
      },
      {
          question: "What does the licensing test include?",
          answer: "The test typically involves a written examination based on your specialized subject within the high school curriculum (Classes 9-12), which assesses your depth of knowledge and ability to teach complex topics. Some provinces may also require an interview or performance-based assessment."
      },
      {
          question: "Why is this program important for my license?",
          answer: "Our program is specifically designed for subject specialists, covering the advanced pedagogical content knowledge (PCK), curriculum design for examination boards, and assessment strategies required for the secondary license. We prepare you not just to pass the test, but to excel as a high school educator."
      }
    ],
    courseData: [
        {
            title: "The Late Adolescent Learner (Ages 15-18)",
            objectives: [
                "Analyze the final stages of cognitive development (Formal Operational Stage) and abstract thought.",
                "Understand the psychological challenges of identity, autonomy, and preparing for adulthood.",
                "Develop strategies to foster a mature, respectful, and academically rigorous high school environment."
            ],
            topics: [
                "Abstract Reasoning and Hypothetical Thinking.",
                "Advanced Identity Formation and Future Orientation.",
                "Peer vs. Adult Relationships.",
                "Managing Stress and Academic Pressure."
            ],
            activity: "Develop a case study of a Grade 11 student, focusing on their academic goals, social pressures, and career aspirations."
        },
        {
            title: "Advanced Subject-Specific Pedagogy (Specialization)",
            objectives: [
                "Master advanced instructional strategies within your specific subject area (e.g., Physics, History, Literature).",
                "Design lessons that connect complex theories to real-world applications.",
                "Prepare students for the rigor of university-level study in your discipline."
            ],
            topics: [
                "Pedagogical Content Knowledge (PCK) for Specialists.",
                "Lab Work and Advanced Experiments (Sciences).",
                "Primary Source Analysis (Humanities).",
                "Advanced Problem-Solving (Mathematics)."
            ],
            activity: "Design a university-level introductory lesson for your specialized subject, tailored for Grade 12 students."
        },
        {
            title: "Curriculum Design for Specialization",
            objectives: [
                "Understand the structure and requirements of major examination boards (e.g., Matric/FSc, IGCSE, A-Levels).",
                "Design a year-long curriculum plan for a specialized subject.",
                "Develop course outlines, syllabi, and resource lists."
            ],
            topics: [
                "National and International Curriculum Frameworks.",
                "Vertical and Horizontal Curriculum Alignment.",
                "Syllabus Design and Pacing Guides.",
                "Selecting and Evaluating Instructional Materials."
            ],
            activity: "Create a detailed syllabus for one semester of a Grade 10 specialized course."
        },
        {
            title: "Advanced Assessment & Examination Strategies",
            objectives: [
                "Design valid and reliable assessments for high-stakes examinations.",
                "Develop strategies for preparing students for standardized tests.",
                "Master techniques for providing constructive feedback on complex assignments and essays."
            ],
            topics: [
                "Designing High-Stakes Assessments.",
                "Test Construction and Item Analysis.",
                "Grading for Growth vs. Grading for Evaluation.",
                "Strategies for Effective Exam Preparation."
            ],
            activity: "Create a model exam paper for a final examination, complete with a marking scheme."
        },
        {
            title: "Fostering Critical Thinking & Academic Inquiry",
            objectives: [
                "Teach students how to formulate research questions and conduct independent inquiry.",
                "Facilitate advanced discussions, Socratic seminars, and debates.",
                "Develop students' argumentation, evidence-evaluation, and logical reasoning skills."
            ],
            topics: [
                "The Research Process: From Question to Conclusion.",
                "Fostering Independent and Critical Thought.",
                "Structured Academic Controversy and Debate.",
                "Teaching Writing for Academic Purposes."
            ],
            activity: "Design and moderate a Socratic seminar on a complex topic within your subject area."
        },
        {
            title: "Technology and the 21st Century High School",
            objectives: [
                "Integrate advanced digital tools for simulation, data analysis, and research.",
                "Teach students to use technology ethically and professionally.",
                "Prepare students for the digital demands of university and the modern workplace."
            ],
            topics: [
                "Advanced Tech Tools for Subject Specialists.",
                "Digital Portfolios for University Applications.",
                "Academic Integrity in the Digital Age.",
                "Using Technology for Career Exploration."
            ],
            activity: "Create a lesson plan where students use a subject-specific software or online tool for a project."
        },
        {
            title: "College and Career Counseling Essentials",
            objectives: [
                "Understand the basics of the college application process (local and international).",
                "Provide guidance on career exploration and pathway planning.",
                "Write effective letters of recommendation."
            ],
            topics: [
                "The University Admissions Landscape.",
                "Career Counseling Theories and Tools.",
                "Writing Compelling Recommendation Letters.",
                "Supporting Students' Personal Statements and Essays."
            ],
            activity: "Critique sample university application essays and provide constructive feedback."
        },
        {
            title: "The Professional Subject Specialist & Advocate",
            objectives: [
                "Engage in professional communities of practice within your subject area.",
                "Advocate for your subject and your students within the school and wider community.",
                "Develop a plan for lifelong professional learning and growth."
            ],
            topics: [
                "The Teacher as a Subject Matter Expert.",
                "Engaging with Professional Organizations.",
                "Advocacy and Educational Leadership.",
                "Capstone: My Professional Development Plan."
            ],
            activity: "Develop a presentation on a recent development in your field and its implications for high school education."
        }
    ],
  },
  {
    slug: "capacity-development",
    title: "Institutional Capacity Development",
    description: "Our strategic development programs guide managers and leaders through everything from needs assessment and strategic planning to financial management and MEL.",
    longDescription: "This 8-week program is designed to be comprehensive, guiding managers, project leads, and public sector officials from foundational concepts to practical application. It's ideal for anyone involved in strengthening an organization from the inside out.",
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    category: "Institutional Development",
    duration: "8 Weeks",
    targetAudience: "Managers, Project Leads, NGO & Public Sector Staff",
    focusArea: "Org Development",
    chartData: {
      labels: ['Strategy & Planning (W1-3)', 'Leadership & People (W4-5)', 'Resources & MEL (W6-7)', 'Synthesis & Outreach (W8)'],
      data: [37.5, 25, 25, 12.5],
    },
    learningOutcomes: [
      "Conduct a comprehensive institutional needs assessment to identify capacity gaps.",
      "Design and implement a strategic Capacity Development Plan with clear, measurable objectives.",
      "Apply principles of good governance and effective change management.",
      "Develop and manage human and financial resources for long-term sustainability.",
      "Master Monitoring, Evaluation, and Learning (MEL) to track progress and ensure impact."
    ],
    courseData: [
      {
          title: "Foundations of Institutional Capacity Development",
          objectives: [
              "Understand the key terminology and frameworks of ICD.",
              "Explain why capacity development is critical for any organization.",
              "Identify the different levels of capacity (individual, organizational, enabling environment)."
          ],
          topics: [
              "Defining 'Institution' and 'Capacity'.",
              "Core Concepts and Principles of ICD.",
              "The 5 Core Capabilities Framework (5Cs).",
              "Importance of ICD for sustainable growth."
          ],
          activity: "Analyze a case study of a successful (or unsuccessful) ICD initiative to identify key factors."
      },
      {
          title: "Assessing Institutional Needs and Gaps",
          objectives: [
              "Select appropriate tools to conduct a comprehensive capacity assessment.",
              "Analyze assessment data to pinpoint critical capacity gaps.",
              "Map key stakeholders and their influence."
          ],
          topics: [
              "Methodologies for Capacity Assessment (SWOT, PESTLE).",
              "Tools for needs assessment (surveys, interviews).",
              "Identifying and prioritizing capacity gaps.",
              "Stakeholder analysis and mapping."
          ],
          activity: "Develop a basic capacity assessment plan for a hypothetical organization."
      },
      {
          title: "Designing & Planning ICD Strategies",
          objectives: [
              "Formulate a clear vision and strategic objectives for an ICD plan.",
              "Design a logical and actionable Capacity Development Plan.",
              "Identify potential resources and develop a preliminary budget."
          ],
          topics: [
              "Moving from assessment to strategy.",
              "Developing a Theory of Change for ICD.",
              "Creating a Capacity Development Plan.",
              "Resource mobilization and budgeting."
          ],
          activity: "Draft a one-page strategic plan for an ICD intervention based on the Week 2 assessment."
      },
      {
          title: "Leadership, Governance, and Change Management",
          objectives: [
              "Identify leadership qualities that foster institutional strengthening.",
              "Apply principles of good governance to organizational practices.",
              "Develop a basic change management and communication plan."
          ],
          topics: [
              "The role of transformational leadership in ICD.",
              "Principles of good governance.",
              "Managing organizational change effectively.",
              "Building a culture of continuous improvement."
          ],
          activity: "Role-play a scenario involving resistance to a new organizational policy."
      },
      {
          title: "Developing Human Resources",
          objectives: [
              "Outline a strategy for human resource development.",
              "Differentiate between training, coaching, and mentoring.",
              "Design a simple performance feedback system."
          ],
          topics: [
              "Talent management: attraction, retention, development.",
              "Effective training, coaching, and mentorship programs.",
              "Performance management systems.",
              "Knowledge management & learning organizations."
          ],
          activity: "Create an outline for a mentorship program for new employees."
      },
      {
          title: "Financial Management and Sustainability",
          objectives: [
              "Understand key financial documents and budgeting processes.",
              "Identify strategies to enhance financial sustainability.",
              "Describe the key components of a grant proposal."
          ],
          topics: [
              "Fundamentals of financial planning and budgeting.",
              "Financial controls, reporting, and accountability.",
              "Strategies for financial sustainability.",
              "Basics of grant writing and donor relations."
          ],
          activity: "Review a sample budget and identify areas for cost-saving or investment."
      },
      {
          title: "Monitoring, Evaluation, and Learning (MEL)",
          objectives: [
              "Design a simple MEL plan for a capacity development project.",
              "Develop relevant and measurable indicators (KPIs).",
              "Understand how to use data for adaptive management."
          ],
          topics: [
              "Developing a MEL Framework for ICD.",
              "Setting Key Performance Indicators (KPIs).",
              "Data collection methods (quantitative & qualitative).",
              "Using evaluation findings for reporting."
          ],
          activity: "For a given ICD objective, develop three distinct KPIs to measure its success."
      },
      {
          title: "Partnerships, Networking, and Capstone Project",
          objectives: [
              "Develop a strategy for engaging with external partners.",
              "Integrate all course concepts into a single, cohesive plan.",
              "Present a final ICD plan with confidence."
          ],
          topics: [
              "Building and maintaining strategic partnerships.",
              "Effective networking and communication.",
              "Advocacy and influencing the enabling environment.",
              "Course wrap-up and reflection."
          ],
          activity: "Finalize and present a comprehensive Institutional Capacity Development Plan for an organization of choice."
      }
    ],
  },
  {
    slug: "technology-integration-in-teaching",
    title: "Technology Integration in Teaching (TIT)",
    description: "This program empowers educators with practical, hands-on skills to integrate technology into planning, delivery, and assessment.",
    longDescription: "The transition from traditional teaching to technology-enabled instruction is no longer optional—it’s essential. This program empowers educators with practical, hands-on skills to integrate technology into planning, delivery, and assessment, aligning with Pakistan’s Digital Education Framework 2030 and SDG 4: Quality Education.",
    icon: <Computer className="w-8 h-8 text-primary" />,
    category: "Technology & AI",
    duration: "8 Weeks",
    targetAudience: "Teachers, Coordinators, Head Teachers, and Lecturers",
    focusArea: "Digital Pedagogy",
    chartData: {
      labels: ['Digital Pedagogy & Platforms (W1-2)', 'Design & Collaboration (W3-4)', 'Assessment & Multimedia (W5-7)', 'Capstone (W8)'],
      data: [25, 25, 37.5, 12.5],
    },
    learningOutcomes: [
      "Integrate digital tools for lesson planning, delivery, and feedback.",
      "Create and manage online learning environments using Moodle, Google Classroom, and MS Teams.",
      "Design and implement blended learning models effectively.",
      "Use collaboration tools (Zoom, Padlet, Google Docs) to enhance interaction.",
      "Conduct online assessments and provide data-driven feedback.",
      "Design instructional multimedia resources using Canva, PowerPoint, and Edpuzzle."
    ],
    courseData: [
        {
            title: "Introduction to Digital Pedagogy & Technology in Education",
            objectives: [
                "Understand the fundamentals of digital pedagogy.",
                "Reflect on current teaching styles and identify areas for tech integration.",
                "Complete a baseline test to gauge digital competency."
            ],
            topics: [
                "Digital Pedagogy Orientation",
                "Baseline digital competency test",
                "Icebreaker activities",
                "Reflection on personal teaching styles"
            ],
            activity: "Complete a reflection sheet on your current use of technology in the classroom."
        },
        {
            title: "Using Online Learning Platforms",
            objectives: [
                "Set up and manage online classes in Moodle, Google Classroom, and MS Teams.",
                "Create and grade assignments within an LMS.",
                "Organize course content and resources effectively."
            ],
            topics: [
                "Learning Management Systems (LMS) Deep Dive",
                "Creating online class spaces",
                "Managing assignments and grading",
                "Organizing digital resources"
            ],
            activity: "Set up a sample course in the LMS of your choice, including a welcome announcement and one assignment."
        },
        {
            title: "Designing Blended Learning Environments",
            objectives: [
                "Understand various blended learning models (e.g., Flipped Classroom, Station Rotation).",
                "Design a lesson plan that combines in-person and online activities.",
                "Create interactive content for the online portion of a blended lesson."
            ],
            topics: [
                "Models of Blended Learning",
                "Interactive Lesson Design",
                "Building blended modules",
                "Combining physical and online teaching"
            ],
            activity: "Submit a blended learning lesson plan for a single class session."
        },
        {
            title: "Digital Collaboration Tools",
            objectives: [
                "Facilitate virtual discussions and brainstorming sessions.",
                "Manage collaborative projects using shared documents.",
                "Foster a sense of community in an online space."
            ],
            topics: [
                "Virtual Communication & Collaboration",
                "Conducting virtual discussions",
                "Managing shared document projects",
                "Tools: MS Teams, Padlet, Google Docs"
            ],
            activity: "Lead a 20-minute discussion forum activity on a given topic."
        },
        {
            title: "Online Assessment & Feedback Strategies",
            objectives: [
                "Design effective and engaging online quizzes and formative assessments.",
                "Analyze assessment results to inform instruction.",
                "Provide timely and constructive feedback using digital tools."
            ],
            topics: [
                "Digital Assessment Design",
                "Creating online quizzes",
                "Analyzing assessment results",
                "Tools: Google Forms, Quizizz"
            ],
            activity: "Design a 10-question online quiz with at least three different question types."
        },
        {
            title: "Feedback & Learning Analytics",
            objectives: [
                "Interpret data from LMS dashboards to track student progress.",
                "Use learning analytics to identify at-risk students.",
                "Develop data-driven intervention strategies."
            ],
            topics: [
                "Introduction to Learning Analytics",
                "Using LMS dashboards for student tracking",
                "Data-driven feedback",
                "Tools: Power BI, Excel"
            ],
            activity: "Analyze a sample student data set and write a short report on your findings and recommended actions."
        },
        {
            title: "Instructional Multimedia Design",
            objectives: [
                "Create a short, effective instructional video.",
                "Design interactive slides with embedded questions and activities.",
                "Apply basic principles of visual design to educational materials."
            ],
            topics: [
                "Creating Instructional Videos",
                "Designing Interactive Presentations",
                "Visual design principles for educators",
                "Tools: Edpuzzle, Canva, PowerPoint"
            ],
            activity: "Create a 5-minute interactive video lesson using a tool like Edpuzzle."
        },
        {
            title: "Capstone Project: ‘My Digital Classroom’",
            objectives: [
                "Synthesize all course learnings into a comprehensive digital classroom project.",
                "Design a complete unit of instruction that is technology-rich.",
                "Present the final project to peers for feedback."
            ],
            topics: [
                "Final Project Showcase",
                "Building the 'My Digital Classroom' project",
                "Peer review and feedback",
                "Final presentation and course wrap-up"
            ],
            activity: "Present your final 'My Digital Classroom' project, demonstrating your mastery of the course objectives."
        }
    ],
  },
  {
    slug: "instructional-design",
    title: "Advanced Instructional Design",
    description: "Go deep into learning theories and models (ADDIE, SAM) to build compelling content for online, in-person, and blended formats.",
    longDescription: "This advanced course takes you deep into the world of instructional design. You'll learn to apply proven learning theories and models (like ADDIE and SAM) to build compelling content for online, in-person, and blended formats. You will master the skills to create learning that is not just informative, but also memorable, engaging, and impactful.",
    icon: <DraftingCompass className="w-8 h-8 text-primary" />,
    category: "Advanced Skills",
    duration: "8 Weeks",
    targetAudience: "Instructional designers, corporate trainers, and educators.",
    focusArea: "Instructional Design",
    chartData: {
      labels: ['Core Platforms & Design (W1-4)', 'AI & Data Analytics (W5-6)', 'Strategy & Leadership (W7-8)'],
      data: [50, 25, 25],
    },
    learningOutcomes: [
      "Apply learning theories (e.g., ADDIE, SAM) to create structured and effective courses.",
      "Design engaging and interactive learning activities for any subject matter.",
      "Develop comprehensive storyboards and design documents for e-learning projects.",
      "Create valid and reliable assessments that measure learning outcomes.",
      "Build a professional portfolio of instructional design projects."
    ],
    courseData: [
        {
            title: "Foundations of Digital Education",
            objectives: [
                "Understand the landscape of modern educational technology.",
                "Evaluate different models of blended and online learning.",
                "Identify key principles of digital citizenship and online safety."
            ],
            topics: [
                "The Evolution of EdTech.",
                "Blended vs. Online Learning Models.",
                "Digital Citizenship & Ethics.",
                "Selecting Appropriate Digital Tools."
            ],
            activity: "Analyze a case study of a school's transition to a blended learning model."
        },
        {
            title: "Mastering the Learning Management System (LMS)",
            objectives: [
                "Compare major LMS platforms (e.g., Moodle, Canvas, Google Classroom).",
                "Design an effective course structure within an LMS.",
                "Manage users, content, and assessments in an LMS environment."
            ],
            topics: [
                "LMS Platform Deep Dive.",
                "Course Design & Navigation.",
                "Content Integration and Management.",
                "Assessment and Gradebook Tools."
            ],
            activity: "Build a mini-course shell in a sandbox LMS environment."
        },
        {
            title: "Designing for Blended & Online Learning",
            objectives: [
                "Apply instructional design principles to online environments.",
                "Create engaging synchronous and asynchronous learning activities.",
                "Foster community and interaction in virtual classrooms."
            ],
            topics: [
                "Instructional Design for Online Learning.",
                "Engaging Asynchronous Activities.",
                "Facilitating Live Virtual Sessions.",
                "Building Online Community."
            ],
            activity: "Design a complete one-week blended learning module."
        },
        {
            title: "Creating Engaging Digital Content",
            objectives: [
                "Utilize tools for creating instructional videos and screencasts.",
                "Develop interactive presentations and digital materials.",
                "Understand principles of Universal Design for Learning (UDL) in content creation."
            ],
            topics: [
                "Video Production & Screencasting.",
                "Interactive Presentation Tools.",
                "Creating Digital Assessments & Quizzes.",
                "Accessibility and UDL."
            ],
            activity: "Produce a short instructional video on a topic of your choice."
        },
        {
            title: "AI in Education: Personalization and Tools",
            objectives: [
                "Explore the role of AI in personalizing learning paths.",
                "Evaluate various AI-powered educational tools for students and teachers.",
                "Understand the ethical considerations of using AI in education."
            ],
            topics: [
                "Introduction to AI in Education.",
                "AI for Personalized Learning.",
                "AI-Powered Tutoring and Assessment Tools.",
                "Ethical Implications and Data Privacy."
            ],
            activity: "Review and critique an AI-powered educational app."
        },
        {
            title: "Data & Analytics for Student Success",
            objectives: [
                "Interpret data from LMS and other educational platforms.",
                "Use learning analytics to identify at-risk students.",
                "Make data-informed instructional decisions."
            ],
            topics: [
                "Fundamentals of Learning Analytics.",
                "Visualizing Educational Data.",
                "From Data to Actionable Insights.",
                "Data-Driven Instruction."
            ],
            activity: "Analyze a sample student data set to identify trends and propose interventions."
        },
        {
            title: "Implementing EdTech: Strategy & Change Management",
            objectives: [
                "Develop a strategic plan for technology integration.",
                "Lead effective professional development for staff.",
                "Manage change and overcome resistance to new technologies."
            ],
            topics: [
                "Creating an EdTech Vision & Strategy.",
                "Effective Professional Development Models.",
                "Change Management Principles.",
                "Budgeting for Technology."
            ],
            activity: "Draft a professional development plan for a new tech initiative."
        },
        {
            title: "Leading Digital Transformation & Capstone Project",
            objectives: [
                "Synthesize course concepts into a comprehensive digital transformation plan.",
                "Develop skills for advocating for technology initiatives.",
                "Present a strategic EdTech plan with confidence."
            ],
            topics: [
                "The Role of the EdTech Leader.",
                "Building a Culture of Innovation.",
                "Communicating the Vision.",
                "Capstone Project Development."
            ],
            activity: "Finalize and present a comprehensive Digital Transformation Plan for an educational institution."
        }
    ],
  },
  {
    slug: "leadership-workshops",
    title: "Educational Leadership Program",
    description: "For current and aspiring school leaders, this program covers strategic planning, instructional leadership, and data-driven decision-making to build a culture of excellence.",
    longDescription: "This program is for current and aspiring school leaders. Over 8 weeks, we'll cover essential skills like strategic planning, instructional leadership, data-driven decision-making, and change management. Our goal is to empower you to lead with confidence and build a culture of excellence at your institution.",
    icon: <Crown className="w-8 h-8 text-primary" />,
    category: "Institutional Development",
    duration: "8 Weeks",
    targetAudience: "Principals, Deans, Department Heads, & Managers",
    focusArea: "Leadership",
    chartData: {
        labels: ['Vision & Culture (W1-3)', 'People & Teams (W4)', 'Data & Resources (W5, W7)', 'Communication & Change (W6, W8)'],
        data: [37.5, 12.5, 25, 25],
    },
    learningOutcomes: [
        "Develop and articulate a compelling vision for your team or institution.",
        "Lead change initiatives effectively and manage resistance.",
        "Implement data-driven strategies to improve performance and outcomes.",
        "Foster a positive and collaborative team culture.",
        "Enhance your communication and interpersonal leadership skills."
    ],
    courseData: [
        {
            title: "The Modern Educational Leader",
            objectives: [
                "Define the characteristics of a transformational leader in education.",
                "Understand the shift from manager to instructional leader.",
                "Develop a personal leadership philosophy and vision."
            ],
            topics: [
                "Defining Leadership in the 21st Century",
                "Instructional Leadership vs. Administrative Management",
                "Developing Your Personal Leadership Vision",
                "Ethical Leadership and Decision Making"
            ],
            activity: "Draft a personal leadership philosophy statement."
        },
        {
            title: "Cultivating a Positive School Culture",
            objectives: [
                "Identify the key elements of a positive and inclusive school culture.",
                "Develop strategies to build trust and collaboration among staff.",
                "Implement practices that promote student well-being and a sense of belonging."
            ],
            topics: [
                "The Leader's Role in Shaping Culture",
                "Building a Collaborative and Trusting Environment",
                "Fostering Student Agency and Voice",
                "Strategies for Inclusive School Practices"
            ],
            activity: "Create an action plan to address one aspect of school culture needing improvement."
        },
        {
            title: "Strategic Planning and Vision Setting",
            objectives: [
                "Conduct a needs assessment for your institution.",
                "Develop a clear, actionable strategic plan with measurable goals.",
                "Communicate the strategic vision effectively to all stakeholders."
            ],
            topics: [
                "From Vision to Strategic Plan",
                "Data Collection and Needs Analysis (SWOT)",
                "Goal Setting with SMART Objectives",
                "Communicating and Championing the Vision"
            ],
            activity: "Draft a mini-strategic plan for a specific school improvement goal."
        },
        {
            title: "Leading High-Performing Teams",
            objectives: [
                "Apply effective strategies for teacher observation and feedback.",
                "Design and lead impactful professional development.",
                "Develop systems for distributive leadership and teacher empowerment."
            ],
            topics: [
                "Principles of Effective Team Leadership",
                "Coaching and Mentoring for Teacher Growth",
                "Leading Professional Learning Communities (PLCs)",
                "Delegation and Empowerment Strategies"
            ],
            activity: "Role-play a constructive feedback conversation with a teacher."
        },
        {
            title: "Data-Driven Decision Making",
            objectives: [
                "Identify key sources of school data (academic, behavioral, etc.).",
                "Analyze data to identify trends and root causes.",
                "Use data to inform instructional changes and resource allocation."
            ],
            topics: [
                "Types of School Data and Their Uses",
                "Introduction to Data Analysis for Leaders",
                "Using Data to Drive School Improvement Cycles",
                "Presenting Data to Staff and Community"
            ],
            activity: "Analyze a sample data set to identify a problem of practice and propose solutions."
        },
        {
            title: "Effective Communication and Community Engagement",
            objectives: [
                "Develop strategies for clear and consistent communication with all stakeholders.",
                "Build strong partnerships with parents and the wider community.",
                "Manage difficult conversations and conflict resolution."
            ],
            topics: [
                "Strategic Communication Planning",
                "Building Parent and Community Partnerships",
                "Conflict Resolution and Mediation Skills",
                "Leveraging Digital Tools for Communication"
            ],
            activity: "Draft a communication plan for a new school-wide initiative."
        },
        {
            title: "Managing Resources and Operations",
            objectives: [
                "Understand the fundamentals of school budgeting and finance.",
                "Develop efficient systems for school operations and safety.",
                "Align resource allocation with strategic priorities."
            ],
            topics: [
                "Budgeting for School Leaders",
                "Human Resource Management Basics",
                "Ensuring a Safe and Orderly Learning Environment",
                "Technology and Facilities Management"
            ],
            activity: "Prioritize a list of budget requests based on a strategic plan."
        },
        {
            title: "Leading Change and Your Leadership Capstone",
            objectives: [
                "Apply change management models to a school-based scenario.",
                "Develop a comprehensive plan for a significant change initiative.",
                "Reflect on personal leadership growth and set future goals."
            ],
            topics: [
                "The Psychology of Organizational Change",
                "Kotter's 8-Step Change Model",
                "Sustaining Change and Continuous Improvement",
                "Capstone Project: Leading a Change Initiative"
            ],
            activity: "Present a detailed plan for a change initiative you will lead at your institution."
        }
    ],
  },
  {
    slug: "sme-corporate-training",
    title: "Corporate & SME Workforce Development",
    description: "This customizable program gives your team essential skills for modern business, covering communication, project management, and leadership to drive real growth.",
    longDescription: "This customizable 8-week program gives your team the essential skills for modern business. We cover everything from communication and teamwork to project management and leadership, all designed to boost productivity, improve performance, and drive real growth for your company.",
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    category: "Institutional Development",
    duration: "8 Weeks",
    targetAudience: "All employee levels across various industries.",
    focusArea: "Business Acumen",
    chartData: {
      labels: ['People & Communication (W1-3)', 'Growth & Operations (W4-5)', 'Finance & Leadership (W6-7)', 'Strategy (W8)'],
      data: [37.5, 25, 25, 12.5],
    },
    learningOutcomes: [
      "Address specific skill gaps within your workforce with targeted training.",
      "Improve employee engagement, motivation, and retention.",
      "Boost overall team performance and productivity.",
      "Develop future leaders from within your organization.",
      "Achieve measurable ROI on your training and development investment."
    ],
    courseData: [
        {
            title: "Foundations of Corporate Excellence",
            objectives: [
                "Understand the core functions of a modern business.",
                "Develop professional communication and etiquette skills.",
                "Set clear, actionable goals for personal and team performance."
            ],
            topics: [
                "The Modern Workplace: Culture & Expectations",
                "Effective Business Communication (Written & Verbal)",
                "Time Management and Personal Productivity",
                "Goal Setting and Performance Metrics (KPIs)"
            ],
            activity: "Develop a personal 90-day performance goal plan."
        },
        {
            title: "Teamwork and Collaboration",
            objectives: [
                "Identify the stages of team development.",
                "Implement strategies for effective team collaboration, both in-person and remote.",
                "Practice constructive feedback and conflict resolution techniques."
            ],
            topics: [
                "The Anatomy of a High-Performing Team",
                "Collaborative Tools and Technologies",
                "Giving and Receiving Constructive Feedback",
                "Conflict Resolution in the Workplace"
            ],
            activity: "Participate in a group problem-solving challenge."
        },
        {
            title: "Customer Service and Client Relations",
            objectives: [
                "Understand the principles of exceptional customer service.",
                "Develop techniques for handling difficult customers and situations.",
                "Build and maintain long-term client relationships."
            ],
            topics: [
                "The Customer-Centric Mindset",
                "Mapping the Customer Journey",
                "Effective Communication for Customer Support",
                "Building Loyalty and Retaining Clients"
            ],
            activity: "Role-play various customer service scenarios."
        },
        {
            title: "Sales and Marketing Fundamentals",
            objectives: [
                "Understand the basics of the sales funnel and marketing lifecycle.",
                "Learn to identify customer needs and position products/services effectively.",
                "Explore digital marketing channels and their uses."
            ],
            topics: [
                "Introduction to Marketing Principles",
                "Understanding the Sales Process",
                "Digital Marketing Channels (Social Media, Email, SEO)",
                "Crafting a Compelling Value Proposition"
            ],
            activity: "Develop a mini-marketing plan for a new product or service."
        },
        {
            title: "Project Management Essentials",
            objectives: [
                "Learn the fundamentals of the project lifecycle.",
                "Create a basic project plan including scope, timeline, and resources.",
                "Identify and manage project risks."
            ],
            topics: [
                "The Project Management Lifecycle (Initiation, Planning, Execution, Closure)",
                "Defining Project Scope and Deliverables",
                "Basic Scheduling and Resource Planning",
                "Risk Management and Mitigation"
            ],
            activity: "Create a project charter for a simple, well-defined project."
        },
        {
            title: "Financial Literacy for Professionals",
            objectives: [
                "Understand key financial statements (P&L, Balance Sheet).",
                "Learn the basics of budgeting and forecasting for a department.",
                "Analyze financial data to make informed business decisions."
            ],
            topics: [
                "Reading Financial Statements",
                "Departmental Budgeting and Cost Control",
                "Understanding Profitability and ROI",
                "Financial Decision-Making for Non-Finance Managers"
            ],
            activity: "Analyze a simplified P&L statement to identify trends and areas for improvement."
        },
        {
            title: "Leadership and Management Skills",
            objectives: [
                "Differentiate between leadership and management.",
                "Learn key motivational theories and how to apply them.",
                "Develop skills in delegation and employee empowerment."
            ],
            topics: [
                "Situational Leadership",
                "Motivating and Engaging Your Team",
                "Effective Delegation Techniques",
                "Coaching for Performance Improvement"
            ],
            activity: "Develop a motivational plan for a disengaged employee scenario."
        },
        {
            title: "Innovation and Strategic Thinking",
            objectives: [
                "Apply creative problem-solving techniques to business challenges.",
                "Understand the basics of strategic analysis (e.g., SWOT).",
                "Develop a proposal for a new initiative or process improvement."
            ],
            topics: [
                "Fostering a Culture of Innovation",
                "Creative Problem-Solving Models",
                "Introduction to Strategic Thinking",
                "Presenting a Business Case for a New Idea"
            ],
            activity: "Present a 'Shark Tank' style pitch for a process improvement or new business idea."
        }
    ],
  },
  {
    slug: "pedagogy-of-ai",
    title: "Pedagogy of AI for Educators",
    description: "Learn how to design learning experiences that use AI for personalization, engagement, and critical thinking to prepare your students for an AI-driven world.",
    longDescription: "This 8-week course dives into the intersection of AI and teaching. You will learn how to design learning experiences that use AI tools for personalization, engagement, and critical thinking, fully preparing your students for an AI-driven world.",
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    category: "Technology & AI",
    duration: "8 Weeks",
    targetAudience: "K-12 & Higher Education Faculty",
    focusArea: "AI in Education",
    chartData: {
      labels: ['Foundations & Prompting (W1-2)', 'Pedagogical Integration (W3-4)', 'Ethics & Assessment (W5-6)', 'Leadership & Future (W7-8)'],
      data: [25, 25, 25, 25],
    },
    learningOutcomes: [
      "Understand the fundamentals of AI and its applications in education.",
      "Design lesson plans that ethically and effectively incorporate AI tools.",
      "Use AI to create personalized learning paths for students.",
      "Foster critical thinking and AI literacy in the classroom.",
      "Evaluate AI-based educational tools for effectiveness and safety."
    ],
    courseData: [
        {
            title: "Introduction to AI in Education",
            objectives: [
                "Define Artificial Intelligence and its key branches (Machine Learning, NLP).",
                "Understand the history and evolution of AI in educational contexts.",
                "Identify the potential benefits and challenges of using AI in the classroom."
            ],
            topics: [
                "What is AI? Demystifying the Terminology",
                "A Brief History of AI in Learning",
                "Types of AI Tools for Education (Tutors, Assessment, Content)",
                "The 'Why': AI for Personalization, Efficiency, and Engagement"
            ],
            activity: "Explore and categorize three different AI-powered educational tools."
        },
        {
            title: "Prompt Engineering for Educators",
            objectives: [
                "Understand the principles of effective prompt design for generative AI.",
                "Craft prompts to generate lesson plans, materials, and assessments.",
                "Develop strategies for teaching students how to interact with AI models effectively."
            ],
            topics: [
                "The Art and Science of the Prompt",
                "Crafting Prompts for Content Creation",
                "Using AI for Differentiated Instruction Ideas",
                "Teaching Prompt Literacy to Students"
            ],
            activity: "Use an AI model to generate a complete lesson plan for a topic of your choice, iterating on your prompts for better results."
        },
        {
            title: "AI for Personalized Learning Paths",
            objectives: [
                "Explore how AI can be used to create adaptive learning experiences.",
                "Analyze data from AI tools to understand student progress.",
                "Design a simple personalized learning activity using an AI tool."
            ],
            topics: [
                "From Differentiation to Personalization",
                "Adaptive Learning Platforms",
                "Using AI-generated data to inform instruction",
                "Balancing AI-driven paths with teacher guidance"
            ],
            activity: "Design a choice board activity where options are generated or supported by an AI tool."
        },
        {
            title: "Integrating AI into Core Subjects",
            objectives: [
                "Identify subject-specific applications for AI in STEM, humanities, and arts.",
                "Develop lesson activities that use AI as a tool for inquiry and creation.",
                "Critically evaluate the suitability of AI tools for different learning goals."
            ],
            topics: [
                "AI as a Research Assistant in History & Literature",
                "AI for Data Analysis and Visualization in Science & Math",
                "AI as a Creative Partner in Art & Music",
                "AI for Language Learning and Practice"
            ],
            activity: "Adapt an existing lesson plan to include a meaningful AI-based activity."
        },
        {
            title: "Ethical AI in the Classroom",
            objectives: [
                "Identify key ethical concerns related to AI, including bias, privacy, and academic integrity.",
                "Develop classroom policies for the responsible use of AI.",
                "Facilitate student discussions about the societal impact of AI."
            ],
            topics: [
                "Algorithmic Bias and its Impact on Equity",
                "Student Data Privacy in the Age of AI",
                "Redefining Academic Integrity and Plagiarism",
                "Fostering Critical Conversations about AI Ethics"
            ],
            activity: "Develop a classroom 'AI Use' policy or honor code."
        },
        {
            title: "Assessing Student Work in the Age of AI",
            objectives: [
                "Rethink assessment design to prioritize critical thinking and process over final product.",
                "Utilize AI tools to provide faster and more targeted feedback.",
                "Design 'AI-proof' assignments that measure genuine understanding."
            ],
            topics: [
                "The Impact of Generative AI on Traditional Assessments",
                "Process-Based vs. Product-Based Assessment",
                "Using AI for Formative Feedback and Scaffolding",
                "Designing Assessments that Require Higher-Order Thinking"
            ],
            activity: "Redesign a traditional essay assignment to be more resilient to generative AI and to focus on the writing process."
        },
        {
            title: "AI as a Teacher's Assistant",
            objectives: [
                "Leverage AI tools to automate administrative tasks (e.g., emails, report comments).",
                "Use AI to generate instructional materials, rubrics, and examples.",
                "Explore AI for professional development and lifelong learning."
            ],
            topics: [
                "AI for Workflow Automation",
                "Generating Rubrics and Exemplars",
                "AI as a Brainstorming Partner for Professional Growth",
                "Staying Current with AI in Education"
            ],
            activity: "Use an AI tool to draft communications to parents about an upcoming class project."
        },
        {
            title: "Designing the AI-Enhanced Classroom of the Future",
            objectives: [
                "Synthesize course concepts into a cohesive vision for an AI-enhanced classroom.",
                "Develop a plan for introducing AI tools and pedagogy to colleagues.",
                "Create a capstone project that demonstrates mastery of AI pedagogy."
            ],
            topics: [
                "Vision for the Future of Learning with AI",
                "Leading AI Integration in Your School",
                "Advocating for Responsible AI Adoption",
                "Capstone Project: My AI-Integrated Unit Plan"
            ],
            activity: "Finalize and present a comprehensive unit plan that deeply and ethically integrates AI tools and pedagogy."
        }
    ],
  },
  {
    slug: "ai-in-assessment",
    title: "AI in Assessment",
    description: "Learn how to use AI for faster feedback and smarter grading, ensuring you can evaluate student learning in a way that is fair, efficient, and meaningful.",
    longDescription: "Over 8 weeks, this course shows you how to use AI to create, deliver, and analyze student assessments. You'll learn how to implement AI-powered tools for faster feedback and smarter grading, ensuring you can evaluate student learning in a way that is fair, efficient, and meaningful.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    category: "Technology & AI",
    duration: "8 Weeks",
    targetAudience: "Teachers, Assessment Coordinators, & Curriculum Developers",
    focusArea: "Assessment & AI",
    chartData: {
      labels: ['Assessment Design & Ethics (W1-2, 8)', 'AI for Feedback & Grading (W3-4)', 'Data, Peers & Portfolios (W5-7)'],
      data: [37.5, 25, 37.5],
    },
    learningOutcomes: [
      "Leverage AI to automate grading and provide instant, targeted feedback.",
      "Design robust assessments that measure higher-order thinking in the AI era.",
      "Analyze student performance data to identify learning gaps and inform instruction.",
      "Understand and mitigate the ethical implications of using AI in student evaluation.",
      "Reduce administrative workload related to assessment and grading."
    ],
    courseData: [
        {
            title: "Rethinking Assessment in the AI Era",
            objectives: [
                "Analyze the impact of generative AI on traditional assessment methods.",
                "Distinguish between assessing learning process vs. final product.",
                "Understand the ethical imperative for changing assessment practices."
            ],
            topics: [
                "The End of the Traditional Essay?",
                "Academic Integrity in the Age of AI",
                "Process vs. Product: A New Assessment Paradigm",
                "Foundational Ethics of AI in Evaluation"
            ],
            activity: "Critique a traditional assessment task and identify its vulnerabilities to AI."
        },
        {
            title: "Designing AI-Resilient Assessments",
            objectives: [
                "Design assessment tasks that require higher-order thinking skills.",
                "Incorporate in-class activities, oral presentations, and group work.",
                "Focus on unique, personalized prompts that require critical self-reflection."
            ],
            topics: [
                "Higher-Order Thinking: Beyond Bloom's Taxonomy",
                "The Power of In-Class, Time-Bound Tasks",
                "Designing for Oral Defense and Presentation",
                "Crafting Prompts that Elicit Personal Voice and Experience"
            ],
            activity: "Redesign a traditional research paper assignment to be 'AI-resilient'."
        },
        {
            title: "AI for Automated and Efficient Feedback",
            objectives: [
                "Evaluate various AI tools for providing instant formative feedback.",
                "Use AI to analyze writing for grammar, style, and structure.",
                "Develop strategies for teaching students to use AI feedback effectively."
            ],
            topics: [
                "The Role of AI in Formative vs. Summative Feedback",
                "Grammar and Style Checkers on Steroids",
                "Tools for Analyzing Argument Structure and Cohesion",
                "Teaching Students to be Critical Consumers of AI Feedback"
            ],
            activity: "Use an AI tool to provide feedback on a sample piece of student writing and evaluate the quality of the feedback."
        },
        {
            title: "Creating Rubrics and Grading with AI",
            objectives: [
                "Use AI to generate detailed, task-specific rubrics.",
                "Train AI tools to assist in applying rubrics to student work.",
                "Understand the limitations and biases of AI-assisted grading."
            ],
            topics: [
                "AI as a Rubric Co-designer",
                "Fine-tuning AI for Consistent Grading Assistance",
                "The 'Human-in-the-Loop' Principle",
                "Bias and Fairness in Automated Scoring"
            ],
            activity: "Generate a rubric with an AI tool and then refine it based on pedagogical principles."
        },
        {
            title: "Data Analysis and Performance Insights",
            objectives: [
                "Use AI to analyze class-wide assessment data to identify common misconceptions.",
                "Track individual student progress and identify at-risk learners.",
                "Generate reports and visualizations to share insights with stakeholders."
            ],
            topics: [
                "From Grades to Insights: AI-Powered Learning Analytics",
                "Identifying Patterns in Student Performance",
                "Early-Warning Systems for Student Support",
                "Visualizing Data for Departmental and Parent Meetings"
            ],
            activity: "Analyze a sample dataset of student scores to identify a class-wide learning gap and propose an intervention."
        },
        {
            title: "AI in Peer and Self-Assessment",
            objectives: [
                "Structure peer assessment activities that are scaffolded by AI.",
                "Guide students in using AI for self-assessment and goal setting.",
                "Facilitate reflective practices on the learning process."
            ],
            topics: [
                "AI as a 'Third Reviewer' in Peer Feedback",
                "Tools for AI-Facilitated Self-Reflection",
                "Setting SMART Goals with an AI Coach",
                "Metacognition and Learning How to Learn"
            ],
            activity: "Design a peer review activity where students use an AI tool to help them provide structured feedback."
        },
        {
            title: "Specialized Assessments: Portfolios and Performance Tasks",
            objectives: [
                "Explore how AI can assist in the creation and evaluation of digital portfolios.",
                "Design complex performance tasks that integrate AI tools.",
                "Assess collaborative projects and individual contributions."
            ],
            topics: [
                "AI for Curating and Reflecting on Portfolio Artifacts",
                "Assessing Complex, Multi-Step Projects",
                "Evaluating Collaboration and Teamwork with AI-supported tools",
                "Simulations and Game-Based Assessment"
            ],
            activity: "Outline a capstone project that requires students to use AI as a tool and submit a portfolio of their process."
        },
        {
            title: "Developing a Future-Ready Assessment Strategy",
            objectives: [
                "Synthesize course learnings into a coherent assessment philosophy.",
                "Develop an institutional policy on the use of AI in assessment.",
                "Create a plan for professional development to support colleagues."
            ],
            topics: [
                "Crafting Your Personal Assessment Philosophy",
                "Drafting an Institutional AI & Academic Integrity Policy",
                "Leading Assessment Change in Your Organization",
                "The Future of Assessment: Credentials, Badges, and Lifelong Learning"
            ],
            activity: "Present a comprehensive plan for transforming assessment practices at a departmental or institutional level."
        }
    ],
  },
   {
    slug: "prompt-engineering-for-educators",
    title: "Prompt Engineering for Educators",
    description: "Master the art of crafting effective prompts for generative AI to create high-quality lesson plans, assessments, and engaging student activities.",
    longDescription: "This 8-week program is designed for educators who want to master the art of crafting effective prompts for generative AI. You'll learn how to generate high-quality lesson plans, assessments, and student activities, and, most importantly, how to teach your students to interact with AI models critically and ethically. This course will empower you to leverage AI as a powerful teaching assistant and creative partner.",
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    category: "Technology & AI",
    duration: "8 Weeks",
    targetAudience: "K-12 & Higher Education Faculty, Curriculum Designers",
    focusArea: "Generative AI",
    chartData: {
      labels: ['Foundations & Techniques', 'Content & Assessment Generation', 'Student-Facing Prompts', 'Advanced Applications & Ethics'],
      data: [25, 25, 25, 25],
    },
    learningOutcomes: [
      "Understand the core principles of effective prompt engineering.",
      "Craft precise prompts to generate lesson plans, rubrics, and differentiated materials.",
      "Use advanced prompting techniques like personas, chain-of-thought, and few-shot examples.",
      "Design activities that teach students how to use generative AI as a learning tool.",
      "Critically evaluate AI outputs and understand the ethical implications of prompt design."
    ],
    courseData: [
        {
            title: "Foundations of Prompt Engineering",
            objectives: [
                "Define prompt engineering and its importance in interacting with generative AI.",
                "Understand the basic components of a prompt: role, task, context, format.",
                "Practice writing clear and concise instructions for an AI model."
            ],
            topics: [
                "What is a Large Language Model (LLM)?",
                "The Anatomy of an Effective Prompt",
                "Clarity, Context, and Constraints",
                "Iterative Prompting: Refining Your Requests"
            ],
            activity: "Write and refine a series of prompts to get an AI to explain a complex topic to a 5th grader."
        },
        {
            title: "Advanced Prompting Techniques",
            objectives: [
                "Utilize personas to guide the AI's tone and style.",
                "Implement few-shot prompting by providing examples.",
                "Use chain-of-thought and step-by-step instructions for complex tasks.",
                "Learn to set constraints and define the desired output format (e.g., JSON, tables)."
            ],
            topics: [
                "Persona Pattern: 'Act as a...'",
                "Few-Shot Prompting: Providing Examples",
                "Chain-of-Thought and Step-by-Step Reasoning",
                "Defining Output Structure (Markdown, JSON)"
            ],
            activity: "Create a prompt that uses a persona and a few-shot example to generate a specific type of poem."
        },
        {
            title: "Generating Lesson Plans and Curriculum",
            objectives: [
                "Craft prompts to generate complete, standards-aligned lesson plans.",
                "Use AI to brainstorm project-based learning ideas and driving questions.",
                "Generate differentiated activities for diverse learners from a single core prompt."
            ],
            topics: [
                "Prompting for Aligned Lesson Plans",
                "AI as a Brainstorming Partner for Curriculum Development",
                "Generating Differentiated Content and Activities",
                "Creating Thematic Units and Pacing Guides"
            ],
            activity: "Generate a full lesson plan for a 45-minute class, including objectives, activities, and assessments, using a detailed prompt."
        },
        {
            title: "Creating Assessments and Rubrics with AI",
            objectives: [
                "Generate a variety of assessment questions (MCQ, short answer, essay).",
                "Create detailed and objective grading rubrics for any assignment.",
                "Use AI to generate exemplar student responses for calibration."
            ],
            topics: [
                "Prompting for Different Question Types",
                "The Art of the AI-Generated Rubric",
                "Creating Worked Examples and Exemplars",
                "AI for Formative and Summative Assessment Ideas"
            ],
            activity: "Generate a comprehensive rubric for a research project, specifying criteria, levels, and descriptors."
        },
        {
            title: "Teaching Students to Prompt",
            objectives: [
                "Develop strategies for introducing generative AI to students ethically.",
                "Design lesson plans that teach students how to write effective prompts.",
                "Foster critical thinking by having students evaluate and critique AI responses."
            ],
            topics: [
                "AI Literacy for Students",
                "Scaffolding Prompting Skills by Grade Level",
                "Activities for 'Critiquing the AI'",
                "Using AI as a Research and Brainstorming Tool"
            ],
            activity: "Create a lesson plan designed to teach middle school students the basics of crafting a good prompt."
        },
        {
            title: "AI as a Personalized Tutor and Feedback Tool",
            objectives: [
                "Design prompts that turn the AI into a Socratic tutor.",
                "Use AI to provide targeted, constructive feedback on student writing.",
                "Explore AI tools that create personalized practice sets for students."
            ],
            topics: [
                "Prompting for Socratic Dialogue",
                "AI-Powered Writing Feedback",
                "Adaptive Practice with AI",
                "The AI as a 'Study Buddy'"
            ],
            activity: "Craft a prompt that instructs the AI to act as a supportive tutor, guiding a student through a math problem without giving the answer directly."
        },
        {
            title: "Creative and Unconventional Uses of Prompts in Education",
            objectives: [
                "Use AI to generate creative writing prompts, role-playing scenarios, and debate topics.",
                "Explore the use of AI in art, music, and design education.",
                "Brainstorm innovative applications of generative AI for your specific subject area."
            ],
            topics: [
                "AI as a Creative Partner",
                "Generating Simulations and Role-Playing Scenarios",
                "Co-creating Art and Music with AI",
                "Gamifying Learning with AI-generated Content"
            ],
            activity: "Use an AI to generate three different debate topics for a history class, complete with pro and con arguments for each."
        },
        {
            title: "Ethics, Bias, and the Future of Prompting",
            objectives: [
                "Analyze the inherent biases in LLMs and how they manifest in responses.",
                "Develop strategies to mitigate bias in both prompts and AI outputs.",
                "Synthesize course learnings into a personal and professional framework for using AI in education."
            ],
            topics: [
                "Understanding and Identifying AI Bias",
                "Ethical Prompting and Responsible Use",
                "The Future of Human-AI Collaboration in Education",
                "Capstone: Your Personal AI Pedagogy and Prompting Guide"
            ],
            activity: "Develop a personal 'Ethical AI Use' charter for your classroom or institution."
        }
    ],
  },
  {
    slug: "digital-citizenship",
    title: "Digital Citizenship",
    description: "Learn how to guide young people on everything from media literacy and online safety to digital etiquette, helping them become responsible and positive digital natives.",
    longDescription: "This 8-week program is for educators, parents, and leaders who want to teach and model good digital citizenship. You'll learn how to guide young people on everything from media literacy and online safety to digital etiquette, helping them become responsible and positive digital natives.",
    icon: <UserCheck className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "K-12 Educators, School Counselors, & Parents",
    focusArea: "Digital Responsibility",
    chartData: {
      labels: ['Foundations & Literacy (W1-2)', 'Safety & Etiquette (W3-5)', 'Wellness & Leadership (W6-8)'],
      data: [25, 37.5, 37.5],
    },
    learningOutcomes: [
      "Integrate digital citizenship competencies across any curriculum or environment.",
      "Teach others to critically evaluate online information and identify misinformation.",
      "Create and maintain safe, respectful, and productive online communities.",
      "Address complex issues like cyberbullying and digital footprint management.",
      "Empower students and colleagues to become positive and responsible digital leaders."
    ],
    courseData: [
        {
            title: "Foundations of Digital Citizenship",
            objectives: [
                "Define digital citizenship and its core competencies (e.g., ISTE standards).",
                "Understand the concept of a 'digital footprint' and its long-term impact.",
                "Reflect on one's own digital identity and online habits."
            ],
            topics: [
                "What it Means to be a Citizen in a Digital World",
                "The 9 Elements of Digital Citizenship",
                "Managing Your Digital Footprint and Reputation",
                "Digital Identity: The On-screen You"
            ],
            activity: "Audit and reflect on your own digital footprint across various platforms."
        },
        {
            title: "Media and Information Literacy",
            objectives: [
                "Develop strategies for evaluating the credibility of online sources.",
                "Distinguish between misinformation, disinformation, and malinformation.",
                "Understand the basics of copyright, fair use, and creative commons."
            ],
            topics: [
                "The Challenge of 'Fake News'",
                "Fact-Checking and Source Verification Techniques",
                "Understanding Algorithmic Bias in Feeds and Search",
                "Intellectual Property in the Digital Age"
            ],
            activity: "Analyze a news article or social media post for signs of bias or misinformation."
        },
        {
            title: "Digital Safety and Security (Cybersecurity)",
            objectives: [
                "Implement strong password practices and recognize phishing scams.",
                "Configure privacy settings on social media and other platforms.",
                "Understand the risks of oversharing personal information."
            ],
            topics: [
                "Protecting Your Personal Information Online",
                "Password Security and Multi-Factor Authentication",
                "Recognizing Phishing, Scams, and Malware",
                "Managing Your Privacy Settings"
            ],
            activity: "Conduct a 'privacy check-up' on a social media account and document the changes made."
        },
        {
            title: "Digital Etiquette and Communication",
            objectives: [
                "Understand the principles of respectful and effective online communication.",
                "Develop strategies for participating in positive online discourse.",
                "Recognize the permanence and context-collapse of online communication."
            ],
            topics: [
                "Netiquette: The Rules of the Digital Road",
                "Tone and Nuance in Digital Communication",
                "Collaborating Effectively in Online Spaces",
                "The Public and Permanent Nature of Online Posts"
            ],
            activity: "Rewrite a poorly-worded email or social media comment to be more constructive and professional."
        },
        {
            title: "Cyberbullying, Hate Speech, and Digital Empathy",
            objectives: [
                "Define and identify cyberbullying and online harassment.",
                "Develop strategies for being an 'upstander' instead of a bystander.",
                "Cultivate empathy for others in online interactions."
            ],
            topics: [
                "Understanding Cyberbullying and its Impact",
                "From Bystander to Upstander: Intervention Strategies",
                "The Psychology of Online Mobs and Hate Speech",
                "Building Empathy in a Digital World"
            ],
            activity: "Create a short public service announcement (PSA) script or storyboard about being an upstander online."
        },
        {
            title: "Digital Wellness and Screen Time",
            objectives: [
                "Analyze the impact of technology on mental and physical health.",
                "Develop personal strategies for managing screen time and digital distractions.",
                "Create a plan for a healthy and balanced digital life."
            ],
            topics: [
                "The Science of Screen Time and Brain Development",
                "Ergonomics for a Digital Lifestyle",
                "Mindfulness and Digital Well-being Techniques",
                "Designing Your Environment for Healthy Tech Use"
            ],
            activity: "Track your screen time for three days and create a personal 'Digital Wellness Plan' with specific goals."
        },
        {
            title: "Teaching Digital Citizenship to Others",
            objectives: [
                "Find and evaluate digital citizenship curricula for different age groups.",
                "Design a lesson plan or workshop to teach a digital citizenship concept.",
                "Develop strategies for engaging parents and the community on these topics."
            ],
            topics: [
                "Developmentally Appropriate Digital Citizenship Education",
                "Integrating DC Concepts Across the Curriculum",
                "Models for School-Wide DC Programs",
                "Partnering with Parents and the Community"
            ],
            activity: "Develop a 20-minute lesson plan to teach one element of digital citizenship to a specific age group."
        },
        {
            title: "Becoming a Digital Leader and Advocate",
            objectives: [
                "Synthesize course learnings into a personal philosophy of digital citizenship.",
                "Create a capstone project to promote digital citizenship in a community.",
                "Plan for continued learning and advocacy in the digital world."
            ],
            topics: [
                "From Digital Citizen to Digital Leader",
                "Using Technology for Social Good and Civic Engagement",
                "Advocating for Better Tech and Policies",
                "Capstone Project: My Digital Citizenship Initiative"
            ],
            activity: "Design and present a proposal for a digital citizenship initiative for your school, workplace, or community."
        }
    ],
  },
  {
    slug: "digital-literacy",
    title: "Digital Literacy",
    description: "Learn the essential digital literacy skills needed for academic, professional, and personal success, from basic computer skills to online collaboration and safety.",
    longDescription: "This foundational 8-week course is for anyone who wants to build confidence in our technology-rich world. You will learn the essential digital literacy skills needed for academic, professional, and personal success, from basic computer skills to online collaboration and safety.",
    icon: <Computer className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "Educators, Students, & Professionals new to digital tools.",
    focusArea: "Essential Digital Skills",
    chartData: {
      labels: ['Fundamentals & Collaboration (W1-2)', 'Information & Content (W3-5)', 'Safety & Identity (W6-7)', 'Lifelong Learning (W8)'],
      data: [25, 37.5, 25, 12.5],
    },
    learningOutcomes: [
      "Navigate the digital world confidently and securely.",
      "Effectively search for, evaluate, and synthesize online information.",
      "Collaborate with others using modern digital tools.",
      "Create and share digital content ethically and effectively.",
      "Build a foundation for lifelong learning in a digital age."
    ],
    courseData: [
        {
            title: "Navigating the Digital World",
            objectives: [
                "Identify different types of digital devices and their core functions.",
                "Understand the basics of operating systems and file management.",
                "Learn essential internet browsing skills and search engine strategies."
            ],
            topics: [
                "Hardware & Software Basics",
                "Understanding Operating Systems (Windows, macOS, etc.)",
                "File Management: Organizing Your Digital Life",
                "Effective and Safe Internet Browsing"
            ],
            activity: "Organize a folder of sample files and demonstrate efficient searching for a specific document."
        },
        {
            title: "Communication and Collaboration",
            objectives: [
                "Master professional email communication and etiquette.",
                "Utilize cloud-based office suites (e.g., Google Workspace, Office 365) for collaboration.",
                "Participate effectively in video conferencing and online meetings."
            ],
            topics: [
                "Professional Email Etiquette",
                "Introduction to Cloud Collaboration (Docs, Sheets, Slides)",
                "Video Conferencing Best Practices",
                "Using Digital Calendars to Manage Schedules"
            ],
            activity: "Collaborate on a shared document to plan a simple event."
        },
        {
            title: "Finding and Evaluating Information Online",
            objectives: [
                "Apply advanced search techniques to find credible information.",
                "Use frameworks (like CRAAP test) to evaluate online sources for reliability.",
                "Identify the characteristics of 'fake news' and misinformation."
            ],
            topics: [
                "Advanced Search Engine Strategies",
                "Evaluating Source Credibility and Authority",
                "Recognizing Bias and Misinformation",
                "Introduction to Academic Databases and Journals"
            ],
            activity: "Evaluate two different websites on the same topic and write a brief report on which is more credible and why."
        },
        {
            title: "Creating Digital Content: Text and Presentations",
            objectives: [
                "Use word processors to create well-formatted documents.",
                "Design clear, concise, and visually appealing presentations.",
                "Understand basic principles of layout and typography."
            ],
            topics: [
                "Mastering Word Processing Features",
                "Principles of Effective Presentation Design",
                "Using Presentation Software (e.g., PowerPoint, Google Slides)",
                "Finding and Citing Images and Media"
            ],
            activity: "Create a 5-slide presentation on a topic of your choice, focusing on clarity and design."
        },
        {
            title: "Creating Digital Content: Spreadsheets and Data",
            objectives: [
                "Use spreadsheets to organize and manage data.",
                "Perform basic calculations and use simple formulas.",
                "Create basic charts and graphs to visualize data."
            ],
            topics: [
                "Introduction to Spreadsheets (e.g., Excel, Google Sheets)",
                "Organizing Data in Cells, Rows, and Columns",
                "Basic Formulas and Functions (SUM, AVERAGE)",
                "Creating Simple Charts to Represent Data"
            ],
            activity: "Create a simple budget in a spreadsheet to track monthly income and expenses."
        },
        {
            title: "Digital Security and Personal Safety",
            objectives: [
                "Understand the importance of creating strong, unique passwords.",
                "Recognize and avoid common online scams, phishing, and malware.",
                "Protect personal information and manage digital privacy settings."
            ],
            topics: [
                "Creating Secure Passwords and Using Password Managers",
                "Identifying Phishing Emails and Malicious Websites",
                "Protecting Your Personal Data Online",
                "Basics of Network Security (Public Wi-Fi)"
            ],
            activity: "Review and score the strength of your current passwords and identify phishing clues in sample emails."
        },
        {
            title: "Understanding Your Digital Footprint",
            objectives: [
                "Define 'digital footprint' and understand its permanence.",
                "Manage a professional and positive online presence.",
                "Understand the basics of social media privacy and responsible sharing."
            ],
            topics: [
                "Active vs. Passive Digital Footprints",
                "Social Media Privacy and Best Practices",
                "Building a Professional Online Identity (e.g., LinkedIn)",
                "The Long-Term Impact of Online Actions"
            ],
            activity: "Create a professional profile on a platform like LinkedIn or update an existing one."
        },
        {
            title: "Lifelong Learning and Problem Solving in a Digital World",
            objectives: [
                "Develop strategies for troubleshooting common technology problems.",
                "Use online resources (forums, tutorials) to learn new digital skills.",
                "Create a personal learning plan for continued digital skill development."
            ],
            topics: [
                "Troubleshooting 101: Common Tech Problems and Solutions",
                "How to 'Google' Your Tech Problems Effectively",
                "Leveraging YouTube and Online Courses for Skill Development",
                "Building Your Personal Digital Toolkit"
            ],
            activity: "Identify a new digital skill you want to learn and create a step-by-step plan for how you will learn it using online resources."
        }
    ],
  },
  {
    slug: "parenting-and-ai",
    title: "Parenting and AI",
    description: "Learn how to foster open conversations, promote healthy screen time, and guide your children to use AI safely and critically.",
    longDescription: "This unique 8-week course gives parents practical advice on how to guide their children's use of AI. You'll learn how to promote healthy screen time, have open conversations about technology, and foster critical thinking so your kids can navigate the benefits and risks of AI safely.",
    icon: <Users className="w-8 h-8 text-primary" />,
    category: "Technology & AI",
    duration: "8 Weeks",
    targetAudience: "Parents, Guardians, & Family Members",
    focusArea: "Modern Parenting",
    chartData: {
      labels: ['Understanding & Boundaries (W1-2)', 'Content & School (W3-4)', 'Safety & Skills (W5-8)'],
      data: [25, 25, 50],
    },
    learningOutcomes: [
      "Understand how AI is shaping your child's world.",
      "Establish healthy and balanced technology use in your home.",
      "Foster open conversations with your children about AI and its impact.",
      "Navigate the benefits and risks of AI-powered apps and toys.",
      "Promote critical thinking and ethical awareness regarding AI."
    ],
    courseData: [
        {
            title: "Understanding AI in Your Child's World",
            objectives: [
                "Define AI in simple terms and identify its presence in everyday apps and toys.",
                "Understand how AI-powered algorithms shape what children see online.",
                "Discuss the primary benefits and risks of AI for child development."
            ],
            topics: [
                "AI 101 for Parents: What It Is and How It Works",
                "AI in YouTube, TikTok, Games, and Smart Toys",
                "The Pros: Personalized Learning, Creativity",
                "The Cons: Addiction, Misinformation, Privacy"
            ],
            activity: "Identify and discuss three AI-powered apps or services your family currently uses."
        },
        {
            title: "Digital Wellness and Healthy Tech Habits",
            objectives: [
                "Analyze the impact of screen time and AI-driven content on a child's brain.",
                "Develop a family media plan with clear boundaries and expectations.",
                "Implement strategies for encouraging 'digital detox' and offline activities."
            ],
            topics: [
                "The Neuroscience of Screen Time and Attention",
                "Creating a Family Media Use Plan",
                "Modeling Healthy Tech Habits as a Parent",
                "Balancing Online and Offline Worlds"
            ],
            activity: "Draft a 'Family Tech Agreement' that outlines rules and expectations for device use."
        },
        {
            title: "Navigating AI-Generated Content",
            objectives: [
                "Teach children to distinguish between human-made and AI-generated content.",
                "Develop critical thinking skills to question the authenticity of images, videos, and text.",
                "Discuss the concept of 'deepfakes' and synthetic media in an age-appropriate way."
            ],
            topics: [
                "Spotting the Signs of AI-Generated Media",
                "The 'Can I Trust This?' Conversation",
                "Understanding Deepfakes and Their Implications",
                "Fostering a Healthy Skepticism"
            ],
            activity: "Review examples of AI-generated images or text with your child and discuss how you can tell they are not real."
        },
        {
            title: "AI, Homework, and Academic Integrity",
            objectives: [
                "Understand how tools like ChatGPT are impacting education.",
                "Establish clear family rules about using AI for schoolwork.",
                "Shift conversations from 'Is it cheating?' to 'How can we use this tool ethically?'"
            ],
            topics: [
                "AI as a Learning Tool vs. a Cheating Tool",
                "Setting Ethical Boundaries for Homework Help",
                "Communicating with Teachers about AI Use",
                "Focusing on the Learning Process, Not Just the Answer"
            ],
            activity: "Role-play a conversation with your child after discovering they used an AI tool to write an essay."
        },
        {
            title: "Online Safety and Privacy in the AI Era",
            objectives: [
                "Understand how AI tools collect and use personal data.",
                "Configure privacy and safety settings on AI-powered apps and devices.",
                "Teach children about the importance of protecting their personal information online."
            ],
            topics: [
                "Data Privacy 101: What Companies Collect",
                "Protecting Your Child's Digital Identity",
                "AI-Powered Scams and Phishing Attempts",
                "Smart Speakers and Digital Assistants: A Privacy Guide"
            ],
            activity: "Conduct a privacy audit of a popular children's app or smart toy."
        },
        {
            title: "Fostering Critical Thinking and Future-Ready Skills",
            objectives: [
                "Encourage skills that AI cannot easily replicate (creativity, collaboration, empathy).",
                "Use AI as a brainstorming partner to spark curiosity and creativity.",
                "Discuss the future of work and how AI might change different jobs."
            ],
topics: [
                "Human Skills in an AI World: What to Focus On",
                "AI as a Catalyst for Creativity",
                "Problem-Solving with AI as a Tool",
                "Preparing for Jobs of the Future"
            ],
            activity: "Use an AI image generator with your child to create a collaborative story."
        },
        {
            title: "AI for Good: Social and Emotional Learning",
            objectives: [
                "Explore AI tools designed to support social and emotional learning (SEL).",
                "Discuss how to use technology to build empathy and understanding.",
                "Use AI to learn about different cultures, perspectives, and ideas."
            ],
            topics: [
                "Can AI Teach Empathy? Exploring SEL Apps",
                "Using AI to Explore Different Perspectives",
                "Technology for Social Good and Civic Engagement",
                "Balancing Tech with Real-World Interaction"
            ],
            activity: "Explore an AI-powered language or culture app with your child and discuss what you learned."
        },
        {
            title: "Creating Your Family's AI Philosophy",
            objectives: [
                "Synthesize course learnings into a cohesive family philosophy on technology.",
                "Develop a long-term plan for adapting to new AI technologies as they emerge.",
                "Feel confident and prepared to guide your children through the AI revolution."
            ],
            topics: [
                "Drafting Your Family's AI Guiding Principles",
                "Staying Informed: How to Keep Up with AI Trends",
                "Building a Network of Support with Other Parents",
                "Moving Forward with Confidence"
            ],
            activity: "Write a 'Family AI Philosophy' document that you can revisit and revise as technology evolves."
        }
    ],
  },
  {
    slug: "social-media-for-educators",
    title: "Effective Use of Social Media",
    description: "Learn to use social media for professional networking, parent communication, and class projects, all while teaching students to be critical digital citizens.",
    longDescription: "In this 8-week course, you'll learn how to use social media professionally and effectively as an educator. We'll cover everything from building a professional learning network and communicating with parents to designing interactive class projects and teaching media literacy.",
    icon: <Share2 className="w-8 h-8 text-primary" />,
    category: "Advanced Skills",
    duration: "8 Weeks",
    targetAudience: "K-12 & Higher Ed Instructors, Communication Officers",
    focusArea: "Digital Pedagogy",
    chartData: {
      labels: ['Professional Use (W1-3)', 'Classroom Application (W4-6)', 'Leadership & Literacy (W7-8)'],
      data: [37.5, 37.5, 25],
    },
    learningOutcomes: [
      "Build a professional learning network (PLN) on platforms like X (Twitter) and LinkedIn.",
      "Use social media to communicate effectively with parents and the community.",
      "Design engaging learning activities that leverage social media tools.",
      "Manage your professional online presence and digital footprint.",
      "Teach students to be critical and responsible consumers of social media."
    ],
    courseData: [
        {
            title: "The Professional Educator Online",
            objectives: [
                "Distinguish between personal and professional social media use.",
                "Establish a professional online presence on platforms like LinkedIn and X (Twitter).",
                "Understand the legal and ethical responsibilities of an educator online."
            ],
            topics: [
                "Crafting Your Professional Brand as an Educator",
                "Choosing the Right Platforms for Your Goals",
                "Digital Footprint Management for Teachers",
                "FERPA, COPPA, and Other Legal Considerations"
            ],
            activity: "Create or update a professional LinkedIn or X (Twitter) profile optimized for an educator."
        },
        {
            title: "Building Your Professional Learning Network (PLN)",
            objectives: [
                "Identify and follow key influencers, organizations, and hashtags in your field.",
                "Engage in professional conversations and Twitter chats.",
                "Use social media to curate and share valuable educational resources."
            ],
            topics: [
                "What is a PLN and Why You Need One",
                "Leveraging X (Twitter) for Professional Growth",
                "Participating in Ed-Camps and Online Communities",
                "Using Tools like Feedly and Pocket for Curation"
            ],
            activity: "Participate in a relevant educational Twitter chat and summarize your key takeaways."
        },
        {
            title: "Social Media for Parent and Community Engagement",
            objectives: [
                "Develop a content strategy for a class or school social media account.",
                "Create engaging content that showcases student learning.",
                "Manage communications and set clear boundaries with parents online."
            ],
            topics: [
                "Choosing the Right Platform for Your Community (e.g., Facebook, Instagram)",
                "Content Strategy: What to Post and When",
                "Showcasing Student Work Ethically and Safely",
                "Setting Up a Professional Communication Channel (e.g., Remind, ClassDojo)"
            ],
            activity: "Create a one-week content calendar for a hypothetical class Facebook page."
        },
        {
            title: "Designing Learning Activities with Social Media",
            objectives: [
                "Integrate social media tools into lesson plans in a meaningful way.",
                "Design projects that use social media for research, collaboration, and creation.",
                "Address potential distractions and keep students on task."
            ],
            topics: [
                "Beyond Substitution: SAMR Model for Tech Integration",
                "Using Instagram for Visual Storytelling Projects",
                "Creating Class Debates or Polls on X (Twitter)",
                "Using Pinterest for Digital Mood Boards and Research"
            ],
            activity: "Design a lesson plan for a specific subject that authentically integrates a social media tool."
        },
        {
            title: "Video, Podcasting, and Multimedia in the Classroom",
            objectives: [
                "Understand the pedagogical benefits of using multimedia.",
                "Create and edit simple instructional videos.",
                "Explore podcasting as a tool for student voice and content creation."
            ],
            topics: [
                "The Power of Video in Learning",
                "Tools for Screencasting and Simple Video Editing",
                "Podcasting 101: From Recording to Publishing",
                "Student-Created Media Projects"
            ],
            activity: "Create a short (1-2 minute) instructional screencast video on a topic of your choice."
        },
        {
            title: "Digital Storytelling and Portfolios",
            objectives: [
                "Explore various platforms for creating digital stories and portfolios.",
                "Guide students in curating and reflecting on their work.",
                "Use digital portfolios for authentic assessment."
            ],
            topics: [
                "The Art of Digital Storytelling",
                "Platforms for Digital Portfolios (e.g., Google Sites, Seesaw, Bulb)",
                "Helping Students Curate Their Best Work",
                "Assessing and Giving Feedback on Digital Portfolios"
            ],
            activity: "Create a simple digital portfolio for yourself with at least three artifacts and reflections."
        },
        {
            title: "Teaching Media Literacy in a Social Media World",
            objectives: [
                "Equip students with the skills to critically evaluate online content.",
                "Facilitate discussions about algorithms, filter bubbles, and echo chambers.",
                "Develop lesson plans on identifying misinformation and disinformation."
            ],
            topics: [
                "The CRAAP Test for the Social Media Age",
                "Understanding Algorithms and Their Influence",
                "Lateral Reading and Fact-Checking Strategies",
                "Teaching Digital Citizenship Alongside Media Literacy"
            ],
            activity: "Develop a mini-lesson to teach students how to use lateral reading to fact-check a news source."
        },
        {
            title: "Capstone: The Social Media Savvy Educator",
            objectives: [
                "Synthesize course concepts into a comprehensive social media strategy.",
                "Create a shareable resource or presentation to train colleagues.",
                "Demonstrate leadership in the responsible use of social media for education."
            ],
            topics: [
                "Developing Your School's Social Media Policy",
                "Leading PD on Social Media for Educators",
                "Advocating for Digital Literacy and Citizenship",
                "Capstone Project: My Social Media Integration Plan"
            ],
            activity: "Create and present a comprehensive plan for how you will use social media for professional growth, community engagement, and student learning in the upcoming school year."
        }
    ],
  },
  {
    slug: "21st-century-teaching",
    title: "Teaching in the 21st Century",
    description: "Move beyond traditional teaching methods and learn to use project-based learning, collaborative strategies, and smart technology to create a future-focused classroom.",
    longDescription: "This comprehensive 8-week program will help you move beyond traditional teaching methods. We cover project-based learning, collaborative strategies, and smart technology integration to help you create a future-focused classroom that prepares students for success.",
    icon: <Lightbulb className="w-8 h-8 text-primary" />,
    category: "Core Teacher Skills",
    duration: "8 Weeks",
    targetAudience: "All K-12 & Higher Education Educators",
    focusArea: "Modern Pedagogy",
    chartData: {
      labels: ['Pedagogical Frameworks (W1-2, 8)', 'The Four Cs in Practice (W3-4)', 'Technology & Assessment (W5-7)'],
      data: [37.5, 25, 37.5],
    },
    learningOutcomes: [
      "Transition from traditional instruction to a facilitator of learning.",
      "Design and manage effective project-based learning units.",
      "Foster collaboration, communication, and creativity in your students.",
      "Integrate technology seamlessly to enhance learning, not just substitute old methods.",
      "Create a dynamic, student-driven learning environment."
    ],
    courseData: [
        {
            title: "The 'Why': Understanding the 21st Century Learner",
            objectives: [
                "Analyze the characteristics of modern learners (digital natives).",
                "Define the 'Four Cs' (Critical Thinking, Communication, Collaboration, Creativity).",
                "Reflect on your current teaching practice and identify areas for growth."
            ],
            topics: [
                "From Industrial Age to Information Age Classrooms",
                "The Profile of a 21st Century Learner",
                "Deep Dive into the Four Cs",
                "The Teacher as a Facilitator and Co-learner"
            ],
            activity: "Conduct a self-audit of your teaching practice against the Four Cs framework."
        },
        {
            title: "Inquiry and Project-Based Learning (PBL)",
            objectives: [
                "Distinguish between traditional projects and authentic PBL.",
                "Design a driving question that fuels student inquiry.",
                "Structure a PBL unit, including milestones and assessments."
            ],
            topics: [
                "What is Project-Based Learning?",
                "Crafting Essential and Driving Questions",
                "The PBL Design Process: From Idea to Implementation",
                "Managing Long-Term Projects in the Classroom"
            ],
            activity: "Develop a project brief for a PBL unit, including the driving question and final product."
        },
        {
            title: "Fostering Collaboration and Communication",
            objectives: [
                "Implement various collaborative learning structures (e.g., Jigsaw, Think-Pair-Share).",
                "Design tasks that require authentic communication for a real audience.",
                "Utilize digital tools to enhance collaboration."
            ],
            topics: [
                "Designing for Groupwork that Works",
                "Collaborative Protocols and Structures",
                "Digital Collaboration Tools (e.g., Google Workspace, Padlet)",
                "Assessing Collaboration and Communication Skills"
            ],
            activity: "Design a collaborative Jigsaw activity for a topic in your subject area."
        },
        {
            title: "Cultivating Creativity and Critical Thinking",
            objectives: [
                "Develop learning activities that encourage creative risk-taking.",
                "Teach students metacognitive strategies to monitor their thinking.",
                "Integrate problem-solving and design thinking frameworks."
            ],
            topics: [
                "Creating a Classroom Culture that Values Creativity",
                "Visible Thinking Routines",
                "Introduction to Design Thinking for K-12",
                "Strategies for Teaching Problem-Solving"
            ],
            activity: "Create a 'Visible Thinking' routine to use with a piece of content (text, image, or video)."
        },
        {
            title: "Meaningful Technology Integration (SAMR)",
            objectives: [
                "Apply the SAMR model (Substitution, Augmentation, Modification, Redefinition) to evaluate tech use.",
                "Select digital tools that enhance and transform learning, rather than just substitute.",
                "Design activities that are at the 'Modification' and 'Redefinition' levels."
            ],
            topics: [
                "The SAMR Model: A Framework for Tech Integration",
                "Moving Beyond Digital Worksheets",
                "Tools for Creation and Redefinition",
                "Building a Digital Toolkit for Your Classroom"
            ],
            activity: "Analyze a technology-based lesson and revise it to move up the SAMR ladder."
        },
        {
            title: "Assessment for 21st Century Learning",
            objectives: [
                "Shift from purely summative to a balance of formative and summative assessment.",
                "Use feedback to promote a growth mindset and student self-reflection.",
                "Develop authentic assessments that measure the Four Cs."
            ],
            topics: [
                "Formative vs. Summative Assessment",
                "The Art of Effective Feedback",
                "Student Self-Assessment and Peer Feedback",
                "Designing Authentic, Performance-Based Tasks"
            ],
            activity: "Create a performance-based assessment task for your PBL unit, complete with a rubric."
        },
        {
            title: "Building a Global and Culturally Responsive Classroom",
            objectives: [
                "Incorporate diverse perspectives and voices into your curriculum.",
                "Use technology to connect your students with classrooms around the world.",
                "Foster empathy and global awareness in your students."
            ],
            topics: [
                "Culturally Responsive Teaching Practices",
                "Windows, Mirrors, and Sliding Glass Doors: Diverse Texts",
                "Global Collaboration Projects",
                "Tools for Connecting with the World (e.g., Flip, Empatico)"
            ],
            activity: "Find a potential partner classroom online and draft an introductory collaborative project idea."
        },
        {
            title: "Capstone: The 21st Century Educator's Portfolio",
            objectives: [
                "Synthesize course learnings into a cohesive teaching philosophy.",
                "Design a comprehensive, 21st-century unit plan.",
                "Create a digital portfolio to showcase your growth and skills as an educator."
            ],
            topics: [
                "Articulating Your 21st Century Teaching Philosophy",
                "Unit Plan Design: Bringing It All Together",
                "Creating a Professional Digital Portfolio",
                "Sharing Your Work and Leading Change"
            ],
            activity: "Finalize and present your comprehensive PBL unit plan and digital portfolio."
        }
    ],
  },
  {
    slug: "shopify-development",
    title: "Shopify Development Mastery",
    description: "Master Shopify theme and app development to build powerful, custom e-commerce experiences for clients or your own business.",
    longDescription: "Go beyond basic store setup and become a Shopify developer. This 8-week program covers everything from Liquid templating and theme customization to building public apps with Node.js and React. You'll learn to leverage Shopify's powerful APIs to create unique, high-performance e-commerce solutions.",
    icon: <Store className="w-8 h-8 text-primary" />,
    category: "Advanced Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring e-commerce developers, entrepreneurs, and web designers.",
    focusArea: "E-commerce Development",
    chartData: {
        labels: ['Theme Development (Liquid)', 'Shopify APIs & Admin', 'App Development (Node/React)', 'Deployment & Marketing'],
        data: [37.5, 12.5, 37.5, 12.5],
    },
    learningOutcomes: [
        "Develop and customize Shopify themes using Liquid, HTML, CSS, and JavaScript.",
        "Build custom Shopify sections and blocks for flexible content management.",
        "Interact with Shopify APIs to manage products, orders, and customers programmatically.",
        "Develop a public Shopify app using Node.js, React, and Polaris.",
        "Understand the process of deploying and submitting an app to the Shopify App Store."
    ],
    courseData: [
        {
            title: "Shopify Foundations & Theme Basics",
            objectives: [
                "Understand the Shopify ecosystem and partner dashboard.",
                "Set up a development store and install a theme.",
                "Learn the basic structure of a Shopify theme and the role of Liquid."
            ],
            topics: [
                "The Shopify Partner Ecosystem",
                "Setting Up Your Development Environment",
                "Introduction to Liquid Templating Language",
                "Anatomy of a Shopify Theme: Layouts, Templates, Sections, Snippets"
            ],
            activity: "Set up a new development store and customize the basic settings of the default Dawn theme."
        },
        {
            title: "Deep Dive into Liquid and Theme Customization",
            objectives: [
                "Use Liquid objects, tags, and filters to render dynamic content.",
                "Customize product, collection, and cart templates.",
                "Integrate CSS and JavaScript for custom styling and interactivity."
            ],
            topics: [
                "Liquid Control Flow (if/else, for loops)",
                "Working with Shopify Objects (product, cart, collection)",
                "Customizing Theme Templates",
                "Adding Custom CSS and JavaScript to a Theme"
            ],
            activity: "Create a custom product page template that displays additional metadata for a product."
        },
        {
            title: "Creating Custom Sections and Settings",
            objectives: [
                "Build custom, reusable theme sections with user-configurable settings.",
                "Understand the different types of section settings (text, image, color).",
                "Implement dynamic sections on the homepage and other templates."
            ],
            topics: [
                "The Power of Theme Sections",
                "Schema for Section Settings",
                "Creating Static and Dynamic Sections",
                "Best Practices for Merchant-Friendly Customization"
            ],
            activity: "Build a custom 'Featured Collection' section with editable title and a collection selector."
        },
        {
            title: "Introduction to Shopify APIs and Admin",
            objectives: [
                "Understand the difference between the REST Admin API and GraphQL Admin API.",
                "Make authenticated requests to the Shopify Admin API using a tool like Postman.",
                "Learn how to create, retrieve, update, and delete products via the API."
            ],
            topics: [
                "Shopify API Overview (REST vs. GraphQL)",
                "Authentication and API Credentials",
                "CRUD Operations on Products and Orders",
                "Understanding API Rate Limits"
            ],
            activity: "Use Postman to create a new product in your development store via the REST API."
        },
        {
            title: "Setting Up a Shopify App with Node.js",
            objectives: [
                "Set up a local development environment with Node.js and the Shopify CLI.",
                "Create a new embedded Shopify app.",
                "Understand the OAuth process for app installation."
            ],
            topics: [
                "Introduction to Shopify App Development",
                "Using the Shopify CLI",
                "App Scopes and Permissions",
                "The OAuth Authentication Flow"
            ],
            activity: "Create and install a basic 'Hello World' Shopify app in your development store."
        },
        {
            title: "Building the App Frontend with React and Polaris",
            objectives: [
                "Structure a React frontend for your Shopify app.",
                "Use Shopify's Polaris component library for a native look and feel.",
                "Fetch and display data from your store using authenticated API calls."
            ],
            topics: [
                "React for Shopify Apps",
                "Introduction to Polaris Design System",
                "Making Authenticated API calls from the Frontend",
                "Building Pages, Cards, and Layouts"
            ],
            activity: "Build a simple app page that fetches and displays a list of products from your store."
        },
        {
            title: "App Backend Logic and Webhooks",
            objectives: [
                "Build backend routes in your Node.js app to handle app logic.",
                "Create and subscribe to webhooks to react to store events (e.g., new order).",
                "Store app-specific data in a database."
            ],
            topics: [
                "Creating Backend API Routes",
                "Working with Webhooks",
                "Database Integration for Storing App Data",
                "Example: Building an Order Notification Feature"
            ],
            activity: "Create a webhook that logs a message to your console whenever an order is created in your store."
        },
        {
            title: "Deployment and App Store Submission",
            objectives: [
                "Understand the process of deploying a Shopify app to a hosting service.",
                "Learn the requirements for submitting an app to the Shopify App Store.",
                "Prepare your app's listing and marketing materials."
            ],
            topics: [
                "Deploying Your Node.js App (e.g., on Heroku, Fly.io)",
                "Shopify App Store Listing Requirements",
                "App Pricing Models",
                "The App Review Process and Best Practices"
            ],
            activity: "Create a draft App Store listing for your application, including a description and feature list."
        }
    ],
  },
  {
    slug: "daraz-seller-mastery",
    title: "Daraz Seller Mastery",
    description: "Master Daraz shop management, from product listing and optimization to order processing and customer service, to maximize your e-commerce success.",
    longDescription: "Unlock the full potential of Pakistan's largest e-commerce marketplace. This 8-week program is designed for new and existing sellers who want to master Daraz. You will learn everything from setting up your shop and creating high-ranking product listings to managing inventory, fulfilling orders, and implementing effective marketing strategies to grow your sales.",
    icon: <Store className="w-8 h-8 text-primary" />,
    category: "Advanced Skills",
    duration: "8 Weeks",
    targetAudience: "Aspiring Daraz sellers, entrepreneurs, and small business owners.",
    focusArea: "E-commerce Management",
    chartData: {
        labels: ['Store Setup & Listing', 'Operations & Fulfillment', 'Marketing & Growth', 'Analytics & Service'],
        data: [25, 25, 25, 25],
    },
    learningOutcomes: [
        "Set up and fully customize a Daraz seller account and storefront.",
        "Create compelling and keyword-optimized product listings that rank higher in search results.",
        "Efficiently manage inventory, process orders, and handle packaging and shipping.",
        "Utilize Daraz's marketing tools, including campaigns and seller picks, to boost visibility and sales.",
        "Analyze store performance using Daraz Seller Center analytics to make data-driven decisions."
    ],
    courseData: [
        {
            title: "Foundations of Selling on Daraz",
            objectives: [
                "Understand the Daraz ecosystem and seller policies.",
                "Successfully register and verify your Daraz seller account.",
                "Navigate the Daraz Seller Center dashboard with confidence."
            ],
            topics: [
                "Introduction to the Daraz Marketplace",
                "Seller Account Registration and Verification Process",
                "Tour of the Daraz Seller Center",
                "Understanding Seller Performance Metrics and Policies"
            ],
            activity: "Complete the setup of your Daraz seller profile, including bank and address information."
        },
        {
            title: "Creating High-Ranking Product Listings",
            objectives: [
                "Conduct keyword research to find what customers are searching for.",
                "Write compelling product titles and descriptions that convert.",
                "Take and edit high-quality product photos that meet Daraz standards."
            ],
            topics: [
                "Daraz SEO: Keyword Research for Titles",
                "Writing Persuasive Product Descriptions",
                "Product Photography and Image Requirements",
                "Content Score: How to Achieve an 'Excellent' Rating"
            ],
            activity: "Create a new product listing for a sample item, focusing on achieving a high content score."
        },
        {
            title: "Inventory and Order Management",
            objectives: [
                "Use Daraz tools to manage stock levels and avoid stockouts.",
                "Efficiently process new orders from 'Pending' to 'Ready to Ship'.",
                "Understand Daraz packaging guidelines and requirements."
            ],
            topics: [
                "Managing Your Inventory in Seller Center",
                "The Order Fulfillment Lifecycle",
                "Printing Invoices and Shipping Labels",
                "Daraz Packaging Guidelines and Materials"
            ],
            activity: "Process a simulated order, from printing the invoice to marking it as 'Ready to Ship'."
        },
        {
            title: "Shipping, Logistics, and Fulfillment",
            objectives: [
                "Understand the difference between Daraz Drop-off and Pickup services.",
                "Track shipments and manage delivery status.",
                "Handle return requests and claims process effectively."
            ],
            topics: [
                "Daraz Shipping Models: Drop-off vs. Pickup",
                "Handing over Parcels to DEX (Daraz Express)",
                "Managing Returns and the Claims Process",
                "Understanding Shipping Fees and Payments"
            ],
            activity: "Analyze a return request scenario and determine the correct course of action."
        },
        {
            title: "Marketing and Promotions on Daraz",
            objectives: [
                "Utilize Daraz's campaign and promotion tools to boost sales.",
                "Create seller vouchers and free shipping promotions.",
                "Understand 'Seller Picks' and how to use them to increase visibility."
            ],
            topics: [
                "Joining Daraz Campaigns (e.g., 11.11, Blessed Friday)",
                "Creating Seller Vouchers and Promotions",
                "Using the 'Seller Picks' Tool",
                "Bundles and Free Shipping Strategies"
            ],
            activity: "Create a 10% off seller voucher for your store for an upcoming campaign."
        },
        {
            title: "Customer Service and Communication",
            objectives: [
                "Respond to customer questions and reviews professionally.",
                "Manage your store's Instant Messaging (IM) response rate.",
                "Handle negative feedback and disputes effectively."
            ],
            topics: [
                "The Importance of a High IM Response Rate",
                "Best Practices for Answering Customer Questions",
                "Managing and Responding to Product Reviews",
                "Resolving Customer Disputes and Complaints"
            ],
            activity: "Draft professional responses to a positive review, a negative review, and a product question."
        },
        {
            title: "Business Analytics and Store Performance",
            objectives: [
                "Navigate the 'Business Advisor' section in Seller Center.",
                "Analyze key metrics like traffic, conversion rate, and revenue.",
                "Use data to make informed decisions about pricing and product selection."
            ],
            topics: [
                "Introduction to Daraz Business Advisor",
                "Analyzing Your Store's Traffic and Sales Funnel",
                "Product Performance Analysis",
                "Using Data for Pricing and Promotion Strategy"
            ],
            activity: "Review your store's analytics (or a sample report) and identify one strength and one area for improvement."
        },
        {
            title: "Scaling Your Daraz Business",
            objectives: [
                "Develop a long-term strategy for growth on the platform.",
                "Explore options for sourcing and expanding your product catalog.",
                "Understand financial management and payout cycles."
            ],
            topics: [
                "Strategies for Scaling Your Operations",
                "Product Sourcing and Expansion",
                "Understanding the Daraz Payment Cycle and Fees",
                "Long-Term Brand Building on Daraz"
            ],
            activity: "Create a 6-month growth plan for your Daraz store, including specific, measurable goals."
        }
    ],
  },
];


export const programFeatures = [
    {
        icon: <Award className="w-8 h-8 text-primary" />,
        title: "Expert Faculty",
        description: "Learn from renowned, experienced, and certified instructors who meet international standards of excellence.",
    },
    {
        icon: <Laptop className="w-8 h-8 text-primary" />,
        title: "State-of-the-Art LMS",
        description: "Engage with course content through our modern, intuitive Learning Management System.",
    },
    {
        icon: <Users className="w-8 h-8 text-primary" />,
        title: "24/7 Support",
        description: "Our dedicated support team is available around the clock to assist you with any queries.",
    }
];

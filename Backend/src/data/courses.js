const courses = [
    {
        slug: "fpsc-lecturer-prep",
        title: "FPSC Lecturer BS-17 Test Preparation",
        description: "Our program gives you a strategic edge with complete syllabus coverage for your subject, tons of practice MCQs, a step-by-step preparation plan, and a clear guide to the shortlisting criteria.",
        longDescription: "Get fully prepared for the FPSC Lecturer (Female) BS-17 test (Case No. F.4-153/2025-R). Our program gives you a strategic edge with complete syllabus coverage for your subject, tons of practice MCQs, a step-by-step preparation plan, and a clear guide to the shortlisting criteria and competition you’ll face.",
        icon: "FileText",
        category: "Test Preparation",
        duration: "Self-Paced",
        targetAudience: "Aspiring Female Lecturers for FPSC",
        focusArea: "FPSC Exam Success",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Master the subject-wise syllabus for your chosen category.",
            "Practice with an extensive bank of MCQs relevant to the FPSC lecturer test.",
            "Follow a complete and strategic preparation plan.",
            "Understand the shortlisting criteria to maximize your chances.",
            "Analyze category-wise competition to focus your efforts effectively."
        ]
    },
    {
        slug: "teacher-training",
        title: "International Professional Diploma in Teaching",
        description: "This foundational 8-week program gives you the complete pedagogical knowledge you need to be a modern educator.",
        longDescription: "This foundational 8-week program gives you the complete pedagogical knowledge you need to be a modern educator. The curriculum is built to meet the teacher license requirements of all major Pakistani and international bodies, preparing you for a successful teaching career anywhere in the world.",
        icon: "BookOpenCheck",
        category: "Core Teacher Skills",
        duration: "8 Weeks",
        targetAudience: "Aspiring & Current Teachers",
        focusArea: "Global Pedagogy",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Analyze major theories of child development and apply them to your teaching.",
            "Implement effective classroom management, instructional planning, and assessment strategies.",
            "Master various teaching methods, including student-centered and inquiry-based approaches.",
            "Understand the professional and ethical role of a teacher in a global context.",
            "Design valid tests and performance-based assessments with appropriate rubrics."
        ]
    },
    {
        slug: "primary-teacher-license",
        title: "Primary Teacher License Program (Grades 1-5)",
        description: "Get the essential skills for teaching grades 1-5 and meet all requirements from provincial and national authorities to ace the certification exam.",
        longDescription: "This fully online program is your direct path to earning a primary teacher license in Pakistan. We equip you with the essential skills for teaching grades 1-5, ensuring you meet all requirements from provincial and national authorities and are ready to ace the certification exam.",
        icon: "School",
        category: "Core Teacher Skills",
        duration: "8 Weeks",
        targetAudience: "Aspiring & Current Primary School Teachers",
        focusArea: "Primary Education",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Master instructional strategies for foundational literacy and numeracy.",
            "Design a positive, safe, and engaging classroom environment for young children.",
            "Apply age-appropriate assessment techniques, including observation and portfolios.",
            "Integrate play-based learning and technology to enhance instruction.",
            "Develop effective communication strategies for parents and the school community."
        ]
    },
    {
        slug: "elementary-teacher-license",
        title: "Elementary Teacher License Program (Grades 6-8)",
        description: "Get the skills to manage a middle school classroom and help your students thrive while meeting all official requirements for the elementary teacher license.",
        longDescription: "This online program is designed for teachers of Grades 6-8, a critical transition period for students. The curriculum is specifically built to meet all official requirements for the elementary teacher license in Pakistan, giving you the skills to manage a middle school classroom and help your students thrive.",
        icon: "Bookmark",
        category: "Core Teacher Skills",
        duration: "8 Weeks",
        targetAudience: "Aspiring & Current Middle School Teachers (Gr. 6-8)",
        focusArea: "Middle Grades Education",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Master subject-specific instructional strategies for middle grades.",
            "Apply knowledge of adolescent development to create a supportive classroom culture.",
            "Implement advanced classroom management and restorative justice techniques.",
            "Design differentiated instruction to meet the diverse needs of learners.",
            "Utilize performance-based assessments to measure complex skills."
        ]
    },
    {
        slug: "secondary-teacher-license",
        title: "Secondary Teacher License Program (Grades 9-12)",
        description: "Prepare to teach your subject at an advanced level and guide students toward their future careers while meeting all requirements for the secondary teacher license.",
        longDescription: "This advanced online program is for educators who are, or want to become, subject specialists in high school (Grades 9-12). Our curriculum is designed to meet all requirements for the secondary teacher license in Pakistan, preparing you to teach your subject at an advanced level and guide students toward their future careers.",
        icon: "Ribbon",
        category: "Core Teacher Skills",
        duration: "8 Weeks",
        targetAudience: "Aspiring & Current High School Subject Teachers",
        focusArea: "High School Specialization",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Master advanced instructional strategies in a chosen subject specialization.",
            "Design curriculum and assessments aligned with high school examination boards.",
            "Foster critical thinking, inquiry, and academic rigor among older students.",
            "Provide foundational college and career guidance to high schoolers.",
            "Prepare students effectively for university entrance and standardized tests."
        ]
    },
    {
        slug: "capacity-development",
        title: "Institutional Capacity Development",
        description: "Our strategic development programs guide managers and leaders through everything from needs assessment and strategic planning to financial management and MEL.",
        longDescription: "This 8-week program is designed to be comprehensive, guiding managers, project leads, and public sector officials from foundational concepts to practical application. It's ideal for anyone involved in strengthening an organization from the inside out.",
        icon: "BarChart3",
        category: "Institutional Development",
        duration: "8 Weeks",
        targetAudience: "Managers, Project Leads, NGO & Public Sector Staff",
        focusArea: "Org Development",
        isActive: true,
        createdAt: new Date().toISOString(),
        learningOutcomes: [
            "Conduct a comprehensive institutional needs assessment to identify capacity gaps.",
            "Design and implement a strategic Capacity Development Plan with clear, measurable objectives.",
            "Apply principles of good governance and effective change management.",
            "Develop and manage human and financial resources for long-term sustainability.",
            "Master Monitoring, Evaluation, and Learning (MEL) to track progress and ensure impact."
        ]
    }
];

module.exports = courses;

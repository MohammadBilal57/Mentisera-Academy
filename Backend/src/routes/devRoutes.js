const express = require('express');
const { db } = require('../config/firebase');
const router = express.Router();

const sampleCourses = [
    {
        slug: "fpsc-lecturer-prep",
        title: "FPSC Lecturer BS-17 Test Preparation",
        description: "Complete syllabus coverage for your subject, tons of practice MCQs, and a step-by-step preparation plan.",
        category: "Test Preparation",
        icon: "FileText",
        isActive: true,
        createdAt: new Date().toISOString(),
        duration: "12 Weeks",
        longDescription: "This comprehensive program is designed to help you ace the FPSC Lecturer recruitment tests. We cover the entire subject-specific syllabus as well as the pedagogical section.",
        learningOutcomes: [
            "Master core subject concepts",
            "Improve MCQ solving speed",
            "Understand FPSC exam patterns"
        ],
        targetAudience: "Aspirants for BS-17 Lecturer positions",
        focusArea: "Competitive Exams",
        chartData: {
            labels: ["Subject Matter", "Pedagogy", "General Knowledge"],
            data: [70, 20, 10]
        },
        courseData: [
            {
                title: "Introduction to Exam Pattern",
                objectives: ["Understand the syllabus", "Identify key focus areas"],
                topics: ["Exam Blueprint", "Weightage distribution"],
                activity: "Take a baseline assessment test."
            }
        ]
    },
    {
        slug: "teacher-training",
        title: "International Professional Diploma in Teaching",
        description: "8-week program for pedagogical knowledge needed to be a modern educator.",
        category: "Core Teacher Skills",
        icon: "BookOpenCheck",
        isActive: true,
        createdAt: new Date().toISOString(),
        duration: "8 Weeks",
        longDescription: "A world-class pedagogical training program focusing on modern teaching methodologies and classroom management.",
        learningOutcomes: [
            "Implement active learning strategies",
            "Design effective assessments",
            "Manage diverse classrooms"
        ],
        targetAudience: "In-service and pre-service teachers",
        focusArea: "Pedagogy",
        chartData: {
            labels: ["Methodology", "Assessment", "Technology"],
            data: [50, 25, 25]
        },
        courseData: [
            {
                title: "Foundation of Modern Education",
                objectives: ["Define pedagogy", "Compare traditional vs modern styles"],
                topics: ["Constructivism", "Student-centered learning"],
                activity: "Write a reflection on your current teaching style."
            }
        ]
    },
    {
        slug: "primary-teacher-license",
        title: "Primary Teacher License Program (Grades 1-5)",
        description: "Get the essential skills for teaching grades 1-5 and meet all requirements for certification.",
        category: "Core Teacher Skills",
        icon: "School",
        isActive: true,
        createdAt: new Date().toISOString(),
        duration: "10 Weeks",
        longDescription: "The essential certification program for primary education specialists.",
        learningOutcomes: ["Master child psychology", "Develop lesson plans for children", "Understand primary curriculum"],
        targetAudience: "Primary school teachers",
        focusArea: "Primary Education",
        chartData: {
            labels: ["Child Psych", "Curriculum", "Ethics"],
            data: [40, 40, 20]
        }
    }
];

const staticCourses = require('../data/courses');

router.post('/seed-courses', async (req, res) => {
    try {
        const batch = db.batch();
        const coursesRef = db.collection('courses');

        // Clear existing (optional, but keep for clean seeding)
        const existing = await coursesRef.get();
        existing.docs.forEach(doc => batch.delete(doc.ref));

        staticCourses.forEach(course => {
            const docRef = coursesRef.doc(); // Let it generate ID
            batch.set(docRef, {
                ...course,
                createdAt: new Date().toISOString()
            });
        });

        await batch.commit();

        res.status(200).json({
            status: 'success',
            message: `${staticCourses.length} sample courses seeded successfully.`
        });
    } catch (error) {
        console.error('Seeding Error:', error);
        res.status(500).json({ status: 'error', message: error.message });
    }
});

module.exports = router;

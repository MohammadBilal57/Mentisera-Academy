const { db, admin } = require('../config/firebase');

// Enroll in a course
exports.enrollCourse = async (req, res, next) => {
    try {
        const { courseId } = req.body;
        const studentId = req.user.id;

        const courseRef = db.collection('courses').doc(courseId);

        await db.runTransaction(async (t) => {
            const courseDoc = await t.get(courseRef);
            if (!courseDoc.exists) {
                throw new Error('Course not found');
            }
            const course = courseDoc.data();

            if (course.enrolledStudents >= course.maxStudents) {
                throw new Error('Course is full');
            }

            // Check existing enrollment
            const existingEnrollmentQuery = await db.collection('enrollments')
                .where('student', '==', studentId)
                .where('course', '==', courseId)
                .get();

            if (!existingEnrollmentQuery.empty) {
                throw new Error('Already enrolled in this course');
            }

            // Create enrollment
            const enrollmentData = {
                student: studentId,
                course: courseId,
                status: 'active',
                enrollmentDate: new Date().toISOString(),
                marks: {
                    quizzes: 0, assignments: 0, midterm: 0, final: 0, total: 0
                },
                attendance: {
                    totalClasses: 0, attendedClasses: 0, percentage: 0
                }
            };

            const enrollmentRef = db.collection('enrollments').doc();
            t.set(enrollmentRef, enrollmentData);

            // Increment count
            t.update(courseRef, {
                enrolledStudents: admin.firestore.FieldValue.increment(1)
            });

            return enrollmentId = enrollmentRef.id;
        });

        res.status(201).json({
            status: 'success',
            message: 'Successfully enrolled in course'
        });
    } catch (error) {
        if (error.message === 'Course not found') return res.status(404).json({ status: 'error', message: error.message });
        if (error.message === 'Course is full' || error.message === 'Already enrolled in this course') {
            return res.status(400).json({ status: 'error', message: error.message });
        }
        next(error);
    }
};

// Get my enrollments (student)
exports.getMyEnrollments = async (req, res, next) => {
    try {
        const snapshot = await db.collection('enrollments')
            .where('student', '==', req.user.id)
            .where('status', 'in', ['active', 'completed'])
            .get();

        const enrollments = [];
        for (const doc of snapshot.docs) {
            const data = doc.data();
            // Fetch Course Details
            const courseDoc = await db.collection('courses').doc(data.course).get();
            if (courseDoc.exists) {
                const courseData = courseDoc.data();
                // Fetch Instructor Details for the course
                const instructorDoc = await db.collection('users').doc(courseData.instructor).get();
                const instructor = instructorDoc.exists ? instructorDoc.data() : { name: 'Unknown' };

                data.courseDetails = {
                    ...courseData,
                    instructorName: instructor.name,
                    instructorEmail: instructor.email
                };
            }
            enrollments.push({ id: doc.id, ...data });
        }

        // Sort by date manually
        enrollments.sort((a, b) => new Date(b.enrollmentDate) - new Date(a.enrollmentDate));

        res.status(200).json({
            status: 'success',
            results: enrollments.length,
            data: {
                enrollments
            }
        });
    } catch (error) {
        next(error);
    }
};

// Drop a course
exports.dropCourse = async (req, res, next) => {
    try {
        const snapshot = await db.collection('enrollments')
            .where('student', '==', req.user.id)
            .where('course', '==', req.params.courseId)
            .where('status', '==', 'active')
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).json({
                status: 'error',
                message: 'Enrollment not found'
            });
        }

        const enrollmentDoc = snapshot.docs[0];

        await db.runTransaction(async (t) => {
            t.update(enrollmentDoc.ref, { status: 'dropped' });

            const courseRef = db.collection('courses').doc(enrollmentDoc.data().course);
            // Decrement safely
            // Note: FieldValue.increment(-1) is simpler, enforcing >= 0 might need read-before-write, 
            // but here we just decrement.
            t.update(courseRef, { enrolledStudents: admin.firestore.FieldValue.increment(-1) });
        });

        res.status(200).json({
            status: 'success',
            message: 'Successfully dropped course'
        });
    } catch (error) {
        next(error);
    }
};

// Update grades (teacher/admin only)
exports.updateGrades = async (req, res, next) => {
    try {
        const { enrollmentId } = req.params;
        const { quizzes, assignments, midterm, final } = req.body;

        const enrollmentRef = db.collection('enrollments').doc(enrollmentId);
        const enrollmentDoc = await enrollmentRef.get();

        if (!enrollmentDoc.exists) {
            return res.status(404).json({ status: 'error', message: 'Enrollment not found' });
        }
        const enrollment = enrollmentDoc.data();

        // Check Auth
        const courseDoc = await db.collection('courses').doc(enrollment.course).get();
        const course = courseDoc.data();

        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ status: 'error', message: 'Not authorized' });
        }

        const marks = { ...enrollment.marks };
        if (quizzes !== undefined) marks.quizzes = quizzes;
        if (assignments !== undefined) marks.assignments = assignments;
        if (midterm !== undefined) marks.midterm = midterm;
        if (final !== undefined) marks.final = final;

        // Calculate Total
        marks.total = (marks.quizzes * 0.15) + (marks.assignments * 0.15) + (marks.midterm * 0.30) + (marks.final * 0.40);

        // Calculate Grade
        let grade = 'F';
        const t = marks.total;
        if (t >= 90) grade = 'A+';
        else if (t >= 85) grade = 'A';
        else if (t >= 80) grade = 'A-';
        else if (t >= 75) grade = 'B+';
        else if (t >= 70) grade = 'B';
        else if (t >= 65) grade = 'B-';
        else if (t >= 60) grade = 'C+';
        else if (t >= 55) grade = 'C';
        else if (t >= 50) grade = 'C-';
        else if (t >= 45) grade = 'D';

        // GPA Mapping
        const gradePoints = { 'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D': 1.0, 'F': 0.0 };
        const gpa = gradePoints[grade] || 0.0;

        await enrollmentRef.update({
            marks,
            grade,
            gpa
        });

        res.status(200).json({
            status: 'success',
            message: 'Grades updated successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Update attendance
exports.updateAttendance = async (req, res, next) => {
    try {
        const { enrollmentId } = req.params;
        const { totalClasses, attendedClasses } = req.body;

        const enrollmentRef = db.collection('enrollments').doc(enrollmentId);
        const enrollmentDoc = await enrollmentRef.get();

        if (!enrollmentDoc.exists) {
            return res.status(404).json({ status: 'error', message: 'Enrollment not found' });
        }
        const enrollment = enrollmentDoc.data();

        // Check Auth
        const courseDoc = await db.collection('courses').doc(enrollment.course).get();
        const course = courseDoc.data();

        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ status: 'error', message: 'Not authorized' });
        }

        const attendance = { ...enrollment.attendance };
        if (totalClasses !== undefined) attendance.totalClasses = totalClasses;
        if (attendedClasses !== undefined) attendance.attendedClasses = attendedClasses;

        if (attendance.totalClasses > 0) {
            attendance.percentage = (attendance.attendedClasses / attendance.totalClasses) * 100;
        }

        await enrollmentRef.update({ attendance });

        res.status(200).json({
            status: 'success',
            message: 'Attendance updated successfully'
        });
    } catch (error) {
        next(error);
    }
};
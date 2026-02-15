const { db } = require('../config/firebase');
const staticCourses = require('../data/courses');

// Helper to attach instructor details
const attachInstructor = async (courseData) => {
    if (!courseData.instructor) return courseData;
    try {
        const userDoc = await db.collection('users').doc(courseData.instructor).get();
        if (userDoc.exists) {
            const user = userDoc.data();
            courseData.instructorDetails = {
                id: userDoc.id,
                name: user.name,
                email: user.email,
                department: user.department
            };
        }
    } catch (error) {
        console.warn(`Could not fetch instructor for course ${courseData.id}:`, error.message);
    }
    return courseData;
};

// Get all courses
exports.getAllCourses = async (req, res, next) => {
    try {
        const { department, semester, year, instructor, category } = req.query;

        let query = db.collection('courses').where('isActive', '==', true);

        if (department) query = query.where('department', '==', department);
        if (category) query = query.where('category', '==', category);
        if (semester) query = query.where('semester', '==', semester);
        if (year) query = query.where('year', '==', parseInt(year));
        if (instructor) query = query.where('instructor', '==', instructor);

        let courses = [];
        try {
            const snapshot = await query.get();

            for (const doc of snapshot.docs) {
                let data = doc.data();
                data.id = doc.id;
                data = await attachInstructor(data);
                courses.push(data);
            }
        } catch (dbError) {
            console.error('Firestore Error:', dbError.message || dbError);
            // Fallback to static data in development or if it's a credentials issue
            const isDev = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
            const isCredsError = dbError.message && (dbError.message.includes('credentials') || dbError.message.includes('credential'));

            if (isDev || isCredsError) {
                console.log('Falling back to static course data due to database error.');
                courses = staticCourses;
            } else {
                throw dbError;
            }
        }

        // If no courses found in DB, also fallback to static data in development
        if (courses.length === 0 && (process.env.NODE_ENV === 'development')) {
            courses = staticCourses;
        }

        // Sorting
        courses.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.status(200).json({
            status: 'success',
            results: courses.length,
            data: {
                courses
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get single course by slug
exports.getCourseBySlug = async (req, res, next) => {
    try {
        let course = null;
        try {
            const snapshot = await db.collection('courses')
                .where('slug', '==', req.params.slug)
                .where('isActive', '==', true)
                .limit(1)
                .get();

            if (!snapshot.empty) {
                const doc = snapshot.docs[0];
                course = doc.data();
                course.id = doc.id;
                course = await attachInstructor(course);
            }
        } catch (dbError) {
            console.error('Firestore Error:', dbError.message || dbError);
        }

        // Fallback to static data in dev or on credentials error
        if (!course) {
            const isDev = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
            if (isDev) {
                course = staticCourses.find(c => c.slug === req.params.slug);
            }
        }

        if (!course) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                course
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get single course
exports.getCourse = async (req, res, next) => {
    try {
        let course = null;
        try {
            const doc = await db.collection('courses').doc(req.params.id).get();
            if (doc.exists) {
                course = doc.data();
                course.id = doc.id;
                course = await attachInstructor(course);
            }
        } catch (dbError) {
            console.error('Firestore Error:', dbError.message || dbError);
        }

        // Fallback to static data in dev or on credentials error
        if (!course) {
            const isDev = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
            if (isDev) {
                course = staticCourses.find(c => c.slug === req.params.id || c.id === req.params.id);
            }
        }

        if (!course) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }

        // Populate prerequisites if needed (assuming array of IDs)
        if (course.prerequisites && course.prerequisites.length > 0) {
            try {
                const prereqPromises = course.prerequisites.map(id => db.collection('courses').doc(id).get());
                const prereqDocs = await Promise.all(prereqPromises);
                course.prerequisitesDetails = prereqDocs.map(d => ({ id: d.id, ...d.data() }));
            } catch (prereqError) {
                console.warn('Could not fetch prerequisites:', prereqError.message);
            }
        }

        res.status(200).json({
            status: 'success',
            data: {
                course
            }
        });
    } catch (error) {
        next(error);
    }
};

// Create course (Teacher/Admin only)
exports.createCourse = async (req, res, next) => {
    try {
        // Add instructor from logged-in user if not provided
        if (!req.body.instructor) {
            req.body.instructor = req.user.id;
        }

        const newCourse = {
            ...req.body,
            isActive: true,
            enrolledStudents: 0,
            createdAt: new Date().toISOString()
        };

        const docRef = await db.collection('courses').add(newCourse);

        res.status(201).json({
            status: 'success',
            data: {
                course: { id: docRef.id, ...newCourse }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update course
exports.updateCourse = async (req, res, next) => {
    try {
        const docRef = db.collection('courses').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }

        const course = doc.data();

        // Check if user is the instructor or admin
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to update this course'
            });
        }

        await docRef.update(req.body);
        const updatedDoc = await docRef.get();

        res.status(200).json({
            status: 'success',
            data: {
                course: { id: docRef.id, ...updatedDoc.data() }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete course
exports.deleteCourse = async (req, res, next) => {
    try {
        const docRef = db.collection('courses').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }

        const course = doc.data();

        // Check authorization
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to delete this course'
            });
        }

        // Soft delete
        await docRef.update({ isActive: false });

        res.status(200).json({
            status: 'success',
            message: 'Course deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Get courses by instructor
exports.getMyCourses = async (req, res, next) => {
    try {
        const snapshot = await db.collection('courses')
            .where('instructor', '==', req.user.id)
            .where('isActive', '==', true)
            // .orderBy('createdAt', 'desc') // Needs index
            .get();

        const courses = [];
        snapshot.forEach(doc => courses.push({ id: doc.id, ...doc.data() }));

        res.status(200).json({
            status: 'success',
            results: courses.length,
            data: {
                courses
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get enrolled students for a course
exports.getCourseStudents = async (req, res, next) => {
    try {
        const courseDoc = await db.collection('courses').doc(req.params.id).get();

        if (!courseDoc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }
        const course = courseDoc.data();

        // Check if user is instructor or admin
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to view students'
            });
        }

        // Find enrollments
        const enrollmentsSnap = await db.collection('enrollments')
            .where('course', '==', req.params.id)
            .where('status', '==', 'active')
            .get();

        const students = [];
        for (const doc of enrollmentsSnap.docs) {
            const enrollment = doc.data();
            const studentDoc = await db.collection('users').doc(enrollment.student).get();
            if (studentDoc.exists) {
                const studentData = studentDoc.data();
                delete studentData.password;
                students.push({
                    enrollmentId: doc.id,
                    ...studentData,
                    studentId: studentDoc.id
                });
            }
        }

        res.status(200).json({
            status: 'success',
            results: students.length,
            data: {
                students
            }
        });
    } catch (error) {
        next(error);
    }
};
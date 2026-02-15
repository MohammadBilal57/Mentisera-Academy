const { db } = require('../config/firebase');

// Upload a resource (Teacher/Admin)
exports.uploadResource = async (req, res, next) => {
    try {
        const { courseId, title, description, type, link } = req.body;

        // 1. Check if course exists
        const courseDoc = await db.collection('courses').doc(courseId).get();
        if (!courseDoc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Course not found'
            });
        }
        const course = courseDoc.data();

        // 2. Check authorization (Instructor or Admin)
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to add resources to this course'
            });
        }

        let resourceData = {
            course: courseId,
            title,
            description,
            type: type || 'file',
            uploadedBy: req.user.id,
            createdAt: new Date().toISOString()
        };

        // 3. Handle file upload if present
        if (req.file) {
            resourceData.file = {
                name: req.file.originalname,
                mimeType: req.file.mimetype,
                size: req.file.size
                // url: ... (Cloudinary or Storage URL)
            };
        } else if (link) {
            resourceData.link = link;
        }

        const docRef = await db.collection('resources').add(resourceData);

        res.status(201).json({
            status: 'success',
            data: {
                resource: { id: docRef.id, ...resourceData }
            }
        });

    } catch (error) {
        next(error);
    }
};

// Get resources for a specific course
exports.getCourseResources = async (req, res, next) => {
    try {
        const { courseId } = req.params;

        // Check if course exists (optional optimization: skip and just query resources)
        const courseDoc = await db.collection('courses').doc(courseId).get();
        if (!courseDoc.exists) {
            return res.status(404).json({ status: 'error', message: 'Course not found' });
        }

        const snapshot = await db.collection('resources')
            .where('course', '==', courseId)
            .orderBy('createdAt', 'desc')
            .get();

        const resources = [];
        snapshot.forEach(doc => resources.push({ id: doc.id, ...doc.data() }));

        res.status(200).json({
            status: 'success',
            results: resources.length,
            data: {
                resources
            }
        });
    } catch (error) {
        // Firestore requires an index for some queries (e.g. where + orderBy). 
        // If index is missing, it returns an error with a link to create it.
        next(error);
    }
};

// Update resource (Teacher/Admin)
exports.updateResource = async (req, res, next) => {
    try {
        const docRef = db.collection('resources').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Resource not found'
            });
        }

        const resource = doc.data();

        // Check course instructor
        const courseDoc = await db.collection('courses').doc(resource.course).get();
        const course = courseDoc.data();

        // Authorization check
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to update this resource'
            });
        }

        await docRef.update(req.body);
        const updatedDoc = await docRef.get();

        res.status(200).json({
            status: 'success',
            data: {
                resource: { id: docRef.id, ...updatedDoc.data() }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete resource
exports.deleteResource = async (req, res, next) => {
    try {
        const docRef = db.collection('resources').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Resource not found'
            });
        }

        const resource = doc.data();
        const courseDoc = await db.collection('courses').doc(resource.course).get();
        const course = courseDoc.data();

        // Authorization check
        if (course.instructor !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to delete this resource'
            });
        }

        await docRef.delete();

        res.status(200).json({
            status: 'success',
            message: 'Resource deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

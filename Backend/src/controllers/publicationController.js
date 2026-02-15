const { db } = require('../config/firebase');

// Create a new publication
exports.createPublication = async (req, res, next) => {
    try {
        const { title, abstract, authors, publicationDate, link, type } = req.body;

        const publicationData = {
            title,
            abstract,
            authors: Array.isArray(authors) ? authors : [authors], // Ensure authors is an array
            publicationDate,
            link,
            type: type || 'journal',
            uploadedBy: req.user.id,
            createdAt: new Date().toISOString()
        };

        const docRef = await db.collection('publications').add(publicationData);

        res.status(201).json({
            status: 'success',
            data: {
                publication: { id: docRef.id, ...publicationData }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get all publications
exports.getAllPublications = async (req, res, next) => {
    try {
        const snapshot = await db.collection('publications')
            .orderBy('createdAt', 'desc')
            .get();

        const publications = [];
        snapshot.forEach(doc => publications.push({ id: doc.id, ...doc.data() }));

        res.status(200).json({
            status: 'success',
            results: publications.length,
            data: {
                publications
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get a single publication
exports.getPublication = async (req, res, next) => {
    try {
        const docRef = db.collection('publications').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Publication not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                publication: { id: doc.id, ...doc.data() }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update a publication
exports.updatePublication = async (req, res, next) => {
    try {
        const docRef = db.collection('publications').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Publication not found'
            });
        }

        const publication = doc.data();

        // Check authorization (Admin or Owner)
        if (publication.uploadedBy !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to update this publication'
            });
        }

        await docRef.update(req.body);
        const updatedDoc = await docRef.get();

        res.status(200).json({
            status: 'success',
            data: {
                publication: { id: docRef.id, ...updatedDoc.data() }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete a publication
exports.deletePublication = async (req, res, next) => {
    try {
        const docRef = db.collection('publications').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'Publication not found'
            });
        }

        const publication = doc.data();

        // Check authorization (Admin or Owner)
        if (publication.uploadedBy !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Not authorized to delete this publication'
            });
        }

        await docRef.delete();

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        next(error);
    }
};

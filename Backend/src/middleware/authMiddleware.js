const { admin, db } = require('../config/firebase');

// Protect routes - verify Firebase ID token
exports.protect = async (req, res, next) => {
    try {
        let token;

        // Check if token exists in headers
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                status: 'error',
                message: 'Not authorized to access this route. Please login.'
            });
        }

        try {
            // Verify token using Firebase Admin
            const decodedToken = await admin.auth().verifyIdToken(token);

            // Get user from Firestore using the global UID from Firebase Token
            // The uid in decodedToken matches the document ID in 'users' collection
            const userDoc = await db.collection('users').doc(decodedToken.uid).get();

            if (!userDoc.exists) {
                // If user exists in Auth but not in Firestore, we should probably create them or return error
                return res.status(401).json({
                    status: 'error',
                    message: 'User profile not found in database'
                });
            }

            const user = userDoc.data();
            user.id = userDoc.id;
            req.user = user;

            if (user.isActive === false) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Your account has been deactivated'
                });
            }

            next();
        } catch (error) {
            console.error('Firebase Token verification failed:', error);
            return res.status(401).json({
                status: 'error',
                message: 'Invalid or expired authentication token'
            });
        }
    } catch (error) {
        console.error('Auth Middleware Error:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Authentication error'
        });
    }
};

// Restrict to specific roles
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                status: 'error',
                message: 'You do not have permission to perform this action'
            });
        }
        next();
    };
};

// Verify email
exports.verifyEmail = async (req, res, next) => {
    if (!req.user.isEmailVerified) {
        return res.status(403).json({
            status: 'error',
            message: 'Please verify your email to access this resource'
        });
    }
    next();
};

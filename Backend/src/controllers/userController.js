const { db } = require('../config/firebase');

// Get all users (Admin only)
exports.getAllUsers = async (req, res, next) => {
    try {
        const snapshot = await db.collection('users').get();
        const users = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            delete data.password; // Exclude password
            users.push({ id: doc.id, ...data });
        });

        res.status(200).json({
            status: 'success',
            results: users.length,
            data: {
                users
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get single user (Admin only)
exports.getUser = async (req, res, next) => {
    try {
        const doc = await db.collection('users').doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        const user = doc.data();
        delete user.password;

        res.status(200).json({
            status: 'success',
            data: {
                user: { id: doc.id, ...user }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update user (Admin only)
exports.updateUser = async (req, res, next) => {
    try {
        // Do not update password with this endpoint
        if (req.body.password || req.body.passwordConfirm) {
            return res.status(400).json({
                status: 'error',
                message: 'This route is not for password updates. Please use /update-password.'
            });
        }

        const docRef = db.collection('users').doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ status: 'error', message: 'User not found' });
        }

        await docRef.update(req.body);

        const updatedDoc = await docRef.get();
        const user = updatedDoc.data();
        delete user.password;

        res.status(200).json({
            status: 'success',
            data: {
                user: { id: doc.id, ...user }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete user (Admin only)
exports.deleteUser = async (req, res, next) => {
    try {
        const docRef = db.collection('users').doc(req.params.id);
        const doc = await docRef.get();
        if (!doc.exists) {
            return res.status(404).json({ status: 'error', message: 'User not found' });
        }

        await docRef.delete();

        res.status(200).json({
            status: 'success',
            message: 'User deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

// Update current user details (Me)
exports.updateMe = async (req, res, next) => {
    try {
        if (req.body.password || req.body.passwordConfirm) {
            return res.status(400).json({
                status: 'error',
                message: 'This route is not for password updates. Please use /update-password.'
            });
        }

        const allowedFields = ['name', 'email', 'bio', 'phoneNumber'];
        const filteredBody = {};
        Object.keys(req.body).forEach(el => {
            if (allowedFields.includes(el)) filteredBody[el] = req.body[el];
        });

        const docRef = db.collection('users').doc(req.user.id);
        await docRef.update(filteredBody);

        const updatedDoc = await docRef.get();
        const user = updatedDoc.data();
        delete user.password;

        res.status(200).json({
            status: 'success',
            data: {
                user: { id: docRef.id, ...user }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete current user (Deactivate account)
exports.deleteMe = async (req, res, next) => {
    try {
        await db.collection('users').doc(req.user.id).update({ isActive: false });

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        next(error);
    }
};

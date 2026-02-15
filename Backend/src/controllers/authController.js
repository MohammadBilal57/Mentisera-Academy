const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { db } = require('../config/firebase');

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d'
    });
};

// Helper to find user by email
const findUserByEmail = async (email) => {
    try {
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('email', '==', email).limit(1).get();
        if (snapshot.empty) return null;
        const doc = snapshot.docs[0];
        return { ...doc.data(), id: doc.id };
    } catch (error) {
        console.warn('Error finding user by email (Firestore may not be configured):', error.message);
        return null;
    }
};

// Register user
exports.register = async (req, res, next) => {
    try {
        console.log('Registration request body:', req.body);
        const { uid, name, email, password, role, rollNumber, department, semester, phoneNumber } = req.body;

        const newUser = {
            name,
            email,
            role: role || 'student',
            rollNumber: rollNumber || null,
            department: department || null,
            semester: semester || null,
            phoneNumber: phoneNumber || null,
            isActive: true,
            isEmailVerified: false,
            createdAt: new Date().toISOString()
        };

        // If uid is provided, this is a Firebase Auth user (frontend signup)
        // Otherwise, this is a traditional password-based registration
        if (uid) {
            // Firebase Auth user - store with the Firebase UID as document ID
            newUser.uid = uid;

            try {
                // Check if user exists in Firestore
                const existingUserDoc = await db.collection('users').doc(uid).get();
                if (existingUserDoc.exists) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'User profile already exists'
                    });
                }

                // Create user profile in Firestore
                await db.collection('users').doc(uid).set(newUser);
            } catch (firestoreError) {
                console.warn('Firestore operation failed (Firebase may not be configured):', firestoreError.message);
                // Continue anyway - Firebase Auth on frontend is the source of truth
            }

            res.status(201).json({
                status: 'success',
                message: 'User profile created successfully',
                data: {
                    user: { ...newUser, id: uid }
                }
            });
        } else if (password) {
            // Traditional password-based registration

            try {
                // Check if user exists
                const existingUser = await findUserByEmail(email);
                if (existingUser) {
                    return res.status(400).json({
                        status: 'error',
                        message: 'User already exists with this email'
                    });
                }
            } catch (firestoreError) {
                console.warn('Firestore check failed:', firestoreError.message);
                // If we can't check, we'll try to create anyway
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            newUser.password = hashedPassword;

            try {
                // Create user in Firestore
                const docRef = await db.collection('users').add(newUser);

                // Generate Token
                // For verification token, just generating a random string
                const emailVerificationToken = Math.random().toString(36).substring(2, 15);
                // Save token to user doc (updating)
                await docRef.update({
                    emailVerificationToken,
                    emailVerificationExpire: Date.now() + 24 * 60 * 60 * 1000
                });

                const token = generateToken(docRef.id);

                // Remove sensitive info
                delete newUser.password;

                res.status(201).json({
                    status: 'success',
                    message: 'Registration successful',
                    data: {
                        user: { ...newUser, id: docRef.id },
                        token
                    }
                });
            } catch (firestoreError) {
                console.error('Firestore operation failed:', firestoreError.message);
                return res.status(500).json({
                    status: 'error',
                    message: 'Database is not configured. Please contact administrator.'
                });
            }
        } else {
            return res.status(400).json({
                status: 'error',
                message: 'Either uid (for Firebase Auth) or password (for traditional auth) is required'
            });
        }
    } catch (error) {
        console.error('Registration error:', error);
        next(error);
    }
};

// Login user
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide email and password'
            });
        }

        // Check if user exists
        const user = await findUserByEmail(email);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid email or password'
            });
        }

        if (!user.isActive) {
            return res.status(401).json({
                status: 'error',
                message: 'Account deactivated'
            });
        }

        const token = generateToken(user.id);

        // Remove password
        delete user.password;

        res.status(200).json({
            status: 'success',
            data: {
                user,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get current user
exports.getMe = async (req, res, next) => {
    try {
        // req.user is set by authMiddleware
        res.status(200).json({
            status: 'success',
            data: {
                user: req.user
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update password
exports.updatePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Get user with password (need to fetch again to get password field as req.user might not have it depending on implementation, 
        // but in our middleware we fetched data(). It likely has the password hash unless we filter it. 
        // Let's refetch to be safe and clear.)
        const userDoc = await db.collection('users').doc(req.user.id).get();
        const user = userDoc.data();

        if (!(await bcrypt.compare(currentPassword, user.password))) {
            return res.status(401).json({
                status: 'error',
                message: 'Current password is incorrect'
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(newPassword, salt);

        await db.collection('users').doc(req.user.id).update({ password: hash });

        const token = generateToken(req.user.id);

        res.status(200).json({
            status: 'success',
            message: 'Password updated',
            data: { token }
        });
    } catch (error) {
        next(error);
    }
};

// Forgot Password & Reset Password - Simplification for brevity, implementing basic structure
exports.forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(404).json({ status: 'error', message: 'User not found' });
        }

        const resetToken = Math.random().toString(36).substring(2, 15);
        await db.collection('users').doc(user.id).update({
            resetPasswordToken: resetToken,
            resetPasswordExpire: Date.now() + 3600000
        });

        // Send email logic here...

        res.status(200).json({ status: 'success', message: 'Token generated (check logs/email)', resetToken });
    } catch (error) {
        next(error);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const { token, newPassword } = req.body;

        const snapshot = await db.collection('users')
            .where('resetPasswordToken', '==', token)
            .where('resetPasswordExpire', '>', Date.now())
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(400).json({ status: 'error', message: 'Invalid token' });
        }

        const doc = snapshot.docs[0];
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(newPassword, salt);

        await doc.ref.update({
            password: hash,
            resetPasswordToken: null,
            resetPasswordExpire: null
        });

        const jwtToken = generateToken(doc.id);

        res.status(200).json({ status: 'success', data: { token: jwtToken } });
    } catch (error) {
        next(error);
    }
};

exports.verifyEmail = async (req, res, next) => {
    // Similar implementation using query
    res.status(200).json({ status: 'success', message: 'Not fully implemented in this migration demo' });
};
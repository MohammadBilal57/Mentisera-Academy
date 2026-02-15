const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

// Try to find the service account key in a few common locations
const potentialKeyPaths = [
    path.join(__dirname, 'serviceAccountKey.json'),
    path.join(process.cwd(), 'serviceAccountKey.json'),
    path.join(process.cwd(), 'src', 'config', 'serviceAccountKey.json')
];

let serviceAccount = null;

for (const keyPath of potentialKeyPaths) {
    if (fs.existsSync(keyPath)) {
        try {
            serviceAccount = require(keyPath);
            console.log(`Loaded Firebase service account from: ${keyPath}`);
            break;
        } catch (err) {
            console.error(`Failed to load service account from ${keyPath}:`, err.message);
        }
    }
}

if (!admin.apps.length) {
    const config = {
        projectId: process.env.FIREBASE_PROJECT_ID || "mentisera-2947b",
    };

    if (serviceAccount) {
        config.credential = admin.credential.cert(serviceAccount);
    } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
        // Leave it to automatic detection if env var is set
    } else {
        console.warn('WARNING: No Firebase service account key found. Firestore may not work in local development unless GOOGLE_APPLICATION_CREDENTIALS is set.');
    }

    admin.initializeApp(config);
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };

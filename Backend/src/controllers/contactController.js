const { db } = require('../config/firebase');
const nodemailer = require('nodemailer');

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT == 465, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendEmail = async (data) => {
    const mailOptions = {
        from: `"${data.name}" <${process.env.EMAIL_USER}>`,
        to: 'hello@mentisa.pk', // Ensure this matches user's expectation
        subject: `New Contact Form Message from ${data.name}`,
        text: `You have received a new message from your website contact form.\n\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`,
        html: `
            <h3>New Contact Message</h3>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Message:</strong></p>
            <p>${data.message}</p>
        `,
        replyTo: data.email
    };

    try {
        console.log(`Attempting to send email from ${process.env.EMAIL_USER} to hello@mentisa.pk...`);
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully:', info.messageId);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

exports.submitContactForm = async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide name, email and message'
            });
        }

        const newContact = {
            name,
            email,
            message,
            status: 'new',
            createdAt: new Date().toISOString()
        };

        // Save to Firestore (Optional backup)
        let docId = 'not-saved';
        try {
            const docRef = await db.collection('contact_messages').add(newContact);
            docId = docRef.id;
        } catch (dbError) {
            console.warn('Backup to Firestore failed (likely missing service account key):', dbError.message);
        }

        // Send notification email
        await sendEmail(newContact);

        res.status(201).json({
            status: 'success',
            message: 'Your message has been received. We will get back to you soon!',
            data: {
                id: docId,
                ...newContact
            }
        });
    } catch (error) {
        console.error('CRITICAL ERROR IN CONTACT FORM:', error);
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong while processing your request. Please try again later.'
        });
    }
};

exports.getAllMessages = async (req, res, next) => {
    try {
        const snapshot = await db.collection('contact_messages').orderBy('createdAt', 'desc').get();
        const messages = [];
        snapshot.forEach(doc => messages.push({ id: doc.id, ...doc.data() }));

        res.status(200).json({
            status: 'success',
            results: messages.length,
            data: {
                messages
            }
        });
    } catch (error) {
        next(error);
    }
};

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const compression = require('compression');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const resourceRoutes = require('./routes/resourceRoutes');
const publicationRoutes = require('./routes/publicationRoutes');
const contactRoutes = require('./routes/contactRoutes');
// const assignmentRoutes = require('./routes/assignmentRoutes'); // Uncomment when created
// const announcementRoutes = require('./routes/announcementRoutes'); // Uncomment when created

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:9002',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('dev'));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const devRoutes = require('./routes/devRoutes');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/publications', publicationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/dev', devRoutes); // Development utility routes
// app.use('/api/assignments', assignmentRoutes);
// app.use('/api/announcements', announcementRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Error Handler
app.use(errorHandler);

module.exports = app;

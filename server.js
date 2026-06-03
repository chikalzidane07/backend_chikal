'use strict';

//load env wajib paling atas
require('dotenv').config();

//import library
const express = require('express');
const cors = require('cors');

//import routes
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');

//debub apakah function/routes benar
console.log('authRoutes:', typeof authRoutes);
console.log('projectRoutes:', typeof projectRoutes);
console.log('skillRoutes:', typeof skillRoutes);

const app = express();
const PORT = process.env.PORT || 3000;

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes memastikan semua function
if (typeof authRoutes === 'function') {
    app.use('/api/auth', authRoutes);
} else {
    console.error('❌ authroutes bukan function');
}

if (typeof projectRoutes === 'function') {
    app.use('/api/projects', projectRoutes);
} else {
    console.error('❌ projectRoutes bukan function');
}

if (typeof skillRoutes === 'function') {
    app.use('/api/skills', skillRoutes);
} else {
    console.error('❌ skillRoutes bukan function');
}

//health check
app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        message: '🚀 Backend RPL berjalan!',
        endpoints: {
            auth: '/api/auth',
            projects: '/api/projects',
            skills: '/api/skills'
        }
    });
});

//404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`
    });
});

//error handler
app.use((err, req, res, next) => {
    console.error(' 🔥Error:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan pada server'
    });
});

//start server
app.listen(PORT, () => {
    console.log(`✅ server berjalan di http://localhost:${PORT}`);
})
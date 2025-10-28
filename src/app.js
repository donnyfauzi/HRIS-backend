const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const adminRoutes = require('./routes/admin.routes');

const { authMiddleware } = require('./middleware/auth.middleware');
const { adminMiddleware } = require('./middleware/admin.middleware');

const app = express();

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'], 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false, 
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/auth', authRoutes);

app.use('/me', authMiddleware, userRoutes);

app.use('/admin', authMiddleware, adminMiddleware, adminRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'HR Biodata API OK' });
});

module.exports = app;

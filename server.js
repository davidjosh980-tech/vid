import express from 'express';
import cors from 'cors';
import flash from 'connect-flash';
import dotenv from 'dotenv';
import expressEjsLayouts from 'express-ejs-layouts';
import appRouter from './routes/appRoutes.js';
import authRouter from './routes/authRoutes.js';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static('public'));

// Session
app.use(
    cors({
        credentials: true,
        origin: 'http://localhost:5173'
    })
);

app.use('/uploads', express.static(path.resolve('uploads')));

app.use(flash());

// EJS configuration
app.set('view engine', 'ejs');
app.set('views', './views');

// EJS layouts
app.use(expressEjsLayouts);
app.set('layout', 'layouts/main');

// Routes
app.use('/auth', authRouter);
app.use('/', appRouter);

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});
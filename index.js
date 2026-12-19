import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv  from 'dotenv';
import connectDB from './config/dbConfig.js';
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';

dotenv.config()
const app = express();

const allowedOrigins = (process.env.CLIENT_ORIGINS || 'http://localhost:5173').split(',')
.map((origin)=> origin.trim());
//Middleware
app.use(cors({
    origin(origin, callback){
        if(!origin || allowedOrigins.includes(origin))
        {
            return callback(null, true);
        }
        return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaint', complaintRoutes);
//Test route
app.get('/api/health', (req, res)=>{
    res.json({status: 'Server is running'});
});

connectDB();
//Database connection and server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));

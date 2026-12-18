import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv  from 'dotenv';
import connectDB from './config/dbConfig.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config()
const app = express();

//Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
//Test route
app.get('/api/health', (req, res)=>{
    res.json({status: 'Server is running'});
});

connectDB();
//Database connection and server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));

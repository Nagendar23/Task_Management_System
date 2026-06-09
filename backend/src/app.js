import express from 'express';
import mongoose from "mongoose"
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import morgan from 'morgan'

import router from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: process.env.FRONTEND_URI || "http://localhost:3000",
    credentials:true,
}));
app.use(helmet());
app.use(morgan('dev'));

const limiter = rateLimit({
    windowMs:15*60*1000,
    max:100
});
app.use(limiter);

app.use('/api/v1/auth',router);

app.use('/api/v1/tasks',taskRoutes);

app.use("/api/v1/admin", adminRoutes);

// app.get('/',(req,res)=>{
//     res.status(200).json({message:"API running"})
// })

export default app;
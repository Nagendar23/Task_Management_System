import express from 'express';
import mongoose from "mongoose"
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import morgan from 'morgan'

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

const limiter = rateLimit({
    windowMs:15*60*1000,
    max:100
});
app.use(limiter);

app.get('/',(req,res)=>{
    res.status(200).json({message:"API running"})
})

export default app;
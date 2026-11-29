import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/database.js';
import loginAuthRouter from './api/login-auth.js';
import reportRouter from './api/report.js';
import cookieParser from 'cookie-parser';

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(helmet());
app.use(cookieParser());
app.use(express.json());


app.use('/user', loginAuthRouter);
app.use('/report', reportRouter);
app.get('/', (req, res) => {
    res.send('Api application is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
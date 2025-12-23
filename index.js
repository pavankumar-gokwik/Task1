import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js'
import userRouter from './routes/userRoutes.js'
import { connectRedis } from './config/redis.js';

const app = express();
app.use(express.json());

app.use('/api/v1/user', userRouter);


const PORT = process.env.PORT || 8000;
const startServer = async () => {
    try {
        await connectRedis();
        await connectDB();
        app.listen(PORT, () => console.log(`Server listening at PORT : ${PORT}`))
    } catch (err) {
        console.error(err)
    }
 }

startServer();
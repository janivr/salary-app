import express from 'express';
import cors from 'cors';
import { connectDB } from './config';
import authRoutes from './routes/authRoutes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

connectDB();

app.listen(process.env.PORT || 5000, () => console.log('Server running'));
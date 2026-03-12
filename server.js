import express from 'express';
import mongoose from 'mongoose';
import taskRoutes from './routes/taskRoutes.js';

mongoose.connect('mongodb+srv://akbaraliev_i_Midterm:ZASZAoICyPSDhhBH@sporttovar.iqhzmeg.mongodb.net/')
    .then(() => console.log('Подключене к MongoDB'))
    .catch(err => console.error(err));

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/tasks', taskRoutes);

app.listen(PORT, () => {
    console.log(`ай ай ай, а сервер то работает на http://localhost:${PORT}`);
});
import express, { ErrorRequestHandler } from 'express'
import { PORT } from './lib/config';
import authRouter from './routes/auth.route'
import connectDB from './lib/db';
import cors from 'cors'
import cookieParser from 'cookie-parser'


const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(cookieParser())

app.get('/health', (req, res) => {
  return res.json({
    status: 200,
    message: "Server running perfect!"
  })
})
app.use('/auth', authRouter);


const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server.")
  }
}

startServer();

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  return res.status(err.status || 500).json({
    message: err.message || "Something went wrong",
  });
};

app.use(errorHandler);

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import touristRouter from './routes/touristRoutes';
import policeRouter from './routes/policeRoutes';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/toursafe';

async function testDBConnection() {
  try {
    await mongoose.connect(MONGO_URI, {
      dbName: 'toursafe',
    });
    console.log('Database connected successfully!');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

testDBConnection();

app.use('/api/tourist', touristRouter);
app.use('/api/police', policeRouter);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

const httpServer = createServer(app);

export const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

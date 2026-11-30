// Load environment variables FIRST - before any other imports
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import imageRoutes from './routes/imageRoutes.js';
import { errorHandler, requestLogger } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;


app.use(requestLogger);

// CORS configuration
app.use(
  cors({
    origin: [
      'http://localhost:5173', 
      'http://localhost:3000', 
      'http://localhost:3001',
    ],
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));


// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Image Editor API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      upload: 'POST /api/images/upload',
      delete: 'POST /api/images/delete',
      authToken: 'GET /api/images/auth-token',
    },
  });
});

// Image routes
app.use('/api/images', imageRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

app.use(errorHandler);


app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

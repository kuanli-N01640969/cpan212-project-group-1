import 'dotenv/config'; // Load environment variables from .env file
import express from 'express';
import cors from "cors";
import helmet from "helmet";
import authRoutes from '../api/routes/authRoutes.js'; // Auth router
import logRoutes from '../api/routes/logRoutes.js';
import mealRoutes from '../api/routes/mealRoutes.js';
import mealItemRoutes from '../api/routes/mealItemRoutes.js';
import usdaRoutes from '../api/routes/usdaRoutes.js';
import { notFound } from "../api/middleware/notFound.js";
import { errorHandler } from "../api/middleware/errorHandler.js";
import { connectDatabase } from '../api/config/database.js';
import { mongooseErrorHandler } from "../api/middleware/mongooseErrorHandler.js";
import { sessionMiddleware } from '../api/config/session.js';


export const app = express();

// Security headers on every response (goes first so errors and 404s get them too)
app.use(helmet());

// Trust 1 proxy hop (Next.js rewrites / Render) so secure session cookies and req.ip work properly.
app.set('trust proxy', 1);

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  credentials: true
}));

// app.use method adds middleware functions to the application's request-response processing pipeline
// Order matters: Express runs middleware and routes top to bottom.

app.use(express.json());
// Attach req.session backed by MongoDB before routes run
app.use(sessionMiddleware);

// Mount authentication endpoints after session middleware and before 404/error handlers
app.use('/api/auth', authRoutes);

//the importing file can name the imported variable whatever it wants
app.use('/api/logs', logRoutes);
app.use('/api/logs', mealRoutes);
app.use('/api/meals', mealItemRoutes);
app.use('/api/usda', usdaRoutes);

// These two stay last: notFound catches anything no route matched,
// errorHandler catches anything thrown along the way.

// 3. 404 Not Found Middleware (Must go AFTER all valid routes)
app.use(notFound);
// 4. Database Error Handler (Pass unrelated error to global)
app.use(mongooseErrorHandler);
// 5. Global Error Handler (Must be the very last middleware)
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

//Connect to database first, so API doesn't accept request while database is unreachable
await connectDatabase();

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }  
  console.log(`Server is running live on port ${PORT}`);
});
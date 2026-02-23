import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { setupRoutes } from './presentation/routes';
import { errorHandler } from './presentation/middlewares/error-handler';
import { controllers } from './container';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api', setupRoutes(controllers));
app.use(errorHandler);

export default app;

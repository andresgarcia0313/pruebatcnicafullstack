import app from './app';
import { env } from './infrastructure/config/env';
import { connectDatabase } from './infrastructure/database/connection';

async function bootstrap() {
  await connectDatabase();
  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

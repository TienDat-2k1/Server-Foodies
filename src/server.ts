import 'dotenv/config';
import app from './app';
import db from './config/database';

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const server = app.listen(PORT, HOST, () => {
  console.log('==============================');
  console.log('FOODIE BACKEND SERVER');
  console.log(`Server: http://${HOST}:${PORT}`);
  console.log('Database: SQLite');
  console.log('Status: Running');
  console.log('==============================');
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

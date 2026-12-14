// Creates the database tables in Neon.
// Usage:  vercel env pull .env.local   (downloads DATABASE_URL)
//         npm run db:setup
// (The live site also creates the tables automatically on its first order.)
import { neon } from '@neondatabase/serverless';
import { SCHEMA } from '../api/_lib/schema.js';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) {
    console.error('DATABASE_URL is not set. Run "vercel env pull .env.local" first.');
    process.exit(1);
}
const sql = neon(url);
for (const statement of SCHEMA) {
    await sql.query(statement);
    console.log('ok:', statement.trim().split('\n')[0]);
}
console.log('Database is ready.');

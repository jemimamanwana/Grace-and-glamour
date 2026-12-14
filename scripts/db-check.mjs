// Checks the connection to Neon and shows how many orders are stored.
// Usage:  npm run db:check
import { neon } from '@neondatabase/serverless';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
if (!url) {
    console.error('DATABASE_URL is not set. Run "vercel env pull .env.local" first.');
    process.exit(1);
}
const sql = neon(url);
const [{ version }] = await sql`SELECT version()`;
console.log('Connected:', version.split(',')[0]);
const tables = await sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY 1`;
console.log('Tables:', tables.map((t) => t.table_name).join(', ') || '(none yet — run npm run db:setup)');
if (tables.some((t) => t.table_name === 'orders')) {
    const counts = await sql`SELECT status, count(*)::int AS n FROM orders GROUP BY status ORDER BY 1`;
    console.log('Orders:', counts.length ? counts.map((c) => `${c.status} ${c.n}`).join(', ') : 'none yet');
}

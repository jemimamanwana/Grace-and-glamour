// Neon Postgres connection (works with Vercel's Neon integration).
// Vercel sets DATABASE_URL when you connect a Neon database to the project.
import { neon } from '@neondatabase/serverless';
import { SCHEMA } from './schema.js';

let sql = null;
let schemaReady = null;

export function databaseUrl() {
    return process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL_UNPOOLED || '';
}

// Returns a tagged-template query function: await sql`select ${x}` -> rows[]
export function getSql() {
    if (globalThis.__GG_TEST_SQL__) return globalThis.__GG_TEST_SQL__; // used by local tests only
    if (!sql) {
        const url = databaseUrl();
        if (!url) {
            const err = new Error('DATABASE_URL is not set. Connect a Neon database to this Vercel project (Storage tab).');
            err.status = 503;
            throw err;
        }
        sql = neon(url);
    }
    return sql;
}

// Creates the tables on first use (safe to run many times).
export async function ensureSchema() {
    if (!schemaReady) {
        const db = getSql();
        schemaReady = (async () => {
            for (const statement of SCHEMA) await db.query(statement);
        })().catch((err) => { schemaReady = null; throw err; });
    }
    return schemaReady;
}

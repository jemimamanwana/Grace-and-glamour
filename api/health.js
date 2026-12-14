// /api/health — quick check that the site can reach the Neon database.
import { getSql, ensureSchema, databaseUrl } from './_lib/db.js';
import { send } from './_lib/http.js';

export default async function handler(req, res) {
    const result = { ok: false, database: databaseUrl() ? 'configured' : 'missing DATABASE_URL', adminPassword: !!process.env.ADMIN_PASSWORD };
    if (!databaseUrl() && !globalThis.__GG_TEST_SQL__) return send(res, 503, result);
    try {
        const started = Date.now();
        await ensureSchema();
        await getSql()`SELECT 1 FROM orders LIMIT 1`;
        Object.assign(result, { ok: true, database: 'connected', ms: Date.now() - started });
        return send(res, 200, result);
    } catch (err) {
        console.error(err);
        result.database = 'error: ' + (err.message || 'could not connect');
        return send(res, 503, result);
    }
}

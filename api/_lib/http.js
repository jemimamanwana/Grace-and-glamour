import crypto from 'node:crypto';

export function send(res, status, body) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(body));
}

export function methodNotAllowed(res, allowed) {
    res.setHeader('Allow', allowed.join(', '));
    send(res, 405, { error: 'Method not allowed' });
}

// Vercel parses JSON bodies for us; this also handles a raw string just in case.
export function readJson(req) {
    const b = req.body;
    if (b && typeof b === 'object') return b;
    if (typeof b === 'string' && b) {
        try { return JSON.parse(b); } catch (e) { return null; }
    }
    return null;
}

// Admin check: "Authorization: Bearer <ADMIN_PASSWORD>". Constant-time compare.
export function isAdmin(req) {
    const expected = process.env.ADMIN_PASSWORD || '';
    if (!expected) return null; // not configured
    const header = req.headers.authorization || req.headers.Authorization || '';
    const given = header.startsWith('Bearer ') ? header.slice(7) : '';
    const a = crypto.createHash('sha256').update(given).digest();
    const b = crypto.createHash('sha256').update(expected).digest();
    return given.length > 0 && crypto.timingSafeEqual(a, b);
}

export function requireAdmin(req, res) {
    const ok = isAdmin(req);
    if (ok === null) { send(res, 503, { error: 'ADMIN_PASSWORD is not set in Vercel environment variables.' }); return false; }
    if (!ok) { send(res, 401, { error: 'Wrong password' }); return false; }
    return true;
}

export function serverError(res, err) {
    console.error(err);
    const status = err && err.status ? err.status : 500;
    send(res, status, { error: status === 503 ? err.message : 'Something went wrong on our side. Please try again.' });
}

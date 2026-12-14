// /api/orders
//   POST  (public)  place an order            -> 201 { orderNo, createdAt }
//   GET   (admin)   list orders ?status=new    -> { orders: [...] }
//   PATCH (admin)   update ?id=123 { status?, paid?, admin_note? }
import { getSql, ensureSchema } from './_lib/db.js';
import { ORDER_STATUSES } from './_lib/schema.js';
import { send, methodNotAllowed, readJson, requireAdmin, serverError } from './_lib/http.js';
import { validateOrder, newOrderNo } from './_lib/validate.js';

export default async function handler(req, res) {
    try {
        if (req.method === 'POST') return await createOrder(req, res);
        if (req.method === 'GET') return await listOrders(req, res);
        if (req.method === 'PATCH') return await updateOrder(req, res);
        return methodNotAllowed(res, ['GET', 'POST', 'PATCH']);
    } catch (err) {
        return serverError(res, err);
    }
}

async function createOrder(req, res) {
    const { order, errors } = validateOrder(readJson(req));
    if (errors) return send(res, 400, { error: errors.join(' '), errors });

    await ensureSchema();
    const sql = getSql();
    const items = JSON.stringify(order.items);

    // One statement = one transaction: the order and its items are saved together or not at all.
    for (let attempt = 0; attempt < 5; attempt++) {
        const orderNo = newOrderNo();
        try {
            const rows = await sql`
                WITH o AS (
                    INSERT INTO orders (order_no, first_name, last_name, phone, email,
                                        delivery_id, delivery_label, delivery_fee, address, town,
                                        payment_id, payment_label, notes, subtotal, total)
                    VALUES (${orderNo}, ${order.first_name}, ${order.last_name}, ${order.phone}, ${order.email},
                            ${order.delivery_id}, ${order.delivery_label}, ${order.delivery_fee}, ${order.address}, ${order.town},
                            ${order.payment_id}, ${order.payment_label}, ${order.notes}, ${order.subtotal}, ${order.total})
                    RETURNING id, order_no, created_at
                ), i AS (
                    INSERT INTO order_items (order_id, product_id, product_name, colour, qty, unit_price)
                    SELECT o.id, x.product_id, x.product_name, x.colour, x.qty, x.unit_price
                    FROM o, jsonb_to_recordset(${items}::jsonb)
                         AS x(product_id text, product_name text, colour text, qty int, unit_price numeric)
                    RETURNING 1
                )
                SELECT order_no, created_at, (SELECT count(*) FROM i)::int AS item_count FROM o`;
            const row = rows[0];
            return send(res, 201, { orderNo: row.order_no, createdAt: row.created_at, itemCount: row.item_count });
        } catch (err) {
            if (err && err.code === '23505') continue; // order number already used — try another
            throw err;
        }
    }
    throw new Error('Could not create a unique order number');
}

async function listOrders(req, res) {
    if (!requireAdmin(req, res)) return;
    await ensureSchema();
    const sql = getSql();
    const status = ORDER_STATUSES.includes(req.query && req.query.status) ? req.query.status : null;
    const limit = Math.min(500, Math.max(1, parseInt((req.query && req.query.limit) || '200', 10) || 200));

    const orders = await sql`
        SELECT o.*,
               COALESCE(json_agg(json_build_object(
                   'product_id', i.product_id, 'product_name', i.product_name,
                   'colour', i.colour, 'qty', i.qty, 'unit_price', i.unit_price)
                   ORDER BY i.id) FILTER (WHERE i.id IS NOT NULL), '[]') AS items
        FROM orders o
        LEFT JOIN order_items i ON i.order_id = o.id
        WHERE (${status}::text IS NULL OR o.status = ${status}::text)
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT ${limit}`;

    const counts = await sql`SELECT status, count(*)::int AS n FROM orders GROUP BY status`;
    return send(res, 200, { orders, counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) });
}

async function updateOrder(req, res) {
    if (!requireAdmin(req, res)) return;
    const id = parseInt(req.query && req.query.id, 10);
    if (!id) return send(res, 400, { error: 'Missing order id' });
    const body = readJson(req) || {};

    const status = body.status === undefined ? null : body.status;
    if (status !== null && !ORDER_STATUSES.includes(status)) return send(res, 400, { error: 'Unknown status' });
    const paid = body.paid === undefined ? null : !!body.paid;
    const note = body.admin_note === undefined ? null : String(body.admin_note).slice(0, 1000);
    if (status === null && paid === null && note === null) return send(res, 400, { error: 'Nothing to update' });

    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
        UPDATE orders SET
            status     = COALESCE(${status}::text, status),
            paid       = COALESCE(${paid}::boolean, paid),
            admin_note = COALESCE(${note}::text, admin_note),
            updated_at = now()
        WHERE id = ${id}
        RETURNING id, order_no, status, paid, admin_note, updated_at`;
    if (!rows.length) return send(res, 404, { error: 'Order not found' });
    return send(res, 200, { order: rows[0] });
}

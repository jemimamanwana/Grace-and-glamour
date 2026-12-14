// Database tables. Each statement is safe to run more than once.
export const ORDER_STATUSES = ['new', 'confirmed', 'ready', 'completed', 'cancelled'];

export const SCHEMA = [
    `CREATE TABLE IF NOT EXISTS orders (
        id             BIGSERIAL PRIMARY KEY,
        order_no       TEXT NOT NULL UNIQUE,
        status         TEXT NOT NULL DEFAULT 'new'
                       CHECK (status IN (${ORDER_STATUSES.map((s) => `'${s}'`).join(', ')})),
        first_name     TEXT NOT NULL,
        last_name      TEXT NOT NULL,
        phone          TEXT NOT NULL,
        email          TEXT,
        delivery_id    TEXT NOT NULL,
        delivery_label TEXT NOT NULL,
        delivery_fee   NUMERIC(10, 2),
        address        TEXT,
        town           TEXT,
        payment_id     TEXT NOT NULL,
        payment_label  TEXT NOT NULL,
        notes          TEXT,
        subtotal       NUMERIC(10, 2),
        total          NUMERIC(10, 2),
        paid           BOOLEAN NOT NULL DEFAULT FALSE,
        admin_note     TEXT,
        created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
    )`,
    `CREATE TABLE IF NOT EXISTS order_items (
        id           BIGSERIAL PRIMARY KEY,
        order_id     BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        product_id   TEXT NOT NULL,
        product_name TEXT NOT NULL,
        colour       TEXT,
        qty          INTEGER NOT NULL CHECK (qty BETWEEN 1 AND 99),
        unit_price   NUMERIC(10, 2)
    )`,
    `CREATE INDEX IF NOT EXISTS orders_status_created_idx ON orders (status, created_at DESC)`,
    `CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items (order_id)`
];

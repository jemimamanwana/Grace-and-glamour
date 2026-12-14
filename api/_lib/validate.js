// Checks an incoming order against the real catalogue and shop settings.
// Never trusts names, prices or fees sent by the browser.
import { getConfig, getProducts } from './shop.js';

const clean = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const cleanMultiline = (v, max) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '');

export function validateOrder(body) {
    const errors = [];
    if (!body || typeof body !== 'object') return { errors: ['Invalid order.'] };

    // Hidden "website" field: real people never fill it in; spam bots do.
    if (clean(body.website, 200)) return { errors: ['Invalid order.'], spam: true };

    const cfg = getConfig();
    const products = getProducts();

    const first = clean(body.first, 60);
    const last = clean(body.last, 60);
    const phone = clean(body.phone, 30);
    const email = clean(body.email, 120);
    const notes = cleanMultiline(body.notes, 500);

    if (!first) errors.push('Please enter your first name.');
    if (!last) errors.push('Please enter your last name.');
    if (!/^[+0-9 ()-]{7,30}$/.test(phone) || (phone.match(/\d/g) || []).length < 7) errors.push('Please enter a valid phone number.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address, or leave it empty.');

    const delivery = (cfg.delivery || []).find((d) => d.id === body.delivery);
    if (!delivery) errors.push('Please choose a delivery option.');
    let address = null;
    let town = null;
    if (delivery && delivery.needsAddress) {
        address = clean(body.address, 200);
        town = clean(body.town, 100);
        if (!address || !town) errors.push('Please enter your address and area for delivery.');
    }

    const payment = (cfg.payment || []).find((p) => p.id === body.payment);
    if (!payment) errors.push('Please choose how you will pay.');

    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (!rawItems.length) errors.push('Your bag is empty.');
    if (rawItems.length > 30) errors.push('Too many different items in one order. Please message us on WhatsApp.');

    const items = [];
    for (const it of rawItems.slice(0, 30)) {
        const p = products.find((x) => x && it && x.id === it.id);
        const qty = Number(it && it.qty);
        if (!p) { errors.push('One of the items in your bag is no longer available. Please remove it and try again.'); continue; }
        if (!Number.isInteger(qty) || qty < 1 || qty > 99) { errors.push(`Please check the quantity for ${p.name}.`); continue; }
        let colour = null;
        if (Array.isArray(p.colours) && p.colours.length) {
            colour = p.colours.includes(it.colour) ? it.colour : null;
            if (!colour) { errors.push(`Please choose a colour for ${p.name}.`); continue; }
        }
        // Merge duplicate lines (same product + colour)
        const existing = items.find((x) => x.product_id === p.id && x.colour === colour);
        if (existing) existing.qty = Math.min(99, existing.qty + qty);
        else items.push({ product_id: p.id, product_name: p.name, colour, qty, unit_price: typeof p.price === 'number' ? p.price : null });
    }

    if (errors.length) return { errors: [...new Set(errors)] };

    const fee = delivery && typeof delivery.fee === 'number' ? delivery.fee : null;
    const allPriced = items.every((i) => i.unit_price !== null);
    const subtotal = allPriced ? items.reduce((s, i) => s + i.unit_price * i.qty, 0) : null;
    const total = subtotal !== null ? subtotal + (fee || 0) : null;

    return {
        order: {
            first_name: first, last_name: last, phone, email: email || null,
            delivery_id: delivery.id, delivery_label: delivery.label, delivery_fee: fee,
            address, town,
            payment_id: payment.id, payment_label: payment.label,
            notes: notes || null,
            subtotal, total,
            items
        }
    };
}

// e.g. GG-261129-4821
export function newOrderNo(date = new Date()) {
    const ymd = date.toISOString().slice(2, 10).replace(/-/g, '');
    return `GG-${ymd}-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

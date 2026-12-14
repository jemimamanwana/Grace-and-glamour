// Grace & Glamour — order admin
(function () {
    'use strict';
    const $ = (s, el = document) => el.querySelector(s);
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const KEY = 'gg-admin';
    const CUR = (window.GG_CONFIG && window.GG_CONFIG.currency) || '';
    const STATUSES = [
        ['new', 'New'], ['confirmed', 'Confirmed'], ['ready', 'Ready'], ['completed', 'Completed'], ['cancelled', 'Cancelled']
    ];
    let password = sessionStorage.getItem(KEY) || '';
    let filter = 'new';
    let counts = {};

    const api = async (method, url, body) => {
        const res = await fetch(url, {
            method,
            headers: { Authorization: 'Bearer ' + password, ...(body ? { 'Content-Type': 'application/json' } : {}) },
            body: body ? JSON.stringify(body) : undefined
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed (' + res.status + ')'), { status: res.status });
        return data;
    };

    const showApp = (on) => { $('[data-login]').hidden = on; $('[data-app]').hidden = !on; };
    const msg = (text, err) => { $('[data-msg]').innerHTML = text ? `<p class="msg${err ? ' err' : ''}">${esc(text)}</p>` : ''; };

    const when = (iso) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const waNumber = (phone) => {
        let d = String(phone).replace(/\D/g, '');
        if (d.startsWith('00')) d = d.slice(2);
        if (d.length === 8) d = '266' + d; // local Lesotho number
        return d;
    };

    function renderTabs() {
        const all = Object.values(counts).reduce((a, b) => a + b, 0);
        $('[data-tabs]').innerHTML = STATUSES.map(([k, label]) =>
            `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${label}<b>${counts[k] || 0}</b></button>`).join('') +
            `<button type="button" data-f="all" aria-pressed="${filter === 'all'}">All<b>${all}</b></button>`;
    }

    function orderHTML(o) {
        const items = (o.items || []).map((i) => `<li>${esc(i.product_name)}${i.colour ? ` <em>(${esc(i.colour)})</em>` : ''} &times; ${i.qty}</li>`).join('');
        const greeting = `Hi ${o.first_name}! Thank you for your Grace & Glamour order ${o.order_no}. `;
        return `
        <article class="order" data-id="${o.id}">
            <div class="order-head">
                <div>
                    <div class="order-no">${esc(o.order_no)}</div>
                    <div class="order-when">${esc(when(o.created_at))}</div>
                </div>
                <div style="text-align:right">
                    <span class="pill pill-${esc(o.status)}">${esc(o.status)}</span>
                    <span class="pill ${o.paid ? 'pill-paid' : 'pill-unpaid'}">${o.paid ? 'Paid' : 'Not paid'}</span>
                </div>
            </div>
            <div class="order-body">
                <div><h3>Items</h3><ul>${items}</ul>${o.notes ? `<p style="margin-top:1.2rem"><strong>Note:</strong> ${esc(o.notes)}</p>` : ''}</div>
                <div><h3>Customer</h3><ul>
                    <li>${esc(o.first_name)} ${esc(o.last_name)}</li>
                    <li><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></li>
                    ${o.email ? `<li><a href="mailto:${esc(o.email)}">${esc(o.email)}</a></li>` : ''}
                </ul></div>
                <div><h3>Delivery &amp; payment</h3><ul>
                    <li>${esc(o.delivery_label)}${o.delivery_fee > 0 ? ` (${esc(CUR + Number(o.delivery_fee).toFixed(2))})` : ''}</li>
                    ${o.address ? `<li>${esc(o.address)}, ${esc(o.town)}</li>` : ''}
                    <li>Pays by ${esc(o.payment_label)}</li>
                    ${o.total != null ? `<li>Total ${esc(CUR + Number(o.total).toFixed(2))}</li>` : ''}
                </ul></div>
            </div>
            <div class="order-foot">
                <label>Status
                    <select data-status>${STATUSES.map(([k, l]) => `<option value="${k}" ${o.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
                </label>
                <label><input type="checkbox" data-paid ${o.paid ? 'checked' : ''}> Paid</label>
                <a class="btn btn-wa btn-sm wa" style="padding:1rem 1.8rem" target="_blank" rel="noopener" href="https://wa.me/${waNumber(o.phone)}?text=${encodeURIComponent(greeting)}"><i class="fa-brands fa-whatsapp"></i> Message customer</a>
                <div class="note"><textarea data-note placeholder="Private note (only you see this)">${esc(o.admin_note || '')}</textarea></div>
            </div>
        </article>`;
    }

    async function load() {
        msg('Loading…');
        try {
            const q = filter === 'all' ? '' : '?status=' + filter;
            const data = await api('GET', '/api/orders' + q);
            counts = data.counts || {};
            renderTabs();
            msg('');
            $('[data-list]').innerHTML = data.orders.length
                ? data.orders.map(orderHTML).join('')
                : `<div class="empty-orders">No ${filter === 'all' ? '' : esc(filter) + ' '}orders right now.</div>`;
            showApp(true);
        } catch (err) {
            if (err.status === 401) { logout('Wrong password. Please try again.'); return; }
            showApp(true);
            msg(err.message, true);
        }
    }

    async function update(card, body) {
        try {
            await api('PATCH', '/api/orders?id=' + card.dataset.id, body);
            await load();
        } catch (err) { msg(err.message, true); }
    }

    function logout(reason) {
        password = '';
        sessionStorage.removeItem(KEY);
        showApp(false);
        const e = $('[data-login-err]');
        e.textContent = reason || '';
        e.hidden = !reason;
    }

    $('[data-login-form]').addEventListener('submit', (e) => {
        e.preventDefault();
        password = $('#pw').value;
        sessionStorage.setItem(KEY, password);
        $('#pw').value = '';
        load();
    });
    $('[data-logout]').addEventListener('click', () => logout());
    $('[data-refresh]').addEventListener('click', load);
    $('[data-tabs]').addEventListener('click', (e) => {
        const b = e.target.closest('[data-f]');
        if (b) { filter = b.dataset.f; load(); }
    });
    $('[data-list]').addEventListener('change', (e) => {
        const card = e.target.closest('.order');
        if (!card) return;
        if (e.target.matches('[data-status]')) update(card, { status: e.target.value });
        if (e.target.matches('[data-paid]')) update(card, { paid: e.target.checked });
        if (e.target.matches('[data-note]')) update(card, { admin_note: e.target.value });
    });

    if (password) load(); else showApp(false);
})();

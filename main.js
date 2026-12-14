// Grace & Glamour — shared behaviour: menu, bag, shop, product page, checkout
(function () {
    'use strict';

    /* Settings live in shop-config.js (shared with the server). */
    const CFG = window.GG_CONFIG || {};
    const WA_NUMBER = CFG.whatsapp || '';
    const PHONE_DISPLAY = CFG.phoneDisplay || '';
    const EMAIL = CFG.email || '';
    const SHOW_PRICES = !!CFG.showPrices;
    const CURRENCY = CFG.currency || 'P';
    const DELIVERY = CFG.delivery || [];
    const PAYMENT = CFG.payment || [];

    /* ------------------------------------------------------------------ */
    const products = window.GG_PRODUCTS || [];
    const CATS = {
        necklaces: { title: 'Necklaces', crumb: 'Necklaces', intro: 'Gold that shines every day, crystal that steals the room and pearls with a romantic twist — every set made to be worn together.', img: 'images/jewellery/ivory-rose-choker.jpg', filters: { gold: 'Gold', crystal: 'Crystal & Gemstone', pearl: 'Pearl' } },
        wigs: { title: 'Wigs', crumb: 'Wigs', intro: 'Natural lace hairlines, soft textures and lasting volume — a new look in minutes.', img: 'images/wigs/water-wave-lace-wig.jpg' },
        rings: { title: 'Rings', crumb: 'Rings', intro: 'Statement and stackable fashion rings, plus the rings from our matching sets.', img: 'images/jewellery/fashion-ring-collection.jpg' },
        bracelets: { title: 'Bracelets', crumb: 'Bracelets', intro: 'Delicate chains and bangles to finish every look — on their own or as part of a matching set.', img: 'images/jewellery/grand-pearl-set.jpg' },
        mens: { title: 'For Men', crumb: 'For Men', intro: 'Clean, confident bracelets and chains for him.', img: 'images/mens/classic-silver-bar-necklace.jpg', members: ['mens-bracelets', 'mens-necklaces'], filters: { 'mens-bracelets': 'Bracelets', 'mens-necklaces': 'Necklaces' } },
        'mens-bracelets': { title: 'Men’s Bracelets', crumb: 'Men’s Bracelets', parent: 'mens', intro: 'Bold chains and refined cuffs for him.', img: 'images/mens/gold-leather-bracelet.jpg' },
        'mens-necklaces': { title: 'Men’s Necklaces', crumb: 'Men’s Necklaces', parent: 'mens', intro: 'Chains and pendants with quiet confidence.', img: 'images/mens/long-bar-pendant-necklace.jpg' }
    };

    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    const money = (n) => CURRENCY + Number(n).toFixed(2);
    const priceLabel = (p) => (typeof p.price === 'number' ? money(p.price) : 'Price on request');
    const byId = (id) => products.find((p) => p.id === id);
    const inCat = (p, c) => (CATS[c] && CATS[c].members ? CATS[c].members.includes(p.cat) : p.cat === c || (p.also || []).includes(c));
    const params = new URLSearchParams(location.search);

    try { sessionStorage.setItem('gg-seen', '1'); } catch (e) { /* private mode */ }

    /* ---------------- Shared chrome: menu, bag drawer, footer ---------------- */
    const menuHTML = `
    <nav class="overlay-nav" id="overlay-nav" aria-label="Main">
        <div class="overlay-inner">
            <div class="overlay-links">
                <a href="shop.html?c=wigs" data-c="wigs">Wigs</a>
                <a href="shop.html?c=necklaces" data-c="necklaces">Necklaces</a>
                <div class="overlay-group">
                    <a href="shop.html?c=mens" data-c="mens">For Men</a>
                    <div class="overlay-sub">
                        <a href="shop.html?c=mens-bracelets" data-c="mens-bracelets">Bracelets</a>
                        <a href="shop.html?c=mens-necklaces" data-c="mens-necklaces">Necklaces</a>
                    </div>
                </div>
                <a href="shop.html?c=rings" data-c="rings">Rings</a>
                <a href="shop.html?c=bracelets" data-c="bracelets">Bracelets</a>
            </div>
            <div class="overlay-foot">
                <a href="index.html">Home</a>
                <a href="contact.html">Contact</a>
                <a href="#" data-wa="Hi Grace & Glamour!"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
            </div>
        </div>
    </nav>`;

    const bagHTML = `
    <div class="bag-backdrop" data-bag-close></div>
    <aside class="bag" id="bag" aria-label="Your bag" aria-hidden="true">
        <div class="bag-head">
            <h2>Your Bag</h2>
            <button type="button" class="bag-x" data-bag-close aria-label="Close bag"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="bag-body" data-bag-items></div>
        <div class="bag-foot" data-bag-foot>
            ${SHOW_PRICES ? `<div class="bag-total"><span>Subtotal</span><strong data-bag-subtotal></strong></div>` : ''}
            <p class="bag-note">Free at Maseru Mall or Pioneer Mall, P50 anywhere else.</p>
            <a href="checkout.html" class="btn btn-dark btn-block">Checkout</a>
            <button type="button" class="text-link bag-continue" data-bag-close>Continue shopping</button>
        </div>
    </aside>`;

    const footerHTML = `
    <footer class="site-footer">
        <div class="wrap">
            <div class="footer-grid">
                <div>
                    <a href="index.html" class="logo">Grace <span>&amp;</span> Glamour</a>
                    <p>Jewellery and wigs for those who love to shine. Beautiful things, chosen with care.</p>
                </div>
                <div>
                    <h3>Shop</h3>
                    <ul>
                        <li><a href="shop.html?c=wigs">Wigs</a></li>
                        <li><a href="shop.html?c=necklaces">Necklaces</a></li>
                        <li><a href="shop.html?c=mens">For Men</a></li>
                        <li><a href="shop.html?c=rings">Rings</a></li>
                        <li><a href="shop.html?c=bracelets">Bracelets</a></li>
                    </ul>
                </div>
                <div>
                    <h3>Get in touch</h3>
                    <address>
                        <span><i class="fa-brands fa-whatsapp"></i><a href="#" data-wa="Hi Grace & Glamour!">WhatsApp us</a></span>
                        <span><i class="fa-solid fa-phone"></i><a href="tel:+${WA_NUMBER}">${PHONE_DISPLAY}</a></span>
                        <span><i class="fa-regular fa-envelope"></i><a href="mailto:${EMAIL}">${EMAIL}</a></span>
                    </address>
                </div>
            </div>
            <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Grace &amp; Glamour. All rights reserved.</span></div>
        </div>
    </footer>`;

    document.body.insertAdjacentHTML('afterbegin', menuHTML);
    document.body.insertAdjacentHTML('beforeend', bagHTML + (document.body.dataset.noFooter != null ? '' : footerHTML));

    // Mark current category in the menu
    const currentCat = params.get('c');
    $$('.overlay-nav [data-c]').forEach((a) => { if (a.dataset.c === currentCat) a.setAttribute('aria-current', 'page'); });

    // Generic WhatsApp links: <a data-wa="message">
    const wireWA = (root = document) => $$('[data-wa]', root).forEach((a) => {
        a.href = waLink(a.dataset.wa || "Hi Grace & Glamour! I'd like to place an order.");
        a.target = '_blank';
        a.rel = 'noopener';
    });
    wireWA();

    // Top bar: transparent; after scrolling the logo fades and the buttons float
    const topbar = $('.topbar');
    const onScroll = () => topbar && topbar.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Menu
    const menuBtn = $('.menu-btn');
    const setMenu = (open) => {
        document.body.classList.toggle('menu-open', open);
        document.body.classList.toggle('locked', open || document.body.classList.contains('bag-open'));
        if (menuBtn) {
            menuBtn.setAttribute('aria-expanded', open);
            const l = $('.menu-label', menuBtn);
            if (l) l.textContent = open ? 'Close' : 'Menu';
        }
    };
    if (menuBtn) {
        menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
        $$('.overlay-nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    }

    /* ---------------- Bag (saved in this browser) ---------------- */
    const BAG_KEY = 'gg-bag';
    const readBag = () => {
        try { return (JSON.parse(localStorage.getItem(BAG_KEY)) || []).filter((l) => byId(l.id) && l.qty > 0); } catch (e) { return []; }
    };
    let bag = readBag();
    const saveBag = () => {
        try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (e) { /* storage blocked */ }
        renderBag();
        document.dispatchEvent(new CustomEvent('gg-bag'));
    };
    const bagTotals = () => {
        let subtotal = 0; let unpriced = 0; let count = 0;
        bag.forEach((l) => {
            const p = byId(l.id);
            count += l.qty;
            if (typeof p.price === 'number') subtotal += p.price * l.qty; else unpriced += l.qty;
        });
        return { subtotal, unpriced, count };
    };
    const totalLabel = (t, extra = 0) => {
        if (t.unpriced && !t.subtotal) return extra ? `${money(extra)} + items to confirm` : 'To be confirmed';
        return money(t.subtotal + extra) + (t.unpriced ? ' + items to confirm' : '');
    };
    // A bag line is one product in one colour, so Gold and Silver of the same necklace are separate lines.
    const lineKey = (l) => l.id + '|' + (l.colour || '');
    const addToBag = (id, qty, colour) => {
        const key = lineKey({ id, colour });
        const line = bag.find((l) => lineKey(l) === key);
        if (line) line.qty = Math.min(99, line.qty + qty); else bag.push(colour ? { id, qty, colour } : { id, qty });
        saveBag();
    };
    const setQty = (key, qty) => {
        bag = qty > 0 ? bag.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(99, qty) } : l)) : bag.filter((l) => lineKey(l) !== key);
        saveBag();
    };

    const lineHTML = (l, editable) => {
        const p = byId(l.id);
        return `
        <div class="line" data-key="${esc(lineKey(l))}">
            <a class="line-img" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${esc(p.img)}" alt=""></a>
            <div class="line-info">
                <a href="product.html?id=${encodeURIComponent(p.id)}" class="line-name">${esc(p.name)}</a>
                ${l.colour ? `<span class="line-qty">Colour: ${esc(l.colour)}</span>` : ''}
                ${SHOW_PRICES ? `<span class="line-price">${priceLabel(p)}</span>` : ''}
                ${editable ? `
                <div class="line-actions">
                    <div class="qty qty-sm">
                        <button type="button" data-step="-1" aria-label="Decrease quantity">&minus;</button>
                        <span aria-live="polite">${l.qty}</span>
                        <button type="button" data-step="1" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="line-remove" data-remove>Remove</button>
                </div>` : `<span class="line-qty">Qty ${l.qty}</span>`}
            </div>
        </div>`;
    };

    const bagEl = $('#bag');
    function renderBag() {
        const t = bagTotals();
        $$('[data-bag-count]').forEach((el) => { el.textContent = t.count; el.hidden = !t.count; });
        const items = $('[data-bag-items]');
        if (!items) return;
        if (!bag.length) {
            items.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p><a href="shop.html?c=necklaces" class="text-link">Start shopping <i class="fa-solid fa-arrow-right"></i></a></div>`;
            $('[data-bag-foot]').hidden = true;
            return;
        }
        $('[data-bag-foot]').hidden = false;
        items.innerHTML = bag.map((l) => lineHTML(l, true)).join('');
        if (SHOW_PRICES) $('[data-bag-subtotal]').textContent = totalLabel(t);
    }
    bagEl.addEventListener('click', (e) => {
        const line = e.target.closest('.line');
        if (!line) return;
        const key = line.dataset.key;
        const l = bag.find((x) => lineKey(x) === key);
        if (!l) return;
        const step = e.target.closest('[data-step]');
        if (step) setQty(key, l.qty + Number(step.dataset.step));
        if (e.target.closest('[data-remove]')) setQty(key, 0);
    });

    let lastFocus = null;
    const setBag = (open) => {
        if (open) { setMenu(false); lastFocus = document.activeElement; }
        document.body.classList.toggle('bag-open', open);
        document.body.classList.toggle('locked', open);
        bagEl.setAttribute('aria-hidden', !open);
        if (open) setTimeout(() => $('.bag-x').focus(), 50); else if (lastFocus) lastFocus.focus();
    };
    $$('[data-bag-open]').forEach((b) => b.addEventListener('click', () => setBag(true)));
    $$('[data-bag-close]').forEach((b) => b.addEventListener('click', () => setBag(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.body.classList.contains('bag-open')) setBag(false); else setMenu(false);
    });
    window.addEventListener('storage', (e) => { if (e.key === BAG_KEY) { bag = readBag(); renderBag(); } });
    renderBag();

    /* ---------------- Product cards ---------------- */
    const cardHTML = (p) => `
        <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
            <div class="card-img"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>
            <h3>${esc(p.name)}</h3>
            ${SHOW_PRICES ? `<span class="card-price">${priceLabel(p)}</span>` : ''}
        </a>`;

    // Home: featured rail
    const rail = $('[data-rail]');
    if (rail) {
        rail.innerHTML = rail.dataset.rail.split(',').map(byId).filter(Boolean).map(cardHTML).join('');
        const step = () => (rail.querySelector('.card')?.offsetWidth || 300) + 24;
        $('[data-rail-prev]')?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
        $('[data-rail-next]')?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
    }

    /* ---------------- Shop page: shop.html?c=necklaces ---------------- */
    const shop = $('[data-shop]');
    if (shop) {
        const c = CATS[currentCat] ? currentCat : 'necklaces';
        const cat = CATS[c];
        document.title = `${cat.title} | Grace & Glamour`;
        $('[data-shop-title]').textContent = cat.title;
        $('[data-shop-intro]').textContent = cat.intro;
        const heroImg = $('[data-shop-img]');
        heroImg.src = cat.img; heroImg.alt = '';
        const crumbs = $('[data-shop-crumbs]');
        crumbs.innerHTML = `<a href="index.html">Home</a><span>/</span>${cat.parent ? `<a href="shop.html?c=${cat.parent}">${esc(CATS[cat.parent].crumb)}</a><span>/</span>` : ''}<span aria-current="page">${esc(cat.crumb)}</span>`;

        // pieces made for this category first, then sets that also include it
        const list = products.filter((p) => inCat(p, c)).sort((a, b) => (a.cat !== c) - (b.cat !== c));
        const grid = $('[data-grid]');
        const filtersEl = $('[data-filters]');
        const countEl = $('[data-count]');

        if (!list.length) {
            filtersEl.hidden = true;
            countEl.hidden = true;
            grid.outerHTML = `
            <div class="empty">
                <span class="eyebrow">Coming soon</span>
                <h2>Our ${esc(cat.title)} collection is almost here</h2>
                <p>We're putting the finishing touches on this collection. Message us and we'll show you what's arriving first.</p>
                <a href="#" class="btn btn-dark" data-wa="Hi Grace & Glamour! When will your ${esc(cat.title)} collection be available?"><i class="fa-brands fa-whatsapp"></i> Ask on WhatsApp</a>
            </div>`;
            wireWA(shop);
        } else {
            const key = cat.members ? 'cat' : 'style';
            const filters = cat.filters ? Object.entries(cat.filters).filter(([k]) => list.some((p) => p[key] === k)) : [];
            if (filters.length > 1) {
                filtersEl.innerHTML = `<button type="button" data-filter="all" aria-pressed="true">All</button>` +
                    filters.map(([k, label]) => `<button type="button" data-filter="${k}" aria-pressed="false">${esc(label)}</button>`).join('');
            } else filtersEl.hidden = true;

            const apply = (f) => {
                const shown = list.filter((p) => f === 'all' || p[key] === f);
                grid.innerHTML = shown.map(cardHTML).join('');
                $$('[data-filter]', filtersEl).forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === f));
                countEl.textContent = `${shown.length} ${shown.length === 1 ? 'piece' : 'pieces'}`;
            };
            filtersEl.addEventListener('click', (e) => { const b = e.target.closest('[data-filter]'); if (b) apply(b.dataset.filter); });
            apply('all');
        }
    }

    /* ---------------- Product page: product.html?id=... ---------------- */
    const pdp = $('[data-product]');
    if (pdp) {
        const p = byId(params.get('id'));
        if (!p) {
            pdp.innerHTML = `<div class="empty"><h2>We couldn't find that piece</h2><p>It may have sold out or moved.</p><a class="btn btn-dark" href="shop.html?c=necklaces">Back to the shop</a></div>`;
        } else {
            const cKey = p.cat;
            const cat = CATS[cKey];
            const isWig = p.cat === 'wigs';
            document.title = `${p.name} | Grace & Glamour`;
            const care = isWig
                ? 'Detangle gently from the ends up with a wide-tooth comb. Wash with sulphate-free shampoo, condition, and let it air-dry on a wig stand. Keep heat low and store it on a stand or in a satin bag.'
                : 'Put your jewellery on last — after perfume, lotion and hairspray. Keep it away from water, swimming pools and the shower. Wipe with a soft dry cloth after wearing and store each piece separately in a pouch to prevent scratches.';
            const details = isWig
                ? `<li>Lace front for a natural hairline</li><li>Adjustable straps and combs inside</li><li>Can be styled, parted and curled</li>`
                : `<li>${esc(p.desc)}</li><li>Fashion jewellery finish</li><li>Arrives ready to gift</li>`;
            const crumbParent = cat.parent ? `<a href="shop.html?c=${cat.parent}">${esc(CATS[cat.parent].crumb)}</a><span>/</span>` : '';

            pdp.innerHTML = `
            <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span>${crumbParent}<a href="shop.html?c=${cKey}">${esc(cat.crumb)}</a><span>/</span><span aria-current="page">${esc(p.name)}</span></nav>
            <div class="pdp">
                <div class="pdp-media"><img src="${esc(p.img)}" width="${p.w}" height="${p.h}" alt="${esc(p.name)} — ${esc(p.desc)}"></div>
                <div class="pdp-info">
                    <span class="eyebrow">${esc(cat.title)}</span>
                    <h1>${esc(p.name)}</h1>
                    ${SHOW_PRICES ? `<p class="pdp-price">${priceLabel(p)}</p>` : ''}
                    <p class="pdp-desc">${esc(p.desc)}.</p>
                    ${p.colours ? `
                    <fieldset class="swatches">
                        <legend>Colour: <span data-colour-name>${esc(p.colours[0])}</span></legend>
                        ${p.colours.map((c, i) => `<label class="swatch"><input type="radio" name="colour" value="${esc(c)}" ${i === 0 ? 'checked' : ''}><span class="swatch-dot swatch-${esc(c.toLowerCase())}" aria-hidden="true"></span><span class="swatch-label">${esc(c)}</span></label>`).join('')}
                    </fieldset>` : ''}
                    <form class="pdp-buy" data-buy>
                        <label class="sr-only" for="qty">Quantity</label>
                        <div class="qty">
                            <button type="button" data-q="-1" aria-label="Decrease quantity">&minus;</button>
                            <input id="qty" type="number" min="1" max="99" value="1" inputmode="numeric">
                            <button type="button" data-q="1" aria-label="Increase quantity">+</button>
                        </div>
                        <button type="submit" class="btn btn-dark btn-block">Add to Bag</button>
                    </form>
                    <p class="pdp-added" data-added hidden role="status"><i class="fa-solid fa-check"></i> Added to your bag</p>
                    <a class="pdp-ask" href="${waLink(`Hi Grace & Glamour! I have a question about the ${p.name}.`)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Questions? Ask us on WhatsApp</a>
                    <div class="accordion">
                        <details open><summary>Description</summary><div><p>${esc(p.name)} — ${esc(p.desc.charAt(0).toLowerCase() + p.desc.slice(1))}. Hand-picked by Grace &amp; Glamour to make you feel radiant, whether it's a wedding, a night out or simply Tuesday.</p></div></details>
                        <details><summary>Product Details</summary><div><ul>${details}</ul></div></details>
                        <details><summary>${isWig ? 'Care' : 'Care &amp; Cleaning'}</summary><div><p>${care}</p></div></details>
                        <details><summary>Delivery</summary><div><p>Free meet-up at Maseru Mall or Pioneer Mall. Anywhere else, delivery is P50 extra for transport. Choose at checkout and we'll confirm the time on WhatsApp.</p></div></details>
                    </div>
                </div>
            </div>`;

            const qtyIn = $('#qty');
            const clamp = (n) => Math.max(1, Math.min(99, Math.round(Number(n)) || 1));
            $$('[data-q]', pdp).forEach((b) => b.addEventListener('click', () => { qtyIn.value = clamp(+qtyIn.value + +b.dataset.q); }));
            qtyIn.addEventListener('change', () => { qtyIn.value = clamp(qtyIn.value); });
            $$('input[name="colour"]', pdp).forEach((r) => r.addEventListener('change', () => { $('[data-colour-name]').textContent = r.value; }));
            $('[data-buy]').addEventListener('submit', (e) => {
                e.preventDefault();
                const picked = $('input[name="colour"]:checked', pdp);
                addToBag(p.id, clamp(qtyIn.value), picked ? picked.value : undefined);
                qtyIn.value = 1;
                $('[data-added]').hidden = false;
                setBag(true);
            });

            const related = products.filter((x) => x.id !== p.id && (x.cat === p.cat || (cat.parent && inCat(x, cat.parent))));
            const relEl = $('[data-related]');
            if (related.length && relEl) {
                // a stable but varied pick: start after the current product
                const start = (products.indexOf(p) * 7) % related.length;
                const pick = related.slice(start).concat(related.slice(0, start)).slice(0, 4);
                relEl.innerHTML = pick.map(cardHTML).join('');
            } else if (relEl) relEl.closest('section').hidden = true;
        }
    }

    /* ---------------- Checkout ---------------- */
    const co = $('[data-checkout]');
    if (co) {
        const form = $('[data-co-form]', co);
        const summary = $('[data-co-summary]', co);
        const delWrap = $('[data-co-delivery]', co);
        const payWrap = $('[data-co-payment]', co);
        const addr = $('[data-co-address]', co);

        delWrap.innerHTML = DELIVERY.map((d, i) => `
            <label class="choice"><input type="radio" name="delivery" value="${d.id}" ${i === 0 ? 'checked' : ''} required>
                <span><strong>${esc(d.label)}</strong><small>${esc(d.note)}</small></span>
                <em>${d.fee === 0 ? 'Free' : d.fee == null ? 'Fee confirmed on WhatsApp' : money(d.fee)}</em></label>`).join('');
        payWrap.innerHTML = PAYMENT.map((p, i) => `
            <label class="choice"><input type="radio" name="payment" value="${p.id}" ${i === 0 ? 'checked' : ''} required>
                <span><strong>${esc(p.label)}</strong><small>${esc(p.note)}</small></span></label>`).join('');

        const getDel = () => DELIVERY.find((d) => d.id === (form.delivery.value || DELIVERY[0].id));
        const syncAddress = () => {
            const need = getDel().needsAddress;
            addr.hidden = !need;
            $$('input, textarea', addr).forEach((el) => { el.required = need && el.dataset.req != null; });
        };

        const renderSummary = () => {
            if (!bag.length) {
                co.innerHTML = `<div class="empty"><span class="eyebrow">Checkout</span><h2>Your bag is empty</h2><p>Add a piece you love and come back here to place your order.</p><a class="btn btn-dark" href="shop.html?c=necklaces">Continue shopping</a></div>`;
                return;
            }
            const t = bagTotals();
            const d = getDel();
            const fee = typeof d.fee === 'number' ? d.fee : 0;
            summary.innerHTML = `
                <h2>Order Summary</h2>
                <div class="co-lines">${bag.map((l) => lineHTML(l, false)).join('')}</div>
                <a href="#" class="text-link co-edit" data-bag-open-inline>Edit bag</a>
                <dl class="co-totals">
                    ${SHOW_PRICES ? `<div><dt>Subtotal</dt><dd>${totalLabel(t)}</dd></div>` : ''}
                    <div><dt>Delivery</dt><dd>${d.fee === 0 ? 'Free' : d.fee == null ? 'Confirmed on WhatsApp' : money(d.fee)}</dd></div>
                    ${SHOW_PRICES ? `<div class="co-grand"><dt>Total</dt><dd>${totalLabel(t, fee)}${d.fee == null && d.needsAddress ? ' + delivery' : ''}</dd></div>` : ''}
                </dl>
                ${SHOW_PRICES ? '' : '<p class="co-fine" style="text-align:left">We’ll confirm the price of your pieces on WhatsApp.</p>'}`;
            $('[data-bag-open-inline]', summary).addEventListener('click', (e) => { e.preventDefault(); setBag(true); });
        };

        form.addEventListener('change', (e) => { if (e.target.name === 'delivery') { syncAddress(); renderSummary(); } });
        document.addEventListener('gg-bag', () => { if ($('[data-co-form]')) renderSummary(); });
        syncAddress();
        renderSummary();

        // Save the order on the server (Neon database). Returns { orderNo } or throws.
        const saveOrder = async (payload) => {
            if (location.protocol === 'file:') throw Object.assign(new Error('offline preview'), { soft: true });
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 10000);
            try {
                const res = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: ctrl.signal
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.orderNo) return data;
                // 4xx = something wrong with what was entered; show it. 5xx = server trouble; fall back to WhatsApp.
                throw Object.assign(new Error(data.error || 'Could not save order'), { soft: res.status >= 500 || res.status === 404 });
            } catch (err) {
                if (err.name === 'AbortError' || err instanceof TypeError) err.soft = true;
                throw err;
            } finally { clearTimeout(timer); }
        };

        let placing = false;
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!bag.length || placing) return;
            if (!form.checkValidity()) { form.reportValidity(); return; }
            const f = new FormData(form);
            const d = getDel();
            const pay = PAYMENT.find((p) => p.id === f.get('payment'));
            const t = bagTotals();
            const fee = typeof d.fee === 'number' ? d.fee : 0;
            const name = `${f.get('first')} ${f.get('last')}`.trim();

            const btn = $('.co-place', form);
            const errEl = $('[data-co-error]', form);
            placing = true;
            btn.disabled = true;
            btn.textContent = 'Placing order…';
            errEl.hidden = true;
            // Open the WhatsApp tab now (while we still have the click), then point it at the message once saved.
            let waWin = null;
            try { waWin = window.open('about:blank', '_blank'); if (waWin) waWin.opener = null; } catch (err) { waWin = null; }

            let orderNo;
            try {
                const saved = await saveOrder({
                    first: f.get('first'), last: f.get('last'), phone: f.get('phone'), email: f.get('email'),
                    delivery: d.id, address: f.get('address'), town: f.get('town'),
                    payment: f.get('payment'), notes: f.get('notes'), website: f.get('website'),
                    items: bag.map((l) => ({ id: l.id, qty: l.qty, colour: l.colour || null }))
                });
                orderNo = saved.orderNo;
            } catch (err) {
                if (!err.soft) {
                    if (waWin) waWin.close();
                    placing = false;
                    btn.disabled = false;
                    btn.textContent = 'Place Order';
                    errEl.textContent = err.message;
                    errEl.hidden = false;
                    return;
                }
                // Server unreachable: still let the customer send the order on WhatsApp.
                orderNo = 'GG-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-W' + String(Math.floor(Math.random() * 9000) + 1000);
            }

            const lines = bag.map((l) => {
                const p = byId(l.id);
                return `• ${p.name}${l.colour ? ` (${l.colour})` : ''} × ${l.qty}` + (SHOW_PRICES ? ` — ${typeof p.price === 'number' ? money(p.price * l.qty) : 'price to confirm'}` : '');
            });
            const msg = [
                `Hi Grace & Glamour! I'd like to place an order.`,
                ``,
                `*Order ${orderNo}*`,
                ...lines,
                ``,
                SHOW_PRICES ? `Subtotal: ${totalLabel(t)}` : null,
                `Delivery: ${d.label}${d.fee === 0 ? ' (free)' : d.fee == null ? ' (fee to confirm)' : ` (${money(d.fee)})`}`,
                SHOW_PRICES ? `Total: ${totalLabel(t, fee)}${d.fee == null && d.needsAddress ? ' + delivery' : ''}` : null,
                `Payment: ${pay.label}`,
                ``,
                `*My details*`,
                `Name: ${name}`,
                `Phone: ${f.get('phone')}`,
                f.get('email') ? `Email: ${f.get('email')}` : null,
                d.needsAddress ? `Address: ${f.get('address')}, ${f.get('town')}` : null,
                f.get('notes') ? `Notes: ${f.get('notes')}` : null
            ].filter((x) => x !== null).join('\n');

            const link = waLink(msg);
            const summaryHTML = bag.map((l) => lineHTML(l, false)).join('');
            bag = [];
            saveBag();

            co.innerHTML = `
            <div class="confirm">
                <span class="confirm-icon"><i class="fa-solid fa-check"></i></span>
                <span class="eyebrow">Order ${esc(orderNo)}</span>
                <h1>Thank you, ${esc(f.get('first'))}</h1>
                <p>Your order is almost done. <strong>Send it to us on WhatsApp</strong> so we can confirm availability and arrange your ${d.needsAddress ? 'delivery' : 'meet-up at ' + esc(d.label)}. You'll pay by ${esc(pay.label)} when you receive your order.</p>
                <a href="${link}" class="btn btn-wa" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Send my order on WhatsApp</a>
                <div class="confirm-box">
                    <div class="co-lines">${summaryHTML}</div>
                    <dl class="co-totals">
                        <div><dt>Delivery</dt><dd>${esc(d.label)}</dd></div>
                        <div><dt>Payment</dt><dd>${esc(pay.label)}</dd></div>
                        ${SHOW_PRICES ? `<div class="co-grand"><dt>Total</dt><dd>${totalLabel(t, fee)}${d.fee == null && d.needsAddress ? ' + delivery' : ''}</dd></div>` : ''}
                    </dl>
                </div>
                <a href="index.html" class="text-link">Back to the home page <i class="fa-solid fa-arrow-right"></i></a>
            </div>`;
            window.scrollTo({ top: 0 });
            if (waWin && !waWin.closed) waWin.location.href = link;
            placing = false;
        });
    }

    /* ---------------- Contact form → WhatsApp ---------------- */
    const cform = $('[data-wa-form]');
    if (cform) {
        cform.addEventListener('submit', (e) => {
            e.preventDefault();
            const d = new FormData(cform);
            const lines = [
                `Hi Grace & Glamour! My name is ${d.get('name')}.`,
                `I'm interested in: ${d.get('interest')}.`,
                d.get('message') || '',
                d.get('phone') ? `You can reach me on ${d.get('phone')}.` : ''
            ].filter(Boolean);
            window.open(waLink(lines.join('\n')), '_blank', 'noopener');
        });
    }

    /* ---------------- Scroll reveal ---------------- */
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        reveals.forEach((el) => io.observe(el));
    } else reveals.forEach((el) => el.classList.add('in'));
})();

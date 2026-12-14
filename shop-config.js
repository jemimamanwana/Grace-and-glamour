// Shop settings — used by the website AND the server (api/), so edit them only here.
window.GG_CONFIG = {
    whatsapp: '26662293048',          // international format, digits only
    phoneDisplay: '+266 6229 3048',
    email: 'gracemanwana290@gmail.com',

    currency: 'P',                    // shown before amounts, e.g. "P50.00"

    // false = prices hidden everywhere (you confirm prices on WhatsApp).
    // Set to true once you've added prices in products.js.
    showPrices: false,

    // Delivery choices at checkout. fee: a number, or null = "confirmed on WhatsApp".
    delivery: [
        { id: 'maseru', label: 'Maseru Mall', note: 'Free — we’ll meet you at Maseru Mall; time arranged on WhatsApp', fee: 0, needsAddress: false },
        { id: 'pioneer', label: 'Pioneer Mall', note: 'Free — we’ll meet you at Pioneer Mall; time arranged on WhatsApp', fee: 0, needsAddress: false },
        { id: 'delivery', label: 'Delivery to your location', note: 'Anywhere else — P50 extra for transport', fee: 50, needsAddress: true }
    ],

    // Payment choices. Nothing is paid online — customers pay when they collect or receive the order.
    payment: [
        { id: 'cash', label: 'Cash', note: 'Pay in cash when you collect or receive your order' },
        { id: 'mpesa', label: 'M-Pesa', note: 'Pay by M-Pesa when you collect or receive your order' },
        { id: 'ecocash', label: 'EcoCash', note: 'Pay by EcoCash when you collect or receive your order' }
    ]
};

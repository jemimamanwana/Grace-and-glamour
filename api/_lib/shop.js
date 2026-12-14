// Loads the same shop-config.js and products.js the website uses, so the server
// always agrees with the site about products, delivery fees and payment options.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const cache = {};

function loadBrowserGlobal(file, key) {
    if (cache[file]) return cache[file];
    const code = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox, { filename: file, timeout: 1000 });
    const value = sandbox.window[key];
    if (!value) throw new Error(`${file} did not define window.${key}`);
    // Round-trip through JSON so the objects belong to this realm (plain data only).
    cache[file] = JSON.parse(JSON.stringify(value));
    return cache[file];
}

export const getConfig = () => loadBrowserGlobal('shop-config.js', 'GG_CONFIG');
export const getProducts = () => loadBrowserGlobal('products.js', 'GG_PRODUCTS');

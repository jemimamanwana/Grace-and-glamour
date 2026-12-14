// Product catalogue — edit names, prices and descriptions here. Photos live in /images.
//
// cat:   wigs | necklaces | mens-bracelets | mens-necklaces | rings | bracelets
// also:  extra categories the piece shows up in, e.g. ["rings", "bracelets"] for a set with a ring and bangle
// colours: optional colour choices shown on the product page, e.g. ["Silver", "Gold", "Black"]
// style: (necklaces only) gold | crystal | pearl  — used for the filter buttons
// price: number in Pula, e.g. 180 → "P180.00". Prices only show if SHOW_PRICES is true in main.js.
//
// To add a ring, bracelet or men's piece: put the photo in images/, copy one block below,
// change id/name/cat/img, and it will appear in the right category automatically.
window.GG_PRODUCTS = [
 {
  "id": "heart-charm-pendant",
  "name": "Heart Charm Pendant",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Gold heart drop with a crystal disc on a fine rope chain",
  "img": "images/jewellery/heart-charm-pendant.jpg",
  "w": 1000,
  "h": 1333
 },
 {
  "id": "heart-lock-chain-necklace",
  "name": "Heart Lock Chain Necklace",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Bold curb chain with a toggle clasp and textured heart",
  "img": "images/jewellery/heart-lock-chain-necklace.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "blossom-pendant-set",
  "name": "Blossom Pendant Set",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Flower pendant necklace & matching stud earrings",
  "img": "images/jewellery/blossom-pendant-set.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "gold-flower-pendant-set",
  "name": "Gold Flower Pendant Set",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Four-petal flower pendant & matching earrings, stainless steel",
  "img": "images/jewellery/gold-flower-pendant-set.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "pearl-cluster-set",
  "name": "Pearl Cluster Set",
  "cat": "necklaces",
  "style": "pearl",
  "price": null,
  "desc": "Pearl and crystal leaf collar necklace & matching earrings",
  "img": "images/jewellery/pearl-cluster-set.jpg",
  "w": 1078,
  "h": 1137
 },
 {
  "id": "rainbow-crystal-set",
  "name": "Rainbow Crystal Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Multicolour crystal statement necklace & teardrop earrings",
  "img": "images/jewellery/rainbow-crystal-set.jpg",
  "w": 738,
  "h": 760
 },
 {
  "id": "sunburst-pendant",
  "name": "Sunburst Circle Pendant",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Open circle pendant with a sparkling textured edge",
  "img": "images/jewellery/sunburst-pendant.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "bamboo-hoop-pendant",
  "name": "Bamboo Hoop Pendant",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Bamboo-style ring pendant on a delicate chain",
  "img": "images/jewellery/bamboo-hoop-pendant.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "starfish-set",
  "name": "Starfish Set",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Curb chain necklace with starfish pendant & starfish stud earrings",
  "img": "images/jewellery/starfish-set.jpg",
  "w": 500,
  "h": 960
 },
 {
  "id": "clover-colour-set",
  "name": "Clover Colour Set",
  "cat": "necklaces",
  "style": "crystal",
  "colours": [
   "Black",
   "White",
   "Red",
   "Green",
   "Blue",
   "Pink",
   "Burgundy"
  ],
  "price": null,
  "desc": "Four-leaf clover necklace & earrings — pick your colour",
  "img": "images/jewellery/clover-colour-set.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "emerald-blossom-set",
  "name": "Emerald Blossom Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Necklace & flower stud earrings",
  "img": "images/jewellery/emerald-blossom-set.jpg",
  "w": 1000,
  "h": 1267
 },
 {
  "id": "golden-knot-set",
  "name": "Golden Knot Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/golden-knot-set.jpg",
  "w": 1000,
  "h": 1279
 },
 {
  "id": "ivory-rose-choker",
  "name": "Ivory Rose Choker",
  "cat": "necklaces",
  "style": "pearl",
  "price": null,
  "desc": "Triple-strand pearl choker",
  "img": "images/jewellery/ivory-rose-choker.jpg",
  "w": 1000,
  "h": 994
 },
 {
  "id": "sparkle-oval-set",
  "name": "Sparkle Oval Set",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Pendant necklace & drop earrings",
  "img": "images/jewellery/sparkle-oval-set.jpg",
  "w": 779,
  "h": 1227
 },
 {
  "id": "sapphire-blossom-set",
  "name": "Sapphire Blossom Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Necklace & flower stud earrings",
  "img": "images/jewellery/sapphire-blossom-set.jpg",
  "w": 1000,
  "h": 1269
 },
 {
  "id": "butterfly-gold-set",
  "name": "Butterfly Gold Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/butterfly-gold-set.jpg",
  "w": 1000,
  "h": 1191
 },
 {
  "id": "ivory-pearl-garland-set",
  "name": "Ivory Pearl Garland Set",
  "cat": "necklaces",
  "style": "pearl",
  "price": null,
  "desc": "Pearl & crystal necklace with earrings",
  "img": "images/jewellery/ivory-pearl-garland-set.jpg",
  "w": 1000,
  "h": 1020
 },
 {
  "id": "emerald-drop-set",
  "name": "Emerald Drop Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Statement necklace & drop earrings",
  "img": "images/jewellery/emerald-drop-set.jpg",
  "w": 821,
  "h": 1138
 },
 {
  "id": "twist-hoop-set",
  "name": "Twist Hoop Set",
  "cat": "necklaces",
  "style": "gold",
  "price": null,
  "desc": "Pendant necklace & twisted hoops",
  "img": "images/jewellery/twist-hoop-set.jpg",
  "w": 843,
  "h": 949
 },
 {
  "id": "amethyst-blossom-set",
  "name": "Amethyst Blossom Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Necklace & flower stud earrings",
  "img": "images/jewellery/amethyst-blossom-set.jpg",
  "w": 1000,
  "h": 1227
 },
 {
  "id": "brushed-orb-set",
  "name": "Brushed Orb Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/brushed-orb-set.jpg",
  "w": 1000,
  "h": 1153
 },
 {
  "id": "grand-pearl-set",
  "name": "Grand Pearl Set",
  "cat": "necklaces",
  "style": "pearl",
  "also": [
   "bracelets"
  ],
  "price": null,
  "desc": "Statement pearl necklace & bracelet",
  "img": "images/jewellery/grand-pearl-set.jpg",
  "w": 1000,
  "h": 1006
 },
 {
  "id": "crystal-dome-set",
  "name": "Crystal Dome Set",
  "cat": "necklaces",
  "style": "crystal",
  "also": [
   "rings"
  ],
  "price": null,
  "desc": "Pendant, huggie earrings & ring",
  "img": "images/jewellery/crystal-dome-set.jpg",
  "w": 935,
  "h": 1022
 },
 {
  "id": "petal-gold-set",
  "name": "Petal Gold Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/petal-gold-set.jpg",
  "w": 1000,
  "h": 1241
 },
 {
  "id": "midnight-blossom-set",
  "name": "Midnight Blossom Set",
  "cat": "necklaces",
  "style": "crystal",
  "price": null,
  "desc": "Necklace & flower stud earrings",
  "img": "images/jewellery/midnight-blossom-set.jpg",
  "w": 1000,
  "h": 1193
 },
 {
  "id": "burgundy-rose-choker",
  "name": "Burgundy Rose Choker",
  "cat": "necklaces",
  "style": "pearl",
  "price": null,
  "desc": "Triple-strand pearl choker",
  "img": "images/jewellery/burgundy-rose-choker.jpg",
  "w": 1000,
  "h": 982
 },
 {
  "id": "halo-circle-set",
  "name": "Halo Circle Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Pendant, earrings, ring & bangle",
  "img": "images/jewellery/halo-circle-set.jpg",
  "w": 1000,
  "h": 1258
 },
 {
  "id": "sweetheart-gold-set",
  "name": "Sweetheart Gold Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/sweetheart-gold-set.jpg",
  "w": 1000,
  "h": 1196
 },
 {
  "id": "blush-rose-choker",
  "name": "Blush Rose Choker",
  "cat": "necklaces",
  "style": "pearl",
  "price": null,
  "desc": "Triple-strand pearl choker",
  "img": "images/jewellery/blush-rose-choker.jpg",
  "w": 1000,
  "h": 854
 },
 {
  "id": "rose-gold-sparkle-set",
  "name": "Rose Gold Sparkle Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Pendant, bracelet, studs & ring",
  "img": "images/jewellery/rose-gold-sparkle-set.jpg",
  "w": 768,
  "h": 1023
 },
 {
  "id": "twisted-knot-set",
  "name": "Twisted Knot Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/twisted-knot-set.jpg",
  "w": 1000,
  "h": 1200
 },
 {
  "id": "leaf-sparkle-set",
  "name": "Leaf Sparkle Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings"
  ],
  "price": null,
  "desc": "Necklace, huggie earrings & ring",
  "img": "images/jewellery/leaf-sparkle-set.jpg",
  "w": 981,
  "h": 1005
 },
 {
  "id": "golden-bow-set",
  "name": "Golden Bow Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/golden-bow-set.jpg",
  "w": 1000,
  "h": 1272
 },
 {
  "id": "tri-tone-knot-set",
  "name": "Tri-Tone Knot Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings"
  ],
  "price": null,
  "desc": "Necklace, studs & ring",
  "img": "images/jewellery/tri-tone-knot-set.jpg",
  "w": 1000,
  "h": 1403
 },
 {
  "id": "twin-orb-set",
  "name": "Twin Orb Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/twin-orb-set.jpg",
  "w": 1000,
  "h": 1281
 },
 {
  "id": "love-knot-set",
  "name": "Love Knot Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/love-knot-set.jpg",
  "w": 1000,
  "h": 1253
 },
 {
  "id": "tulip-gold-set",
  "name": "Tulip Gold Set",
  "cat": "necklaces",
  "style": "gold",
  "also": [
   "rings",
   "bracelets"
  ],
  "price": null,
  "desc": "Necklace, earrings, ring & bangle",
  "img": "images/jewellery/tulip-gold-set.jpg",
  "w": 1000,
  "h": 1269
 },
 {
  "id": "water-wave-lace-wig",
  "name": "Water Wave Lace Wig",
  "cat": "wigs",
  "price": null,
  "desc": "Bouncy, defined curls with a natural lace hairline",
  "img": "images/wigs/water-wave-lace-wig.jpg",
  "w": 885,
  "h": 1146
 },
 {
  "id": "silky-straight-lace-wig",
  "name": "Silky Straight Lace Wig",
  "cat": "wigs",
  "price": null,
  "desc": "Sleek, glossy length with a natural parting",
  "img": "images/wigs/silky-straight-lace-wig.jpg",
  "w": 579,
  "h": 801
 },
 {
  "id": "kinky-straight-lace-wig",
  "name": "Kinky Straight Lace Wig",
  "cat": "wigs",
  "price": null,
  "desc": "Textured, blow-out finish that blends beautifully",
  "img": "images/wigs/kinky-straight-lace-wig.jpg",
  "w": 934,
  "h": 1177
 },
 {
  "id": "body-wave-ponytail",
  "name": "Body Wave Wrap Ponytail",
  "cat": "wigs",
  "price": null,
  "desc": "Quick, no-fuss volume with a wrap-around fit",
  "img": "images/wigs/body-wave-ponytail.jpg",
  "w": 1000,
  "h": 992
 },
 {
  "id": "classic-silver-bar-necklace",
  "name": "Classic Bar Necklace",
  "cat": "mens-necklaces",
  "colours": [
   "Silver",
   "Gold",
   "Black"
  ],
  "price": null,
  "desc": "Polished bar pendant on a fine box chain",
  "img": "images/mens/classic-silver-bar-necklace.jpg",
  "w": 1000,
  "h": 1000
 },
 {
  "id": "long-bar-pendant-necklace",
  "name": "Long Bar Pendant Necklace",
  "cat": "mens-necklaces",
  "colours": [
   "Silver",
   "Gold",
   "Black"
  ],
  "price": null,
  "desc": "Slim bar pendant on a long, layered-length chain",
  "img": "images/mens/long-bar-pendant-necklace.jpg",
  "w": 1000,
  "h": 667
 },
 {
  "id": "box-chain-bar-necklace",
  "name": "Box Chain Bar Necklace",
  "cat": "mens-necklaces",
  "colours": [
   "Silver",
   "Gold",
   "Black"
  ],
  "price": null,
  "desc": "Brushed bar pendant on a sturdy box chain",
  "img": "images/mens/box-chain-bar-necklace.jpg",
  "w": 360,
  "h": 360
 },
 {
  "id": "gold-leather-bracelet",
  "name": "Gold & Leather Bracelet",
  "cat": "mens-bracelets",
  "price": null,
  "desc": "Black leather band with a gold-tone plate",
  "img": "images/mens/gold-leather-bracelet.jpg",
  "w": 447,
  "h": 447
 },
 {
  "id": "fashion-ring-collection",
  "name": "Fashion Ring Collection",
  "cat": "rings",
  "price": null,
  "desc": "Statement, stacked and crystal rings — tell us your favourite and your size",
  "img": "images/jewellery/fashion-ring-collection.jpg",
  "w": 960,
  "h": 1280
 },
 {
  "id": "pearl-flower-bracelet",
  "name": "Pearl Flower Bracelet",
  "cat": "bracelets",
  "price": null,
  "desc": "Fine double chain with a mother-of-pearl flower charm, adjustable",
  "img": "images/jewellery/pearl-flower-bracelet.jpg",
  "w": 960,
  "h": 1280
 }
];

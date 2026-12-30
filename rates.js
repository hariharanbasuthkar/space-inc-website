// Space Inc's price list for the quotation in the planner. This is the only file to edit when prices change.
// Every price is in rupees, with GST and fitting, in three finishes: [Essential, Standard, Premium].
//
// THESE ARE SAMPLE PRICES, not Space Inc's. While `approved` is false the Quote tab opens only from design.html?quote
// and every quotation says that its prices are samples. Put in the real prices first, then change it to true.
export const approved = false;

export const FINISHES = ['Essential', 'Standard', 'Premium'];

// Work on the building, for one sq ft unless it says otherwise.
export const WORK = {
  floor: { marble: [260, 380, 620], greymarble: [280, 400, 650], granite: [190, 260, 380], kota: [110, 150, 210], tile: [120, 175, 280], terrazzo: [170, 240, 360], check: [180, 260, 400], oak: [140, 230, 480], walnut: [160, 260, 540], ash: [140, 230, 480], herringbone: [190, 310, 600] },
  paint: [24, 38, 62],
  ceiling: [95, 135, 210],
  wiring: [110, 160, 240],       // for one sq ft of floor
  bathTiles: [120, 175, 290],
  bathroom: [55000, 80000, 130000], // pipes and waterproofing, for one bathroom
  wallpaper: [70, 110, 180], louvers: [260, 340, 450], pickedTile: [150, 200, 280], pickedWood: [180, 260, 420],
};

// Furniture and fittings: [which pieces, how it is priced, prices, how soon it is needed]
// Priced 'each', by the running foot ('rft'), or by the sq ft of its front ('front').
// Needed: 2 = the home does not work without it, 3 = most homes want it, 4 = can wait, 5 = decoration. When money is short, 5 goes first.
// The first line that matches a piece is used, so keep special cases above general ones. A name in capitals is a whole group from the Furniture tab.
export const PRICES = [
  // kitchen
  [/^kitchen-|^kit-base|^kit-drawers|^kit-corner|^kit-pullout|^drawer-|^base-unit|^sink-unit/, 'rft', [6500, 9500, 15500], 2],
  [/^hob-unit/, 'each', [38000, 58000, 95000], 2],
  [/^kit-wall|^wall-cabinet|^glass-cabinet/, 'rft', [3000, 4300, 6800], 2],
  [/^kit-tall|^tall-unit|^pantry-unit/, 'rft', [11000, 16000, 26000], 3],
  [/^kit-open/, 'rft', [1400, 2100, 3400], 4],
  [/^hob-island|^island|^breakfast/, 'rft', [8500, 13000, 21000], 3],
  [/^chimney/, 'each', [12000, 19000, 34000], 3],
  [/^microwave/, 'each', [9000, 15000, 32000], 4],
  [/^double-fridge/, 'each', [68000, 92000, 160000], 4], [/^fridge/, 'each', [30000, 45000, 80000], 4],
  [/^washing-machine/, 'each', [22000, 34000, 55000], 4],
  // bedrooms
  [/^wardrobe-slide|^sliding/, 'front', [1350, 1850, 2700], 2],
  [/^wardrobe/, 'front', [1150, 1550, 2300], 2],
  [/^clothes-rack/, 'each', [6000, 10000, 18000], 4],
  [/^walkin/, 'front', [900, 1300, 2000], 3], [/^closet-island/, 'each', [38000, 58000, 95000], 4],
  [/^bed-lift.*single|^bed-.*single|^single-bed/, 'each', [20000, 32000, 55000], 2],
  [/^bed-.*king|^king-bed/, 'each', [42000, 68000, 125000], 2],
  [/^bunk-bed|^bed-loft|^bed-murphy|^bed-trundle/, 'each', [45000, 70000, 120000], 2],
  [/^baby-cot/, 'each', [12000, 19000, 34000], 3],
  [/^bed($|-)/, 'each', [34000, 55000, 98000], 2],
  [/^nightstand/, 'each', [5000, 8500, 15000], 3], [/^mirror$/, 'each', [4500, 8000, 15000], 4],
  [/^vanity-table|^dresser/, 'each', [16000, 26000, 44000], 4],
  [/^chest-.*wide/, 'each', [22000, 34000, 58000], 4], [/^chest-/, 'each', [14000, 22000, 38000], 4],
  // living and dining
  [/^sofa-corner|^sofa-u|^l-sofa|^sofa-floor/, 'each', [68000, 110000, 210000], 3],
  [/^ottoman/, 'each', [6000, 10000, 18000], 5],
  [/^sofa-.*-1$/, 'each', [17000, 28000, 52000], 4],
  [/^sofa|^classic-sofa|^small-sofa/, 'each', [38000, 65000, 130000], 3],
  [/^pouf|^bench/, 'each', [4500, 8000, 14000], 5], [/^jhoola/, 'each', [32000, 52000, 95000], 4],
  [/^tv-|^home-theatre/, 'rft', [4200, 6500, 11500], 3],
  [/^wall-tv|^table-tv/, 'each', [45000, 75000, 150000], 4],
  [/^theatre-seats/, 'each', [90000, 140000, 260000], 4],
  [/^projector|^soundbar|^subwoofer|^tower-speaker/, 'each', [15000, 32000, 75000], 5],
  [/^console|^sideboard|^display|^tall-cabinet|^crockery|^shoe/, 'rft', [5000, 7500, 12500], 3],
  [/^floating-shelves/, 'each', [3500, 6000, 11000], 5],
  [/^set-.*-8$/, 'each', [72000, 115000, 210000], 3], [/^set-.*-6$/, 'each', [52000, 82000, 155000], 3], [/^set-/, 'each', [36000, 58000, 110000], 3],
  [/^table-.*-(8|10)$|^dining-8/, 'each', [42000, 70000, 135000], 3], [/^table-(wood|marble|stone|glass|round|oval)|^dining-table|^round-dining/, 'each', [26000, 44000, 88000], 3],
  // study
  [/^office-chair/, 'each', [6000, 11000, 24000], 3],
  [/^desk-l|^gaming-desk|^workstation/, 'each', [22000, 35000, 60000], 3],
  // bathroom
  [/^wc-smart/, 'each', [45000, 70000, 140000], 2], [/^wc/, 'each', [11000, 19000, 38000], 2],
  [/^double-vanity/, 'each', [38000, 58000, 98000], 2], [/^vanity/, 'each', [20000, 32000, 56000], 2],
  [/^wall-basin|^pedestal-basin/, 'each', [6000, 11000, 24000], 2],
  [/^shower/, 'each', [26000, 42000, 75000], 3], [/^walk-in-shower/, 'each', [32000, 52000, 92000], 3], [/^bathtub/, 'each', [38000, 65000, 140000], 4], [/^towel-rail/, 'each', [1200, 2400, 5000], 5],
  [/^jq:/, 'each', [14000, 22000, 42000], 2],
  // puja room
  [/^marble-temple/, 'each', [60000, 95000, 180000], 3], [/^puja-unit|^wall-mandir|^puja-backdrop/, 'each', [22000, 38000, 72000], 3], [/^brass-lamp|^puja-bells|^kolam|^puja-table/, 'each', [2500, 5000, 11000], 5],
  // lights
  [/chandelier/, 'each', [9000, 18000, 45000], 5], [/^wall-light|^flush-light/, 'each', [1500, 2800, 6500], 4],
  // everything else, by group
  ['CHAIRS AND SEATS', 'each', [13000, 22000, 42000], 4], ['COFFEE TABLES', 'each', [9000, 16000, 34000], 4], ['SIDE TABLES', 'each', [4000, 7500, 15000], 5],
  ['CHESTS AND BEDSIDE', 'each', [5000, 8500, 15000], 3], ['DINING CHAIRS', 'each', [4000, 7000, 14000], 3], ['DESKS', 'each', [13000, 21000, 38000], 3], ['BOOK RACKS', 'each', [9000, 15000, 27000], 4],
  ['FANS', 'each', [2800, 5000, 14000], 3], ['LIGHTS', 'each', [3500, 7000, 16000], 4], ['RUGS', 'each', [6000, 13000, 32000], 5], ['WALL HANGINGS', 'each', [2500, 5000, 12000], 5], ['VASES AND PLANTS', 'each', [1500, 3000, 7000], 5],
];

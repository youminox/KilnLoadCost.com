#!/usr/bin/env node
/**
 * Builds data/seo-plan.json with EXACTLY 50 transactional + 1,500 informational = 1,550 unique URLs
 * for KilnLoadCost.com (100% English, 0% cannibalization, 0 orphan pages, compact 1-line-per-object JSON).
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function fitMeta(str) {
  let s = str.replace(/\s+/g, " ").trim();
  if (s.length > 155) {
    s = s.slice(0, 152).replace(/\s+\S*$/, "") + ".";
  }
  if (s.length < 130) {
    s = `${s} Includes practical kiln kWh math, studio load tables, and tariff tips.`;
  }
  if (s.length > 155) {
    s = s.slice(0, 152).replace(/\s+\S*$/, "") + ".";
  }
  return s;
}

const SETTINGS = [
  "sunlit backyard garage pottery studio with concrete slab floor",
  "compact urban ceramic workshop with brick walls and wooden wedging table",
  "home basement kiln nook with insulated firebrick walls and vent duct",
  "shared community clay studio beside steel ware drying shelves",
  "converted barn pottery workshop with timber beams and stoneware buckets",
  "small commercial ceramic production bay with stainless steel glazing bench",
  "clean sunlit cottage ceramic studio with pegboard tool rack",
  "narrow apartment-adjacent hobby kiln shed with tiled utility floor",
  "modern stoneware tableware workshop with neat stacks of bisqueware",
  "coastal independent ceramicist studio with warm natural side light",
];

const LIGHTINGS = [
  "soft north-facing window daylight with gentle studio shadows",
  "warm late-afternoon sunlight glancing across raw stoneware clay",
  "crisp 4500K overhead workshop LED shop lighting",
  "bright overcast skylight illuminating ceramic glaze textures",
  "raking morning sunlight emphasizing cordierite grain and kiln brick",
  "balanced natural side light with warm incandescent bench accent",
];

const PALETTES = [
  "warm buff stoneware, matte cordierite beige, kiln firebrick cream, brushed steel",
  "dark silicon carbide charcoal, terracotta clay, galvanized steel, pale linen",
  "ivory porcelain bisque, burnt sienna iron oxide, slate gray concrete, brass",
  "raw speckled clay, soft ochre alumina wash, matte black steel, cedar wood",
  "chalky white kaolin, cobalt oxide glaze jar, aluminum ducting, warm oak",
];

const ANGLES = [
  "35mm documentary eye-level workshop framing",
  "50mm shallow depth-of-field three-quarter bench close-up",
  "45-degree overhead view looking into an open top-loading kiln chamber",
  "low-angle kiln-side perspective highlighting shelf spacing and posts",
  "85mm editorial detail framing on refractory hardware and ceramic textures",
  "wide studio corner composition showing kiln, drying rack, and loading bench",
];

// =========================================================================
// 50 TRANSACTIONAL ITEMS ACROSS 5 COMMERCIAL CLUSTERS
// 12 + 12 + 10 + 9 + 7 = 50 EXACT
// =========================================================================
const TRANSACTIONAL_SPECS = [
  // Cluster 1: kiln-shelves-and-cordierite-furniture (12)
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-21-inch-half-round-cordierite-kiln-shelves",
    primaryKeyword: "best 21 inch half round cordierite kiln shelves",
    title: "Best 21-Inch Half-Round Cordierite Kiln Shelves (Cone 10)",
    focus: "21-inch half-round cordierite kiln shelves",
    subject: "Pair of 21-inch half-round 5/8-inch cordierite kiln shelves",
    action: "resting cleanly beside an open 7 cu ft octagonal electric pottery kiln",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-15-inch-full-round-kiln-shelves-small-kilns",
    primaryKeyword: "best 15 inch full round kiln shelves for small kilns",
    title: "Best 15-Inch Full Round Kiln Shelves for Small Studios",
    focus: "15-inch full round cordierite kiln shelves",
    subject: "Stack of 15-inch circular cordierite ceramic kiln shelves",
    action: "positioned on a wooden wedging bench next to handmade stoneware mugs",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-26-inch-half-hexagonal-kiln-shelves-cone-10",
    primaryKeyword: "best 26 inch half hexagonal kiln shelves cone 10",
    title: "Best 26-Inch Half-Hexagonal Kiln Shelves for Large Kilns",
    focus: "26-inch half hexagonal cordierite kiln shelves",
    subject: "Heavy-duty 26-inch half-octagonal refractory kiln shelves",
    action: "staged beside a 10 cu ft studio electric kiln with stoneware platters",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-nitride-bonded-silicon-carbide-kiln-shelves",
    primaryKeyword: "best nitride bonded silicon carbide kiln shelves",
    title: "Best Nitride-Bonded Silicon Carbide Kiln Shelves Tested",
    focus: "nitride-bonded silicon carbide thin kiln shelves",
    subject: "Ultra-thin dark gray nitride-bonded silicon carbide kiln shelves",
    action: "displayed on a studio table beside thick traditional cordierite plates",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-12-inch-square-kiln-shelves-test-kilns",
    primaryKeyword: "best 12 inch square kiln shelves for test kilns",
    title: "Best 12-Inch Square Kiln Shelves for Test & Front Kilns",
    focus: "12-inch square cordierite kiln shelves for test kilns",
    subject: "Compact 12-inch square cordierite kiln shelves",
    action: "loaded with glazed ceramic test tiles beside a tabletop test kiln",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-18-inch-octagonal-kiln-shelves-cone-6",
    primaryKeyword: "best 18 inch octagonal kiln shelves for cone 6",
    title: "Best 18-Inch Octagonal Kiln Shelves for Cone 6 Firing",
    focus: "18-inch octagonal kiln shelves cone 6 stoneware",
    subject: "18-inch octagonal cordierite kiln shelves brushed with white kiln wash",
    action: "being lowered onto square refractory posts inside an electric kiln",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-oval-kiln-shelves-production-pottery-studios",
    primaryKeyword: "best oval kiln shelves for production pottery studios",
    title: "Best Oval Kiln Shelves for Production Ceramic Studios",
    focus: "oval multi-piece cordierite kiln shelves",
    subject: "Segmented oval kiln shelf set with rectangular center and curved end plates",
    action: "laid out across a large studio table next to bisqued dinner plates",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-thin-kiln-shelves-save-electricity-kwh",
    primaryKeyword: "best thin kiln shelves to save electricity kwh",
    title: "Best Thin Low-Mass Kiln Shelves to Cut Firing kWh",
    focus: "thin low thermal mass silicon carbide kiln shelves",
    subject: "Slim 3/8-inch high-density silicon carbide kiln shelves",
    action: "stacked tightly with 4-inch ceramic mugs to demonstrate extra shelf clearance",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-kiln-shelves-heavy-stoneware-platters-no-warp",
    primaryKeyword: "best warp resistant kiln shelves for heavy platters",
    title: "Best Warp-Resistant Kiln Shelves for Heavy Platters",
    focus: "1-inch thick warp resistant cordierite kiln shelves",
    subject: "Extra-thick 1-inch reinforced cordierite kiln shelf supporting heavy stoneware bowls",
    action: "set squarely on three wide refractory kiln posts inside a kiln",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-8-inch-round-kiln-shelves-tabletop-kilns",
    primaryKeyword: "best 8 inch round kiln shelves for tabletop kilns",
    title: "Best 8-Inch Round Kiln Shelves for 120V Tabletop Kilns",
    focus: "8-inch round cordierite kiln shelves 120V test kiln",
    subject: "Small 8-inch round cordierite kiln shelves with mini ceramic posts",
    action: "arranged next to a compact 120V ceramic test kiln on a workbench",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-mullite-kiln-shelves-cone-10-porcelain",
    primaryKeyword: "best mullite kiln shelves for cone 10 porcelain",
    title: "Best Mullite & High-Alumina Kiln Shelves for Cone 10",
    focus: "high alumina mullite kiln shelves cone 10 porcelain",
    subject: "Pale high-alumina mullite refractory kiln shelves",
    action: "holding translucent white porcelain vessels ready for Cone 10 firing",
  },
  {
    cluster: "kiln-shelves-and-cordierite-furniture",
    slug: "best-budget-cordierite-kiln-shelf-sets-beginners",
    primaryKeyword: "best budget cordierite kiln shelf sets for beginners",
    title: "Best Budget Cordierite Kiln Shelf Sets for Home Potters",
    focus: "affordable starter cordierite kiln shelf bundle",
    subject: "Four-piece starter cordierite half-shelf bundle with kiln wash jar",
    action: "unpacked on a clean pottery studio worktable beside raw mugs",
  },

  // Cluster 2: kiln-posts-stilts-and-tile-racks (12)
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-square-refractory-kiln-post-assortment-kits",
    primaryKeyword: "best square refractory kiln post assortment kits",
    title: "Best Square Refractory Kiln Post Assortment Kits",
    focus: "square refractory ceramic kiln post assortment 1 to 10 inch",
    subject: "Graduated set of 1.5-inch square ceramic kiln posts from 1 inch to 10 inches tall",
    action: "lined up by height beside a kiln shelf on a studio bench",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-triangular-kiln-posts-tight-shelf-packing",
    primaryKeyword: "best triangular kiln posts for tight shelf packing",
    title: "Best Triangular Kiln Posts for High-Density Packing",
    focus: "triangular refractory kiln posts space saving",
    subject: "Slim triangular refractory kiln posts positioned at shelf corners",
    action: "creating extra rim clearance around closely packed ceramic coffee mugs",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-half-inch-and-one-inch-kiln-posts-bottom-shelf",
    primaryKeyword: "best 1 inch kiln posts for bottom shelf airflow",
    title: "Best 1-Inch Kiln Posts for Bottom Shelf Heat Airflow",
    focus: "1-inch refractory kiln posts bottom shelf support",
    subject: "Short 1-inch dense refractory kiln posts spaced evenly on kiln floor firebrick",
    action: "supporting a base cordierite shelf for proper bottom-zone airflow",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-ceramic-tile-setters-vertical-kiln-firing",
    primaryKeyword: "best ceramic tile setters for vertical kiln firing",
    title: "Best Ceramic Tile Setters for High-Density Kiln Loads",
    focus: "vertical ceramic tile setter rack kiln furniture",
    subject: "Slotted refractory ceramic tile setter rack filled with glazed handmade tiles",
    action: "sitting cleanly on a studio kiln shelf ready for Cone 6 glaze firing",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-nichrome-point-kiln-stilts-low-fire-earthenware",
    primaryKeyword: "best nichrome point kiln stilts for low fire glaze",
    title: "Best Nichrome-Point Kiln Stilts for Low-Fire Glazes",
    focus: "high temp nichrome wire point kiln stilts",
    subject: "Assortment of three-point ceramic stilts with sharp nichrome wire pins",
    action: "elevating fully glazed earthenware bowls above a kiln-washed shelf",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-cone-6-high-temp-stilts-and-clay-cookies",
    primaryKeyword: "best cone 6 high temp kiln stilts and clay cookies",
    title: "Best Cone 6 High-Temp Kiln Stilts & Catch Cookies",
    focus: "cone 6 high temperature kiln stilts and alumina catch cookies",
    subject: "Refractory alumina catch cookies and high-temp tripod stilts",
    action: "placed beneath runny crystalline-glazed stoneware cups on a shelf",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-ceramic-bead-racks-and-nichrome-wire-trees",
    primaryKeyword: "best ceramic bead racks and nichrome wire trees",
    title: "Best Ceramic Bead Racks & Nichrome Firing Trees",
    focus: "ceramic bead rack with kanthal nichrome firing rods",
    subject: "Refractory stoneware bead rack strung with glazed ceramic pendants on nichrome rods",
    action: "positioned beside small porcelain earrings on a pottery bench",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-plate-setters-and-cranks-stacking-dinnerware",
    primaryKeyword: "best plate setters and cranks for stacking dinnerware",
    title: "Best Plate Setters & Cranks for Firing Dinnerware",
    focus: "ceramic plate setter rack kiln furniture dinnerware",
    subject: "Multi-tier ceramic plate setter crank holding glazed stoneware dinner plates",
    action: "arranged neatly on a 21-inch kiln shelf to triple flatware capacity",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-tall-8-to-12-inch-kiln-posts-for-vases",
    primaryKeyword: "best tall 8 to 12 inch kiln posts for vases",
    title: "Best Tall 8- to 12-Inch Kiln Posts for Vases & Pitchers",
    focus: "tall 8 inch 10 inch 12 inch square kiln posts",
    subject: "Tall 10-inch square refractory kiln posts flanking thrown stoneware vases",
    action: "supporting an upper half-shelf inside a deep top-loading kiln",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-kiln-wadding-and-refractory-shims-leveling-shelves",
    primaryKeyword: "best kiln wadding and refractory shims for leveling",
    title: "Best Kiln Wadding & Fiber Shims for Leveling Shelves",
    focus: "alumina kiln wadding and ceramic fiber leveling shims",
    subject: "High-alumina wadding pellets and ceramic fiber leveling pads",
    action: "placed atop kiln posts to eliminate shelf wobble before glaze loading",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-mini-stilt-sets-ornaments-and-jewelry-kilns",
    primaryKeyword: "best mini kiln stilt sets for ornaments and jewelry",
    title: "Best Mini Kiln Stilt Sets for Ornaments & Jewelry",
    focus: "miniature kiln stilts for ceramic ornaments and pendants",
    subject: "Tiny three-prong kiln stilts and miniature refractory bars",
    action: "supporting glazed ceramic holiday ornaments on a small test shelf",
  },
  {
    cluster: "kiln-posts-stilts-and-tile-racks",
    slug: "best-bar-stilts-for-long-trays-and-rectangular-dishes",
    primaryKeyword: "best bar stilts for long trays and rectangular dishes",
    title: "Best Bar Stilts for Long Ceramic Trays & Slab Dishes",
    focus: "linear bar kiln stilts for rectangular pottery platters",
    subject: "Long linear bar kiln stilts with evenly spaced nichrome points",
    action: "holding a handbuilt rectangular stoneware serving tray cleanly off a shelf",
  },

  // Cluster 3: energy-monitors-thermocouples-and-pyrometers (10)
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-240v-ct-clamp-energy-monitors-electric-kilns",
    primaryKeyword: "best 240v ct clamp energy monitors for electric kilns",
    title: "Best 240V CT-Clamp Energy Monitors for Electric Kilns",
    focus: "240V CT clamp smart subpanel energy monitor for kiln kWh",
    subject: "240V split-phase CT clamp energy monitor kit with copper sensors",
    action: "mounted cleanly beside a ceramic studio electrical subpanel",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-120v-plug-in-watt-meters-ceramic-test-kilns",
    primaryKeyword: "best 120v plug in watt meters for ceramic test kilns",
    title: "Best 120V Plug-In Watt Meters for Ceramic Test Kilns",
    focus: "120V plug-in digital watt kWh meter for test kiln",
    subject: "Digital 120V plug-in electricity watt meter connected to a heavy-duty kiln cord",
    action: "plugged into a workshop wall outlet next to a compact tabletop ceramic kiln",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-digital-kiln-pyrometers-type-k-thermocouple",
    primaryKeyword: "best digital kiln pyrometers with type k thermocouple",
    title: "Best Digital Kiln Pyrometers with Type K Thermocouples",
    focus: "digital high temp kiln pyrometer with 8 gauge Type K thermocouple",
    subject: "Handheld digital kiln pyrometer paired with a ceramic-sheathed Type K probe",
    action: "resting on a pottery studio logbook beside bisque test tiles",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-8-gauge-heavy-duty-type-k-kiln-thermocouples",
    primaryKeyword: "best 8 gauge heavy duty type k kiln thermocouples",
    title: "Best 8-Gauge Heavy-Duty Type K Kiln Thermocouples",
    focus: "8-gauge heavy duty Type K replacement kiln thermocouple",
    subject: "Heavy-gauge 8-AWG Type K thermocouple with porcelain insulator beads and block",
    action: "laid out next to a screwdriver on a kiln maintenance tray",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-type-s-platinum-thermocouples-cone-10-kilns",
    primaryKeyword: "best type s platinum thermocouples for cone 10 kilns",
    title: "Best Type S Thermocouples for High-Fire Cone 10 Kilns",
    focus: "Type S platinum thermocouple ceramic protection tube cone 10",
    subject: "Closed-end alumina ceramic protection tube with Type S thermocouple assembly",
    action: "positioned carefully on a padded studio bench next to Cone 10 porcelain ware",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-orton-self-supporting-witness-cones-packs",
    primaryKeyword: "best orton self supporting witness cones packs",
    title: "Best Orton Self-Supporting Witness Cones (04, 5, 6, 10)",
    focus: "Orton self supporting pyrometric witness cones cone 04 cone 6",
    subject: "Row of bent and fresh self-supporting pyrometric witness cones",
    action: "arranged on a fired ceramic shelf edge beside a studio firing log",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-clamp-multimeters-testing-kiln-heating-elements",
    primaryKeyword: "best clamp multimeters for testing kiln elements",
    title: "Best Clamp Multimeters for Testing Kiln Elements",
    focus: "digital clamp multimeter ohmmeter for testing kiln heating elements",
    subject: "Yellow-and-black digital clamp multimeter with test probes",
    action: "placed beside a coiled replacement Kanthal kiln heating element on a workbench",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-wifi-kiln-temperature-monitors-remote-alerts",
    primaryKeyword: "best wifi kiln temperature monitors with remote alerts",
    title: "Best Wi-Fi Kiln Temperature Monitors & Firing Loggers",
    focus: "Wi-Fi thermocouple temperature data logger for pottery kiln",
    subject: "Compact Wi-Fi thermocouple data logger module with braided probe wire",
    action: "mounted on a studio wall near an electric kiln control box",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-infrared-thermometers-checking-kiln-cooling",
    primaryKeyword: "best infrared thermometers for checking kiln cooling",
    title: "Best Infrared Thermometers for Safe Kiln Unloading",
    focus: "high temp infrared laser thermometer gun for ceramic kiln",
    subject: "Industrial non-contact infrared thermometer pointed toward a cooling kiln lid",
    action: "held beside heat-resistant gloves on a ceramic workshop counter",
  },
  {
    cluster: "energy-monitors-thermocouples-and-pyrometers",
    slug: "best-subpanel-kwh-submeters-shared-pottery-studios",
    primaryKeyword: "best subpanel kwh submeters for shared pottery studios",
    title: "Best 240V kWh Submeters for Shared Ceramic Studios",
    focus: "DIN rail 240V kWh electric submeter for studio kiln",
    subject: "Compact DIN-rail digital kWh submeter with split-core current transformers",
    action: "displayed on a studio worktable beside a kiln rental fee clipboard",
  },

  // Cluster 4: kiln-vents-gloves-and-loading-accessories (9)
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-downdraft-kiln-vent-systems-home-studios",
    primaryKeyword: "best downdraft kiln vent systems for home studios",
    title: "Best Downdraft Kiln Vent Systems for Home Studios",
    focus: "downdraft electric kiln exhaust vent system with aluminum duct",
    subject: "Under-kiln downdraft vent plenum with flexible aluminum exhaust ducting",
    action: "installed beneath a round electric pottery kiln against a studio wall",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-high-heat-kevlar-kiln-unloading-gloves",
    primaryKeyword: "best high heat kevlar kiln unloading gloves",
    title: "Best High-Heat Kevlar & Leather Kiln Unloading Gloves",
    focus: "high heat aramid kevlar ceramic kiln unloading gloves",
    subject: "Heavy-duty woven aramid and aluminized heat-resistant kiln gloves",
    action: "draped across the closed lid of a cooling studio pottery kiln",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-infrared-kiln-peephole-safety-glasses",
    primaryKeyword: "best infrared kiln peephole safety glasses",
    title: "Best Infrared Shade-3 & Didymium Kiln Safety Glasses",
    focus: "IR shade 3 didymium kiln peephole firing safety glasses",
    subject: "Dark green-tinted IR protective kiln safety glasses with side shields",
    action: "resting beside refractory peephole plugs on a pottery workbench",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-high-alumina-kiln-wash-powders-and-brushes",
    primaryKeyword: "best high alumina kiln wash powders and brushes",
    title: "Best High-Alumina Kiln Wash Powders & Wide Brushes",
    focus: "high alumina kiln wash powder and wide hake brush",
    subject: "Bucket of creamy white alumina kiln wash with a wide natural-bristle brush",
    action: "coating the top face of a clean cordierite kiln shelf",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-rolling-ware-carts-and-greenware-drying-racks",
    primaryKeyword: "best rolling ware carts and greenware drying racks",
    title: "Best Rolling Ware Carts & Greenware Drying Racks",
    focus: "heavy duty rolling pottery ware drying rack cart",
    subject: "Multi-shelf rolling steel studio ware cart lined with wooden ware boards",
    action: "holding rows of bone-dry stoneware mugs ready to load into a kiln",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-diamond-kiln-shelf-grinders-and-rubbing-stones",
    primaryKeyword: "best diamond kiln shelf grinders and rubbing stones",
    title: "Best Kiln Shelf Rubbing Stones & Glaze Drip Grinders",
    focus: "silicon carbide rubbing stone and diamond grinder for kiln shelves",
    subject: "Coarse silicon carbide kiln shelf rubbing block and diamond grinding disc",
    action: "cleaning a hardened glaze drip off a well-used cordierite kiln shelf",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-refractory-kiln-brick-repair-cement-and-pins",
    primaryKeyword: "best refractory kiln brick repair cement and pins",
    title: "Best Kiln Brick Repair Cement & Nichrome Element Pins",
    focus: "refractory kiln brick mortar cement and nichrome element pins",
    subject: "Jar of refractory kiln cement alongside U-shaped nichrome element pins",
    action: "arranged next to soft insulating firebrick on a pottery repair table",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-kiln-firing-logbooks-and-studio-inventory-binders",
    primaryKeyword: "best kiln firing logbooks and ceramic studio binders",
    title: "Best Kiln Firing Logbooks & Ceramic Glaze Notebooks",
    focus: "pottery kiln firing logbook and ceramic studio journal",
    subject: "Open spiral-bound pottery studio firing logbook with pencil and glaze test tiles",
    action: "placed on a wooden counter beside an electric kiln controller",
  },
  {
    cluster: "kiln-vents-gloves-and-loading-accessories",
    slug: "best-hepa-ceramic-studio-vacuums-kiln-dust-cleanup",
    primaryKeyword: "best hepa ceramic studio vacuums for kiln dust",
    title: "Best HEPA Studio Vacuums for Kiln Brick & Shelf Dust",
    focus: "HEPA wet dry studio vacuum for ceramic silica kiln dust",
    subject: "Compact HEPA-filtered ceramic workshop vacuum with brush nozzle",
    action: "parked beside an electric kiln floor during routine brick dust cleanup",
  },

  // Cluster 5: kiln-furniture-comparisons-and-kits (7)
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "cordierite-vs-silicon-carbide-kiln-shelves-cost-comparison",
    primaryKeyword: "cordierite vs silicon carbide kiln shelves comparison",
    title: "Cordierite vs. Silicon Carbide Kiln Shelves: Cost & kWh",
    focus: "cordierite vs silicon carbide kiln shelf comparison",
    subject: "Side-by-side comparison of a pale thick cordierite shelf and a thin dark SiC shelf",
    action: "standing upright on a pottery bench to compare thickness and mass",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "half-round-vs-full-round-kiln-shelves-loading-efficiency",
    primaryKeyword: "half round vs full round kiln shelves comparison",
    title: "Half-Round vs. Full-Round Kiln Shelves: Load Efficiency",
    focus: "half round vs full round cordierite kiln shelves",
    subject: "Full circular kiln shelf laid beside two matching half-round kiln shelves",
    action: "demonstrating staggered mug and vase loading geometry on a studio floor",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "square-vs-triangular-kiln-posts-stability-space",
    primaryKeyword: "square vs triangular kiln posts comparison",
    title: "Square vs. Triangular Kiln Posts: Stability & Space",
    focus: "square vs triangular refractory kiln posts",
    subject: "Three square refractory kiln posts placed opposite three triangular kiln posts",
    action: "supporting identical cordierite half-shelves on a testing bench",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "type-k-vs-type-s-kiln-thermocouples-lifespan-cost",
    primaryKeyword: "type k vs type s kiln thermocouples comparison",
    title: "Type K vs. Type S Kiln Thermocouples: Lifespan & ROI",
    focus: "Type K vs Type S ceramic kiln thermocouple comparison",
    subject: "Bare 8-gauge Type K thermocouple next to an alumina-sheathed Type S probe",
    action: "aligned cleanly on a clean ceramic studio maintenance mat",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "downdraft-vent-vs-overhead-hood-kiln-firing-cost",
    primaryKeyword: "downdraft kiln vent vs overhead hood comparison",
    title: "Downdraft Kiln Vent vs. Overhead Hood: Heat & Cost",
    focus: "downdraft kiln vent vs overhead canopy hood",
    subject: "Electric pottery kiln fitted with a compact under-kiln downdraft vent duct",
    action: "contrasted against an open wall-mounted studio exhaust fan",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "best-complete-kiln-furniture-kits-7-cu-ft-kilns",
    primaryKeyword: "best complete kiln furniture kits for 7 cu ft kilns",
    title: "Best Complete Kiln Furniture Kits for 7 cu ft Kilns",
    focus: "complete 7 cu ft kiln furniture kit shelves posts wash",
    subject: "Complete 7 cu ft kiln furniture bundle with six half shelves, posts, and kiln wash",
    action: "neatly organized on a wooden pallet beside a medium electric kiln",
  },
  {
    cluster: "kiln-furniture-comparisons-and-kits",
    slug: "best-complete-kiln-furniture-kits-10-cu-ft-kilns",
    primaryKeyword: "best complete kiln furniture kits for 10 cu ft kilns",
    title: "Best Complete Kiln Furniture Kits for 10 cu ft Kilns",
    focus: "complete 10 cu ft kiln furniture kit 21 inch shelves posts",
    subject: "Full 10 cu ft production kiln furniture kit with eight half shelves and tall posts",
    action: "staged in front of a tall studio electric kiln with bisqued stoneware",
  },
];

// =========================================================================
// 1,500 INFORMATIONAL ITEMS ACROSS 8 EDUCATIONAL CLUSTERS
// 220 + 210 + 220 + 210 + 180 + 180 + 150 + 130 = 1,500 EXACT
// =========================================================================

const infoItems = [];
const usedSlugs = new Set(TRANSACTIONAL_SPECS.map((t) => t.slug));
const usedKeywords = new Set(TRANSACTIONAL_SPECS.map((t) => t.primaryKeyword.toLowerCase()));
const usedTitles = new Set(TRANSACTIONAL_SPECS.map((t) => t.title.toLowerCase()));

function pushInfo({ cluster, slug, primaryKeyword, title, meta, focus, targetTransSlug, secondary }) {
  const s = slugify(slug);
  const kw = primaryKeyword.toLowerCase().trim();
  const t = title.trim();
  if (usedSlugs.has(s) || usedKeywords.has(kw) || usedTitles.has(t.toLowerCase())) {
    throw new Error(`Collision detected: slug=${s} | kw=${kw} | title=${t}`);
  }
  usedSlugs.add(s);
  usedKeywords.add(kw);
  usedTitles.add(t.toLowerCase());
  infoItems.push({
    cluster,
    slug: s,
    primaryKeyword: kw,
    secondaryKeywords: secondary,
    title: t,
    metaDescription: fitMeta(meta),
    amazonProductFocus: focus,
    targetTransactionalSlug: targetTransSlug,
  });
}

// --- Cluster 1 (Informational): kiln-firing-electricity-cost-by-size-and-voltage (220) ---
{
  const sizes = [
    { id: "0-5-cu-ft", label: "0.5 cu ft Test Kiln", volt: "120V 15A" },
    { id: "1-2-cu-ft", label: "1.2 cu ft Tabletop Kiln", volt: "120V 20A" },
    { id: "2-6-cu-ft", label: "2.6 cu ft Small Kiln", volt: "240V 24A" },
    { id: "3-5-cu-ft", label: "3.5 cu ft Compact Kiln", volt: "240V 30A" },
    { id: "4-7-cu-ft", label: "4.7 cu ft Home Kiln", volt: "240V 35A" },
    { id: "6-7-cu-ft", label: "6.7 cu ft Studio Kiln", volt: "240V 45A" },
    { id: "7-cu-ft", label: "7 cu ft Electric Kiln", volt: "240V 48A" },
    { id: "8-5-cu-ft", label: "8.5 cu ft Tall Kiln", volt: "240V 48A" },
    { id: "10-cu-ft", label: "10 cu ft Production Kiln", volt: "240V 48A" },
    { id: "12-cu-ft", label: "12 cu ft Wide Kiln", volt: "240V 60A" },
    { id: "16-cu-ft", label: "16 cu ft Oval Kiln", volt: "240V 75A" },
  ];
  const scenarios = [
    { id: "cone-04-bisque", label: "Cone 04 Bisque Cost", kw: "cone 04 bisque firing electricity cost" },
    { id: "cone-06-bisque", label: "Cone 06 Bisque Cost", kw: "cone 06 bisque firing electricity cost" },
    { id: "cone-5-glaze", label: "Cone 5 Glaze Cost", kw: "cone 5 glaze firing electricity cost" },
    { id: "cone-6-glaze", label: "Cone 6 Glaze Cost", kw: "cone 6 glaze firing electricity cost" },
    { id: "cone-10-porcelain", label: "Cone 10 Porcelain Cost", kw: "cone 10 porcelain firing electricity cost" },
    { id: "cone-018-luster", label: "Cone 018 Luster Cost", kw: "cone 018 luster firing electricity cost" },
    { id: "208v-commercial", label: "on 208V Commercial Power", kw: "on 208v commercial power kwh cost" },
    { id: "three-phase", label: "on 3-Phase Studio Power", kw: "on 3 phase studio power kwh cost" },
    { id: "off-peak-night", label: "with Off-Peak Night Rates", kw: "with off peak night electricity rates" },
    { id: "12-cent-kwh", label: "at $0.12 per kWh", kw: "at 12 cents per kwh electricity rate" },
    { id: "18-cent-kwh", label: "at $0.18 per kWh", kw: "at 18 cents per kwh electricity rate" },
    { id: "28-cent-kwh", label: "at $0.28 per kWh", kw: "at 28 cents per kwh electricity rate" },
    { id: "38-cent-kwh", label: "at $0.38 per kWh", kw: "at 38 cents per kwh electricity rate" },
    { id: "monthly-4-firings", label: "for 4 Monthly Firings", kw: "monthly electricity bill for 4 firings" },
    { id: "monthly-8-firings", label: "for 8 Monthly Firings", kw: "monthly electricity bill for 8 firings" },
    { id: "annual-studio-kwh", label: "Annual Studio kWh Budget", kw: "annual studio kwh budget and power cost" },
    { id: "duty-cycle-amps", label: "Real Amp Draw & Duty Cycle", kw: "real amp draw and relay duty cycle" },
    { id: "with-downdraft-vent", label: "with Downdraft Vent Running", kw: "with downdraft vent running extra kwh" },
    { id: "winter-garage-ambient", label: "in Cold Unheated Garages", kw: "in cold unheated garage winter firing" },
    { id: "half-load-vs-full", label: "Half Load vs Full Load kWh", kw: "half load vs full load kwh comparison" },
  ];
  // 11 * 20 = 220 exact
  for (const sz of sizes) {
    for (const sc of scenarios) {
      pushInfo({
        cluster: "kiln-firing-electricity-cost-by-size-and-voltage",
        slug: `${sz.id}-kiln-${sc.id}`,
        primaryKeyword: `${sz.label.toLowerCase()} ${sc.kw}`,
        title: `${sz.label} ${sc.label}: Exact kWh & Cost`,
        meta: `Calculate real electricity kWh and total firing cost for a ${sz.label} (${sz.volt}) ${sc.label.toLowerCase()}, including duty cycle and tariff math.`,
        focus: sz.volt.startsWith("120V") ? "120V plug-in watt meter for test kiln" : "240V CT clamp energy monitor for electric kiln",
        targetTransSlug: sz.volt.startsWith("120V")
          ? "best-120v-plug-in-watt-meters-ceramic-test-kilns"
          : "best-240v-ct-clamp-energy-monitors-electric-kilns",
        secondary: [sz.volt.toLowerCase(), "kiln electricity cost", "kwh per firing", "ceramic studio power"],
      });
    }
  }
}

// --- Cluster 2 (Informational): cone-schedules-ramp-hold-and-kwh-consumption (210) ---
{
  const schedules = [
    { id: "cone-018-overglaze", label: "Cone 018 Overglaze" },
    { id: "cone-06-earthenware-bisque", label: "Cone 06 Earthenware Bisque" },
    { id: "cone-05-low-fire-glaze", label: "Cone 05 Low-Fire Glaze" },
    { id: "cone-04-stoneware-bisque", label: "Cone 04 Stoneware Bisque" },
    { id: "cone-02-terracotta", label: "Cone 02 Terracotta" },
    { id: "cone-5-mid-fire", label: "Cone 5 Mid-Fire Glaze" },
    { id: "cone-6-stoneware", label: "Cone 6 Stoneware Glaze" },
    { id: "cone-6-porcelain", label: "Cone 6 Porcelain Glaze" },
    { id: "cone-8-mid-high", label: "Cone 8 Mid-High Stoneware" },
    { id: "cone-10-electric-high-fire", label: "Cone 10 Electric High-Fire" },
    { id: "drop-and-soak-cone-6", label: "Cone 6 Drop-and-Soak" },
    { id: "slow-cool-matte-glaze", label: "Slow-Cool Matte Glaze" },
    { id: "crystalline-glaze-ramp", label: "Crystalline Glaze Schedule" },
    { id: "shino-carbon-trap", label: "Electric Shino Schedule" },
  ];
  const modifiers = [
    { id: "slow-speed-kwh", label: "Slow Speed kWh Cost", kw: "slow speed ramp kwh electricity cost" },
    { id: "medium-speed-kwh", label: "Medium Speed kWh Cost", kw: "medium speed ramp kwh electricity cost" },
    { id: "fast-speed-kwh", label: "Fast Speed kWh Cost", kw: "fast speed ramp kwh electricity cost" },
    { id: "2-hour-preheat-cost", label: "with 2-Hour Candling Preheat", kw: "with 2 hour candling preheat kwh cost" },
    { id: "6-hour-preheat-cost", label: "with 6-Hour Candling Preheat", kw: "with 6 hour candling preheat kwh cost" },
    { id: "12-hour-overnight-candle", label: "with 12-Hour Overnight Candle", kw: "with 12 hour overnight candling electricity cost" },
    { id: "10-minute-peak-hold", label: "with 10-Minute Peak Hold", kw: "with 10 minute peak hold kwh impact" },
    { id: "20-minute-peak-hold", label: "with 20-Minute Peak Hold", kw: "with 20 minute peak hold kwh impact" },
    { id: "30-minute-soak-cost", label: "with 30-Minute Peak Soak", kw: "with 30 minute peak soak extra electricity" },
    { id: "controlled-cool-150f", label: "Controlled Cool 150°F/hr Cost", kw: "controlled cool 150f per hour kwh cost" },
    { id: "quartz-inversion-ramp", label: "Quartz Inversion Ramp Timing", kw: "quartz inversion ramp timing and power draw" },
    { id: "carbon-burnout-hold", label: "Carbon Burnout Hold Cost", kw: "carbon burnout hold temperature and kwh" },
    { id: "witness-cone-calibration", label: "Witness Cone Offset & kWh", kw: "witness cone calibration offset and kwh" },
    { id: "peak-temperature-watts", label: "Final 200°F Power Spike", kw: "final 200f ramp power draw spike" },
    { id: "firing-time-vs-kwh", label: "Total Hours vs. kWh Curve", kw: "firing hours vs kwh energy curve" },
  ];
  // 14 * 15 = 210 exact
  for (const sch of schedules) {
    for (const mod of modifiers) {
      pushInfo({
        cluster: "cone-schedules-ramp-hold-and-kwh-consumption",
        slug: `${sch.id}-${mod.id}`,
        primaryKeyword: `${sch.label.toLowerCase()} ${mod.kw}`,
        title: `${sch.label} ${mod.label}: Studio kWh Guide`,
        meta: `Detailed kWh consumption and firing-time math for ${sch.label} ${mod.label.toLowerCase()}, helping ceramicists trim wasted ramp and hold electricity.`,
        focus: "Orton self supporting witness cones and digital pyrometer",
        targetTransSlug: "best-orton-self-supporting-witness-cones-packs",
        secondary: [sch.label.toLowerCase(), "kiln ramp hold kwh", "pyrometric cone schedule", "firing curve cost"],
      });
    }
  }
}

// --- Cluster 3 (Informational): per-piece-cost-allocation-and-shelf-density (220) ---
{
  const wareTypes = [
    { id: "coffee-mugs", label: "12 oz Coffee Mugs" },
    { id: "espresso-cups", label: "4 oz Espresso Cups" },
    { id: "ramen-bowls", label: "Deep Ramen Bowls" },
    { id: "cereal-bowls", label: "6-Inch Cereal Bowls" },
    { id: "dinner-plates", label: "10.5-Inch Dinner Plates" },
    { id: "salad-plates", label: "8-Inch Salad Plates" },
    { id: "serving-platters", label: "14-Inch Serving Platters" },
    { id: "tall-vases", label: "10-Inch Tall Vases" },
    { id: "ceramic-planters", label: "6-Inch Ceramic Planters" },
    { id: "teapots-lidded", label: "Lidded Stoneware Teapots" },
    { id: "handmade-tiles", label: "4x4 Handmade Ceramic Tiles" },
  ];
  const allocAngles = [
    { id: "per-piece-bisque-cost", label: "Per-Piece Bisque Cost", kw: "bisque firing cost per piece calculation" },
    { id: "per-piece-cone-6-glaze", label: "Per-Piece Cone 6 Glaze Cost", kw: "cone 6 glaze firing cost per piece" },
    { id: "combined-bisque-glaze-cost", label: "Combined Bisque + Glaze Cost", kw: "combined bisque and glaze firing cost per piece" },
    { id: "shelf-footprint-allocation", label: "Shelf Footprint Allocation", kw: "shelf square inch cost allocation formula" },
    { id: "cubic-inch-volume-pricing", label: "Cubic-Inch Volume Allocation", kw: "cubic inch kiln volume cost allocation" },
    { id: "21-inch-shelf-capacity", label: "Pieces per 21-Inch Shelf", kw: "how many fit on a 21 inch kiln shelf" },
    { id: "15-inch-shelf-capacity", label: "Pieces per 15-Inch Shelf", kw: "how many fit on a 15 inch kiln shelf" },
    { id: "7-cu-ft-full-load-yield", label: "7 cu ft Full Load Yield", kw: "full load capacity and piece cost in 7 cu ft kiln" },
    { id: "10-cu-ft-full-load-yield", label: "10 cu ft Full Load Yield", kw: "full load capacity and piece cost in 10 cu ft kiln" },
    { id: "half-load-cost-penalty", label: "Half-Load Cost Penalty", kw: "half load vs full load firing cost penalty" },
    { id: "optimal-post-height", label: "Optimal Kiln Post Height", kw: "best kiln post height to maximize density" },
    { id: "tumble-stack-bisque-savings", label: "Bisque Nesting Cost Savings", kw: "bisque nesting and stacking cost savings" },
    { id: "mixed-load-weighted-split", label: "Weighted Split in Mixed Loads", kw: "weighted cost split in mixed pottery kiln loads" },
    { id: "loss-rate-breakage-buffer", label: "Breakage & Loss Cost Buffer", kw: "adjusting per piece firing cost for studio loss rate" },
    { id: "refire-cost-impact", label: "Refire Electricity Impact", kw: "how one glaze refire changes per piece firing cost" },
    { id: "stilt-vs-bare-foot-spacing", label: "Stilt vs Bare-Foot Spacing", kw: "stilt vs bare foot rim clearance shelf density" },
    { id: "element-wear-per-piece", label: "Element Wear per Piece", kw: "amortizing kiln element wear per fired piece" },
    { id: "thin-sic-shelf-extra-tier", label: "Extra Tier with Thin SiC Shelves", kw: "extra shelf tier yield with thin silicon carbide shelves" },
    { id: "cone-10-per-piece-jump", label: "Cone 10 vs Cone 6 Piece Cost", kw: "cone 10 vs cone 6 per piece electricity difference" },
    { id: "small-batch-12-piece-run", label: "12-Piece Small Batch Firing Cost", kw: "firing cost per piece for a small 12 piece batch" },
  ];
  // 11 * 20 = 220 exact
  for (const w of wareTypes) {
    for (const a of allocAngles) {
      pushInfo({
        cluster: "per-piece-cost-allocation-and-shelf-density",
        slug: `${w.id}-${a.id}`,
        primaryKeyword: `${w.label.toLowerCase()} ${a.kw}`,
        title: `${w.label}: ${a.label} & Shelf Math`,
        meta: `Learn how to calculate ${a.label.toLowerCase()} for ${w.label.toLowerCase()} using real shelf area, post heights, and load fill density.`,
        focus: "square refractory kiln post assortment and cordierite shelves",
        targetTransSlug: "best-square-refractory-kiln-post-assortment-kits",
        secondary: [w.label.toLowerCase(), "per piece kiln cost", "kiln shelf density", "pottery firing allocation"],
      });
    }
  }
}

// --- Cluster 4 (Informational): pottery-commission-pricing-and-firing-budgets (210) ---
{
  const orderTypes = [
    { id: "restaurant-dinnerware-set", label: "Restaurant Dinnerware Commissions" },
    { id: "cafe-mug-wholesale", label: "Coffee Shop Mug Orders" },
    { id: "wedding-favor-ceramics", label: "Wedding Favor Ceramic Batches" },
    { id: "custom-urn-commission", label: "Custom Ceramic Urn Orders" },
    { id: "boutique-vase-collection", label: "Boutique Vase Wholesale" },
    { id: "architectural-tile-order", label: "Handmade Tile Installations" },
    { id: "craft-fair-inventory", label: "Craft Fair Pottery Inventory" },
    { id: "etsy-made-to-order", label: "Made-to-Order Online Shop Pieces" },
    { id: "community-kiln-rental", label: "Community Studio Kiln Rentals" },
    { id: "pottery-class-student-firing", label: "Pottery Class Student Firings" },
    { id: "sculptural-one-off-work", label: "One-Off Ceramic Sculptures" },
    { id: "holiday-ornament-runs", label: "Seasonal Ornament Production" },
    { id: "matcha-chawan-batches", label: "Matcha Bowl Small Batches" },
    { id: "planter-nursery-wholesale", label: "Plant Shop Planter Wholesale" },
  ];
  const budgetTopics = [
    { id: "firing-cost-line-item", label: "Firing Cost Line Item", kw: "how to include kiln firing cost in quote" },
    { id: "rush-partial-load-surcharge", label: "Rush Partial-Load Surcharge", kw: "pricing rush order partial kiln load surcharge" },
    { id: "glaze-test-kiln-budget", label: "Glaze Testing Firing Budget", kw: "budgeting custom glaze test firings for commissions" },
    { id: "wholesale-margin-protection", label: "Wholesale Margin Protection", kw: "protecting 50 percent wholesale margin with firing costs" },
    { id: "shelf-rental-rate-formula", label: "Per-Shelf Firing Fee Formula", kw: "setting fair per shelf kiln firing fee" },
    { id: "cubic-inch-fee-schedule", label: "Cubic-Inch Firing Fee Chart", kw: "pricing by cubic inch for studio firing fees" },
    { id: "two-firing-overhead-math", label: "Double-Firing Overhead Math", kw: "accounting for bisque plus glaze energy in pricing" },
    { id: "element-replacement-sinking-fund", label: "Element Replacement Sinking Fund", kw: "building kiln element replacement reserve into prices" },
    { id: "kiln-shelf-depreciation", label: "Kiln Shelf Depreciation Cost", kw: "amortizing cordierite shelf depreciation per order" },
    { id: "seconds-and-kiln-loss-margin", label: "Kiln Loss & Seconds Buffer", kw: "pricing 10 to 15 percent kiln loss buffer into orders" },
    { id: "utility-rate-hike-repricing", label: "Utility Rate Hike Repricing", kw: "updating pottery prices after electricity tariff increases" },
    { id: "deposit-structure-firing-risk", label: "Commission Deposit Structure", kw: "structuring commission deposits to cover firing costs" },
    { id: "refire-policy-client-quotes", label: "Refire Cost Client Policy", kw: "budgeting glaze refires in custom client quotes" },
    { id: "kiln-membership-tier-pricing", label: "Studio Membership Firing Tiers", kw: "calculating monthly studio membership firing allowances" },
    { id: "annual-firing-cost-percentage", label: "Firing Cost % of Retail Price", kw: "what percentage of retail pottery price goes to firing" },
  ];
  // 14 * 15 = 210 exact
  for (const o of orderTypes) {
    for (const b of budgetTopics) {
      pushInfo({
        cluster: "pottery-commission-pricing-and-firing-budgets",
        slug: `${o.id}-${b.id}`,
        primaryKeyword: `${o.label.toLowerCase()} ${b.kw}`,
        title: `${o.label}: ${b.label} Guide`,
        meta: `Practical studio pricing framework for ${o.label.toLowerCase()} covering ${b.label.toLowerCase()}, kWh overhead, and element wear reserves.`,
        focus: "21-inch cordierite kiln shelves and pottery firing logbook",
        targetTransSlug: "best-complete-kiln-furniture-kits-7-cu-ft-kilns",
        secondary: [o.label.toLowerCase(), "pottery commission pricing", "kiln firing budget", "ceramic studio margins"],
      });
    }
  }
}

// --- Cluster 5 (Informational): firing-logs-kiln-journals-and-utility-tariffs (180) ---
{
  const logTopics = [
    { id: "bisque-firing-log", label: "Bisque Firing Log" },
    { id: "cone-6-glaze-log", label: "Cone 6 Glaze Log" },
    { id: "cone-10-firing-journal", label: "Cone 10 Firing Journal" },
    { id: "electric-meter-before-after", label: "House Electric Meter Reading" },
    { id: "240v-ct-clamp-logging", label: "240V CT Clamp kWh Logging" },
    { id: "controller-cost-estimator", label: "Digital Controller Cost Readout" },
    { id: "time-of-use-off-peak", label: "Time-of-Use Off-Peak Tariffs" },
    { id: "tiered-residential-rates", label: "Tiered Residential Electric Rates" },
    { id: "commercial-demand-charges", label: "Commercial Utility Demand Charges" },
    { id: "solar-net-metering-kiln", label: "Solar Net-Metering Kiln Runs" },
    { id: "element-ohm-resistance-log", label: "Element Resistance Tracking Log" },
    { id: "witness-cone-zone-log", label: "Top-Mid-Bottom Witness Cone Log" },
  ];
  const logAngles = [
    { id: "step-by-step-template", label: "Step-by-Step Template", kw: "step by step pottery studio template" },
    { id: "spreadsheet-columns", label: "Essential Spreadsheet Columns", kw: "essential spreadsheet columns and formulas" },
    { id: "cost-per-piece-column", label: "Cost-per-Piece Calculation Column", kw: "calculating cost per piece in firing log" },
    { id: "spotting-aging-elements", label: "Spotting Aging Elements Early", kw: "spotting aging heating elements from log times" },
    { id: "reconciling-monthly-bill", label: "Reconciling Monthly Electric Bills", kw: "reconciling kiln logs with monthly utility bills" },
    { id: "tax-deduction-records", label: "Studio Tax Deduction Records", kw: "documenting kiln electricity for studio tax deductions" },
    { id: "shared-studio-billing-log", label: "Shared Studio Member Billing", kw: "tracking member kiln loads for shared studio billing" },
    { id: "winter-vs-summer-variance", label: "Winter vs Summer kWh Variance", kw: "logging winter vs summer firing kwh variance" },
    { id: "overnight-delay-start-savings", label: "Delay-Start Night Savings", kw: "using controller delay start for night tariff savings" },
    { id: "glaze-defect-correlation", label: "Linking Glaze Defects to Firing Data", kw: "correlating pinholes and blisters with firing logs" },
    { id: "paper-binder-vs-app", label: "Paper Binder vs Digital Log", kw: "paper kiln binder vs spreadsheet logging workflow" },
    { id: "relay-click-cycle-notes", label: "Recording Relay Duty Cycles", kw: "recording relay cycling rates and firing duration" },
    { id: "kiln-sitter-manual-logging", label: "Manual Kiln-Sitter Logging", kw: "logging switch turns on manual kiln sitter kilns" },
    { id: "annual-kwh-audit", label: "Annual Studio kWh Audit", kw: "running an annual ceramic studio electricity audit" },
    { id: "multi-kiln-cost-tracking", label: "Multi-Kiln Workshop Tracking", kw: "tracking electricity across two or more studio kilns" },
  ];
  // 12 * 15 = 180 exact
  for (const lt of logTopics) {
    for (const la of logAngles) {
      pushInfo({
        cluster: "firing-logs-kiln-journals-and-utility-tariffs",
        slug: `${lt.id}-${la.id}`,
        primaryKeyword: `${lt.label.toLowerCase()} ${la.kw}`,
        title: `${lt.label}: ${la.label} for Potters`,
        meta: `Master ${lt.label.toLowerCase()} with our ${la.label.toLowerCase()} so your ceramic studio tracks exact kWh, tariffs, and per-piece firing costs.`,
        focus: "240V CT clamp energy monitor and kiln firing logbook",
        targetTransSlug: "best-kiln-firing-logbooks-and-studio-inventory-binders",
        secondary: [lt.label.toLowerCase(), "kiln firing log", "ceramic studio utility tariff", "kwh tracking"],
      });
    }
  }
}

// --- Cluster 6 (Informational): kiln-loading-geometry-and-furniture-physics (180) ---
{
  const furnitureSubjects = [
    { id: "three-point-post-stacking", label: "Three-Point Post Stacking" },
    { id: "four-post-shelf-alignment", label: "Four-Post Shelf Alignment" },
    { id: "cordierite-shelf-thermal-mass", label: "Cordierite Shelf Thermal Mass" },
    { id: "silicon-carbide-heat-transfer", label: "Silicon Carbide Heat Transfer" },
    { id: "bottom-shelf-1-inch-gap", label: "Bottom Shelf 1-Inch Air Gap" },
    { id: "thermocouple-tip-clearance", label: "Thermocouple Tip Clearance" },
    { id: "half-shelf-staggered-tiers", label: "Staggered Half-Shelf Tiers" },
    { id: "kiln-wash-application-thickness", label: "Kiln Wash Coating Thickness" },
    { id: "bisque-tumble-stacking", label: "Bisque Tumble Stacking" },
    { id: "glaze-load-rim-clearance", label: "Glaze Load Rim Clearance" },
    { id: "peephole-witness-cone-placement", label: "Witness Cone Sightline Placement" },
    { id: "top-lid-element-clearance", label: "Top Shelf Lid Clearance" },
  ];
  const physicsAngles = [
    { id: "kwh-efficiency-impact", label: "Impact on Firing kWh", kw: "impact on electric kiln kwh efficiency" },
    { id: "preventing-shelf-warping", label: "Preventing Shelf Warping", kw: "preventing cordierite shelf warping at cone 6" },
    { id: "even-cone-heatwork", label: "Even Top-to-Bottom Heatwork", kw: "achieving even top to bottom cone heatwork" },
    { id: "maximizing-mug-count", label: "Maximizing Mug Load Count", kw: "maximizing mug capacity per kiln firing" },
    { id: "plate-and-platter-safety", label: "Safe Flatware & Platter Loading", kw: "preventing cracking in wide stoneware plates" },
    { id: "reducing-dead-air-space", label: "Eliminating Wasted Airspace", kw: "eliminating wasted vertical airspace between shelves" },
    { id: "cooling-rate-thermal-shock", label: "Cooling Rate & Thermal Shock", kw: "thermal shock prevention during kiln cooling" },
    { id: "post-column-load-transfer", label: "Vertical Load Transfer Math", kw: "direct post over post vertical weight transfer" },
    { id: "radiant-heat-shadowing", label: "Avoiding Radiant Heat Shadows", kw: "avoiding cold spots from dense shelf shadowing" },
    { id: "glaze-drip-protection", label: "Glaze Drip Shelf Protection", kw: "protecting kiln shelves from runny cone 6 glazes" },
    { id: "shelf-flipping-maintenance", label: "Shelf Flipping Schedule", kw: "how often to flip kiln shelves to stay flat" },
    { id: "heavy-vs-light-load-speed", label: "Dense vs Light Load Firing Time", kw: "how clay mass changes firing duration and kwh" },
    { id: "cone-10-sag-prevention", label: "Cone 10 Sag Prevention", kw: "preventing shelf sagging at cone 10 temperatures" },
    { id: "loading-checklist-workflow", label: "Pre-Firing Loading Checklist", kw: "studio kiln loading safety and efficiency checklist" },
    { id: "furniture-weight-ratio", label: "Furniture-to-Clay Weight Ratio", kw: "optimizing kiln furniture to clay weight ratio" },
  ];
  // 12 * 15 = 180 exact
  for (const fsObj of furnitureSubjects) {
    for (const pa of physicsAngles) {
      pushInfo({
        cluster: "kiln-loading-geometry-and-furniture-physics",
        slug: `${fsObj.id}-${pa.id}`,
        primaryKeyword: `${fsObj.label.toLowerCase()} ${pa.kw}`,
        title: `${fsObj.label}: ${pa.label} Guide`,
        meta: `Understand ${fsObj.label.toLowerCase()} and its ${pa.label.toLowerCase()} to pack tighter loads, protect shelves, and lower firing cost per piece.`,
        focus: "nitride-bonded silicon carbide shelf and high-alumina kiln wash",
        targetTransSlug: "cordierite-vs-silicon-carbide-kiln-shelves-cost-comparison",
        secondary: [fsObj.label.toLowerCase(), "kiln loading physics", "shelf warping", "ceramic kiln furniture"],
      });
    }
  }
}

// --- Cluster 7 (Informational): kiln-efficiency-elements-and-heat-loss-troubleshooting (150) ---
{
  const faultTypes = [
    { id: "aging-kanthal-elements", label: "Aging Kanthal A-1 Elements" },
    { id: "2-5-vs-3-inch-firebrick", label: "2.5-Inch vs 3-Inch Firebrick" },
    { id: "worn-mechanical-relays", label: "Worn Mechanical Kiln Relays" },
    { id: "solid-state-relay-upgrade", label: "Solid-State Relay Efficiency" },
    { id: "thermocouple-drift-overfiring", label: "Drifting Type K Thermocouples" },
    { id: "voltage-drop-208v-vs-240v", label: "208V vs 240V Line Voltage Drop" },
    { id: "peephole-plug-heat-loss", label: "Open Peephole Heat Loss" },
    { id: "warped-kiln-lid-gap", label: "Cracked or Warped Kiln Lid Seal" },
    { id: "excessive-downdraft-airflow", label: "Over-Vented Downdraft Airflow" },
    { id: "cold-bottom-zone-firing", label: "Cold Bottom Kiln Zone" },
  ];
  const diagnosticAngles = [
    { id: "kwh-bill-increase", label: "Why kWh Bills Spike", kw: "why kiln electricity bills increase" },
    { id: "extra-firing-hours", label: "Diagnosing Longer Firing Times", kw: "diagnosing longer kiln firing times" },
    { id: "multimeter-ohm-test", label: "Multimeter Resistance Test", kw: "how to test with a clamp multimeter and ohms" },
    { id: "replacement-roi-math", label: "Replacement Payback Math", kw: "repair cost vs electricity savings payback" },
    { id: "cone-6-stall-error", label: "Preventing Cone 6 Firing Stalls", kw: "preventing cone 6 firing stall error codes" },
    { id: "bottom-vs-top-cone-gap", label: "Fixing Cone Variance Across Zones", kw: "fixing top to bottom cone variance" },
    { id: "duty-cycle-100-percent", label: "Stuck at 100% Duty Cycle", kw: "kiln running at 100 percent duty cycle troubleshooting" },
    { id: "heat-loss-btu-calculation", label: "Surface Heat-Loss Estimate", kw: "estimating brick wall heat loss and wasted kwh" },
    { id: "annual-maintenance-check", label: "Annual Preventive Checkup", kw: "annual studio preventive maintenance checklist" },
    { id: "element-lifespan-by-cone", label: "Expected Lifespan by Cone", kw: "expected firing count lifespan at cone 04 cone 6 cone 10" },
    { id: "cost-of-delayed-repair", label: "Hidden Cost of Delayed Repairs", kw: "hidden electricity cost of delaying kiln maintenance" },
    { id: "ambient-room-ventilation", label: "Kiln Room Ambient Heat Impact", kw: "kiln room ambient temperature and cooling impact" },
    { id: "breaker-and-wire-sizing", label: "Circuit Voltage Drop Effects", kw: "wire gauge and breaker voltage drop heating impact" },
    { id: "firing-curve-red-flags", label: "Firing Log Red Flags", kw: "firing log warning signs before mid-load failure" },
    { id: "diy-vs-technician-cost", label: "DIY vs Technician Repair Budget", kw: "diy maintenance vs kiln technician repair budget" },
  ];
  // 10 * 15 = 150 exact
  for (const ft of faultTypes) {
    for (const da of diagnosticAngles) {
      pushInfo({
        cluster: "kiln-efficiency-elements-and-heat-loss-troubleshooting",
        slug: `${ft.id}-${da.id}`,
        primaryKeyword: `${ft.label.toLowerCase()} ${da.kw}`,
        title: `${ft.label}: ${da.label} & Fix`,
        meta: `Troubleshoot ${ft.label.toLowerCase()} with our ${da.label.toLowerCase()} guide to stop wasted kWh, slow ramps, and costly underfired loads.`,
        focus: "digital clamp multimeter and 8-gauge Type K thermocouple",
        targetTransSlug: "best-clamp-multimeters-testing-kiln-heating-elements",
        secondary: [ft.label.toLowerCase(), "kiln efficiency", "heating element ohms", "kiln troubleshooting"],
      });
    }
  }
}

// --- Cluster 8 (Informational): small-studio-production-batching-and-workflow (130) ---
{
  const workflowTopics = [
    { id: "single-firing-raw-glaze", label: "Single-Firing Raw Glaze" },
    { id: "weekly-bisque-glaze-cycle", label: "Weekly Bisque & Glaze Cadence" },
    { id: "bone-dry-greenware-prep", label: "Bone-Dry Greenware Prep" },
    { id: "test-kiln-vs-main-kiln", label: "Test Kiln vs Main Kiln Economics" },
    { id: "seasonal-market-batching", label: "Holiday Market Batch Planning" },
    { id: "glaze-refire-decision-math", label: "Glaze Refire Decision Math" },
    { id: "two-kiln-staggered-workflow", label: "Two-Kiln Staggered Workflow" },
    { id: "shared-kiln-co-op-scheduling", label: "Shared Co-Op Kiln Scheduling" },
    { id: "part-time-weekend-potter", label: "Weekend Potter Firing Schedule" },
    { id: "full-time-solo-ceramicist", label: "Solo Production Ceramicist Workflow" },
  ];
  const workflowAngles = [
    { id: "monthly-kwh-savings", label: "Monthly kWh Savings", kw: "monthly electricity kwh savings breakdown" },
    { id: "eliminating-12h-candling", label: "Eliminating 12-Hour Candling", kw: "eliminating 12 hour candling electricity waste" },
    { id: "drying-rack-turnaround", label: "Drying Rack Turnaround Speed", kw: "using rolling ware racks to speed kiln turnaround" },
    { id: "minimum-viable-load-rule", label: "Minimum Viable Load Rule", kw: "minimum load fill percentage before firing" },
    { id: "glaze-batch-standardization", label: "Standardizing One Firing Cone", kw: "cost savings of standardizing studio clay and cone" },
    { id: "break-even-test-kiln-runs", label: "Test Kiln Break-Even Math", kw: "when a 120v test kiln pays for itself in kwh" },
    { id: "unloading-cooling-schedule", label: "Safe Unloading & Turnaround Time", kw: "safe kiln cooling schedule for faster batch turnaround" },
    { id: "inventory-buffer-shelf-planning", label: "Shelf Inventory Buffer Planning", kw: "keeping filler mugs and tiles to top off partial loads" },
    { id: "annual-firing-count-forecast", label: "Annual Firing Count Forecast", kw: "forecasting annual firings and studio electricity budget" },
    { id: "labor-hours-vs-energy-cost", label: "Loading Labor vs Energy Cost", kw: "balancing careful tight loading time against kwh saved" },
    { id: "clay-body-bisque-compatibility", label: "Mixed Clay Body Batching", kw: "combining stoneware and porcelain safely in one bisque" },
    { id: "commission-deadline-buffer", label: "Commission Deadline Buffer", kw: "scheduling firing buffers for custom order deadlines" },
    { id: "studio-scaling-second-kiln", label: "When to Add a Second Kiln", kw: "financial break even for buying a second studio kiln" },
  ];
  // 10 * 13 = 130 exact
  for (const wt of workflowTopics) {
    for (const wa of workflowAngles) {
      pushInfo({
        cluster: "small-studio-production-batching-and-workflow",
        slug: `${wt.id}-${wa.id}`,
        primaryKeyword: `${wt.label.toLowerCase()} ${wa.kw}`,
        title: `${wt.label}: ${wa.label} Strategy`,
        meta: `Optimize ${wt.label.toLowerCase()} with our ${wa.label.toLowerCase()} guide to cut candling waste, keep kilns full, and lower per-piece studio costs.`,
        focus: "rolling greenware drying rack and high-alumina kiln wash",
        targetTransSlug: "best-rolling-ware-carts-and-greenware-drying-racks",
        secondary: [wt.label.toLowerCase(), "pottery studio workflow", "kiln batching", "ceramic production cost"],
      });
    }
  }
}

// Assemble full plan (50 transactional + 1500 informational = 1550)
const fullPlan = [];

// Add 50 transactional first
TRANSACTIONAL_SPECS.forEach((t, idx) => {
  const num = String(idx + 1).padStart(4, "0");
  fullPlan.push({
    id: `T-${num}`,
    type: "transactional",
    cluster: t.cluster,
    slug: t.slug,
    primaryKeyword: t.primaryKeyword,
    secondaryKeywords: [t.focus, "ceramic kiln furniture", "pottery studio gear", "kiln load efficiency"],
    searchIntentSummary: `Commercial buyer's comparison and hands-on evaluation for ${t.primaryKeyword}.`,
    title: t.title,
    metaDescription: fitMeta(
      `Compare the ${t.primaryKeyword} with real cone ratings, thermal-mass specs, pros and cons, and studio durability notes for potters.`
    ),
    targetTransactionalSlug: t.slug,
    relatedClusterSlugs: [],
    amazonProductFocus: t.focus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief: {
      subject: t.subject,
      action: t.action,
      setting: SETTINGS[idx % SETTINGS.length],
      lighting: LIGHTINGS[idx % LIGHTINGS.length],
      palette: PALETTES[idx % PALETTES.length],
      cameraAngle: `${ANGLES[idx % ANGLES.length]} (composition-${idx + 1})`,
    },
    status: "pending",
  });
});

// Add 1,500 informational next
infoItems.forEach((item, idx) => {
  const num = String(idx + 1).padStart(4, "0");
  fullPlan.push({
    id: `I-${num}`,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: `Practical educational studio guide answering ${item.primaryKeyword}.`,
    title: item.title,
    metaDescription: item.metaDescription,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedClusterSlugs: [],
    amazonProductFocus: item.amazonProductFocus,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    status: "pending",
  });
});

// Wire zero-orphan cyclic + cross-cluster internal linking graph
const byCluster = new Map();
for (const entry of fullPlan) {
  if (!byCluster.has(entry.cluster)) byCluster.set(entry.cluster, []);
  byCluster.get(entry.cluster).push(entry);
}

const transEntries = fullPlan.filter((e) => e.type === "transactional");
const infoEntries = fullPlan.filter((e) => e.type === "informational");

for (const [, list] of byCluster.entries()) {
  const n = list.length;
  for (let i = 0; i < n; i++) {
    const cur = list[i];
    const rel = new Set();
    // 3 cyclic neighbors within same cluster -> guarantees inDegree >= 3 for EVERY item in cluster!
    for (const offset of [1, 2, 3]) {
      if (n > offset) rel.add(list[(i + offset) % n].slug);
    }
    // Add cross-link to transactional or informational complement
    if (cur.type === "informational") {
      rel.add(cur.targetTransactionalSlug);
    } else {
      const peerInfo = infoEntries[(i * 7) % infoEntries.length];
      if (peerInfo) rel.add(peerInfo.slug);
    }
    rel.delete(cur.slug);
    cur.relatedClusterSlugs = [...rel].slice(0, 4);
  }
}

// Also ensure every transactional page gets extra incoming links from transactional ring
for (let i = 0; i < transEntries.length; i++) {
  const cur = transEntries[i];
  const nextT = transEntries[(i + 1) % transEntries.length].slug;
  if (!cur.relatedClusterSlugs.includes(nextT) && nextT !== cur.slug) {
    cur.relatedClusterSlugs = [nextT, ...cur.relatedClusterSlugs.slice(0, 3)];
  }
}

// Write compact 1-line-per-object JSON array to save tokens
const lines = fullPlan.map((obj) => JSON.stringify(obj));
fs.writeFileSync(OUT_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");

console.log(`Generated ${OUT_PATH}: ${fullPlan.length} total (${transEntries.length} transactional, ${infoEntries.length} informational).`);

export const AMAZON_TAG_US = "kilnloadcost-20";
export const AMAZON_TAG_ES = "kilnloadcost-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "shelf"
    | "posts-stilts"
    | "energy-monitor"
    | "thermocouple"
    | "vent-safety"
    | "studio-accessory";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  specs?: string;
}

export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  CORDIERITE_HALF_SHELF_21: {
    id: "cordierite-half-shelf-21",
    badge: "Best Studio Standard",
    title: "21-Inch Half-Round Cordierite Kiln Shelf (5/8\" Thick, Cone 10 Rated)",
    subtitle: "Thermal-shock-resistant split shelf for 7 to 10 cu ft electric kilns—easier to load and stagger heights.",
    features: [
      "Rated up to Cone 10 (2350°F / 1288°C) with low thermal expansion",
      "Half-round split format lets you mix tall vases and short mugs on one tier",
      "Uniform 5/8-inch thickness resists warping during repeated Cone 6 glaze firings",
    ],
    categoryType: "shelf",
    queryUS: "21 inch half round cordierite kiln shelf pottery ceramic",
    queryES: "placa refractaria cordierita horno ceramica",
    ctaLabel: "Check Kiln Shelf Price",
    specs: "21\" Half · 5/8\" Thick · Up to Cone 10",
  },
  SILICON_CARBIDE_SHELF: {
    id: "silicon-carbide-shelf",
    badge: "Lowest Thermal Mass",
    title: "Nitride-Bonded Silicon Carbide (Advancer-Style) Thin Kiln Shelf",
    subtitle: "Ultra-thin, warp-proof SiC kiln shelf that frees extra vertical stacking height and trims kWh draw.",
    features: [
      "Thin profile saves 35–45% shelf mass compared to traditional cordierite",
      "High thermal conductivity evens out top-to-bottom cone gradients",
      "Resists glaze drips and cleans effortlessly without heavy kiln wash buildup",
    ],
    categoryType: "shelf",
    queryUS: "silicon carbide kiln shelf ceramic pottery high fire",
    queryES: "placa carburo silicio horno ceramica",
    ctaLabel: "Compare SiC Shelves",
    specs: "Thin Profile · Cone 10+ · Warp Resistant",
  },
  KILN_POST_ASSORTMENT: {
    id: "kiln-post-assortment",
    badge: "Essential Furniture Kit",
    title: "Refractory Square Kiln Post Assortment (1\" to 8\" Height Set)",
    subtitle: "Dense extruded ceramic kiln posts engineered for 3-point shelf stacking up to Cone 10.",
    features: [
      "Includes graduated heights (1\", 2\", 3\", 4\", 6\", 8\") to eliminate wasted vertical air gap",
      "1.5-inch square cross-section provides rock-solid three-point shelf stability",
      "Match shelf spacing tightly to mug and bowl heights to cut per-piece firing cost",
    ],
    categoryType: "posts-stilts",
    queryUS: "ceramic kiln posts assortment 1 2 3 4 6 inch pottery",
    queryES: "soportes pilares refractarios horno ceramica",
    ctaLabel: "View Kiln Post Kits",
    specs: "1.5\" Square · Cone 10 · 1\"–8\" Set",
  },
  STILTS_AND_TILE_SETTER: {
    id: "stilts-and-tile-setter",
    badge: "High-Density Packing",
    title: "Ceramic Tile Setter & Nichrome-Point Kiln Stilt Kit",
    subtitle: "Maximize square-inch shelf yield for glazed tiles, ornaments, and low-fire earthenware.",
    features: [
      "Vertical tile setter multiplies tile capacity 4x per shelf layer",
      "High-temp nichrome wire stilt points leave minimal pin marks on glazed bottoms",
      "Ideal for Cone 06–04 low-fire glaze batches and small studio sample runs",
    ],
    categoryType: "posts-stilts",
    queryUS: "pottery kiln stilts and ceramic tile setter rack",
    queryES: "triangulos puntas soporte horno ceramica esmalte",
    ctaLabel: "Check Stilts & Racks",
    specs: "Cone 06–6 · High Density · Reusable",
  },
  SUBPANEL_240V_MONITOR: {
    id: "subpanel-240v-monitor",
    badge: "Best 240V kWh Logger",
    title: "Emporia Vue / 240V CT-Clamp Smart Energy Monitor for Electric Kilns",
    subtitle: "Clip-on current transformers measure exact kWh per firing on 30A–60A 240V kiln circuits.",
    features: [
      "Tracks live amps, watts, and exact total kWh per bisque or glaze firing",
      "App logs hourly kWh profiles so you can audit Time-of-Use off-peak savings",
      "Spots aging heating elements early when firing hours creep upward",
    ],
    categoryType: "energy-monitor",
    queryUS: "Emporia Vue smart home energy monitor 240V circuit CT clamp",
    queryES: "medidor consumo electrico trifasico monofasico pinza amperimetrica wifi",
    ctaLabel: "Check 240V Energy Monitors",
    specs: "240V 50A+ CT Clamps · App kWh Log",
  },
  PLUG_IN_120V_WATT_METER: {
    id: "plug-in-120v-watt-meter",
    badge: "Best for Test Kilns",
    title: "120V Digital Plug-In Watt & kWh Meter (15A/20A Test Kilns)",
    subtitle: "Instant firing cost readout for tabletop 120V ceramic test kilns and jewelry enameling kilns.",
    features: [
      "Displays cumulative kWh, live wattage, amps, and direct dollar cost per firing",
      "Built-in tariff entry lets you verify test-firing expenses to the penny",
      "Zero electrician wiring required—plugs directly between kiln cord and outlet",
    ],
    categoryType: "energy-monitor",
    queryUS: "Kill A Watt 120V electricity usage monitor kWh meter",
    queryES: "medidor consumo electrico enchufe kWh vatimetro",
    ctaLabel: "Check 120V Watt Meters",
    specs: "120V 15A · Direct kWh & Cost Display",
  },
  DIGITAL_PYROMETER_TYPE_K: {
    id: "digital-pyrometer-type-k",
    badge: "Precision Heat Tracking",
    title: "High-Temperature Digital Kiln Pyrometer with Heavy-Gauge Type K Thermocouple",
    subtitle: "Verify ramp rates, candling temperatures, and peak soak accuracy in manual or kiln-sitter kilns.",
    features: [
      "Reads up to 2372°F (1300°C) with 8-gauge heavy-duty Type K ceramic-sheathed probe",
      "Helps potters log exact firing hours and catch thermocouple drift before overfiring",
      "Works as an independent backup monitor alongside digital kiln controllers",
    ],
    categoryType: "thermocouple",
    queryUS: "digital kiln pyrometer heavy duty Type K thermocouple ceramic",
    queryES: "pirometro digital termopar tipo K alta temperatura horno ceramica",
    ctaLabel: "Check Kiln Pyrometers",
    specs: "Up to 2372°F · 8-Gauge Type K",
  },
  ORTON_WITNESS_CONES: {
    id: "orton-witness-cones",
    badge: "Gold Standard Calibration",
    title: "Orton Self-Supporting Pyrometric Witness Cones (Cone 04, 5, 6 & 10)",
    subtitle: "Measure true heatwork across top, middle, and bottom kiln shelves to prevent costly refires.",
    features: [
      "Self-supporting base eliminates clay cone packs and speeds up shelf loading",
      "Confirms thermocouple accuracy so you never waste 60+ kWh on an underfired glaze load",
      "Essential for logging reproducible bisque and stoneware firing schedules",
    ],
    categoryType: "thermocouple",
    queryUS: "Orton self supporting pyrometric cones cone 6 cone 04 pottery",
    queryES: "conos pirometricos Orton ceramica horno",
    ctaLabel: "Check Witness Cones",
    specs: "Self-Supporting · Cone 04 / 5 / 6 / 10",
  },
  KILN_SAFETY_GLOVES_GLASSES: {
    id: "kiln-safety-gloves-glasses",
    badge: "Studio Safety Essential",
    title: "High-Heat Kevlar Kiln Unloading Gloves & IR Shade-3 Peephole Glasses",
    subtitle: "Protect hands when handling warm cordierite shelves and shield eyes while checking witness cones.",
    features: [
      "Heat-resistant aramid/leather lining handles hot kiln posts and freshly unloaded shelves",
      "Didymium / Shade-3 IR lenses block infrared glare during peak cone checks",
      "Reduces accidental shelf drops and chipped rims during rapid studio turnarounds",
    ],
    categoryType: "vent-safety",
    queryUS: "high heat ceramic kiln gloves and infrared kiln safety glasses",
    queryES: "guantes termicos alta temperatura horno ceramica gafas proteccion",
    ctaLabel: "Check Kiln Safety Gear",
    specs: "932°F+ Rated · IR Eye Protection",
  },
  KILN_WASH_AND_DRYING_RACK: {
    id: "kiln-wash-and-drying-rack",
    badge: "Shelf Life Protection",
    title: "High-Alumina Kiln Wash Powder & Heavy-Duty Studio Ware Drying Rack",
    subtitle: "Protect expensive shelves from glaze runs and bone-dry greenware to cut candling electricity.",
    features: [
      "50/50 alumina hydrate & EPK blend prevents glaze drips from fusing to cordierite shelves",
      "Air-drying greenware fully on slatted racks eliminates 8–12 hour preheat electricity waste",
      "Extends shelf service life across hundreds of Cone 6 and Cone 10 firings",
    ],
    categoryType: "studio-accessory",
    queryUS: "ceramic kiln wash powder alumina hydrate pottery shelf protection",
    queryES: "engobe protector placas horno ceramica alumina caolin",
    ctaLabel: "Check Kiln Wash & Racks",
    specs: "High-Alumina · Protects Shelves",
  },
};

export const CLUSTER_DEFAULT_PRODUCTS: Record<string, AmazonProductRecommendation> = {
  "kiln-shelves-and-cordierite-furniture": CATALOG.CORDIERITE_HALF_SHELF_21,
  "kiln-posts-stilts-and-tile-racks": CATALOG.KILN_POST_ASSORTMENT,
  "energy-monitors-thermocouples-and-pyrometers": CATALOG.SUBPANEL_240V_MONITOR,
  "kiln-vents-gloves-and-loading-accessories": CATALOG.KILN_SAFETY_GLOVES_GLASSES,
  "kiln-furniture-comparisons-and-kits": CATALOG.SILICON_CARBIDE_SHELF,
  "kiln-firing-electricity-cost-by-size-and-voltage": CATALOG.SUBPANEL_240V_MONITOR,
  "cone-schedules-ramp-hold-and-kwh-consumption": CATALOG.ORTON_WITNESS_CONES,
  "per-piece-cost-allocation-and-shelf-density": CATALOG.KILN_POST_ASSORTMENT,
  "pottery-commission-pricing-and-firing-budgets": CATALOG.CORDIERITE_HALF_SHELF_21,
  "firing-logs-kiln-journals-and-utility-tariffs": CATALOG.SUBPANEL_240V_MONITOR,
  "kiln-loading-geometry-and-furniture-physics": CATALOG.SILICON_CARBIDE_SHELF,
  "kiln-efficiency-elements-and-heat-loss-troubleshooting": CATALOG.DIGITAL_PYROMETER_TYPE_K,
  "small-studio-production-batching-and-workflow": CATALOG.KILN_WASH_AND_DRYING_RACK,
};

export function pickCatalogItem(
  focusText: string,
  cluster?: string
): AmazonProductRecommendation {
  const lower = (focusText || "").toLowerCase();
  if (lower.includes("silicon carbide") || lower.includes("sic") || lower.includes("advancer")) {
    return CATALOG.SILICON_CARBIDE_SHELF;
  }
  if (lower.includes("120v") || lower.includes("test kiln") || lower.includes("plug-in")) {
    return CATALOG.PLUG_IN_120V_WATT_METER;
  }
  if (lower.includes("watt") || lower.includes("monitor") || lower.includes("clamp") || lower.includes("meter") || lower.includes("tariff") || lower.includes("kwh")) {
    return CATALOG.SUBPANEL_240V_MONITOR;
  }
  if (lower.includes("cone") || lower.includes("witness") || lower.includes("orton")) {
    return CATALOG.ORTON_WITNESS_CONES;
  }
  if (lower.includes("thermocouple") || lower.includes("pyrometer") || lower.includes("element") || lower.includes("relay")) {
    return CATALOG.DIGITAL_PYROMETER_TYPE_K;
  }
  if (lower.includes("stilt") || lower.includes("tile") || lower.includes("bead")) {
    return CATALOG.STILTS_AND_TILE_SETTER;
  }
  if (lower.includes("post") || lower.includes("stack") || lower.includes("density")) {
    return CATALOG.KILN_POST_ASSORTMENT;
  }
  if (lower.includes("glove") || lower.includes("glass") || lower.includes("vent") || lower.includes("safety")) {
    return CATALOG.KILN_SAFETY_GLOVES_GLASSES;
  }
  if (lower.includes("wash") || lower.includes("dry") || lower.includes("rack") || lower.includes("shelf")) {
    return lower.includes("wash") || lower.includes("dry")
      ? CATALOG.KILN_WASH_AND_DRYING_RACK
      : CATALOG.CORDIERITE_HALF_SHELF_21;
  }
  if (cluster && CLUSTER_DEFAULT_PRODUCTS[cluster]) {
    return CLUSTER_DEFAULT_PRODUCTS[cluster];
  }
  return CATALOG.CORDIERITE_HALF_SHELF_21;
}

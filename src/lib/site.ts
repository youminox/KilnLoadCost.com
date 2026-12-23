export const SITE_NAME = "KilnLoadCost";
export const SITE_DOMAIN = "KilnLoadCost.com";
export const SITE_URL = "https://kilnloadcost.com";
export const SITE_TAGLINE = "Pottery Kiln Firing Electricity Cost Calculator & Per-Piece Load Budgeting";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Peru";
export const LEGAL_EMAIL = "info@charlielingan.com";

export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/kilnloadcost-chat";
export const CHAT_MODEL_DEFAULT = "gpt-4o-mini";

export interface ClusterDefinition {
  id: string;
  name: string;
  shortName: string;
  type: "transactional" | "informational";
  description: string;
}

export const CLUSTERS: ClusterDefinition[] = [
  // 5 Transactional Clusters (50 total)
  {
    id: "kiln-shelves-and-cordierite-furniture",
    name: "Kiln Shelves & Cordierite vs. SiC Furniture",
    shortName: "Kiln Shelves",
    type: "transactional",
    description:
      "Hands-on comparisons of cordierite, nitride-bonded silicon carbide (SiC), and half-round kiln shelves by diameter and cone rating.",
  },
  {
    id: "kiln-posts-stilts-and-tile-racks",
    name: "Kiln Posts, Stilts & Tile Racks",
    shortName: "Posts & Stilts",
    type: "transactional",
    description:
      "Square and triangular refractory kiln posts, stepped starter kits, nichrome-point stilts, bead trees, and vertical tile setters.",
  },
  {
    id: "energy-monitors-thermocouples-and-pyrometers",
    name: "Energy Monitors, Thermocouples & Pyrometers",
    shortName: "Meters & Probes",
    type: "transactional",
    description:
      "240V CT-clamp subpanel monitors, 120V test-kiln watt meters, Type K/S digital pyrometers, heavy-gauge thermocouples, and Orton witness cones.",
  },
  {
    id: "kiln-vents-gloves-and-loading-accessories",
    name: "Kiln Vents, Safety Gloves & Studio Accessories",
    shortName: "Vents & Safety",
    type: "transactional",
    description:
      "Downdraft kiln vents, Kevlar/aluminized unloading gloves, IR shade-3/5 peephole glasses, high-alumina kiln wash, and ware drying racks.",
  },
  {
    id: "kiln-furniture-comparisons-and-kits",
    name: "Head-to-Head Kiln Furniture Comparisons & Kits",
    shortName: "Comparisons & Kits",
    type: "transactional",
    description:
      "Direct A-vs-B matchups of kiln shelf materials, thermocouple gauges, vent architectures, and complete furniture kits by kiln size.",
  },

  // 8 Informational Clusters (1,500 total)
  {
    id: "kiln-firing-electricity-cost-by-size-and-voltage",
    name: "Kiln Firing Electricity Cost by Size & Voltage",
    shortName: "Cost by Kiln Size",
    type: "informational",
    description:
      "Measured and calculated kWh cost breakdowns across 120V, 208V, and 240V electric kilns from 0.5 cu ft test kilns to 18 cu ft studio ovals.",
  },
  {
    id: "cone-schedules-ramp-hold-and-kwh-consumption",
    name: "Cone Schedules, Ramp-Hold & kWh Consumption",
    shortName: "Cone Schedules",
    type: "informational",
    description:
      "How Cone 018 luster, Cone 06/04 bisque, Cone 5/6 stoneware, Cone 10 porcelain, candling preheats, and slow-cool holds affect firing kWh.",
  },
  {
    id: "per-piece-cost-allocation-and-shelf-density",
    name: "Per-Piece Cost Allocation & Shelf Density",
    shortName: "Cost per Piece",
    type: "informational",
    description:
      "Exact formulas and shelf-packing matrices to allocate firing electricity across mugs, bowls, plates, vases, tiles, and partial vs. full kiln loads.",
  },
  {
    id: "pottery-commission-pricing-and-firing-budgets",
    name: "Pottery Commission Pricing & Firing Budgets",
    shortName: "Commission Pricing",
    type: "informational",
    description:
      "How small ceramic studios quote custom commissions, restaurant tableware sets, wholesale orders, kiln rental fees, and element wear reserves.",
  },
  {
    id: "firing-logs-kiln-journals-and-utility-tariffs",
    name: "Firing Logs, Kiln Journals & Utility Tariffs",
    shortName: "Logs & Tariffs",
    type: "informational",
    description:
      "Step-by-step kiln firing log workflows, kWh meter reading templates, Time-of-Use off-peak scheduling, demand charges, and annual studio audits.",
  },
  {
    id: "kiln-loading-geometry-and-furniture-physics",
    name: "Kiln Loading Geometry & Furniture Physics",
    shortName: "Loading Geometry",
    type: "informational",
    description:
      "Three-point vs. four-post stacking, thermocouple clearance, thermal mass of thick shelves, kiln wash maintenance, and bisque vs. glaze packing.",
  },
  {
    id: "kiln-efficiency-elements-and-heat-loss-troubleshooting",
    name: "Kiln Efficiency, Elements & Heat-Loss Troubleshooting",
    shortName: "Kiln Efficiency",
    type: "informational",
    description:
      "Diagnosing rising firing bills from aging Kanthal elements, relay wear, 2.5-inch vs. 3-inch firebrick heat loss, peephole drafts, and voltage sag.",
  },
  {
    id: "small-studio-production-batching-and-workflow",
    name: "Small Studio Production Batching & Workflow",
    shortName: "Studio Batching",
    type: "informational",
    description:
      "Weekly firing calendars, bone-dry prep to eliminate 12-hour candling, single-fire vs. double-fire economics, refire recovery, and test kiln ROI.",
  },
];

export const CLUSTER_META: Record<string, ClusterDefinition> = Object.fromEntries(
  CLUSTERS.map((c) => [c.id, c])
);

export function getClusterById(id: string): ClusterDefinition | undefined {
  return CLUSTER_META[id];
}

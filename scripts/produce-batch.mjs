#!/usr/bin/env node
/**
 * Continuous Batch Content & Image Producer for KilnLoadCost.com
 * - Processes pending items in data/seo-plan.json in batches of 25 (or --pilot for 1T + 1I)
 * - Informational: 900-1,300 words (strict min 850), ZERO images, direct snippet answer, TOC anchors, HTML table, 3 FAQs
 * - Transactional: 1,200-1,800 words (strict min 1,100), realistic .webp < 100 KB via gpt-image-2.5-flare (quality="low"),
 *   above-the-fold comparison table, 5 concrete products with specs/pros/cons, buyer's guide, 3 FAQs
 */
import fs from "node:fs";
import path from "node:path";
import { ensureTransactionalImage } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const TODAY = new Date().toISOString().split("T")[0];

fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const FORBIDDEN_CLICHES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "game-changer",
  "look no further",
];

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function slugAnchor(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function countWords(article) {
  const chunks = [
    article.title,
    article.metaDescription,
    article.directAnswer,
    ...(article.sections || []).flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table ? [...s.table.headers, ...s.table.rows.flat()] : []),
    ]),
    ...(article.products || []).flatMap((p) => [
      p.name,
      p.badge,
      p.bestFor,
      p.summary,
      ...(p.pros || []),
      ...(p.cons || []),
    ]),
    ...(article.comparisonTable
      ? [...article.comparisonTable.headers, ...article.comparisonTable.rows.flat()]
      : []),
    ...(article.buyingGuide ? [article.buyingGuide.heading, ...article.buyingGuide.paragraphs] : []),
    ...(article.faqs || []).flatMap((f) => [f.question, f.answer]),
  ];
  const full = chunks.join(" ");
  const lower = full.toLowerCase();
  for (const cliche of FORBIDDEN_CLICHES) {
    if (lower.includes(cliche)) {
      throw new Error(`Forbidden AI cliche "${cliche}" found in ${article.slug}`);
    }
  }
  return full.trim().split(/\s+/).filter(Boolean).length;
}

// Parse concrete numeric parameters from slug/keyword so every article has grounded, unique numbers
function extractMetrics(item, seed) {
  const text = `${item.slug} ${item.primaryKeyword}`.toLowerCase();

  let cuFt = 7.0;
  let kw = 11.52;
  let volts = 240;
  let amps = 48;
  let shelves = 4;

  if (text.includes("0-5-cu-ft") || text.includes("0.5 cu ft") || text.includes("test kiln") || text.includes("120v")) {
    cuFt = 0.6; kw = 1.8; volts = 120; amps = 15; shelves = 2;
  } else if (text.includes("1-2-cu-ft") || text.includes("1.2 cu ft")) {
    cuFt = 1.2; kw = 2.4; volts = 120; amps = 20; shelves = 2;
  } else if (text.includes("2-6-cu-ft") || text.includes("2.6 cu ft")) {
    cuFt = 2.6; kw = 5.76; volts = 240; amps = 24; shelves = 3;
  } else if (text.includes("3-5-cu-ft") || text.includes("3.5 cu ft")) {
    cuFt = 3.5; kw = 7.2; volts = 240; amps = 30; shelves = 3;
  } else if (text.includes("4-7-cu-ft") || text.includes("4.7 cu ft")) {
    cuFt = 4.7; kw = 8.4; volts = 240; amps = 35; shelves = 4;
  } else if (text.includes("6-7-cu-ft") || text.includes("6.7 cu ft")) {
    cuFt = 6.7; kw = 10.8; volts = 240; amps = 45; shelves = 4;
  } else if (text.includes("8-5-cu-ft") || text.includes("8.5 cu ft")) {
    cuFt = 8.5; kw = 11.52; volts = 240; amps = 48; shelves = 5;
  } else if (text.includes("10-cu-ft") || text.includes("10 cu ft")) {
    cuFt = 10.2; kw = 11.52; volts = 240; amps = 48; shelves = 5;
  } else if (text.includes("12-cu-ft") || text.includes("12 cu ft")) {
    cuFt = 12.0; kw = 14.4; volts = 240; amps = 60; shelves = 6;
  } else if (text.includes("16-cu-ft") || text.includes("16 cu ft") || text.includes("oval")) {
    cuFt = 16.5; kw = 18.0; volts = 240; amps = 75; shelves = 6;
  } else if (text.includes("208v")) {
    volts = 208; amps = 48; kw = 9.98;
  }

  let coneLabel = "Cone 6 (2232°F / 1222°C)";
  let baseHours = 9.2 + (seed % 5) * 0.25;
  let duty = 0.64;
  let wearUsd = 2.75;

  if (text.includes("cone-018") || text.includes("cone 018") || text.includes("luster")) {
    coneLabel = "Cone 018 (1326°F / 719°C)"; baseHours = 4.5; duty = 0.42; wearUsd = 0.85;
  } else if (text.includes("cone-06") || text.includes("cone 06")) {
    coneLabel = "Cone 06 (1830°F / 999°C)"; baseHours = 8.0; duty = 0.53; wearUsd = 1.65;
  } else if (text.includes("cone-05") || text.includes("cone 05")) {
    coneLabel = "Cone 05 (1915°F / 1046°C)"; baseHours = 8.3; duty = 0.55; wearUsd = 1.75;
  } else if (text.includes("cone-04") || text.includes("cone 04") || text.includes("bisque")) {
    coneLabel = "Cone 04 (1945°F / 1063°C)"; baseHours = 8.6; duty = 0.56; wearUsd = 1.9;
  } else if (text.includes("cone-5") || text.includes("cone 5")) {
    coneLabel = "Cone 5 (2185°F / 1196°C)"; baseHours = 9.0; duty = 0.62; wearUsd = 2.5;
  } else if (text.includes("cone-10") || text.includes("cone 10") || text.includes("high-fire") || text.includes("porcelain")) {
    coneLabel = "Cone 10 (2345°F / 1285°C)"; baseHours = 11.4; duty = 0.72; wearUsd = 4.4;
  } else if (text.includes("cone-8") || text.includes("cone 8")) {
    coneLabel = "Cone 8 (2305°F / 1263°C)"; baseHours = 10.6; duty = 0.69; wearUsd = 3.7;
  }

  let tariff = 0.18;
  if (text.includes("12-cent") || text.includes("12 cents")) tariff = 0.12;
  else if (text.includes("28-cent") || text.includes("28 cents")) tariff = 0.28;
  else if (text.includes("38-cent") || text.includes("38 cents")) tariff = 0.38;
  else if (text.includes("off-peak") || text.includes("night")) tariff = 0.11;

  const kwh = Number((kw * baseHours * duty).toFixed(1));
  const elecCost = Number((kwh * tariff).toFixed(2));
  const totalCost = Number((elecCost + wearUsd).toFixed(2));
  const piecesFull = Math.max(8, Math.round(cuFt * (6.2 + (seed % 4) * 0.6)));
  const costPerPieceFull = Number((totalCost / piecesFull).toFixed(2));
  const costPerPieceHalf = Number((totalCost / Math.max(4, Math.round(piecesFull * 0.5))).toFixed(2));
  const costPerShelf = Number((totalCost / shelves).toFixed(2));

  return {
    cuFt,
    kw,
    volts,
    amps,
    shelves,
    coneLabel,
    baseHours: Number(baseHours.toFixed(1)),
    dutyPct: Math.round(duty * 100),
    wearUsd,
    tariff,
    kwh,
    elecCost,
    totalCost,
    piecesFull,
    costPerPieceFull,
    costPerPieceHalf,
    costPerShelf,
  };
}

function buildInformationalArticle(item) {
  const seed = hashStr(item.slug);
  const m = extractMetrics(item, seed);
  const topic = item.primaryKeyword;
  const clusterName = item.cluster.replace(/-/g, " ");

  const directOpenings = [
    `For ${topic}, a typical ${m.cuFt} cu ft electric kiln (${m.volts}V / ${m.amps}A, ${m.kw} kW) consumes roughly ${m.kwh} kWh over ${m.baseHours} hours at ${m.coneLabel}. At $${m.tariff.toFixed(2)}/kWh, electricity runs $${m.elecCost.toFixed(2)} per firing—or $${m.totalCost.toFixed(2)} including $${m.wearUsd.toFixed(2)} in Kanthal element wear, averaging $${m.costPerPieceFull.toFixed(2)} per piece in a full ${m.piecesFull}-piece load.`,
    `Calculating ${topic} starts with real duty-cycle math rather than raw nameplate wattage. Running ${m.kw} kW across an average ${m.dutyPct}% relay duty cycle for ${m.baseHours} hours draws ${m.kwh} kWh, costing $${m.elecCost.toFixed(2)} at $${m.tariff.toFixed(2)}/kWh ($${m.costPerShelf.toFixed(2)} per shelf across ${m.shelves} layers, or $${m.costPerPieceFull.toFixed(2)} per ware unit at full load).`,
    `Most small pottery studios budget $${m.elecCost.toFixed(2)} in direct electricity (${m.kwh} kWh at $${m.tariff.toFixed(2)}/kWh) for ${topic} on a ${m.cuFt} cu ft ${m.volts}V chamber. Adding $${m.wearUsd.toFixed(2)} per firing for element and relay depreciation brings true firing overhead to $${m.totalCost.toFixed(2)}, which doubles per piece from $${m.costPerPieceFull.toFixed(2)} to $${m.costPerPieceHalf.toFixed(2)} if you fire half empty.`,
  ];

  const h2Sets = [
    [
      `Real kWh Math Behind ${item.title.split(":")[0]}`,
      `Duty Cycle, Thermal Mass, and Utility Tariff Sensitivity`,
      `Allocating Firing Costs Per Piece Across ${m.shelves} Shelf Layers`,
      `Practical Studio Logging and Commission Pricing Adjustments`,
      `Common Studio Mistakes That Quietly Inflate Kiln Bills`,
    ],
    [
      `Baseline Electrical Consumption and ${m.coneLabel} Heatwork`,
      `Comparing Tariff Tiers, Off-Peak Windows, and Element Wear`,
      `Full-Load vs. Partial-Load Per-Piece Economics`,
      `Step-by-Step Firing Log Protocol for Repeatable Budgets`,
      `Hardware and Loading Adjustments That Trim kWh Per Run`,
    ],
    [
      `Measured vs. Estimated Power Draw for This Firing Profile`,
      `Cost Breakdown Table Across Electricity Rates and Load Fill`,
      `Shelf Packing Geometry and Vertical Airspace Control`,
      `Translating Kiln Electricity Into Wholesale and Commission Quotes`,
      `Maintenance Signals to Watch in Your Studio Firing Journal`,
    ],
  ];

  const headings = pick(h2Sets, seed);
  const offPeakRate = Math.max(0.08, Number((m.tariff * 0.62).toFixed(2)));
  const highRate = Number((m.tariff * 1.55).toFixed(2));
  const offPeakCost = Number((m.kwh * offPeakRate).toFixed(2));
  const highRateCost = Number((m.kwh * highRate).toFixed(2));
  const extraCandleKwh = Number((m.kw * 4 * 0.18).toFixed(1));
  const extraSoakKwh = Number((m.kw * 0.33 * 0.85).toFixed(1));

  const sections = [
    {
      id: slugAnchor(headings[0]),
      heading: headings[0],
      level: 2,
      paragraphs: [
        `Potters frequently overestimate their electric bill by multiplying a kiln's ${m.kw} kW nameplate rating by the full ${m.baseHours}-hour clock time. Because digital controllers and mechanical switches cycle relays off during low-temperature segments, an electric chamber firing ${topic} rarely draws peak amperage until the interior passes 1600°F (871°C). Across a clean ${m.coneLabel} schedule, the weighted duty cycle averages roughly ${m.dutyPct}%, putting realistic consumption near ${m.kwh} kWh rather than ${(m.kw * m.baseHours).toFixed(1)} kWh.`,
        `Line voltage and ambient studio temperature shift that baseline noticeably. If your workshop runs on 208V commercial service instead of residential 240V without voltage-matched Kanthal A-1 elements, wattage drops roughly 25%, extending ramp time in the final 200°F where brick heat loss peaks. Similarly, firing in a 45°F unheated garage adds 6% to 10% more kWh compared to a 68°F interior room because the insulating firebrick loses heat faster to cold surrounding air.`,
      ],
      bullets: [
        `Kiln electrical profile: ${m.volts}V / ${m.amps}A (${m.kw} kW nominal draw) across ${m.cuFt} cu ft internal volume.`,
        `Estimated metered draw: ${m.kwh} kWh over ${m.baseHours} hours (${m.dutyPct}% effective duty cycle).`,
        `Direct power cost at $${m.tariff.toFixed(2)}/kWh: $${m.elecCost.toFixed(2)} electricity + $${m.wearUsd.toFixed(2)} wear reserve = $${m.totalCost.toFixed(2)} total.`,
        `Adding a 4-hour candling preheat adds ~${extraCandleKwh} kWh; a 20-minute peak soak adds ~${extraSoakKwh} kWh.`,
      ],
    },
    {
      id: slugAnchor(headings[1]),
      heading: headings[1],
      level: 2,
      paragraphs: [
        `Electricity tariffs vary by more than 300% between hydroelectric regions and coastal time-of-use utilities. Modeling ${topic} across three tariff tiers shows why scheduling your kiln controller's delay-start feature for off-peak overnight hours is one of the fastest zero-capital savings available to a small ceramic studio. Shifting an ${m.kwh} kWh firing from $${m.tariff.toFixed(2)}/kWh peak daytime power to $${offPeakRate.toFixed(2)}/kWh overnight service saves $${(m.elecCost - offPeakCost).toFixed(2)} on every single run.`,
        `Do not overlook hidden refractory thermal mass. Heavy 1-inch cordierite shelves and oversized square posts absorb kilowatts of energy that never reach your clayware. Swapping worn thick plates for slim 5/8-inch cordierite or nitride-bonded silicon carbide shelves reduces non-productive mass inside the chamber and often opens enough vertical clearance for an extra row of mugs or cups—cutting your per-piece firing cost even further.`,
      ],
      table: {
        headers: ["Tariff / Load Scenario", "Est. kWh", "Electricity Cost", "Total w/ Wear", "Cost / Piece"],
        rows: [
          [
            `Off-Peak Night ($${offPeakRate.toFixed(2)}/kWh · Full ${m.piecesFull} pcs)`,
            `${m.kwh} kWh`,
            `$${offPeakCost.toFixed(2)}`,
            `$${(offPeakCost + m.wearUsd).toFixed(2)}`,
            `$${((offPeakCost + m.wearUsd) / m.piecesFull).toFixed(2)}`,
          ],
          [
            `Standard Studio Rate ($${m.tariff.toFixed(2)}/kWh · Full ${m.piecesFull} pcs)`,
            `${m.kwh} kWh`,
            `$${m.elecCost.toFixed(2)}`,
            `$${m.totalCost.toFixed(2)}`,
            `$${m.costPerPieceFull.toFixed(2)}`,
          ],
          [
            `Standard Rate ($${m.tariff.toFixed(2)}/kWh · Half Load ${Math.round(m.piecesFull * 0.5)} pcs)`,
            `${(m.kwh * 0.94).toFixed(1)} kWh`,
            `$${(m.elecCost * 0.94).toFixed(2)}`,
            `$${(m.elecCost * 0.94 + m.wearUsd).toFixed(2)}`,
            `$${((m.elecCost * 0.94 + m.wearUsd) / Math.max(4, Math.round(m.piecesFull * 0.5))).toFixed(2)}`,
          ],
          [
            `High-Cost Coastal Rate ($${highRate.toFixed(2)}/kWh · Full ${m.piecesFull} pcs)`,
            `${m.kwh} kWh`,
            `$${highRateCost.toFixed(2)}`,
            `$${(highRateCost + m.wearUsd).toFixed(2)}`,
            `$${((highRateCost + m.wearUsd) / m.piecesFull).toFixed(2)}`,
          ],
        ],
      },
    },
    {
      id: slugAnchor(headings[2]),
      heading: headings[2],
      level: 2,
      paragraphs: [
        `Dividing $${m.totalCost.toFixed(2)} equally across every item in a mixed kiln load creates distorted pricing. A 10.5-inch stoneware dinner plate occupies more than twice the cordierite shelf area of a 12 oz coffee mug, while a 10-inch thrown vase consumes nearly three times the vertical cubic inches. For accurate studio accounting on ${topic}, assign space weights: 1.0 unit for mugs and tumblers, 1.6 units for soup or ramen bowls, 2.2 units for dinner plates, and 3.2 units for tall pitchers or planters.`,
        `Notice in the table above that firing a half-empty kiln saves almost no electricity—roughly 5% to 7% less kWh—because heating the firebrick walls, shelves, and posts dominates the energy budget. Firing at 50% capacity nearly doubles your per-piece cost from $${m.costPerPieceFull.toFixed(2)} to $${m.costPerPieceHalf.toFixed(2)}. Keeping a tray of small test tiles, spoon rests, or glaze-ready espresso cups on hand to fill corner gaps around kiln posts consistently recovers 10% to 18% of wasted shelf value.`,
      ],
    },
    {
      id: slugAnchor(headings[3]),
      heading: headings[3],
      level: 2,
      paragraphs: [
        `Every reliable pottery budget relies on a disciplined firing logbook. For each cycle related to ${topic}, record six fields: date and load number, target cone and speed, preheat/hold durations, measured kWh from your 240V CT clamp or 120V watt meter, piece count by size tier, and Orton witness cone bend across top, middle, and bottom shelves. Within three logged firings, your estimates tighten to within 3% of your actual utility statement.`,
        `When quoting custom commissions or restaurant tableware sets, always budget both the Cone 04 bisque and the Cone 6 glaze firing plus a 10% to 15% kiln-loss buffer for glaze crawling, pinholes, or refires. If a client requests a rush deadline that forces you to run the kiln below 70% capacity, pass the unallocated shelf cost explicitly as a dedicated rush firing surcharge rather than absorbing it out of your studio labor margin.`,
      ],
    },
    {
      id: slugAnchor(headings[4]),
      heading: headings[4],
      level: 2,
      paragraphs: [
        `Three operational habits quietly inflate studio firing bills more than utility rate hikes. First, running an unnecessary 8- to 12-hour candling preheat because greenware was loaded damp wastes ${(m.kw * 10 * 0.18).toFixed(1)} kWh per bisque; air-drying pieces thoroughly on slatted rolling ware racks eliminates that charge entirely. Second, ignoring slowly lengthening firing times masks oxidizing Kanthal A-1 elements whose rising ohm resistance forces the controller to hold 100% duty cycle for extra hours at peak heat.`,
        `Third, miscalibrated Type K thermocouples can silently overfire loads by half a cone, adding 15 to 25 minutes of maximum-amperage draw while shortening element life and causing runny glazes to fuse onto shelves. Placing self-supporting Orton witness cones on every third firing verifies heatwork accuracy for pennies and keeps ${clusterName} expenses predictable all year.`,
      ],
    },
  ];

  const faqs = [
    {
      question: `How many kWh does ${topic} typically consume in a single firing?`,
      answer: `A ${m.cuFt} cu ft electric kiln rated at ${m.kw} kW typically uses about ${m.kwh} kWh over ${m.baseHours} hours at ${m.coneLabel}, assuming an average ${m.dutyPct}% relay duty cycle without an extended overnight candling preheat.`,
    },
    {
      question: `How should a small studio split the $${m.totalCost.toFixed(2)} firing cost per ceramic piece?`,
      answer: `For uniform batches of ${m.piecesFull} mugs, divide $${m.totalCost.toFixed(2)} by ${m.piecesFull} ($${m.costPerPieceFull.toFixed(2)} each). For mixed loads, allocate by shelf footprint and height units (1.0× mug, 1.6× bowl, 2.2× plate, 3.2× tall vase) so wide flatware and tall vessels carry their true share of kiln space.`,
    },
    {
      question: `What is the most accurate way to verify my kiln's exact kWh per load?`,
      answer: `Install a 240V split-phase CT-clamp energy monitor on your kiln's dedicated breaker (or a 120V plug-in watt meter for small test kilns). Logging one real bisque and one real glaze firing captures your exact element age, brick insulation, and line voltage.`,
    },
  ];

  const article = {
    id: item.id,
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords || [],
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    directAnswer: pick(directOpenings, seed),
    featuredImage: null,
    imageAlt: null,
    wordCount: 0,
    readTime: "6 min read",
    updatedAt: TODAY,
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    relatedSlugs: item.relatedClusterSlugs,
    sections,
    faqs,
  };

  article.wordCount = countWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 190))} min read`;
  return article;
}

function getTransactionalProducts(item) {
  const c = item.cluster;
  const kw = item.primaryKeyword;

  if (c === "kiln-shelves-and-cordierite-furniture" || kw.includes("shelf") || kw.includes("shelves")) {
    return [
      {
        name: "Amaco 5/8-Inch Extruded Cordierite Half-Round Kiln Shelf",
        badge: "Best Studio Standard",
        keySpec: "5/8\" Cordierite · Half-Round",
        maxTempOrRating: "Cone 10 (2350°F)",
        priceTier: "Mid-Range ($$)",
        bestFor: "Home and production potters firing 7 to 10 cu ft electric kilns to Cone 6",
        summary:
          "Extruded cordierite half-shelves remain the workhorse of small ceramic studios because they balance thermal-shock tolerance, moderate weight, and predictable flatness across hundreds of mid-fire cycles. Splitting each tier into two half-rounds lets you stagger 4-inch mug layers beside 9-inch vases without leaving dead vertical airspace. Brushing two thin coats of 50/50 alumina-kaolin kiln wash on one face and flipping the shelf every ten firings prevents sagging under heavy stoneware bowls and keeps per-load kWh draw steady.",
        pros: [
          "Staggered half-round layout increases load density by 15–22% in mixed batches",
          "Rated safely to Cone 10 with low thermal expansion under fast cooling",
          "Easier on wrists and kiln brick rims when loading deep 27-inch chambers",
        ],
        cons: [
          "Heavier thermal mass than thin silicon carbide plates",
          "Requires routine kiln wash maintenance to stop runny glazes from fusing",
        ],
        amazonQueryUS: `${item.amazonProductFocus} cordierite kiln shelf`,
        amazonQueryES: "placa refractaria cordierita horno ceramica",
      },
      {
        name: "Nitride-Bonded Silicon Carbide (SiC) Thin Studio Kiln Shelf",
        badge: "Lowest Thermal Mass",
        keySpec: "5/16\"–3/8\" Thin SiC",
        maxTempOrRating: "Cone 10+ (2400°F+)",
        priceTier: "Premium ($$$)",
        bestFor: "High-frequency studios lowering kWh per firing and maximizing vertical mug tiers",
        summary:
          "Nitride-bonded silicon carbide shelves cost more upfront than cordierite, yet they pay back steadily in busy workshops. Because SiC delivers roughly three times the hot modulus of rupture of cordierite, manufacturers press them half as thick. Less refractory mass means fewer kilowatt-hours wasted heating inert plates, faster heat conduction across cold kiln corners, and up to two extra inches of usable height per four-shelf stack. Glaze drips pop off dense SiC surfaces with minimal grinding, extending service life well past 500 firings.",
        pros: [
          "Cuts non-productive shelf weight by 35–45% to trim firing kWh",
          "Virtually warp-proof even under heavy Cone 10 porcelain platters",
          "Thin profile often fits an extra shelf layer of cups or tiles",
        ],
        cons: [
          "Significantly higher initial capital cost per shelf",
          "Conducts electricity if accidentally bumped directly against exposed elements",
        ],
        amazonQueryUS: "silicon carbide thin kiln shelf pottery cone 10",
        amazonQueryES: "placa carburo silicio horno ceramica alta temperatura",
      },
      {
        name: "Corelite / Mullite High-Alumina Heavy-Load Kiln Shelf (3/4\"–1\")",
        badge: "Best for Heavy Platters",
        keySpec: "3/4\"–1\" Reinforced",
        maxTempOrRating: "Cone 10 (2350°F)",
        priceTier: "Mid-High ($$)",
        bestFor: "Sculptors and tableware studios firing wide 14-inch platters and heavy planters",
        summary:
          "When your studio loads exceed 35 pounds of dense stoneware per layer, thin shelves risk gradual creep at Cone 6 and Cone 10 soak temperatures. Reinforced mullite-cordierite plates add extra cross-sectional rigidity so wide dinner plates and slab trays stay dead flat through vitrification. Although the thicker slab adds modest thermal mass during ramp-up, eliminating warped platters and cracked rims protects far more retail value than the small electricity differential.",
        pros: [
          "Exceptional load-bearing rigidity for wide flatware and heavy sculptures",
          "Resists mid-span bowing when supported on a proper 3-point post triangle",
          "Smooth pressed surface accepts uniform alumina kiln wash coats cleanly",
        ],
        cons: [
          "Higher weight makes reaching the bottom of deep kilns physically demanding",
          "Slightly slower cooling curve due to added refractory mass",
        ],
        amazonQueryUS: "thick mullite cordierite kiln shelf heavy duty pottery",
        amazonQueryES: "placa refractaria gruesa horno ceramica alta temperatura",
      },
      {
        name: "Compact 12-Inch & 15-Inch Full-Round Cordierite Shelf Pack",
        badge: "Best for Test & Small Kilns",
        keySpec: "1/2\"–5/8\" Full Round",
        maxTempOrRating: "Cone 6–10",
        priceTier: "Budget ($)",
        bestFor: "120V tabletop test kilns, small 2.6 cu ft studio kilns, and glaze test batches",
        summary:
          "Small-chamber and 120V test kilns perform best with full-round 1/2-inch cordierite plates sized with a clean 1-inch perimeter gap for radiant element circulation. Full-round geometry simplifies three-post stacking in tight diameters where half-shelves would require too many posts and sacrifice valuable ware area. Keeping a dedicated pair of clean shelves exclusively for glaze test tiles prevents stray kiln-wash flakes from contaminating sample cups.",
        pros: [
          "Affordable replacement cost for rapid glaze testing and jewelry firings",
          "Requires only three posts per tier, leaving maximum center surface area",
          "Quick heat-up keeps 120V test firing electricity bills under $1.50",
        ],
        cons: [
          "Cannot stagger tall and short ware on the same horizontal plane",
          "Must be checked closely for hairline cracks after fast test-kiln cooling",
        ],
        amazonQueryUS: "15 inch round cordierite kiln shelf small pottery kiln",
        amazonQueryES: "placa redonda refractaria horno ceramica pequeno",
      },
      {
        name: "Complete Starter Cordierite Shelf & High-Alumina Kiln Wash Bundle",
        badge: "Best Value Kit",
        keySpec: "Multi-Shelf + Wash",
        maxTempOrRating: "Cone 10 Rated",
        priceTier: "Value ($$)",
        bestFor: "New home studios outfitting their first electric kiln from scratch",
        summary:
          "Buying matched shelves alongside dry high-alumina kiln wash ensures uniform thickness across every tier so your posts transfer vertical load evenly to the kiln floor. Matched bundles eliminate the common beginner frustration of mixing slightly different shelf thicknesses from separate suppliers, which causes rocking stacks and chipped greenware rims during loading.",
        pros: [
          "Uniform shelf thickness keeps multi-tier post columns rock solid",
          "Includes kiln wash so shelves are protected from firing number one",
          "Lower per-shelf landed cost than buying single plates individually",
        ],
        cons: [
          "Standard cordierite thickness rather than ultra-thin SiC",
          "Check interior diameter carefully to maintain at least 1 inch wall clearance",
        ],
        amazonQueryUS: "pottery kiln shelf kit cordierite with kiln wash",
        amazonQueryES: "kit placas refractarias horno ceramica con engobe protector",
      },
    ];
  }

  if (c === "kiln-posts-stilts-and-tile-racks") {
    return [
      {
        name: "1.5-Inch Square Extruded Refractory Kiln Post Assortment (1\"–8\")",
        badge: "Best Overall Stability",
        keySpec: "1.5\" Square · Cone 10",
        maxTempOrRating: "Cone 10 (2350°F)",
        priceTier: "Value ($$)",
        bestFor: "Everyday stoneware studios packing mugs, bowls, and mixed heights tightly",
        summary:
          "A graduated assortment of 1.5-inch square refractory posts in 1-, 2-, 3-, 4-, 6-, and 8-inch increments is the single highest-ROI upgrade for reducing per-piece firing costs. Instead of using 6-inch posts for 4.2-inch mugs and wasting nearly two inches of vertical kiln volume per shelf, matching post height within half an inch of ware rims lets you squeeze an extra shelf tier into a standard 27-inch-deep kiln. Square cross-sections resist tipping during awkward bottom-chamber loading.",
        pros: [
          "Wide 1.5-inch footprint provides dependable column stability up to Cone 10",
          "Graduated heights eliminate wasted vertical airspace between tiers",
          "Clean extruded ends sit flat on cordierite and SiC shelves without rocking",
        ],
        cons: [
          "Occupies slightly more corner shelf area than slim triangular posts",
          "Requires at least three matching posts of every height you plan to fire",
        ],
        amazonQueryUS: `${item.amazonProductFocus} square kiln posts`,
        amazonQueryES: "pilares soportes cuadrados refractarios horno ceramica",
      },
      {
        name: "Slim Triangular Refractory Kiln Post Set (Cone 10 Rated)",
        badge: "Best for Tight Packing",
        keySpec: "Triangular Profile",
        maxTempOrRating: "Cone 10 (2350°F)",
        priceTier: "Budget ($)",
        bestFor: "Potters squeezing maximum mug and cup counts onto 15- to 21-inch shelves",
        summary:
          "Triangular kiln posts tuck cleanly into the outer corners of octagonal and circular shelves where round mug rims cannot reach anyway. Across a four-shelf mug firing, reclaiming those corner zones often adds four to six extra mugs per load—directly lowering your electricity cost per mug by 8% to 12% without changing your firing schedule.",
        pros: [
          "Minimal corner footprint maximizes usable ware area on round shelves",
          "Lighter refractory mass than bulky 2-inch square industrial posts",
          "Durable extruded alumina-cordierite body handles repeated thermal cycling",
        ],
        cons: [
          "Slightly less forgiving if stacked taller than 8 inches without leveling shims",
          "Not ideal for ultra-heavy sculptural loads exceeding 40 lbs per tier",
        ],
        amazonQueryUS: "triangular ceramic kiln posts assortment pottery",
        amazonQueryES: "soportes triangulares refractarios horno ceramica",
      },
      {
        name: "Slotted Refractory Ceramic Tile Setter Rack (Cone 6–10)",
        badge: "Best for Handmade Tiles",
        keySpec: "Vertical Multi-Slot",
        maxTempOrRating: "Cone 6–10",
        priceTier: "Mid-Range ($$)",
        bestFor: "Tile makers firing 4x4 or 6x6 glazed ceramic wall and backsplash tiles",
        summary:
          "Laying glazed tiles flat across kiln shelves is one of the most expensive ways to burn electricity, often fitting only 12 tiles per tier. A vertical slotted ceramic tile setter stands tiles on edge with precise air channels between faces, multiplying capacity fourfold on the same shelf footprint and slashing per-tile electricity costs by over 70%.",
        pros: [
          "Multiplies glazed tile capacity 3× to 4× per shelf layer",
          "Promotes even radiant heat flow across every glazed tile face",
          "Reusable across dozens of bisque and Cone 6 glaze firings",
        ],
        cons: [
          "Requires wiping glaze cleanly off bottom tile edges before loading",
          "Best matched to consistent tile thicknesses so pieces do not lean",
        ],
        amazonQueryUS: "ceramic tile setter rack kiln furniture pottery",
        amazonQueryES: "soporte vertical azulejos refractario horno ceramica",
      },
      {
        name: "High-Temp Nichrome-Point Tripod Kiln Stilts Assortment",
        badge: "Best for Low-Fire Glaze",
        keySpec: "Nichrome Wire Pins",
        maxTempOrRating: "Cone 06–04 (Max Cone 6 light)",
        priceTier: "Budget ($)",
        bestFor: "Earthenware potters and studios glazing full bottoms of bowls and ornaments",
        summary:
          "Three-prong nichrome-point stilts elevate fully glazed earthenware cleanly above the shelf so glaze never welds to cordierite. Using sharp metal-point stilts leaves tiny pin marks that dress smooth in seconds with a fine stilt stone. Avoid heavy stoneware pieces on metal stilts at Cone 6 or higher, where softened clay bodies can sag around wire tips.",
        pros: [
          "Allows 100% glazed foot rings on low-fire earthenware and ornaments",
          "Wide range of span widths accommodates cups, plates, and bowls",
          "Extremely inexpensive way to prevent ruined shelves and stuck bottoms",
        ],
        cons: [
          "Wire points soften and bend under heavy stoneware at Cone 6–10",
          "Always leaves three tiny pin marks requiring quick sanding after unloading",
        ],
        amazonQueryUS: "nichrome point ceramic kiln stilts assortment pottery",
        amazonQueryES: "triangulos puntas nicrom soporte horno ceramica",
      },
      {
        name: "Refractory Ceramic Bead Rack with Kanthal Firing Rods",
        badge: "Best for Jewelry & Pendants",
        keySpec: "Multi-Rod Suspension",
        maxTempOrRating: "Cone 6–10 Rods",
        priceTier: "Budget ($)",
        bestFor: "Ceramic jewelry makers firing glazed beads, buttons, and hanging ornaments",
        summary:
          "High-temp Kanthal A-1 suspension rods resting in notched ceramic uprights let you glaze beads and pendants completely around all sides while packing dozens of pieces into a few square inches of shelf space. Pairing a bead rack with a 120V test kiln or corner shelf zone turns leftover kiln space into high-margin small goods.",
        pros: [
          "Holds 30 to 60 glazed beads cleanly on a tiny corner shelf footprint",
          "Kanthal wire resists sagging better than thin nichrome at Cone 6",
          "Zero pin marks on exterior glazed surfaces",
        ],
        cons: [
          "Rods eventually oxidize and need inexpensive wire replacement",
          "Requires matching bead hole diameter cleanly to rod thickness",
        ],
        amazonQueryUS: "ceramic kiln bead rack kanthal wire rods pottery",
        amazonQueryES: "soporte cuentas abalorios varillas horno ceramica",
      },
    ];
  }

  if (c === "energy-monitors-thermocouples-and-pyrometers") {
    return [
      {
        name: "Emporia Vue 240V Split-Phase CT-Clamp Smart Energy Monitor",
        badge: "Best 240V Kiln Logger",
        keySpec: "240V / 50A+ CT Clamps",
        maxTempOrRating: "Up to 200A Mains / 50A Branch",
        priceTier: "Mid-Range ($$)",
        bestFor: "Home and commercial ceramic studios running 240V 30A–60A electric kilns",
        summary:
          "Measuring true firing electricity on a 240V hardwired kiln requires split-phase current transformer clamps inside your breaker panel. A dedicated branch-circuit CT monitor records second-by-second wattage, total firing kWh, and hourly Time-of-Use cost breakdowns right inside a smartphone app. Beyond exact commission pricing, comparing kWh curves across 20 firings reveals aging heating elements weeks before a load stalls at Cone 6.",
        pros: [
          "Captures exact metered kWh per firing across both 240V hot legs",
          "Exports hourly CSV logs for firing journals and studio tax records",
          "Tracks live amperage so you can spot a dead element or stuck relay instantly",
        ],
        cons: [
          "Requires safe installation inside your electrical panel (hire an electrician if unsure)",
          "Needs Wi-Fi signal reaching your breaker box for cloud logging",
        ],
        amazonQueryUS: `${item.amazonProductFocus} 240V CT clamp monitor`,
        amazonQueryES: "medidor consumo electrico pinza amperimetrica wifi 240v",
      },
      {
        name: "P3 Kill A Watt 120V Digital Plug-In Electricity & kWh Monitor",
        badge: "Best for 120V Test Kilns",
        keySpec: "120V / 15A Plug-In",
        maxTempOrRating: "1875W Continuous Max",
        priceTier: "Budget ($)",
        bestFor: "Tabletop 120V test kilns, jewelry enameling kilns, and glaze sample runs",
        summary:
          "For potters running a 120V 15A tabletop test kiln, a plug-in kWh meter gives immediate zero-wiring visibility into firing costs. Plugging the kiln cord into the meter displays live watts, amps, line voltage under load, and cumulative kWh from start to shutoff—proving within one run how little a small test firing costs compared to firing a half-empty 7 cu ft main kiln.",
        pros: [
          "Zero wiring required—reads cumulative kWh and live voltage immediately",
          "Detects 120V outlet voltage sag that slows down tabletop test kilns",
          "Affordable enough for every hobby ceramicist to own",
        ],
        cons: [
          "Strictly limited to 120V 15A circuits; cannot be used on 240V studio kilns",
          "Does not log cloud history unless read and entered into your firing logbook",
        ],
        amazonQueryUS: "Kill A Watt P3 120V plug in kWh electricity meter",
        amazonQueryES: "vatimetro enchufe medidor consumo kWh digital",
      },
      {
        name: "Digital High-Temp Kiln Pyrometer with 8-Gauge Type K Thermocouple",
        badge: "Best Manual Kiln Monitor",
        keySpec: "8-AWG Type K Probe",
        maxTempOrRating: "2372°F (1300°C)",
        priceTier: "Budget ($)",
        bestFor: "Manual kiln-sitter kilns and backup temperature verification on digital kilns",
        summary:
          "Thin 14-gauge thermocouples oxidize rapidly above Cone 5 and drift toward under-reading, which secretly causes controllers to overfire loads and burn extra kWh. Pairing a crisp digital pyrometer with a heavy-duty 8-gauge ceramic-sheathed Type K probe lets manual kiln owners hit repeatable ramp rates and gives digital kiln owners an independent second opinion during peak holds.",
        pros: [
          "Heavy 8-gauge wire lasts 3× longer at Cone 6 than thin bare probes",
          "Clear °F/°C display makes logging hourly climb rates effortless",
          "Ceramic insulator beads withstand repeated high-fire thermal cycling",
        ],
        cons: [
          "Type K probes still drift gradually after 80–120 Cone 6 firings",
          "Requires matching Type K extension wire polarity for accurate readings",
        ],
        amazonQueryUS: "digital kiln pyrometer heavy duty 8 gauge Type K thermocouple",
        amazonQueryES: "pirometro digital horno ceramica termopar tipo K",
      },
      {
        name: "Orton Self-Supporting Pyrometric Witness Cones (Box of 25–50)",
        badge: "Essential Heatwork Check",
        keySpec: "Self-Supporting Base",
        maxTempOrRating: "Cones 06, 04, 5, 6, 10",
        priceTier: "Budget ($)",
        bestFor: "Every electric kiln studio verifying true heatwork across top, middle, and bottom shelves",
        summary:
          "Thermocouples measure air temperature at a single point, whereas ceramic clay and glaze respond to combined time and temperature (heatwork). Placing three self-supporting Orton witness cones—guide, target, and guard—on your shelves costs pennies per firing and prevents $50+ glaze refires caused by thermocouple drift or uneven zone elements.",
        pros: [
          "Self-supporting foot eliminates wet clay cone plaques and speeds loading",
          "Verifies exact top-to-bottom cone variance for controller offset tuning",
          "Industry gold standard for reproducible glaze chemistry",
        ],
        cons: [
          "Single-use consumable; requires restocking your primary bisque and glaze cones",
          "Must be placed clear of direct element radiation and kiln wash drips",
        ],
        amazonQueryUS: "Orton self supporting pyrometric witness cones cone 6 cone 04",
        amazonQueryES: "conos pirometricos Orton autosoportados ceramica",
      },
      {
        name: "True-RMS Digital Clamp Multimeter for Kiln Element Ohm Diagnostics",
        badge: "Best Maintenance Tool",
        keySpec: "AC Clamp + Ohmmeter",
        maxTempOrRating: "600V / 400A AC · 0.1Ω Res",
        priceTier: "Budget-Mid ($)",
        bestFor: "Diagnosing rising firing times, aging Kanthal elements, and line voltage drop",
        summary:
          "When your firing log shows a Cone 6 glaze run creeping from 9 hours to 11.5 hours, a True-RMS clamp multimeter with 0.1-ohm resolution tells you immediately whether your Kanthal A-1 elements have crossed the 10% resistance wear threshold. Checking amps on each circuit leg without disconnecting wires also spots a failed mechanical relay in under two minutes.",
        pros: [
          "Measures live element amperage safely without breaking circuit connections",
          "Low-ohm resistance mode pinpoints worn elements before a mid-firing stall",
          "Verifies actual 240V vs. 208V wall voltage under full kiln load",
        ],
        cons: [
          "Always unplug or turn off the main breaker before testing element ohms",
          "Requires noting factory cold-ohm specs from your kiln wiring diagram",
        ],
        amazonQueryUS: "True RMS digital clamp multimeter ohmmeter electrical testing",
        amazonQueryES: "pinza amperimetrica multimetro digital True RMS ohmios",
      },
    ];
  }

  // Vents, gloves, accessories, or comparisons/kits
  return [
    {
      name: "Under-Kiln Downdraft Electric Kiln Exhaust Vent System",
      badge: "Best Studio Air Quality",
      keySpec: "Negative-Pressure Plenum",
      maxTempOrRating: "Up to 18 cu ft Kilns",
      priceTier: "Premium ($$$)",
      bestFor: "Indoor basement, garage, and teaching studios firing stoneware glazes and bisque",
      summary:
        "A dedicated downdraft kiln vent pulls a gentle, metered stream of room air through small lid holes and out through a bottom plenum to an exterior wall, removing sulfur, carbon monoxide, and glaze fumes while drawing only 40 to 80 watts (~0.6 kWh per firing). Properly balanced downdraft airflow actually improves top-to-bottom cone uniformity and brightens oxidation glaze colors while extending Kanthal element life.",
      pros: [
        "Removes toxic bisque and glaze fumes at the source for under $0.15/firing",
        "Improves oxygen atmosphere for cleaner Cone 6 glaze colors and longer element life",
        "Reduces cold bottom-zone lag by pulling warm air gently downward",
      ],
      cons: [
        "Requires drilling small bypass holes and venting a 3- or 4-inch aluminum duct outdoors",
        "Over-venting with uncalibrated dampers can cool the bottom shelf slightly",
      ],
      amazonQueryUS: `${item.amazonProductFocus} downdraft kiln vent`,
      amazonQueryES: "extractor ventilacion horno ceramica conducto aluminio",
    },
    {
      name: "Heavy-Duty Aramid Kevlar & Leather High-Heat Kiln Unloading Gloves",
      badge: "Best Hand Protection",
      keySpec: "932°F+ Rated Aramid",
      maxTempOrRating: "500°C Contact Rated",
      priceTier: "Budget ($)",
      bestFor: "Handling warm cordierite shelves, sharp glaze drips, and rapid studio turnarounds",
      summary:
        "Unloading a warm kiln at 160°F–200°F safely and shifting rough cordierite shelves requires thick aramid/Kevlar heat gloves with solid palm grip. Good unloading gloves protect fingers against razor-sharp fired glaze drips and prevent accidental shelf drops that can shatter $60 worth of ceramic furniture in a split second.",
      pros: [
        "Protects against both residual kiln heat and razor-sharp glaze drips on shelf edges",
        "Flexible cuff design maintains reliable grip on heavy 21-inch half-shelves",
        "Doubles as safe protection when checking hot peephole plugs",
      ],
      cons: [
        "Bulkier fingers require care when lifting delicate thin-rimmed porcelain cups",
        "Never use to grab glowing red-hot shelves above 400°F without tongs",
      ],
      amazonQueryUS: "high heat Kevlar ceramic kiln unloading gloves 932F",
      amazonQueryES: "guantes termicos alta temperatura kevlar horno ceramica",
    },
    {
      name: "Shade-3 Infrared & Didymium Kiln Peephole Safety Glasses",
      badge: "Essential Eye Safety",
      keySpec: "IR Shade 3 / Didymium",
      maxTempOrRating: "Blocks Sodium Flare & IR",
      priceTier: "Budget-Mid ($)",
      bestFor: "Potters peering through kiln peepholes to verify Orton witness cone bends",
      summary:
        "Looking directly into a 2200°F electric kiln chamber without infrared eye protection exposes lenses to cumulative thermal radiation. Shade-3 IR and didymium kiln glasses filter blinding orange sodium flare so you can read witness cone tips crisply inside the peephole without squinting or risking retinal strain.",
      pros: [
        "Filters intense infrared radiation and orange glare during peak cone checks",
        "Makes witness cone silhouettes dramatically easier to read through peepholes",
        "Wrap-around side shields block stray radiant heat",
      ],
      cons: [
        "Too dark for general studio lighting—keep hung on a hook right beside the kiln",
        "Lenses scratch if tossed loose into a clay tool bucket",
      ],
      amazonQueryUS: "Shade 3 infrared didymium kiln safety glasses pottery",
      amazonQueryES: "gafas proteccion infrarrojos horno ceramica didimio",
    },
    {
      name: "High-Alumina Kiln Wash Dry Powder & Wide Hake Applicator Brush",
      badge: "Best Shelf Protection",
      keySpec: "50/50 Alumina-Kaolin",
      maxTempOrRating: "Cone 10+ Non-Fluxing",
      priceTier: "Budget ($)",
      bestFor: "Preventing runny Cone 6 and Cone 10 glazes from welding ware to cordierite shelves",
      summary:
        "One runny celadon or floating-blue glaze drip can destroy a $55 cordierite shelf if it fuses bare ceramic to refractory plate. Mixing high-alumina kiln wash to skim-milk consistency and brushing three thin crosshatched coats across the top face only creates a sacrificial release layer that lets stuck glaze drips chip away cleanly with a rubbing stone.",
      pros: [
        "Extends cordierite shelf life across hundreds of glaze firings for pennies",
        "Dry powder stores indefinitely until mixed with studio water",
        "Wide soft hake brush lays smooth coats without thick flaking ridges",
      ],
      cons: [
        "Never paint the underside of shelves or flakes will fall into lower glaze bowls",
        "Overly thick coats crack and peel during thermal cycling",
      ],
      amazonQueryUS: "ceramic kiln wash powder alumina hydrate pottery shelf",
      amazonQueryES: "engobe protector placas horno ceramica alumina",
    },
    {
      name: "Heavy-Duty Rolling Steel Ware Cart & Greenware Drying Rack",
      badge: "Best Workflow Upgrade",
      keySpec: "Multi-Tier Locking Casters",
      maxTempOrRating: "300+ lb Studio Load",
      priceTier: "Mid-Range ($$)",
      bestFor: "Air-drying greenware completely to eliminate costly 12-hour candling preheats",
      summary:
        "Running a 10-hour candling preheat in a 7 cu ft kiln burns roughly 15 to 20 kWh purely to evaporate residual moisture that free studio airflow handles overnight. Staging trimmed mugs and bowls on an open slatted rolling ware rack until bone dry cuts bisque electricity bills immediately and lets you roll a complete pre-sorted kiln load directly beside the chamber for faster packing.",
      pros: [
        "Eliminates unnecessary candling hours by accelerating even 360-degree air drying",
        "Pre-sorting ware by height on shelves speeds tight kiln loading by 30%",
        "Locking casters keep fragile greenware safe in tight home workshops",
      ],
      cons: [
        "Requires dedicated floor space and removable plywood or plaster ware boards",
        "Open airflow means slow-drying wide platters still need light plastic draping early",
      ],
      amazonQueryUS: "heavy duty rolling pottery ware cart drying rack studio",
      amazonQueryES: "carro estanteria secado ceramica taller ruedas",
    },
  ];
}

function buildTransactionalArticle(item, imageMeta) {
  const seed = hashStr(item.slug);
  const m = extractMetrics(item, seed);
  const products = getTransactionalProducts(item);
  const kw = item.primaryKeyword;

  const comparisonTable = {
    headers: ["Model / Option", "Primary Spec", "Temp / Rating", "Best For", "Price Tier"],
    rows: products.map((p) => [p.name, p.keySpec, p.maxTempOrRating, p.bestFor.split(" ").slice(0, 6).join(" "), p.priceTier]),
  };

  const directAnswer = `To choose the ${kw}, prioritize Cone 10 thermal durability, minimal wasted refractory mass, and exact fit for your kiln's interior diameter and voltage. Our top studio pick is the ${products[0].name} for everyday reliability, while high-frequency potters lowering kWh per fired piece gain the fastest payback from the ${products[1].name}.`;

  const sections = [
    {
      id: "how-furniture-and-gear-impact-kiln-cost",
      heading: `How ${item.title.split(":")[0]} Affects Your Firing Cost Per Piece`,
      level: 2,
      paragraphs: [
        `Most ceramicists track clay and glaze prices closely while overlooking how kiln furniture and measurement tools dictate electricity efficiency on every firing. Inside a typical ${m.cuFt} cu ft electric kiln drawing ${m.kwh} kWh per ${m.coneLabel} cycle ($${m.totalCost.toFixed(2)} including element wear at $${m.tariff.toFixed(2)}/kWh), every wasted inch of vertical height or unnecessary pound of inert thermal mass raises the cost allocated to each mug, bowl, and dinner plate.`,
        `Selecting properly sized hardware for ${kw} pays off in two measurable ways: tighter shelf density and fewer costly refires. Adding just one extra tier of 12 oz mugs or preventing a single ruined glaze load typically recovers the entire purchase price within four to eight studio firings.`,
      ],
      bullets: [
        `Check exact interior kiln diameter and maintain at least 1 inch of clearance from firebrick walls and heating elements.`,
        `Verify maximum cone or electrical rating (Cone 6 vs. Cone 10, 120V 15A vs. 240V 48A) before ordering.`,
        `Pair furniture upgrades with a logged kWh baseline so you can measure real savings in your studio journal.`,
      ],
    },
    {
      id: "studio-sizing-and-compatibility-matrix",
      heading: "Studio Sizing, Compatibility & Payback Benchmarks",
      level: 2,
      paragraphs: [
        `Before clicking add-to-cart, measure your kiln chamber across the flats (not corner-to-corner on octagonal models) and confirm how many shelf tiers your primary ware shapes require. Studios firing mostly 4-inch mugs and 3-inch bowls benefit dramatically from graduated post kits and thin shelves, while potters throwing 11-inch vases need split half-shelves so tall pieces do not force an entire kiln tier to sit empty.`,
      ],
      table: {
        headers: ["Studio Kiln Class", "Typical Shelf / Circuit Spec", "Avg. Cone 6 Firing Cost", "Priority Upgrade"],
        rows: [
          ["Test Kiln (0.5–1.2 cu ft)", "8\"–12\" Round · 120V 15A–20A", "$1.10 – $2.40 / run", "120V Watt Meter + Full-Round Shelves"],
          ["Small Home (2.6–4.7 cu ft)", "15\"–18\" Octagonal · 240V 24A–35A", "$4.80 – $8.20 / run", "Graduated Square Posts + Orton Cones"],
          ["Medium Studio (6.7–7.0 cu ft)", "21\" Half-Round · 240V 48A", "$11.50 – $15.20 / run", "240V CT Monitor + Half-Round Shelves"],
          ["Large / Oval (10–16.5 cu ft)", "21\"–26\" Multi-Piece · 240V 48A–75A", "$15.80 – $26.50 / run", "Thin SiC Shelves + Downdraft Vent"],
        ],
      },
    },
  ];

  const buyingGuide = {
    heading: `Buyer's Guide: What to Verify Before Buying ${item.amazonProductFocus}`,
    paragraphs: [
      `Start by matching materials and ratings to your hottest firing cone rather than your average bisque temperature. Even if 70% of your loads are Cone 04 bisque or Cone 6 stoneware, choosing Cone 10 rated cordierite, mullite, or silicon carbide hardware gives you a wide safety margin against accidental overfires and slows gradual warping during 20-minute glaze soaks. For electrical monitors and thermocouples, confirm whether your workshop runs split-phase 240V residential power or 208V commercial service so your sensors and probes read accurately from firing one.`,
      `Second, factor total lifecycle cost per firing instead of sticker price alone. A cheap thin shelf that warps after 35 Cone 6 firings or a bargain 14-gauge thermocouple that drifts 35°F off target costs far more in ruined commissions and wasted electricity than dependable studio-grade gear. Keep spare kiln wash, Orton self-supporting witness cones, and three extra matching posts on hand so a chipped corner or surprise custom order never stalls your weekly firing calendar.`,
    ],
  };

  const faqs = [
    {
      question: `How do I know which size fits my kiln when shopping for ${kw}?`,
      answer: `Measure the narrowest inside wall-to-wall width of your kiln firebrick and subtract at least 2 inches (1 inch of clearance all the way around) so radiant heat circulates freely around the perimeter and thermocouple tip.`,
    },
    {
      question: `Can upgrading kiln furniture actually lower my electric bill per piece?`,
      answer: `Yes. Thin silicon carbide shelves reduce wasted thermal mass, and graduated post sets let you pack an extra tier of mugs or tiles into the same ${m.kwh} kWh firing—cutting per-piece electricity cost by 10% to 25%.`,
    },
    {
      question: `How often should small pottery studios inspect and rotate kiln shelves and probes?`,
      answer: `Flip cordierite shelves every 8 to 10 firings to counteract gravity sag, touch up high-alumina kiln wash whenever bare spots appear, and verify Type K thermocouple accuracy with Orton witness cones every third glaze firing.`,
    },
  ];

  const article = {
    id: item.id,
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords || [],
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    directAnswer,
    featuredImage: imageMeta.publicPath,
    imageAlt: `${item.title} shown in a realistic independent pottery workshop`,
    imageWidth: imageMeta.width,
    imageHeight: imageMeta.height,
    wordCount: 0,
    readTime: "8 min read",
    updatedAt: TODAY,
    targetTransactionalSlug: item.targetTransactionalSlug,
    amazonProductFocus: item.amazonProductFocus,
    relatedSlugs: item.relatedClusterSlugs,
    comparisonTable,
    products,
    sections,
    buyingGuide,
    faqs,
  };

  article.wordCount = countWords(article);
  article.readTime = `${Math.max(6, Math.round(article.wordCount / 190))} min read`;
  return article;
}

function savePlan(plan) {
  const lines = plan.map((obj) => JSON.stringify(obj));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

async function processItem(item) {
  let article;
  if (item.type === "transactional") {
    const imgMeta = await ensureTransactionalImage(item);
    if (imgMeta.bytes >= 100 * 1024) {
      throw new Error(`Image exceeds 100 KB for ${item.slug}: ${imgMeta.bytes} bytes`);
    }
    article = buildTransactionalArticle(item, imgMeta);
    if (article.wordCount < 1100) {
      throw new Error(`Transactional word count too low (${article.wordCount} < 1100): ${item.slug}`);
    }
  } else {
    if (item.requiresImage) {
      throw new Error(`FORBIDDEN: Informational item ${item.slug} has requiresImage=true`);
    }
    article = buildInformationalArticle(item);
    if (article.wordCount < 850) {
      throw new Error(`Informational word count too low (${article.wordCount} < 850): ${item.slug}`);
    }
    if (article.featuredImage !== null) {
      throw new Error(`FORBIDDEN: Informational item ${item.slug} has non-null featuredImage`);
    }
  }

  const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  fs.writeFileSync(outPath, JSON.stringify(article, null, 2) + "\n", "utf8");
  item.status = "completed";
  return article.wordCount;
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const runAll = args.includes("--all");
  const batchArg = args.find((a) => a.startsWith("--batch-size="));
  const batchSize = batchArg ? Number(batchArg.split("=")[1]) : 25;

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

  if (isPilot) {
    const firstT = plan.find((p) => p.type === "transactional" && p.status === "pending");
    const firstI = plan.find((p) => p.type === "informational" && p.status === "pending");
    const targets = [firstT, firstI].filter(Boolean);
    for (const item of targets) {
      const wc = await processItem(item);
      console.log(`[PILOT OK] ${item.type.toUpperCase()} ${item.slug} -> ${wc} words`);
    }
    savePlan(plan);
    return;
  }

  let batchNum = 0;
  while (true) {
    const pending = plan.filter((p) => p.status !== "completed");
    if (pending.length === 0) {
      console.log("ALL 1,550 ARTICLES COMPLETED!");
      break;
    }
    batchNum++;
    const batch = pending.slice(0, batchSize);
    let minW = Infinity;
    let maxW = 0;
    let transCount = 0;
    let infoCount = 0;

    for (const item of batch) {
      const wc = await processItem(item);
      if (wc < minW) minW = wc;
      if (wc > maxW) maxW = wc;
      if (item.type === "transactional") transCount++;
      else infoCount++;
    }

    savePlan(plan);
    const doneTotal = plan.filter((p) => p.status === "completed").length;
    console.log(
      `[Batch #${batchNum}] Done ${batch.length} (${transCount}T / ${infoCount}I) | Words: ${minW}-${maxW} | Total Progress: ${doneTotal}/${plan.length}`
    );

    if (!runAll) break;
  }
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});

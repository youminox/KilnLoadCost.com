"use client";

import { useMemo, useState } from "react";

interface KilnPreset {
  id: string;
  label: string;
  cuFt: number;
  kw: number;
  volts: number;
  amps: number;
  shelves: number;
}

const KILN_PRESETS: KilnPreset[] = [
  { id: "test-120", label: "Test Kiln (0.6 cu ft · 120V / 15A)", cuFt: 0.6, kw: 1.8, volts: 120, amps: 15, shelves: 2 },
  { id: "small-26", label: "Small Studio (2.6 cu ft · 240V / 24A)", cuFt: 2.6, kw: 5.76, volts: 240, amps: 24, shelves: 3 },
  { id: "med-70", label: "Medium 7.0 cu ft (240V / 48A · 11.5 kW)", cuFt: 7.0, kw: 11.52, volts: 240, amps: 48, shelves: 4 },
  { id: "large-102", label: "Large 10.2 cu ft (240V / 48A · 11.5 kW)", cuFt: 10.2, kw: 11.52, volts: 240, amps: 48, shelves: 5 },
  { id: "oval-16", label: "Production Oval 16.5 cu ft (240V / 75A)", cuFt: 16.5, kw: 18.0, volts: 240, amps: 75, shelves: 6 },
];

interface ConeProfile {
  id: string;
  label: string;
  baseHours: number;
  avgDutyCycle: number;
  elementWearUsd: number;
}

const CONE_PROFILES: ConeProfile[] = [
  { id: "cone-018", label: "Cone 018 Luster / Decal (1326°F)", baseHours: 4.5, avgDutyCycle: 0.42, elementWearUsd: 0.85 },
  { id: "cone-04", label: "Cone 04 Bisque (1945°F · Medium)", baseHours: 8.5, avgDutyCycle: 0.56, elementWearUsd: 1.9 },
  { id: "cone-6", label: "Cone 6 Mid-Fire Glaze (2232°F · Medium)", baseHours: 9.5, avgDutyCycle: 0.65, elementWearUsd: 2.75 },
  { id: "cone-10", label: "Cone 10 High-Fire Porcelain (2345°F)", baseHours: 11.5, avgDutyCycle: 0.72, elementWearUsd: 4.4 },
];

export default function KilnCalculator() {
  const [inputMode, setInputMode] = useState<"estimated" | "measured">("estimated");
  const [currency, setCurrency] = useState<"$" | "€">("$");

  // Measured mode
  const [measuredKwh, setMeasuredKwh] = useState<number>(68);

  // Estimated mode
  const [presetId, setPresetId] = useState<string>("med-70");
  const [kilnKw, setKilnKw] = useState<number>(11.52);
  const [kilnCuFt, setKilnCuFt] = useState<number>(7.0);
  const [shelfCount, setShelfCount] = useState<number>(4);
  const [coneId, setConeId] = useState<string>("cone-6");
  const [preheatHours, setPreheatHours] = useState<number>(1);
  const [soakMinutes, setSoakMinutes] = useState<number>(15);

  // Tariff & Wear
  const [ratePerKwh, setRatePerKwh] = useState<number>(0.18);
  const [offPeakRate, setOffPeakRate] = useState<number>(0.11);
  const [includeWear, setIncludeWear] = useState<boolean>(true);
  const [wearPerFiring, setWearPerFiring] = useState<number>(2.75);

  // Load Allocation
  const [allocMode, setAllocMode] = useState<"uniform" | "weighted">("weighted");
  const [uniformPieces, setUniformPieces] = useState<number>(48);
  const [mugsCount, setMugsCount] = useState<number>(24); // weight 1.0
  const [bowlsCount, setBowlsCount] = useState<number>(12); // weight 1.6
  const [platesCount, setPlatesCount] = useState<number>(8); // weight 2.2
  const [vasesCount, setVasesCount] = useState<number>(4); // weight 3.2
  const [loadFillPercent, setLoadFillPercent] = useState<number>(100);

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const p = KILN_PRESETS.find((k) => k.id === id);
    if (p) {
      setKilnKw(p.kw);
      setKilnCuFt(p.cuFt);
      setShelfCount(p.shelves);
    }
  };

  const handleConeChange = (id: string) => {
    setConeId(id);
    const c = CONE_PROFILES.find((x) => x.id === id);
    if (c) {
      setWearPerFiring(c.elementWearUsd);
    }
  };

  const results = useMemo(() => {
    const cone = CONE_PROFILES.find((c) => c.id === coneId) || CONE_PROFILES[2];

    let totalKwh = measuredKwh;
    if (inputMode === "estimated") {
      // Base ramp kWh + low-duty candling (18% duty) + high-duty peak soak (85% duty)
      const rampKwh = kilnKw * cone.baseHours * cone.avgDutyCycle;
      const preheatKwh = kilnKw * Math.max(0, preheatHours) * 0.18;
      const soakKwh = kilnKw * (Math.max(0, soakMinutes) / 60) * 0.85;
      totalKwh = Math.max(0.5, rampKwh + preheatKwh + soakKwh);
    }

    const electricityCost = totalKwh * ratePerKwh;
    const offPeakElectricityCost = totalKwh * offPeakRate;
    const offPeakSavings = Math.max(0, electricityCost - offPeakElectricityCost);

    const wearCost = includeWear ? Math.max(0, wearPerFiring) : 0;
    const grandTotal = electricityCost + wearCost;

    const costPerShelf = grandTotal / Math.max(1, shelfCount);
    const costPerCuFt = grandTotal / Math.max(0.2, kilnCuFt);

    // Effective pieces adjusted by load fill %
    const fillFactor = Math.max(0.2, Math.min(1, loadFillPercent / 100));

    if (allocMode === "uniform") {
      const effectivePieces = Math.max(1, Math.round(uniformPieces * fillFactor));
      const fullPieces = Math.max(1, uniformPieces);
      return {
        totalKwh,
        electricityCost,
        offPeakElectricityCost,
        offPeakSavings,
        wearCost,
        grandTotal,
        costPerShelf,
        costPerCuFt,
        totalPieces: effectivePieces,
        avgCostPerPiece: grandTotal / effectivePieces,
        fullLoadAvgPiece: grandTotal / fullPieces,
        halfLoadAvgPiece: grandTotal / Math.max(1, Math.round(fullPieces * 0.5)),
        tierBreakdown: [
          { label: "Standard Piece (Uniform Split)", count: effectivePieces, costEach: grandTotal / effectivePieces },
        ],
      };
    }

    // Weighted allocation by shelf footprint & vertical height units
    const m = Math.round(mugsCount * fillFactor);
    const b = Math.round(bowlsCount * fillFactor);
    const pl = Math.round(platesCount * fillFactor);
    const v = Math.round(vasesCount * fillFactor);
    const totalPieces = Math.max(1, m + b + pl + v);

    const totalUnits = Math.max(1, m * 1.0 + b * 1.6 + pl * 2.2 + v * 3.2);
    const unitCost = grandTotal / totalUnits;

    const fullTotalPieces = Math.max(1, mugsCount + bowlsCount + platesCount + vasesCount);

    return {
      totalKwh,
      electricityCost,
      offPeakElectricityCost,
      offPeakSavings,
      wearCost,
      grandTotal,
      costPerShelf,
      costPerCuFt,
      totalPieces,
      avgCostPerPiece: grandTotal / totalPieces,
      fullLoadAvgPiece: grandTotal / fullTotalPieces,
      halfLoadAvgPiece: grandTotal / Math.max(1, Math.round(fullTotalPieces * 0.5)),
      tierBreakdown: [
        { label: "Mugs / Cups (1.0× footprint)", count: m, costEach: unitCost * 1.0 },
        { label: "Bowls (1.6× footprint)", count: b, costEach: unitCost * 1.6 },
        { label: "Dinner Plates (2.2× footprint)", count: pl, costEach: unitCost * 2.2 },
        { label: "Tall Vases / Planters (3.2× footprint)", count: v, costEach: unitCost * 3.2 },
      ].filter((t) => t.count > 0),
    };
  }, [
    inputMode,
    measuredKwh,
    kilnKw,
    kilnCuFt,
    shelfCount,
    coneId,
    preheatHours,
    soakMinutes,
    ratePerKwh,
    offPeakRate,
    includeWear,
    wearPerFiring,
    allocMode,
    uniformPieces,
    mugsCount,
    bowlsCount,
    platesCount,
    vasesCount,
    loadFillPercent,
  ]);

  const fmt = (n: number) => `${currency}${n.toFixed(2)}`;

  return (
    <section
      id="kiln-calculator"
      className="rounded-3xl border border-[#e7e0d8] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e7e0d8] pb-5">
        <div>
          <span className="inline-flex rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#9a3412]">
            Interactive Studio Tool
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#1c1917] sm:text-3xl">
            Kiln Firing &amp; Per-Piece Load Cost Calculator
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#e7e0d8] bg-[#faf8f5] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setInputMode("estimated")}
              className={`rounded-lg px-3 py-1.5 transition ${
                inputMode === "estimated"
                  ? "bg-[#9a3412] text-white"
                  : "text-[#57534e] hover:text-[#1c1917]"
              }`}
            >
              Estimate Firing
            </button>
            <button
              type="button"
              onClick={() => setInputMode("measured")}
              className={`rounded-lg px-3 py-1.5 transition ${
                inputMode === "measured"
                  ? "bg-[#9a3412] text-white"
                  : "text-[#57534e] hover:text-[#1c1917]"
              }`}
            >
              Measured kWh
            </button>
          </div>

          <div className="inline-flex rounded-xl border border-[#e7e0d8] bg-[#faf8f5] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setCurrency("$")}
              className={`rounded-lg px-2.5 py-1.5 ${
                currency === "$" ? "bg-[#1c1917] text-white" : "text-[#57534e]"
              }`}
            >
              USD $
            </button>
            <button
              type="button"
              onClick={() => setCurrency("€")}
              className={`rounded-lg px-2.5 py-1.5 ${
                currency === "€" ? "bg-[#1c1917] text-white" : "text-[#57534e]"
              }`}
            >
              EUR €
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-6 lg:col-span-7">
          {inputMode === "measured" ? (
            <div className="rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] p-5">
              <label className="block text-sm font-bold text-[#1c1917]">
                Measured Kiln Energy Consumption (kWh per firing)
              </label>
              <p className="mt-1 text-xs text-[#57534e]">
                Enter the exact kWh logged by your 240V CT clamp monitor, 120V watt meter, or digital controller.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={500}
                  step={0.5}
                  value={measuredKwh}
                  onChange={(e) => setMeasuredKwh(Math.max(0.5, Number(e.target.value) || 0))}
                  className="w-36 rounded-xl border border-[#d6d3d1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1c1917]"
                />
                <span className="text-sm font-semibold text-[#57534e]">kWh / firing</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] p-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#57534e]">
                  1. Kiln Size &amp; Power Preset
                </label>
                <select
                  value={presetId}
                  onChange={(e) => handlePresetChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#d6d3d1] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1c1917]"
                >
                  {KILN_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Rated Power (kW)</label>
                  <input
                    type="number"
                    min={0.8}
                    max={40}
                    step={0.1}
                    value={kilnKw}
                    onChange={(e) => setKilnKw(Math.max(0.5, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Volume (cu ft)</label>
                  <input
                    type="number"
                    min={0.3}
                    max={30}
                    step={0.1}
                    value={kilnCuFt}
                    onChange={(e) => setKilnCuFt(Math.max(0.3, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Shelf Layers</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    step={1}
                    value={shelfCount}
                    onChange={(e) => setShelfCount(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#57534e]">
                    2. Target Cone Schedule
                  </label>
                  <select
                    value={coneId}
                    onChange={(e) => handleConeChange(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#d6d3d1] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1c1917]"
                  >
                    {CONE_PROFILES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Preheat / Candling (hrs)</label>
                  <input
                    type="number"
                    min={0}
                    max={16}
                    step={0.5}
                    value={preheatHours}
                    onChange={(e) => setPreheatHours(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Peak Soak / Hold (min)</label>
                  <input
                    type="number"
                    min={0}
                    max={120}
                    step={5}
                    value={soakMinutes}
                    onChange={(e) => setSoakMinutes(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Load Density (%)</label>
                  <input
                    type="number"
                    min={25}
                    max={100}
                    step={5}
                    value={loadFillPercent}
                    onChange={(e) => setLoadFillPercent(Math.min(100, Math.max(25, Number(e.target.value) || 100)))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tariff & Element Wear */}
          <div className="grid gap-3 rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] p-5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#57534e]">
                Local Tariff ({currency}/kWh)
              </label>
              <input
                type="number"
                min={0.03}
                max={1.0}
                step={0.01}
                value={ratePerKwh}
                onChange={(e) => setRatePerKwh(Math.max(0.01, Number(e.target.value) || 0.01))}
                className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#57534e]">
                Off-Peak Tariff ({currency}/kWh)
              </label>
              <input
                type="number"
                min={0.02}
                max={1.0}
                step={0.01}
                value={offPeakRate}
                onChange={(e) => setOffPeakRate(Math.max(0.01, Number(e.target.value) || 0.01))}
                className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#57534e]">
                <input
                  type="checkbox"
                  checked={includeWear}
                  onChange={(e) => setIncludeWear(e.target.checked)}
                  className="accent-[#9a3412]"
                />
                <span>Element Wear ({currency}/run)</span>
              </label>
              <input
                type="number"
                min={0}
                max={20}
                step={0.25}
                disabled={!includeWear}
                value={wearPerFiring}
                onChange={(e) => setWearPerFiring(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917] disabled:opacity-50"
              />
            </div>
          </div>

          {/* Load Split */}
          <div className="rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#57534e]">
                3. Piece Allocation Across the Load
              </span>
              <div className="inline-flex rounded-lg border border-[#e7e0d8] bg-white p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAllocMode("weighted")}
                  className={`rounded-md px-2.5 py-1 ${
                    allocMode === "weighted" ? "bg-[#0f766e] text-white" : "text-[#57534e]"
                  }`}
                >
                  By Piece Type
                </button>
                <button
                  type="button"
                  onClick={() => setAllocMode("uniform")}
                  className={`rounded-md px-2.5 py-1 ${
                    allocMode === "uniform" ? "bg-[#0f766e] text-white" : "text-[#57534e]"
                  }`}
                >
                  Equal Split
                </button>
              </div>
            </div>

            {allocMode === "uniform" ? (
              <div className="mt-3">
                <label className="block text-xs font-semibold text-[#57534e]">
                  Total Pieces in Full Load
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={uniformPieces}
                  onChange={(e) => setUniformPieces(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 w-36 rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                />
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Mugs (1×)</label>
                  <input
                    type="number"
                    min={0}
                    max={250}
                    value={mugsCount}
                    onChange={(e) => setMugsCount(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Bowls (1.6×)</label>
                  <input
                    type="number"
                    min={0}
                    max={150}
                    value={bowlsCount}
                    onChange={(e) => setBowlsCount(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Plates (2.2×)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={platesCount}
                    onChange={(e) => setPlatesCount(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#57534e]">Vases (3.2×)</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={vasesCount}
                    onChange={(e) => setVasesCount(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-xl border border-[#d6d3d1] bg-white px-3 py-2 text-sm font-bold text-[#1c1917]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#9a3412]/20 bg-gradient-to-br from-[#1c1917] via-[#292524] to-[#431407] p-6 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
              Firing Cost Summary ({results.totalKwh.toFixed(1)} kWh)
            </p>
            <div className="mt-3 flex items-baseline justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-xs text-stone-300">Total Cost per Firing</p>
                <p className="font-display text-4xl font-bold text-white">
                  {fmt(results.grandTotal)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-stone-300">Avg. Cost / Piece</p>
                <p className="font-display text-2xl font-bold text-orange-300">
                  {fmt(results.avgCostPerPiece)}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-stone-300">Electricity Only</p>
                <p className="mt-0.5 text-base font-bold text-white">{fmt(results.electricityCost)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-stone-300">Element Wear Reserve</p>
                <p className="mt-0.5 text-base font-bold text-white">{fmt(results.wearCost)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-stone-300">Cost per Shelf ({shelfCount})</p>
                <p className="mt-0.5 text-base font-bold text-white">{fmt(results.costPerShelf)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-stone-300">Cost per Cubic Foot</p>
                <p className="mt-0.5 text-base font-bold text-white">{fmt(results.costPerCuFt)}</p>
              </div>
            </div>

            {/* Weighted Per-Piece Breakdown */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                Allocated Cost by Piece Type ({results.totalPieces} pcs)
              </p>
              <div className="mt-2 space-y-2 text-xs">
                {results.tierBreakdown.map((tier) => (
                  <div
                    key={tier.label}
                    className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
                  >
                    <span className="text-stone-200">
                      {tier.label} × {tier.count}
                    </span>
                    <span className="font-bold text-white">{fmt(tier.costEach)} / pc</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-t border-white/15 pt-4 text-xs">
            <div className="flex items-center justify-between text-emerald-300">
              <span>Off-Peak Night Firing Savings:</span>
              <span className="font-bold">Save {fmt(results.offPeakSavings)} / run</span>
            </div>
            <div className="flex items-center justify-between text-amber-200">
              <span>Half-Load Penalty vs. Full Load:</span>
              <span className="font-bold">
                {fmt(results.halfLoadAvgPiece)} vs. {fmt(results.fullLoadAvgPiece)} / pc
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

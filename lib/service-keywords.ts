export type ServiceKeywordPage = {
  slug: string;
  keyword: string;
  title: string;
  intro: string;
  summary: string;
  points: string[];
  brands: string[];
};

export const SERVICE_KEYWORD_PAGES: ServiceKeywordPage[] = [
  {
    slug: "marine-engine-spare-parts",
    keyword: "marine engine spare parts",
    title: "Marine Engine Spare Parts",
    intro:
      "Delta Impex supplies tested new, reconditioned, and reusable marine engine spare parts for main propulsion and auxiliary diesel engines from Bhavnagar & Alang, India.",
    summary:
      "We support shipowners, fleet operators, and marine engineers worldwide with fast sourcing of cylinder liners, cylinder heads, pistons, crankshafts, connecting rods, bearings, and fuel injection assemblies.",
    points: [
      "Two-stroke & four-stroke main propulsion and auxiliary engine spares",
      "Crankshafts, cylinder heads, liners, pistons, camshafts & bearings",
      "New OEM surplus, reconditioned, and inspected second-hand stock",
      "NDT verification, dimensional inspection & dispatch to 150+ ports",
    ],
    brands: ["MAN B&W", "Wärtsilä", "Sulzer", "Caterpillar", "MaK", "Mitsubishi", "Yanmar", "Daihatsu"],
  },
  {
    slug: "marine-generator-sets-power-systems",
    keyword: "marine diesel generator sets",
    title: "Marine & Industrial Generator Sets",
    intro:
      "Delta Impex exports marine generator sets, emergency gensets, and heavy-duty industrial diesel power systems built for continuous maritime and land-based operation.",
    summary:
      "From auxiliary shipboard gensets to industrial power plant installations, every unit is inspected, load-tested, and prepared for reliable performance across harsh operating environments.",
    points: [
      "Marine auxiliary generator sets and emergency generator units",
      "Industrial diesel generator sets and high-output alternators",
      "Complete engine-alternator packages and control panel spares",
      "Comprehensive mechanical inspection and global container shipping",
    ],
    brands: ["Caterpillar", "Cummins", "Kohler", "Perkins", "Yanmar", "Daihatsu", "Deutz", "Volvo Penta"],
  },
  {
    slug: "ship-engine-overhaul-parts",
    keyword: "ship engine overhaul parts",
    title: "Engine Overhaul, Rebuilding & NDT Inspection",
    intro:
      "Delta Impex provides ship engine overhaul kits, precision rebuilding components, and workshop-inspected machinery assemblies for planned dry-dockings and urgent breakdowns.",
    summary:
      "Strategically positioned near the Alang Ship Recycling Yard, our technical team oversees systematic dismantling, cleaning, non-destructive testing (NDT), valve seat grinding, and bench verification.",
    points: [
      "Complete overhaul kits, piston rings, gaskets, valves & bearings",
      "Magnetic particle & ultrasonic NDT crack detection on crankshafts and heads",
      "Fuel injection pump and governor calibration support",
      "Rapid emergency air-freight dispatch to minimize vessel downtime",
    ],
    brands: ["MAN B&W", "Sulzer", "Wärtsilä", "MaK", "Mitsubishi", "Hanshin", "MTU"],
  },
  {
    slug: "industrial-machinery-spares",
    keyword: "marine turbochargers purifiers pumps",
    title: "Turbochargers, Purifiers & Industrial Machinery",
    intro:
      "Delta Impex supplies marine turbochargers, fuel & lube oil purifiers, 30-bar air compressors, heat exchangers, and industrial pumping systems worldwide.",
    summary:
      "We keep ship engine rooms and industrial plants operating smoothly with verified rotating machinery, separation equipment, and auxiliary spare assemblies ready in stock.",
    points: [
      "Complete turbochargers, rotors, nozzle rings & cartridge assemblies",
      "HFO, diesel oil & lube oil centrifugal purifiers and spares",
      "30-bar starting air compressors, fresh water generators & plate coolers",
      "Heavy industrial pumps, valves, and electrical engine-room spares",
    ],
    brands: ["ABB", "Napier", "Mitsubishi MET", "Alfa Laval", "Westfalia", "Sperre", "Tanabe"],
  },
];

export function getServiceKeywordPage(slug: string) {
  return SERVICE_KEYWORD_PAGES.find((item) => item.slug === slug);
}

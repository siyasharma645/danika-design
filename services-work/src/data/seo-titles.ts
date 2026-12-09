/**
 * Page-level <title> text for the service pages served by src/app/[slug]/page.tsx.
 *
 * The root layout appends " | Danika Plumbing & Electric" through `title.template`, so these values must NOT contain
 * the brand name. That suffix is 29 characters, so each value is kept to 30 characters or fewer, which keeps the
 * final rendered title under 60 characters.
 */
export const SERVICE_SEO_TITLES: Record<string, string> = {
  // Plumbing
  'emergency-plumbing': 'Emergency Plumber in Everett',
  'drain-cleaning': 'Drain Cleaning in Everett, WA',
  'water-heater-service': 'Water Heater Repair in Everett',
  'sewer-repair': 'Sewer Repair in Everett, WA',
  'leak-detection': 'Leak Detection in Everett, WA',
  'pipe-repair': 'Pipe Repair in Everett, WA',
  'repiping': 'Whole-Home Repiping, Everett',
  'water-line-repair': 'Water Line Repair in Everett',
  'gas-line-plumbing': 'Gas Line Services in Everett',
  'toilet-repair': 'Toilet Repair in Everett, WA',
  'faucet-repair': 'Faucet Repair in Everett, WA',
  'garbage-disposal': 'Garbage Disposal Repair',
  'sump-pump': 'Sump Pump Repair in Everett',
  'hydro-jetting': 'Hydro Jetting in Everett, WA',
  'french-drains': 'French Drain Installation',
  'plumbing-remodeling': 'Plumbing Remodeling in Everett',
  'commercial-plumbing': 'Commercial Plumbing in Everett',
  'frozen-pipe-repair': 'Frozen Pipe Repair in Everett',
  // Electrical
  'emergency-electrician': 'Emergency Electrician Everett',
  'electrical-repair': 'Electrical Repair in Everett',
  'electrical-panel-upgrades': 'Electrical Panel Upgrades',
  'ev-charger-installation': 'EV Charger Installation',
  'generator-installation': 'Generator Installation Everett',
  'lighting-installation': 'Lighting Installation Everett',
  'whole-home-rewiring': 'Whole-Home Rewiring in Everett',
  'electrical-safety-inspections': 'Electrical Safety Inspections',
};

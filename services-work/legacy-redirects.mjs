/**
 * Legacy (WordPress) URL -> redesigned-site URL map, used by next.config.mjs.
 *
 * Rules
 *  - Every `from` is the old path exactly as Google indexed it (leading + trailing slash). A no-slash twin of
 *    each source is generated below, so `/about-us` and `/about-us/` both resolve with ONE 301.
 *  - Every `to` is the FINAL canonical URL on the new site. Canonical format: NO trailing slash (`/about`,
 *    `/service-areas#arlington`; only the homepage is `/`), so a request is answered with a single 301 hop
 *    and never lands on a second redirect.
 *  - Never list a path that is still a live route on the new site (e.g. /plumbing-services, /blog,
 *    /plumbing-remodeling): a redirect would shadow a working page. `npm run verify:redirects` enforces this.
 *  - Query strings are carried over automatically by Next.js.
 *  - Add new rows here only; do not hand-write redirects in next.config.mjs.
 */

/** Core pages whose slugs changed. */
const pages = [
  ['/about-us/', '/about'],
  ['/contact-us/', '/contact'],
  ['/service-area/', '/service-areas'],
  ['/privacy-policy/', '/privacy'],
  ['/terms-conditions/', '/terms'],
  ['/electrician-everett-wa/', '/electrical-services'],
];

/** Plumbing service pages. */
const plumbing = [
  ['/24-hour-emergency-plumber-everett-wa/', '/emergency-plumbing'],
  ['/drain-cleaning-everett-wa/', '/drain-cleaning'],
  ['/water-heaters-everett-wa/', '/water-heater-service'],
  ['/tankless-water-heaters-everett-wa/', '/water-heater-service'], // new site has one water-heater page covering tank + tankless
  ['/sewer-repair-everett-wa/', '/sewer-repair'],
  ['/water-leak-detection-everett-wa/', '/leak-detection'],
  ['/pipe-repair-everett/', '/pipe-repair'],
  ['/repiping-everett-wa/', '/repiping'],
  ['/water-line-replacement-everett-wa/', '/water-line-repair'],
  ['/gas-line-installation-everett/', '/gas-line-plumbing'],
  ['/toilet-installation-repair-everett-wa/', '/toilet-repair'],
  ['/faucet-installation-repair-everett-wa/', '/faucet-repair'],
  ['/garbage-disposal-repair-everett-wa/', '/garbage-disposal'],
  ['/sump-pump-repair-installation-everett/', '/sump-pump'],
  ['/hydro-jet-service-everett/', '/hydro-jetting'],
  ['/french-drain-installation-everett/', '/french-drains'],
  ['/commercial-plumbing-everett/', '/commercial-plumbing'],
  ['/frozen-pipes-everett-repair/', '/frozen-pipe-repair'],
  // No dedicated page on the new site; closest genuinely related pages (see report, "medium confidence"):
  ['/kitchen-plumbing-services/', '/plumbing-remodeling'],
  ['/shower-repair-installation-everett-wa/', '/faucet-repair'],
  // Legacy pages with no dedicated page on the new site; each goes straight to the closest live service page:
  ['/tankless-water-heaters-everett-wa/takagi-installation/', '/water-heater-service'],
  ['/bidet-installation-everett-wa/', '/toilet-repair'], // toilet installation page covers fixture installs
  ['/kitchen-remodel-plumbing-everett/', '/plumbing-remodeling'],
  ['/winter-plumbing-tips/', '/frozen-pipe-repair'],
  ['/toilet-water-supply-line-leak/', '/toilet-repair'],
  ['/urgent-common-plumbing-issues/', '/emergency-plumbing'],
  ['/how-long-to-replace-water-heater/', '/water-heater-service'],
  ['/sign-you-need-new-water-heater/', '/water-heater-service'],
];

/** Electrical service pages. */
const electrical = [
  ['/electrical-panel-upgrade-services/', '/electrical-panel-upgrades'],
  ['/ev-charger-installation-services/', '/ev-charger-installation'],
  ['/electrical-repair-services/', '/electrical-repair'],
  ['/emergency-electrician-services/', '/emergency-electrician'],
  ['/generator-installation-services/', '/generator-installation'],
  ['/electrical-rewiring-services/', '/whole-home-rewiring'],
  ['/electrical-safety-inspection-services/', '/electrical-safety-inspections'],
  ['/lighting-installation-everett-wa/', '/lighting-installation'],
];

/**
 * City pages. The new site has one Service Areas page with an anchor per city.
 * (The old Everett "city page" was the homepage, which is unchanged.)
 */
const cities = [
  ['/plumbers-arlington-wa/', 'arlington'],
  ['/plumber-marysville-wa/', 'marysville'],
  ['/plumber-lake-stevens-wa/', 'lake-stevens'],
  ['/plumber-mukilteo-wa/', 'mukilteo'],
  ['/snohomish-plumbing/', 'snohomish'],
  ['/plumber-monroe-wa/', 'monroe'],
  ['/plumber-mill-creek-wa/', 'mill-creek'],
  ['/plumber-lynnwood-wa/', 'lynnwood'],
  ['/plumber-edmonds-wa/', 'edmonds'],
  ['/plumber-mountlake-terrace-wa/', 'mountlake-terrace'],
  ['/plumber-brier-wa/', 'brier'],
  ['/bothell-plumbing/', 'bothell'],
  ['/kenmore-plumbing/', 'kenmore'],
  ['/plumber-shoreline-wa/', 'shoreline'],
  ['/plumber-lake-city-wa/', 'lake-city'],
  ['/plumber-seattle-wa/', 'seattle'],
  ['/plumber-west-seattle/', 'west-seattle'],
  ['/plumber-woodinville-wa/', 'woodinville'],
  ['/plumber-duvall-wa/', 'duvall'],
  ['/plumber-kirkland-wa/', 'kirkland'],
  ['/plumber-redmond-wa/', 'redmond'],
  ['/plumber-bellevue-wa/', 'bellevue'],
  ['/plumber-issaquah-wa/', 'issaquah'],
  ['/plumber-maple-valley-wa/', 'maple-valley'],
].map(([from, city]) => [from, `/service-areas#${city}`]);

/**
 * Project write-ups. The new site shows projects as cards on /projects/ (anchor = slug).
 * The Lake Forest Park project has no card on the new site, so it goes to the listing.
 */
const projects = [
  ['/projects/ice-maker-line-abs-drain-leak-repair-everett-wa/', '/projects#ice-maker-line-abs-drain-leak-repair-everett-wa'],
  ['/projects/closet-electric-water-heater-replacement-everett-wa/', '/projects#closet-electric-water-heater-replacement-everett-wa'],
  ['/projects/valve-replacement-bothell-wa/', '/projects#valve-replacement-bothell-wa'],
  ['/projects/water-heater-upgrade-marysville-wa/', '/projects#water-heater-upgrade-marysville-wa'],
  ['/projects/tub-spout-diverter-replacement-lake-forest-park-wa/', '/projects'],
];

/**
 * Blog articles. The new site has no per-article routes (articles are cards on /blog/), so every old
 * article URL goes to the blog hub, the only equivalent content type.
 */
const blogSlugs = [
  'will-frozen-pipes-thaw-on-their-own-everett',
  'why-is-my-shower-draining-slowly-everett',
  'how-often-should-you-flush-a-water-heater-everett',
  'why-does-my-sump-pump-keep-running-everett',
  'why-does-my-toilet-keep-running-after-i-flush-everett',
  'why-is-my-dishwasher-backing-up-into-the-sink-everett',
  'where-is-the-main-water-shut-off-valve-everett',
  'is-brown-water-safe-everett',
  'why-does-my-washing-machine-drain-overflow-everett',
  'why-does-my-hot-water-smell-like-rotten-eggs-everett',
  'why-is-my-faucet-dripping-everett',
  'how-can-you-tell-if-you-have-a-gas-leak-everett',
  'why-do-my-pipes-make-a-banging-noise-everett',
  'why-is-my-toilet-leaking-at-the-base-everett',
  'how-often-should-you-get-your-drains-cleaned-everett',
  'is-water-in-crawl-space-normal-everett',
  'why-is-my-water-heater-not-heating-everett',
  'why-is-my-water-pressure-suddenly-low-everett',
  'why-does-my-toilet-keep-clogging-everett',
  'how-to-tell-if-water-is-leaking-behind-a-wall-everett',
  'why-is-my-water-heater-leaking-mukilteo',
  'why-is-my-toilet-gurgling-everett',
  'why-is-my-water-heater-making-noise-lynnwood',
  'garbage-disposal-not-working-everett',
  'how-long-does-a-sump-pump-last-marysville',
  'water-heater-repair-cost-everett',
  'unclog-toilet-without-plunger',
  'types-of-plumbing-systems',
  'signs-of-underground-water-leak',
  'repair-vs-replace-water-heater-everett',
  'sewer-smell-in-house',
  'reasons-tankless-water-heater-goes-cold',
  'main-water-line-to-house-leaking',
  'low-water-pressure-kitchen-sink',
  'keep-water-in-bathtub-without-stopper',
  'how-to-drain-plumbing-system',
  'drain-cleaning-cost-everett',
  'how-to-design-french-drain-system',
  'house-repiping-guide',
  'gas-vs-electric-water-heaters',
  'can-you-use-drain-cleaners-in-a-toilet',
  'best-temperature-tankless-water-heater',
  'why-is-my-water-bill-so-high',
  'seattle-plumbing-code-2025',
  'hydro-jetting-vs-snaking',
  'detect-root-intrusion-sewer-line', // linked from the old homepage; not in the first page of the old blog listing
];
const blog = blogSlugs.map((slug) => [`/${slug}/`, '/blog']);

export const legacyRedirectMap = [...pages, ...plumbing, ...electrical, ...cities, ...projects, ...blog];

/**
 * Shape consumed by Next.js `redirects()`. `statusCode: 301` is used (not `permanent: true`, which emits 308).
 * Each legacy URL is listed with its trailing slash (as indexed) and without it. next.config.mjs sets
 * `skipTrailingSlashRedirect`, so Next's built-in slash 308 does not run first and no chain forms.
 */
export const legacyRedirects = legacyRedirectMap.flatMap(([source, destination]) => [
  { source, destination, statusCode: 301 },
  { source: source.replace(/\/$/, ''), destination, statusCode: 301 },
]);

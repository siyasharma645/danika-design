import type { BlogImage } from './blog-posts';
import type { ServiceIconName } from '@/components/icons/ServiceIcon';

/**
 * Blog card images: every card box is 3:2 and every image is cropped to 3:2 (never stretched) with object-cover.
 * - Self-hosted images were produced by `npm run images:blog` (3:2, WebP, 1200x800 at most, never upscaled), so
 *   `width`/`height` are their real pixel size.
 * - Danika project photos still load from danikaplumbing.com (see images.json); next/image serves them as WebP/AVIF and the
 *   box crops them to 3:2 around `position`.
 * `alt` describes what the picture actually shows, not the article it sits on.
 */
export type BlogImageSpec = { src?: string; icon?: ServiceIconName; width?: number; height?: number; position: string; alt: string; illustrative: boolean };

const local = (key: string, width: number, height: number, alt: string, position = '50% 50%'): BlogImageSpec =>
  ({ src: `/images/blog/${key}.webp`, width, height, position, alt: alt.charAt(0).toUpperCase() + alt.slice(1), illustrative: false });
/** Branded service-icon tile for articles whose photo was retired (AI-generated shots with a visible Gemini sparkle or a fake Danika-uniformed technician). */
const iconTile = (icon: ServiceIconName, alt: string): BlogImageSpec => ({ icon, position: '50% 50%', alt, illustrative: false });
export const blogImageSpecs: Partial<Record<BlogImage, BlogImageSpec>> = {
  drainCableCleaning: local('sink-drain-cleaning-cable', 1600, 1067, 'a flexible drain-cleaning cable inserted into a kitchen sink drain'),
  wallMoistureDetection: local('wallMoistureDetection', 1200, 800, 'a Danika plumber checking a wall for moisture with a digital meter'),
  waterHeaterMaintenance: local('water-heater-noise-utility-room', 1600, 1067, 'a gray tank water heater on a concrete pad with copper pipework and shut-off valves in a clean utility room'),
  pexPipeConnection: local('pex-repiping-wall-cutout', 1600, 1067, 'an opened wall showing old galvanized and cast-iron pipes beside new red and blue PEX lines, with repiping tools on a drop cloth'),
  drainCleaningTechnician: local('drain-cleaning-technician', 1200, 800, 'a Danika plumber using a powered drain-cleaning machine beneath a kitchen sink'),
  waterHeaterTechnician: local('water-heater-repair-cost-room', 1600, 1067, 'a gray tank water heater with copper supply lines in a basement utility room with shelving'),
  leakDetectionTechnician: local('leak-detection-moisture-meter', 1200, 800, 'a Danika plumber checking a wall for hidden moisture with a digital moisture meter'),
  underSinkPipeRepair: local('under-sink-pipe-repair', 1200, 800, 'a Danika plumber connecting PEX water lines beneath a kitchen sink'),
  evChargerTechnician: local('ev-charger-installation', 1200, 800, 'a Danika electrician installing a home electric vehicle charging unit in a garage'),
  electricalPanelInspection: local('electrical-panel-inspection', 1200, 800, 'a Danika electrician inspecting a residential electrical breaker panel'),
  electricalOutletTestingNew: local('electrical-outlet-testing-new', 1200, 800, 'a Danika electrician testing a residential wall outlet with a digital multimeter'),
  electricalPanelService: local('electrical-panel-service', 1200, 800, 'a Danika electrician servicing a residential breaker panel'),
  drainCleaningHose: local('drain-cleaning-hose', 1200, 800, 'a kitchen sink drain being cleared with a flexible drain-cleaning hose'),
  sumpPumpBasin: local('sump-pump-discharge', 1600, 1067, 'a sump pump actively discharging water from a basement sump basin'),
  floorDrain: local('floor-drain-buildup', 1600, 1067, 'a residential floor drain with standing water and visible buildup'),
  frozenPipeRepair: local('frozen-pipe-frost', 1600, 1067, 'a frost-covered copper water pipe in an insulated residential crawl space'),
  crawlspaceFlooding: local('crawlspace-flooding', 1600, 845, 'standing water in a residential crawl space'),
  waterHeaterConnection: local('water-heater-connection', 1600, 830, 'moisture around a water heater pipe connection'),
  faucetDrip: local('faucet-dripping', 1600, 1067, 'a single water droplet falling from a stainless-steel kitchen faucet'),
  waterHeaterFlushing: local('water-heater-flushing-hose', 1600, 1067, 'a tank water heater being drained through a connected hose during maintenance'),
  cloggedSinkDrain: local('clogged-sink-drain-bowl', 1245, 830, 'a white sink basin with a debris-ringed drain'),
  mainWaterValveMeter: local('main-water-shutoff-valve', 960, 640, 'a red-handled brass shut-off valve on a water line beside copper pipe run along a basement wall'),
  crawlspacePipeLeak: local('main-water-line-crawlspace-leak', 1245, 830, 'a copper water line dripping at a coupling in an unfinished crawl space'),
  laundryDrainOverflow: local('laundry-drain-overflow-new', 1600, 1067, 'water overflowing from a standpipe beside a residential washing machine'),
  cameraInspection: local('cameraInspection', 1200, 800, 'a plumber inspecting a bathtub drain with a handheld camera monitor'),
  drainJetting: local('drain-jetting-snaking', 1600, 1067, 'a basement cast-iron drain stack with a drain-snaking machine on one side and a hydro-jetting unit on the other, tools laid out on a drop cloth'),
  drainSnake: local('drainSnake', 1200, 800, 'a plumber running a drain-machine cable into the pipe under a bathroom sink'),
  faucetRepair: local('faucetRepair', 1200, 800, 'a plumber kneeling at an open kitchen sink cabinet repairing the water connections, tools laid out on a towel'),
  pipeRepair: local('pipeRepair', 1200, 800, 'a plumber tightening the P-trap under a sink with a screwdriver'),
  toiletRepair: local('toilet-tank-flush-mechanism', 1600, 1067, 'the flush valve and fill mechanism inside a residential toilet tank'),
  underSinkRepair: local('underSinkRepair', 1200, 800, 'a plumber working on the drain pipes and garbage disposal under a kitchen sink'),
  waterHeaterTech: local('waterHeaterTech', 1200, 800, 'a plumber in a headlamp crouching beside a tank water heater and working at its drain valve'),
  // Portrait source, only 736px wide: exported at its native 736x491, not upscaled.
  plumberUnderSink: local('plumberUnderSink', 736, 491, 'a plumber crouched beside a wall-hung bathroom sink repairing the drain trap, with a toolbox open on the floor'),
  showerDrainStandingWater: local('shower-drain-standing-water', 1600, 1067, 'standing water pooled around a tiled shower floor drain'),
  dishwasherSinkBackup: local('dishwasher-sink-backup', 1100, 733, 'a stainless kitchen sink holding murky standing water around a black drain hose'),
  brownTapWater: local('brown-tap-water', 1600, 1067, 'brown discoloured water running from a kitchen faucet into a white sink'),
  sumpPumpLifespan: local('sump-pump-basin-new', 1600, 1067, 'a sump pump sitting in a residential basement sump pit'),
  waterHeaterLeakFloor: local('water-heater-leak-floor', 1600, 1067, 'a residential tank water heater with connected copper piping and water pooled on the utility-room floor'),
  wallWaterDamage: local('wall-water-damage', 1600, 1067, 'a pale interior wall showing a damp, bubbled patch and water staining above the baseboard'),
  faucetDrippingCloseup: local('faucet-dripping-closeup', 1600, 1067, 'a thin stream of water dripping from a bathroom faucet into a sink'),
  waterHeaterUtilityCloset: local('water-heater-utility-closet', 1600, 1067, 'a residential tank water heater installed in a small utility closet'),
  underSinkTrapRepair: local('under-sink-trap-repair', 1600, 1067, 'a plumber wearing blue gloves using pliers to loosen a white sink P-trap connection'),
  crawlspaceStandingWater: local('crawlspace-standing-water', 1600, 1067, 'standing water across the dirt floor of a low residential crawl space'),
  toiletBaseLeak: local('toilet-base-leak', 1600, 1067, 'water spread across tiled flooring around the base of a white toilet'),
  residentialPipeNetwork: local('residential-plumbing-pipe-network', 1600, 1067, 'an organized network of copper, steel and plastic plumbing pipes mounted along a utility-room wall'),
  outdoorGasMeter: local('outdoor-gas-meter-piping', 1600, 1067, 'an outdoor residential gas meter connected to dark metal gas piping beside a house'),
  garbageDisposalUnderSink: local('garbage-disposal-under-sink', 1600, 1067, 'a stainless-steel garbage disposal and white drain plumbing beneath a kitchen sink'),
  rottenEggHotWater: local('rotten-egg-hot-water-heater', 1600, 1067, 'a gas tank water heater with copper supply lines and a steaming glass of water on a laundry-room counter', '50% 50%'),
  bangingPipes: local('banging-pipes-loose-straps', 1600, 1067, 'exposed copper and galvanized water pipes on a basement wall, held by metal pipe straps and brackets', '58% 50%'),
  lowWaterPressure: local('low-water-pressure-gauge-sink', 1600, 1067, 'a kitchen faucet running a thin stream of water, with a pressure gauge and brass valve on the supply lines under the sink', '50% 50%'),
  undergroundLeakLawn: local('underground-leak-wet-lawn', 1600, 1067, 'a soggy, muddy patch with standing water on a front lawn in front of a home, a typical sign of a buried water line leak', '50% 70%'),
  unclogToiletHousehold: local('unclog-toilet-household-items', 1600, 1067, 'a toilet with a dirty bowl beside a plunger, a bucket of water, dish soap and baking soda on a tiled bathroom floor', '40% 50%'),
  toiletGurgling: local('toilet-gurgling-bowl', 1600, 1067, 'a clean white toilet with the seat raised and water standing in the bowl'),
  tanklessWaterHeaterCold: local('tankless-water-heater-cold', 1600, 1067, 'a wall-mounted tankless water heater with its digital display, copper water lines and black gas line, a clamp meter and voltage tester hanging from the pipes, in a laundry room'),
  kitchenSinkLowPressure: local('kitchen-sink-low-pressure', 1600, 1067, 'a thin, weak stream of water running from a brushed-nickel pull-down kitchen faucet into a stainless-steel sink'),
  bathtubDiyStopper: local('bathtub-diy-drain-stopper', 1600, 1067, 'a bathtub filled with water, with an upturned glass jar of smooth stones sitting over the drain as an improvised stopper'),
  drainingPlumbingSystem: local('draining-plumbing-system-hose-bib', 1600, 1067, 'copper water supply lines with brass shut-off valves and a drain valve, with a hose running water to a floor drain, and a coil of PEX tubing and wrenches nearby'),
  frenchDrainTrench: local('french-drain-trench-pipe', 1600, 1067, 'an open trench in a lawn with gravel and black perforated drain pipe laid inside, shrubs and ferns alongside and a coil of spare pipe in the background'),
  gasVsElectricHeater: local('gas-vs-electric-water-heater', 1600, 1067, 'a wall-mounted water heater with a black gas supply line and copper water lines beside its electrical power cord'),
  toiletBowlDrainCleaner: local('toilet-bowl-drain-cleaner', 1600, 1067, 'a close view of a white toilet bowl with the lid raised and water bubbling in the bowl'),
  tanklessTemperatureControl: local('tankless-temperature-control', 1600, 1067, 'the digital control panel and temperature display on a wall-mounted tankless water heater'),
  runningTapWaterUse: local('running-tap-water-use', 1600, 1067, 'water running steadily from a brushed-nickel kitchen faucet into a sink'),
  plumbingPipeInstallation: local('plumbing-pipe-installation-valves', 1600, 1067, 'neatly installed copper water lines with brass shut-off valves and red handles on a wall'),
  // Real Danika photos (remote): position is the crop anchor inside the 3:2 box. Alt text is in images.json.
  project1: { position: '50% 50%', alt: '', illustrative: false },
  project2: { position: '50% 50%', alt: '', illustrative: false },
  project3: { position: '50% 50%', alt: '', illustrative: false },
  project4: { position: '50% 50%', alt: '', illustrative: false },
  waterHeater: local('water-heater-repair-or-replace', 1600, 1067, 'a gray tank water heater with copper supply lines, shut-off valves and a floor drain in a clean utility room'),
  drain: local('toilet-clog-bowl-water', 960, 640, 'a white toilet with the seat raised and water standing high in the bowl'),
  waterLines: { position: '50% 50%', alt: '', illustrative: false },
};

# Blog images

Each article with an assigned image has a topic-matched photo; no photo is shared between articles. Where no suitable photo exists yet, the card shows a plain branded tile instead of an unrelated picture.

Danika project photos (`project1`-`project4`, `waterHeater`, `drain`, `waterLines`) are real Danika work. No image is labelled as illustrative, a sample or not a project; cards show the photo only.

## Image specification
- Every blog card image box is **3:2**; target file size **1200 × 800 px, WebP** (about 40-80 KB).
- Self-hosted images are built by `npm run images:blog` (`scripts/optimize-blog-images.mjs`): crop around a focal point, never stretch, never upscale. Output goes to `public/images/blog/`.
- To add a photo for a missing article: save it in `public/images/`, add it to `SOURCES` in the script (with a focal point) and to `src/data/blog-images.ts` (alt text describing what the picture shows), run the script, then set `image` on the post in `blog-posts.ts`. Use a source at least 1200 px wide.
- `plumberUnderSink` is only 736 px wide, so it is exported at its native 736 × 491 and is the one softer image. Replace it with a 1200 px-wide original when you can.
- The seven Danika project photos load from danikaplumbing.com; they are cropped to 3:2 by the card and served as WebP/AVIF by Next.js. Run `npm run images:fetch` if you want them self-hosted (then add them to `SOURCES`).

## Assigned (24)

| Article | Image key |
|---|---|
| Why Is My Shower Draining Slowly When Nothing Seems Clogged? | `cameraInspection` |
| How Often Should You Flush a Water Heater? | `waterHeaterTech` |
| Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | `toiletRepair` |
| What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | `pipeRepair` |
| Where Is the Main Water Shut-Off Valve in an Everett Home? | `project3` |
| Why Is My Faucet Dripping? What That Sound Means in an Everett Home | `faucetRepair` |
| How Often Should Silver Firs Homes Clean Their Drains? | `drainCableCleaning` |
| Is Water Leaking Behind a Wall in Your Mill Creek Home? | `wallMoistureDetection` |
| Water Heater Repair Cost: The Mill Creek Version | `waterHeaterTechnician` |
| Is Water in Your Crawl Space Normal in Everett? | `project1` |
| Why Is My Water Heater Not Heating in Silver Lake, Everett? | `project2` |
| Why Does My Toilet Keep Clogging? An Everett Plumber’s Guide | `drain` |
| Water Heater Leaking: the Harbour Pointe and Old Town Mukilteo Version | `project4` |
| Garbage Disposal Not Working in Pinehurst-Beverly Park? | `underSinkRepair` |
| Repair or Replace a Water Heater: the Cascade View Version | `waterHeater` |
| Sewer Smell in House: Common Causes and Quick Solutions | `plumberUnderSink` |
| Guide to Repiping a House in Everett (And When You Actually Need It) | `pexPipeConnection` |
| Hydro Jetting or Snaking: What a Silver Firs Drain Needs | `drainJetting` |
| Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | `laundryDrainOverflow` |
| What to Do If Your Main Water Line is Leaking in Everett (Step-by-Step) | `crawlspacePipeLeak` |
| Will Frozen Pipes Thaw on Their Own, or Should You Step In? | `frozenPipeRepair` |
| What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | `sumpPumpBasin` |
| Drain Cleaning Cost: The Silver Lake, Everett Version | `floorDrain` |
| Water Heater Making Noise: The Martha Lake Version | `waterHeaterMaintenance` |

## Missing images

None. Every article has an image assigned.

## Additional service photography

Eleven new Danika-branded service images are stored in `public/images/additional/`. They cover drain cleaning, crawl-space pipe inspection, PEX-to-copper connections, wall moisture detection, active pipe-leak repair, water-heater service and maintenance, and electrical-panel testing. The matching service detail pages use the best-fit images in their existing hero image slot and supporting photo section. Four images are also assigned to closely related blog articles using the existing 3:2 card crop behavior; the remaining photos are not forced into unrelated article slots.

## Additional generated blog images — November 30, 2026

The following newly supplied illustrations are stored as optimized local WebP files in `public/images/blog/` and mapped only to closely related blog cards:

| Asset | Article | Match rationale |
|---|---|---|
| `frozen-pipe-frost.webp` | Will Frozen Pipes Thaw on Their Own, or Should You Step In? | Frost is visible on the exposed copper pipe. |
| `shower-drain-standing-water.webp` | Why Is My Shower Draining Slowly When Nothing Seems Clogged? | Standing water is pooled around a tiled shower drain. |
| `water-heater-flushing-hose.webp` | How Often Should You Flush a Water Heater? | A drain hose is connected to the tank for flushing/draining. |
| `sump-pump-discharge.webp` | What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | The sump pump is visibly operating and discharging water. |
| `toilet-tank-flush-mechanism.webp` | Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | The tank's flush/fill components are visible. |
| `dishwasher-sink-backup.webp` | What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | Cloudy standing water and debris are visible in the kitchen sink. |
| `brown-tap-water.webp` | Is Brown Water From Your Everett Taps Safe to Use — and How Long Until It Clears? | Brown water is flowing from the faucet into the sink. |
| `laundry-drain-overflow-new.webp` | Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | Water is overflowing beside a washing machine. |
| `faucet-dripping.webp` | Why Is My Faucet Dripping? What That Sound Means in an Everett Home | A droplet is visibly forming below the faucet. |
| `sump-pump-basin-new.webp` | How Long Does a Sump Pump Last in Marysville, WA? | A sump pump is shown installed in a residential pit. |
| `floor-drain-buildup.webp` | Drain Cleaning Cost: The Silver Lake, Everett Version | A floor drain with visible buildup is shown. |
| `sink-drain-cleaning-cable.webp` | How Often Should Silver Firs Homes Clean Their Drains? | A drain-cleaning cable is inserted into a kitchen sink drain. |
| `water-heater-tank.webp` | Water Heater Making Noise: The Martha Lake Version | A residential tank water heater is shown in its utility space. |

`water-heater-room-glass-unused.webp` was retained in the local asset folder but not assigned: it shows a water heater without a clearly matching leak, anode-rod, gas/electric comparison, or other article-specific condition. No other uploaded image was assigned to an unrelated article. The 14 supplied images were converted to 1600 × 1067 WebP derivatives for the existing 3:2 card crop.

The existing application does not provide dedicated blog article routes. Blog cards continue to link to their existing related service pages; no article routes or navigation behavior were added or changed.

## Additional generated images — November 30, 2026

The following newly supplied photos are self-hosted WebP assets in `public/images/blog/`, exported at 1600 × 1067 (3:2) to fit the existing blog-card frame. Alt text describes the visible subject.

| Asset | Assigned article | Placement |
|---|---|---|
| `water-heater-leak-floor.webp` | Water Heater Leaking: the Harbour Pointe and Old Town Mukilteo Version | Blog card |
| `wall-water-damage.webp` | Is Water Leaking Behind a Wall in Your Mill Creek Home? | Blog card |
| `faucet-dripping-closeup.webp` | Why Is My Faucet Dripping? What That Sound Means in an Everett Home | Blog card |
| `water-heater-utility-closet.webp` | Why Is My Water Heater Not Heating in Silver Lake, Everett? | Blog card |
| `under-sink-trap-repair.webp` | Sewer Smell in House: Common Causes and Quick Solutions | Blog card |
| `crawlspace-standing-water.webp` | Is Water in Your Crawl Space Normal in Everett? | Blog card |
| `toilet-base-leak.webp` | Toilet Leaking at the Base in Meadowdale: Causes, Fixes and When to Call | Blog card |
| `residential-plumbing-pipe-network.webp` | The 3 Plumbing Systems In Every Everett Home (And Why The Wet Side Of Snohomish County Beats Them Up) | Blog card |
| `outdoor-gas-meter-piping.webp` | How Can You Tell If You Have a Gas Leak in Your Everett Home? | Blog card |
| `garbage-disposal-under-sink.webp` | Garbage Disposal Not Working in Pinehurst-Beverly Park? | Blog card |

Retained locally but deliberately left unassigned because no current article is a sufficiently close match: `water-heater-pipework-unassigned.webp` (general water-heater pipework), `toilet-bowl-water-unassigned.webp` (clean toilet bowl without a visible condition), and `water-heater-utility-room-unassigned.webp` (general water-heater room). These files are not referenced by blog cards.

The project has no dedicated individual blog article routes; its blog cards link to related service pages. Therefore the new assets are integrated into the existing card image slots only. No article routes or page layouts were created.

## Gurgling toilet image — December 1, 2026

| Asset | Assigned article | Placement |
|---|---|---|
| `toilet-gurgling-bubbles.webp` | Why Is My Toilet Gurgling in Everett? Causes and Fixes | Blog card (replaces the branded placeholder tile) |

Shows air bubbles rising through the water in a toilet bowl, a direct match for the gurgling symptom. Exported at 1600 × 1067 (3:2) from a 2528 × 1696 source, centre-cropped by 11 px (never stretched). `imageNeeded` was removed from the post.

## Tankless water heater image — December 1, 2026

| Asset | Assigned article | Placement |
|---|---|---|
| `tankless-water-heater-cold.webp` | Why Does a Tankless Water Heater Go Cold in Meadowdale? | Blog card (replaces the branded placeholder tile) |

Shows a wall-mounted tankless water heater with its control display, copper and gas piping, and diagnostic meters attached. Exported at 1600 × 1067 (3:2) from a 2816 × 1536 source by cropping to 3:2 around the heater (never stretched); the crop also removes the corner watermark. `imageNeeded` was removed from the post.

## Kitchen sink pressure and bathtub stopper images — December 1, 2026

| Asset | Assigned article | Placement |
|---|---|---|
| `kitchen-sink-low-pressure.webp` | Reasons for Low Water Pressure in the Kitchen Sink (And How to Fix It) | Blog card (replaces the branded placeholder tile) |
| `bathtub-diy-drain-stopper.webp` | Ways to Keep Water in a Bathtub with a DIY Drain Stopper | Blog card (replaces the branded placeholder tile) |

Both are exported at 1600 × 1067 (3:2) from 2816 × 1536 sources by cropping to 3:2 around the subject (never stretched); the crop also removes the corner watermark. `imageNeeded` was removed from both posts. Note: the kitchen faucet image shows the sink flow, not an aerator being cleaned, so it is a looser match than the original brief.

## Plumbing-system drain-down and French drain images — December 1, 2026

| Asset | Assigned article | Placement |
|---|---|---|
| `draining-plumbing-system-hose-bib.webp` | Draining a Plumbing System: The Mill Creek Version | Blog card (replaces the branded placeholder tile) |
| `french-drain-trench-pipe.webp` | How to Design a French Drain System That Actually Works in Everett | Blog card (replaces the branded placeholder tile) |

Both are exported at 1600 × 1067 (3:2) from 2816 × 1536 sources by cropping to 3:2 around the subject (never stretched); the crop also removes the corner watermark. `imageNeeded` was removed from both posts.

## Final five articles — December 1, 2026

Assigned from close crops of existing photos (1600 × 1067, 3:2, never stretched):

| Asset | Article |
|---|---|
| `gas-vs-electric-water-heater.webp` | Gas vs Electric Water Heaters: The Casino Road Version |
| `toilet-bowl-drain-cleaner.webp` | Can You Use Drain Cleaner in a Toilet? The Martha Lake Answer |
| `tankless-temperature-control.webp` | What Temperature Should Your Mukilteo Tankless Water Heater Be Set To? |
| `running-tap-water-use.webp` | Why Is Your Water Bill Suddenly High in Mill Creek? |
| `plumbing-pipe-installation-valves.webp` | Seattle Plumbing Code 2025: What Changed and What It Means for Everett Homeowners |

These share source photos with other articles but show a different part of the picture. Replace with dedicated photos (water meter, gas/electric pair, code inspection) when available.

## Hydro jetting and repiping images — December 2, 2026

| Asset | Assigned article | Placement |
|---|---|---|
| `drain-jetting-snaking.webp` | Hydro Jetting or Snaking: What a Silver Firs Drain Needs | Blog card (replaces the branded placeholder tile) |
| `pex-repiping-wall-cutout.webp` | Guide to Repiping a House in Everett (And When You Actually Need It) | Blog card (replaces the branded placeholder tile) |

Both are exported at 1600 × 1067 (3:2) from 2816 × 1536 sources by cropping only (never stretched). The crops remove the corner AI sparkle mark; the repiping crop also drops a partly cut-off wall sign. Neither image shows a person, so no Danika-shirt imagery appears. Audit of all local blog images in use: none show a person in a Danika shirt.

## Icon placeholders replaced with photographs, December 2, 2026

Every blog card now shows a photograph; none use an icon tile. All images are 3:2 and cropped only (never stretched or upscaled). No image shows a person or the corner AI sparkle mark.

| Card | New image | Source |
|---|---|---|
| Water Heater Making Noise (Martha Lake) | `water-heater-noise-utility-room.webp` | existing clean utility-room photo, renamed |
| Water Heater Repair Cost (Mill Creek) | `water-heater-repair-cost-room.webp` | existing clean basement photo, renamed |
| Where Is the Main Water Shut-Off Valve | `main-water-shutoff-valve.webp` | tight crop of the red gate valve in `banging-pipes-loose-straps` |
| Main Water Line Leaking | `main-water-line-crawlspace-leak.webp` | 3:2 crop of `crawlspace-pipe-leak` that drops the sparkle corner |
| Dishwasher Backing Up Into the Sink | `dishwasher-sink-backup.webp` | tighter crop of `drain-cleaning-hose` (same sink photo as the drain-cable card, different framing) |
| Why Is My Toilet Gurgling | `toilet-gurgling-bowl.webp` | existing clean toilet photo, renamed |
| (unused key) `cloggedSinkDrain` | `clogged-sink-drain-bowl.webp` | 3:2 crop of `clogged-sink-drain` that drops the sparkle corner |

## Full 45-card audit, December 2, 2026

Result: all 45 cards resolve to a self-hosted 3:2 photograph (45 distinct files). No `iconTile` entry is used by any article, and no card falls back to a category icon. Every bottom-right corner was scanned: no AI sparkle mark remains.

Two cards previously loaded real Danika photos from danikaplumbing.com that show a Danika plumber at work; they now use people-free local photos:

| Card | New image | Source |
|---|---|---|
| Why Does My Toilet Keep Clogging? | `toilet-clog-bowl-water.webp` (960 × 640) | tighter 3:2 crop of `toilet-gurgling-bowl` (seat raised, water high in the bowl) |
| Repair or Replace a Water Heater | `water-heater-repair-or-replace.webp` (1600 × 1067) | existing clean `water-heater-pipework-unassigned` photo |

Reused sources, noted for transparency: the toilet-clog card shares a source photo with the toilet-gurgling card (different framing); the dishwasher-backup card shares one with the drain-cable card; the shut-off-valve card is a crop of the banging-pipes photo.

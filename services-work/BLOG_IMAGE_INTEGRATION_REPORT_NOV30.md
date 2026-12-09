# Danika blog image integration report — November 30, 2026

## Scope

Integrated the 14 PNGs supplied with this request into the existing Danika project ZIP. All 14 were visually inspected. Each was exported as a local 1600 × 1067 WebP derivative in `public/images/blog/`, using a 3:2 crop that matches the existing blog-card image frame. No remote image hotlinks were added.

## Image assignments

| Supplied file | Optimized local asset | Blog article | Placement |
|---|---|---|---|
| `f1.png` | `frozen-pipe-frost.webp` | Will Frozen Pipes Thaw on Their Own, or Should You Step In? | Blog card and featured banner |
| `Gemini_Generated_Image_m1r6ekm1r6ekm1r6.png` | `shower-drain-standing-water.webp` | Why Is My Shower Draining Slowly When Nothing Seems Clogged? | Blog card |
| `Gemini_Generated_Image_xlbrbbxlbrbbxlbr.png` | `water-heater-flushing-hose.webp` | How Often Should You Flush a Water Heater? | Blog card |
| `Gemini_Generated_Image_ogtxyeogtxyeogtx.png` | `sump-pump-discharge.webp` | What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | Blog card |
| `Gemini_Generated_Image_ml37j4ml37j4ml37.png` | `toilet-tank-flush-mechanism.webp` | Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | Blog card |
| `Gemini_Generated_Image_qxr5i4qxr5i4qxr5.png` | `dishwasher-sink-backup.webp` | What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | Blog card |
| `Gemini_Generated_Image_cydos0cydos0cydo.png` | `brown-tap-water.webp` | Is Brown Water From Your Everett Taps Safe to Use — and How Long Until It Clears? | Blog card |
| `Gemini_Generated_Image_f3dxvuf3dxvuf3dx.png` | `laundry-drain-overflow-new.webp` | Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | Blog card |
| `Gemini_Generated_Image_n8kr0an8kr0an8kr.png` | `faucet-dripping.webp` | Why Is My Faucet Dripping? What That Sound Means in an Everett Home | Blog card |
| `Gemini_Generated_Image_qwk0haqwk0haqwk0.png` | `sump-pump-basin-new.webp` | How Long Does a Sump Pump Last in Marysville, WA? | Blog card |
| `Gemini_Generated_Image_ji1jijji1jijji1j.png` | `floor-drain-buildup.webp` | Drain Cleaning Cost: The Silver Lake, Everett Version | Blog card |
| `Gemini_Generated_Image_ojhcbnojhcbnojhc.png` | `sink-drain-cleaning-cable.webp` | How Often Should Silver Firs Homes Clean Their Drains? | Blog card |
| `Gemini_Generated_Image_j08tuvj08tuvj08t.png` | `water-heater-tank.webp` | Water Heater Making Noise: The Martha Lake Version | Blog card |

## Unassigned image

- `Gemini_Generated_Image_d1wpi2d1wpi2d1wp.png` → `water-heater-room-glass-unused.webp`. Retained locally but not assigned. It shows a water heater and a glass of water without a clear article-specific condition; assigning it to a leak, anode-rod, or gas/electric comparison article would imply details not visible in the image.

## Code changes

- Updated `src/data/blog-images.ts` with local paths and descriptive alt text for the new images; replaced matching older image references for frozen pipes, shower drainage, water-heater flushing/noise, sump-pump operation/lifespan, toilet tank components, sink backup, brown tap water, laundry overflow, faucet dripping, drain cleaning and floor-drain buildup.
- Updated `src/data/blog-posts.ts` to assign the brown-water and sump-pump-lifespan images and removed their `imageNeeded` flags. Added typed keys for the newly introduced image identifiers.
- Updated the blog featured-banner comment/logic so the banner uses the featured article's own topic-matched image rather than a borrowed fallback.
- Updated `BLOG_IMAGES.md` with the new asset mapping details.
- No article copy, titles, excerpts, SEO metadata, page layout, styling, card dimensions, pagination, Load More behavior, URLs, or service pages were intentionally changed.

## Routes and placements

The project has a `/blog` listing route but no dedicated `/blog/[slug]` article route. Blog cards currently navigate to existing related service pages. That behavior was preserved; therefore, the new images appear in listing cards and the featured banner only. No individual article image placement was possible without creating new routes, which was outside the requested scope.

## Verification

- 14/14 uploaded PNGs inspected; 13 assigned to closely matching articles and one retained unused.
- All 14 local WebP outputs verified as readable WebP files at 1600 × 1067.
- All local paths declared in `blogImageSpecs` resolve to existing files (37 local specs checked, zero missing).
- All 26 non-null article image keys in the blog data resolve to a declared blog image spec or an existing image key (zero unknown keys).
- Confirmed 45 blog entries and 19 remaining `imageNeeded` flags. These remaining articles were not given unrelated images.
- Existing card image frame remains `aspect-[3/2]`; images continue using Next Image `fill` and `object-cover`, with responsive `sizes`, so card geometry and layout-shift protection remain unchanged.
- Full Next.js build/typecheck/lint could not be completed: dependency installation (`npm ci`) timed out in this environment and the global TypeScript check reports missing `@types/node`, `@types/react`, and `@types/react-dom`. No successful build is claimed.

# Be-You v51 animated story handoff

The complete story has a new drawing direction: sparse geometric people and cloud outlines, with the logo’s red, blue and yellow. Maja remains the main character. The first conversation runs for eighteen seconds, Be Safe for ten, and the other scenes for 7–8 seconds. The original opening, including Love Is Blind, its four pastel icon tiles and the original descriptions, is restored. The last button says Meet your Twin and opens the general Messages inbox.

Read `../ARTIST_BRIEF.md` for the commission scope and `../DESIGN_SOURCES.md` for the research and design reasoning. Both files are supplied at the package root.

| Panel | Visual action |
| --- | --- |
| Core principles | A dismissible popup about human art, human choice and control of data. Acknowledgement does not change separate privacy settings. The Love Is Blind reference remains. |
| Four steps | Meet your Twin; Explore connections; Swipe the vibe; Chat and meet. |
| Meet your Twin | Two different people speaking to their clouds, separated by one line. No location details or furniture. |
| Attraction | My type / Pass swiping, then a locked photo exchanges only between Twins during virtual dates. |
| Virtual dates | Maja’s Twin travels among drifting Twins. Compatibility and mutual-attraction assessments appear inside the scene at every meeting. The successful meeting releases photographs and a painting. |
| Swipe the vibe | Three usable, visibly different collections, with ten locally bundled images each. |
| Chat and meet | A human conversation with private planning and booking assistance. |
| Be Safe | A separate conversation showing a date plan, trusted contact and check-in. |

## Editing

The browser editor changes copy, names, colours and scene durations. Export/import transfers settings as JSON. New settings use version 6 and a separate storage key, so an earlier monochrome palette does not override this revision. Older exported settings can still be imported intentionally. The supplied SVG sheet and individual SVG character files are editable outside the browser too.

Edit `storyboard/story-config.js`, `storyboard/story-player.js` and `storyboard/story-style.css` for permanent source changes, then run `rebuild_frontend.py`. Refresh the root single-file snapshot using `../build_mockup.py`. The snapshot includes fallback copies of the visual assets.

## Production status

The SVG cartoons are code/AI-assisted placeholders for commissioning. The 30 vibe images are the unchanged credited human-created collection; inherited attraction portraits are synthetic. Live matching, reservation providers and reliable safety notification delivery are separate service work described in `NEXT_STEPS.md`. The introduction demonstrates the intended interactions and does not add those services.


## V49 flow

Principles popup → original opening with Love Is Blind and four steps → six animated scenes → Meet your Twin → general Messages inbox. The My Twin and Be Safe threads remain pinned there. Entering the Twin chat separately retains its existing privacy acknowledgement.

## V50 changes

The opening uses the actual earlier four icon tiles, short descriptions, Love Is Blind premise and terracotta controls. The animation uses new cloud outlines and closer Discover pairs. Four human-created pieces fall from the final connection: a Klee artwork and photographs suggesting flowers, dinner and an evening together. The Be Safe conversation demonstrates adding a trusted contact and checking in with each other. This remains a product demonstration; no real contact is invited and no notification service was added.

## V51

Added a second Maja/Twin exchange about authentic self-expression and a distinct reply for Alex’s Twin. The first scene has six turns over eighteen seconds; all other scene timings stay the same. The first four bubbles stay on Maja’s side before the phone view pans to Alex.

Two floating Discover conversations use measured title-contact, rebound and deflection paths. The other pairs continue their earlier rain animation. Resize, hover/focus pausing, leaving Discover and reduced-motion preference changes are handled.

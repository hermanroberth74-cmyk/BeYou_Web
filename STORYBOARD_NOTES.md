# Be-You v52 animated story handoff

The complete story has a new drawing direction: sparse geometric people and cloud outlines, with the logo’s red, blue and yellow. Maja remains the main character. The first conversation runs for eighteen seconds, Be Safe for ten, and the other scenes for 7–8 seconds. The original opening, including Love Is Blind, its four pastel icon tiles and the original descriptions, is restored. The last button says Meet your Twin and opens the general Messages inbox.

Read `../ARTIST_BRIEF.md` for the commission scope and `../DESIGN_SOURCES.md` for the research and design reasoning. Both files are supplied at the package root.

| Panel | Visual action |
| --- | --- |
| Core principles | A dismissible popup about human art, human choice and control of data. Acknowledgement does not change separate privacy settings. The Love Is Blind reference remains. |
| Four steps | Meet your Twin; Explore connections; Swipe the vibe; Chat and meet. |
| Meet your Twin | Maja and her Twin in one clear scene, discussing her personality, preferences and what helps her feel at ease. No split screen or pan. |
| Attraction | My type / Pass swiping, then a locked photo exchanges only between Twins during virtual dates. |
| Virtual dates | Maja’s Twin travels among drifting Twins. Compatibility and mutual-attraction assessments appear inside the scene at every meeting. The successful meeting releases photographs and a painting. |
| Swipe the vibe | Three usable, visibly different collections, with ten locally bundled images each. |
| Chat and meet | A human conversation with private planning and booking assistance. |
| Be Safe | A separate conversation showing a date plan, trusted contact and check-in. |

## Editing

The browser editor changes copy, names, colours and scene durations. Export/import transfers settings as JSON. New settings use version 7 and a separate storage key, so an earlier monochrome palette does not override this revision. Older exported settings can still be imported intentionally. The supplied SVG sheet and individual SVG character files are editable outside the browser too.

Edit `storyboard/story-config.js`, `storyboard/story-player.js` and `storyboard/story-style.css` for permanent source changes, then run `rebuild_frontend.py`. Refresh the root single-file snapshot using `../build_mockup.py`. The snapshot includes fallback copies of the visual assets.

## Production status

The SVG cartoons are code/AI-assisted placeholders for commissioning. The 30 vibe images are the unchanged credited human-created collection; inherited attraction portraits are synthetic. Live matching, reservation providers and reliable safety notification delivery are separate service work described in `NEXT_STEPS.md`. The introduction demonstrates the intended interactions and does not add those services.


## V52

The opening uses the same icons and warm colours with one short description per step. The first six dialogue turns all belong to Maja and her Twin. The collection flow lives under Preferences and at submit-art.html. It has a real local receiver and an honest downloadable-entry mode when a public receiver is not configured. See the package’s COLLECTION_START_HERE.md.


V56: seven story scenes. The new artist scene is index 3, before the vibe deck. It uses The Seine by Henry Ossawa Tanner, already in the city vibe. The abstract creator character is a code-assisted placeholder for an artist commission. No invented artist quote or claim the painting was made for Maja / Alex.


V57 supersedes the V56 painter direction: no separate creator character or painter step. Six story scenes use short narration above the animation; human expression is explained in the vibe profile itself.

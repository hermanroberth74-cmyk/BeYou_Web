# Be-You — brief for an illustrator and animator

This package is a working visual prototype for agreeing on a story. The cartoon drawings were made with code and AI assistance. They are placeholders to replace with commissioned artwork; they are not being presented as drawings by a human illustrator. The photographs and paintings in the three vibe collections are human-created works with credits in the website folder.

## The story to tell

Maja tells her Twin something personal: she gets quiet when she really likes someone. We follow Maja and her Twin throughout the first scene; there is no split-screen conversation with Alex. Maja teaches her Twin about attraction. Her Twin then goes out independently, meets several other Twins and exchanges information and photos privately. Some meetings do not fit. One has a spark. That connection becomes a collection of human photographs and paintings, which Maja can swipe on. The people talk, plan a date, and can use Be Safe separately.

Keep the distinction between the people and their Twins immediately visible. During virtual dates, uploaded photos are exchanged between Twins to assess attraction. People choose a connection from its vibe, and can choose to share photos with each other later. The collection is curated from existing art; the spark does not generate paintings or photographs.

## Characters to commission

| Character | Current direction | Expressions / poses needed |
| --- | --- | --- |
| Maja | Simple red geometric body, yellow head, gesturing toward a cloud | Talking, listening, considering a card, using a phone |
| Maja’s Twin | Cloud outline with red abstract accent, no cartoon face | Listening, asking, travelling, curious, interested |
| Alex | Simple blue geometric body, different head shape and gesture | Talking, listening, using a phone |
| Alex’s Twin | Cloud outline with blue abstract accent, no cartoon face | Listening, talking, reacting to a spark |
| Other Twins | Simple outlines with restrained geometric accents | Neutral, thoughtful, a mismatch; a few background drifts |

These are starting points for an artist’s interpretation. Give the characters their own gestures and consistent anatomy. Keep drawings legible at phone size. A small number of clear poses is more useful than continual movement. A classic comic or short animated advertising story is the broad reference; do not copy an existing brand’s characters or a particular artist’s drawings.

## Scene scope

| Scene | Length | Essential action |
| --- | --- | --- |
| Meet your Twin | 18 seconds | One scene follows Maja and her Twin through six short turns about who she is, what she likes/dislikes and when she feels at ease. |
| Attraction | 7 seconds | A short conversation, a working My type / Pass deck, then a locked photo travels only between Twins. |
| Virtual dates | 8 seconds | Maja’s Twin visits three independently floating Twins. Two assessment bubbles appear inside the scene at each stop: compatibility and mutual attraction. The last meeting produces a small lightning mark and a spill of photographs and a painting. |
| Swipe the vibe | 7 seconds | Three distinct collections form a stack. The front card shifts to expose the others. All three are usable. |
| Chat and meet | 7 seconds | The people talk; a private Twin suggestion helps arrange dinner and a walk. |
| Be Safe | 10 seconds | Invite a trusted contact, choose date details to share and show how the two people can check in with each other. |

Use the existing static abstract Be-You logo in the dismissible principles popup. No character animation is needed there. Keep the opening’s existing four icon tiles and revised descriptions. The existing controls let a reviewer pause, seek and replay. Reduced-motion mode must remain available. No sound is necessary to understand the story.

## Drawing and colour direction

Use spare, slightly abstract figures and cloud shapes, drawing on the broad geometric language of Miró and Kandinsky. Work with the existing Be-You logo rather than copying a particular painting. The primary colours are vivid red #E32F35, blue #146FCB and yellow #F8C822, with dark ink #203B43 and warm paper #fbf7ef. No green wash is needed.

The people only need enough shape and gesture to read as two different people talking to their Twins. Leave out windows, rooms, café furniture, sketchbooks and other props. Cloud conversations in Discover must be face-free, with all text contained comfortably inside their outlines. Use the same simple cloud language in the story. Full-colour photographs and paintings stay the focus of the vibe collections.

## Editable deliverables

Please propose a small paid character/style study first. Once agreed, supply the character sheet and scene drawings as layered SVG or the artist’s native layered source, plus web-ready exports. Separate head, face, body, arms and props if they will move. Supply mouth/eye variants and a few key poses. Include a still frame for reduced-motion use and a simple palette sheet.

Current integration points:

- `website/storyboard/story-player.js`: SVG symbols `by-maja`, `by-alex`, `by-cloud`, `by-cloud-other`, `by-cloud-guest`; scene composition and motion.
- `website/storyboard/characters.svg`: four-character reference sheet.
- `website/storyboard/artist-assets/`: individual editable placeholder characters.
- `website/storyboard/story-style.css`: layout, speech bubbles and motion styling.
- `website/storyboard/story-config.js`: dialogue, timings and palette; also editable in the browser.

Keep the existing symbol viewBoxes when replacing the artwork, or adapt the scene placements together with the drawings. After source edits, run `python website/rebuild_frontend.py`, then `python build_mockup.py` from this package’s root.

Agree the scope, rounds of revision, fee, attribution, web/advertising usage rights and source-file delivery directly with the artist. Add the artist’s actual name and portfolio link when their work is approved. No commission or outreach has been made through this prototype.

## Existing media and production work

Keep the 30 credited vibe images unless a collection is deliberately re-curated. The inherited attraction-calibration portraits are synthetic placeholders, separate from those 30 human-created images. Before public launch, decide whether to replace those with commissioned portraits or photographs of consenting participants licensed for this context. Do not describe the entire prototype asset set as human-created.

The booking and Be Safe scenes describe the intended service. Live matching, reservation-provider integration and reliable safety notification delivery still require the services listed in `website/NEXT_STEPS.md`.

## V52

Use Maja and her Twin alone in the introductory conversation. Keep both large enough to read on a phone; no pan or central divider is needed. Alex remains relevant later, when the connection has been found and the people chat.

The new Be-You Collection form gathers artists’ own descriptions and feelings, a preferred credit and optional exhibition interest. Those answers accompany works for human curation. Submission is not automatic permission to publish; no work goes into a vibe collection until reviewed and separately agreed with the creator. See COLLECTION_START_HERE.md.

## V53

The opening title is “Let us get to know the real you.” Keep the familiar pastel icon tiles and warm colours. The principles popup has three points and the static abstract logo. Discover uses three different cloud pairs, each making one small rebound in a 24-second cycle, staggered eight seconds apart. Only the two conversations marked as potential connections have lightning. These marks are curated demonstration data, not live inference.

## V54

The actual vibe deck now opens with a concise Why art? explanation using the existing cream and terracotta UI. It needs no illustration or animation. The collection gives an impression of a possible connection for the user to interpret; art is not presented as an objective compatibility test. No story artwork or image collection changed.


V56 STORY DIRECTION
AI matchmaking. Human-made art to FEEL the vibe.
Follow Maja's self-expression, the Twins' exploration, then the human artist's
existing work. The piece reappears in Maja and Alex's vibe profile. The artist
figure is a generic abstract placeholder, not a depiction of Henry Ossawa Tanner.
Do not imply a commissioned work or invent historical artist quotes / intent.
Preserve yellow #F8C822, blue #146FCB, red #E32F35 and the existing ink/paper.
Artwork in the collection is human-made; interface character studies are temporary
code-assisted mock-up elements to replace with commissioned illustration.


V57 supersedes the V56 painter direction: no separate creator character or painter step. Six story scenes use short narration above the animation; human expression is explained in the vibe profile itself.

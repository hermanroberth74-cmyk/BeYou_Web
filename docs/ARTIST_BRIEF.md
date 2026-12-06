# Be-You — brief for an illustrator and animator

This package is a working visual prototype for agreeing on a story. The cartoon drawings were made with code and AI assistance. They are placeholders to replace with commissioned artwork; they are not being presented as drawings by a human illustrator. The photographs and paintings in the three vibe collections are human-created works with credits in the website folder.

## The story to tell

Maja tells her Twin something personal: she gets quiet when she really likes someone. Alex talks to his own Twin in a clearly separate part of the panel. Maja teaches her Twin about attraction. Her Twin then goes out independently, meets several other Twins and exchanges information and photos privately. Some meetings do not fit. One has a spark. That connection becomes a collection of human photographs and paintings, which Maja can swipe on. The people talk, plan a date, and can use Be Safe separately.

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
| Meet your Twin | 18 seconds | Maja has two exchanges about being herself; her Twin learns about her quiet and silly sides. Alex and his Twin have their own distinct exchange. A single line separates them. |
| Attraction | 7 seconds | A short conversation, a working My type / Pass deck, then a locked photo travels only between Twins. |
| Virtual dates | 8 seconds | Maja’s Twin visits three independently floating Twins. Two assessment bubbles appear inside the scene at each stop: compatibility and mutual attraction. The last meeting produces a small lightning mark and a spill of photographs and a painting. |
| Swipe the vibe | 7 seconds | Three distinct collections form a stack. The front card shifts to expose the others. All three are usable. |
| Chat and meet | 7 seconds | The people talk; a private Twin suggestion helps arrange dinner and a walk. |
| Be Safe | 10 seconds | Invite a trusted contact, choose date details to share and show how the two people can check in with each other. |

Also provide a small illustration for the dismissible principles popup. Keep the restored opening and four steps text-only. The existing controls let a reviewer pause, seek and replay. Reduced-motion mode must remain available. No sound is necessary to understand the story.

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

## V50 refinements

Restore the exact earlier opening as a fixed design reference: cream background, warm dark text, pastel green/ochre/peach/blue icon tiles with ✦ / ♡ / ◈ / ✧, original descriptions, terracotta See example button and Skip to my Twin. This opening uses its original UI colours; the animated drawings retain the logo primaries.

The floating panel clouds now have three different soft outlines. Their internal marks are abstract strokes, without faces. The two Discover speakers form a close pair with slight overlap; keep the text clear of the shared edge.

The connection spill combines Paul Klee’s Temple Gardens (1920) with existing human photographs by Emma Lau, Olya P and Caroline Hernandez. Credits and a file hash are recorded in website/STORY_ART_CREDITS.json. These are existing human works, not generated images. Keep all four pieces responsive to the playback timeline.

## V51 dialogue and motion

Maja’s original quiet/shy exchange stays. An additional exchange establishes that she can be authentic with her Twin and that this understanding informs whom it looks for. Alex’s Twin asks a different question about what makes a walk feel like a good date. Show one speech bubble at a time; the first four belong to Maja and her Twin, the final two to Alex and his Twin. The phone framing switches sides only when Alex speaks.

Two Discover pairs fall onto the title, rebound, tap it again and move into the side lanes. This motion is measured against the actual title position rather than a fixed screen coordinate. Keep a reduced-motion still version, clickable pairs and pause-on-hover/focus behaviour.

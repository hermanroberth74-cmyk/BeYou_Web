BE-YOU V55 — COMPLETE FRONTEND WITH EDITABLE COMIC STORY
7 December 2026

OPEN IT
Extract the full ZIP. Open index.html for the normal frontend or storyboard.html
for the editor. The package root also has Open_Animated_Mockup.html, a single
self-contained offline copy. Preview_Windows.bat and Preview_Mac.command start
an optional Python web server at http://127.0.0.1:8770.

THIS REVISION
The landing screen starts without introductory popups. Click Be-You to open
the principles and panels. This also applies to the self-contained editor.

A concise Why art? popup appears immediately before the first actual vibe deck.
It explains human expression, the atmosphere of a possible connection and the
user’s own interpretation. It can be dismissed, remembers that choice and can
be reopened with the Why art? link beside the connection controls.
The older, longer discovery explanation is replaced with this popup.
Text is in app.js under VIBE_INTRO_DEFAULT; style.css contains the popup styles.
The previous principles, opening, cloud animations, images and collection flow
are preserved. Story settings continue to use their version-8 storage key.

WHAT IS INCLUDED
The dismissible core-principles popup, Love Is Blind reference and four steps.
Six animated scenes: Talk to your Twin; Attraction; Virtual dates; Swipe the vibe;
Chat and meet; and a separate Be Safe conversation.
Maja’s quiet/shy conversation; working My type / Pass attraction examples;
private photo exchange only between Twins during virtual dates; independently
floating Twins; compatibility and mutual-attraction bubbles inside the animation;
a lightning connection releasing artwork; and three usable layered vibe cards.
The existing main Discover gallery, Twin chat, questionnaire, private-photo previews,
messages, preferences and Be Safe planning interface remain in the frontend.
Main Discover shows falling ivory/blue cloud conversations with occasional sparks.

USE WITH YOUR START_LOCAL PROJECT
Close your running Start_Local server window. Copy ALL contents of this website
folder into your existing frontend/website folder, including assets. Restart your
existing Start_Local and hard-refresh with Ctrl+Shift+R. Keep your existing backend,
model and private_data in their existing project. This ZIP supplies the frontend;
it does not contain your private backend or model. The optional preview launchers
do not replace your existing Start_Local launcher.

LOCAL IMAGES
One more song: city lights, live music, dinner, records and a warm evening.
Nowhere to rush: coastal walks, books, slow breakfasts and seafood.
Take the long way: snowy peaks, hiking, a glacial lake, campfire food and open roads.
Each collection has 10 distinct human-created images: 27 stock photographs and
3 public-domain paintings in total. They are physically included in assets/vibes.
The same collection appears in the panels and main Discover. An inline copy in
app.js also covers older Start_Local servers that reject /assets requests.
VIBE_COLLECTION.json lists sources, creators, reuse terms, sizes and file hashes.
VIBE_MEDIA_CREDITS.txt gives readable credits; CURATED_VIBES.jpg is a contact sheet.
Inherited attraction portraits are synthetic illustrations, separate from those
30 images. The comic drawings are code/AI-assisted placeholders for commissioning.

EDIT AND UPLOAD
The browser editor changes names, text, colours and timings. Apply changes saves
locally. Export/Import settings transfers your choices. Reset restores defaults.
Edit storyboard/story-config.js, story-player.js and story-style.css for source
changes. Run python rebuild_frontend.py afterwards. No rebuild is needed for
on-screen edits. The root build_mockup.py refreshes the single-file snapshot.
Individual editable drawings are in storyboard/artist-assets/; characters.svg
is the four-character sheet. Story version-8 settings have their own storage key. Older
exported settings can be imported deliberately.
No package install or build is needed to run the supplied files. Upload this
website folder’s contents to your frontend repository. When replacing an image,
update its inline backup in app.js as well as the actual asset.

SERVICE INTEGRATIONS
The panels, local images, swipes, galleries, browser drafts, photo previews and
local Be Safe planning work in this frontend. Your existing live Twin integration
expects your existing backend on localhost:8765. Real autonomous dates, attraction
inference, matching, message delivery, reservations and reliable background safety
notifications still require their backend services. The panels demonstrate the
intended service; this visual revision does not implement those integrations.
The running Be Safe planner saves a plan locally and supports copy/share. It does
not send automatic missed-check-in alerts. See NEXT_STEPS.md for service work.
Optional music streams require internet; all 30 visual collection assets work offline.

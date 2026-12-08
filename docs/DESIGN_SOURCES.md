# Sources and design decisions — 6 December 2026

The aim of this revision is a clearer visual story and a useful starting point for a commissioned illustrator. A visual style cannot establish who made an image. This is an AI-assisted prototype, with code-drawn cartoon placeholders and a separately credited human-created vibe collection.

## Sources read

1. [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). A community advice page, not formal Wikipedia policy. It describes recurring formulaic phrasing, inflated significance and repetitive structures, while warning that such patterns do not prove authorship. Application here: remove repeated slogan-like captions and use specific conversational speech. Its encyclopedia-writing context does not make every listed pattern unsuitable for every interface.

2. [Megan Chan, Handmade Designs: The New Trust Signal, Nielsen Norman Group, 10 April 2026](https://www.nngroup.com/articles/handmade-designs/). Design commentary on intentional drawing choices and crediting the people who make the work. Application here: distinct character poses and silhouettes, expressive outlines, restrained colour and a commission brief. Adding random imperfections would not make these placeholders human-authored.

3. [NIST AI 100-4, Reducing Risks Posed by Synthetic Content, November 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf). A technical overview of provenance, watermarking, detection and their limits. Application here: keep asset source records and state how prototype assets were made. There is no claim that the revised design passes an AI detector.

These sources informed the review. The visual choices below are our design interpretation, not rules that any source has validated for this product.

## What changed in v50

- Restored the original opening from the earlier frontend and the supplied screenshot, including the four pastel symbol tiles, original names and descriptions, Love Is Blind wording, terracotta button and Skip to my Twin.
- Used the existing logo’s vibrant red, blue and yellow in the animation. Removed the green editorial treatment.
- Reduced people to geometric bodies, simple heads and gesturing lines. No locations, furniture or decorative props.
- Replaced cloud faces with small abstract marks in the story; removed all faces from Discover clouds.
- Increased the usable interior of Discover clouds and explicitly wrapped their text.
- Made the final Meet your Twin button open the general Messages inbox.
- Kept the private-photo rule, in-scene compatibility and attraction assessments, three locally bundled collections, chat and separate BeSafe scene.

## Provenance and next step

The cartoon SVGs are code/AI-assisted placeholders. The attraction portraits are inherited synthetic illustrations. The 30 vibe images are existing human photographs and paintings; file-level sources and reuse terms are in `website/VIBE_COLLECTION.json` and `website/VIBE_MEDIA_CREDITS.txt`. No photo or painting was replaced in this revision.

The route to real artist-made illustration is to commission it and credit its maker. `ARTIST_BRIEF.md` describes the characters, story, deliverables and replacement points. Keep the artist’s final drawings and source records alongside the current media credits.

## Added human artwork

[Paul Klee, Temple Gardens, 1920 — Wikimedia Commons record](https://commons.wikimedia.org/wiki/File:Temple_Gardens,_1920_-_Paul_Klee,_MET_DT1372.jpg) documents a public-domain two-dimensional work and its faithful photographic reproduction. [The Metropolitan Museum of Art catalogue](https://www.metmuseum.org/art/collection/search/484870) identifies its maker, title and date. The Commons record lists Public Domain Mark 1.0; the current museum catalogue separately marks its download unavailable. The bundled copy is the museum’s publicly displayed 600 × 485 image, encoded as WebP for the small falling tile. Full source and treatment notes are in website/STORY_ART_CREDITS.json.

The other three falling pieces are the already-bundled human photographs city-together (Emma Lau), coast-flowers (Olya P) and city-table (Caroline Hernandez). Their existing source and reuse records remain in VIBE_COLLECTION.json. The choice of these four works to suggest romance is a design interpretation, not a claim about their makers’ stated intent.

## V51

Added a second Maja/Twin exchange about authentic self-expression, a separate reply for Alex’s Twin, and two measured rain paths that bounce off the Discover title. The original opening design, palette and credited image collection are unchanged.

## V52

Simplified the first conversation to Maja and her Twin, shortened the opening descriptions and added the Be-You Collection contribution flow. Existing art source records and the human-created vibe collection are unchanged. Creator confirmations are declarations reviewed by a person, not an automated authenticity claim.

## V53

Replaced the principles character animation with the existing abstract logo and reduced the principles to three. Revised the opening and vibe copy, removed the introductory chat notice, and reduced the rain to a single smaller rebound on each of three varied paths. Lightning is reserved for explicitly promising demonstration conversations. No images were replaced.


V56: seven story scenes. The new artist scene is index 3, before the vibe deck. It uses The Seine by Henry Ossawa Tanner, already in the city vibe. The abstract creator character is a code-assisted placeholder for an artist commission. No invented artist quote or claim the painting was made for Maja / Alex.


V57 supersedes the V56 painter direction: no separate creator character or painter step. Six story scenes use short narration above the animation; human expression is explained in the vibe profile itself.

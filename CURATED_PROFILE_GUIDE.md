# A vibe represents a possible connection

Choose one mood that runs through the whole profile. These works offer an impression of a possible connection; the user decides whether that feeling is something they want in their life.

Each primary profile now contains:

- One main photograph for atmosphere.
- One human-made painting, with its creator credited.
- One food moment that belongs in that setting.
- One shared experience or activity.
- One short, credited literary quotation. These are existing human-written words, not generated poems.
- One human-made soundtrack, with creator and source credits. The credited recordings are included locally and embedded in the offline mock-up.

## The three selections

| Connection | Thread | Food / experience | Painting | Literary line | Soundtrack |
| --- | --- | --- | --- | --- | --- |
| Nowhere to rush | Coastal light, quiet closeness, an unhurried day | Pastry and coffee; a clifftop walk | Sainte-Adresse, Claude Monet | Emily Dickinson, Poem 303 | Thinking of Driving, Kjartan Abel |
| One more song | Warm city evenings, wet pavements, staying out a little longer | Pasta to share; live music | The Seine, Henry Ossawa Tanner | Sarah Williams, The Old Astronomer | Whispers, Kjartan Abel |
| Take the long way | Mountain light, curiosity, making a detour together | Campfire supper; a trail | Mountain Scene, Albert Bierstadt | Robert Louis Stevenson, El Dorado | 25 for 25, Kjartan Abel |

The full asset folder still contains all 30 original images. The main cards select four per connection, rather than displaying the entire inventory. The same selection appears in the storyboard and the actual Discover deck.

Edit VIBES, VIBE_MEDIA, VIBE_LITERATURE and VIBE_AUDIO in app.js to change the mood and credits. mediaFor selects the main atmosphere, painting, food and experience in that order. The storyboard receives the same collections through BeYouStory.install. Original image sources and reuse terms are in VIBE_COLLECTION.json and VIBE_MEDIA_CREDITS.txt.

No photo permission is inferred from using appearance examples. In the attraction story, Not now leaves Maja's photo with her; the next virtual-date panel can explore compatibility but marks attraction as not assessed.


## Included music

- Mira / coastal: Thinking of Driving by Kjartan Abel — https://commons.wikimedia.org/wiki/File:Thinking-of-driving-Kjartan-Abel.ogg
- Alex / city: Whispers by Kjartan Abel — https://commons.wikimedia.org/wiki/File:Whispers-by-Kjartan-Abel.ogg
- Noa / mountains: 25 for 25 by Kjartan Abel — https://commons.wikimedia.org/wiki/File:25-for-25-by-Kjartan-Abel.ogg

All three recordings are CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/
Visit https://kjartan-abel.com/library to find free music for your next project.

Original OGG recordings and MP3 playback copies are included in assets/audio. MP3 tags retain artist, title, copyright and source / license links. Only technical format conversion was applied. The offline editable HTML embeds the MP3 tracks. One shared audio element keeps playing through picture and gallery changes; different vibes do not overlap. Music begins only after the user presses Play, at 30% volume.

Use the supplied local preview launcher for HTTP preview; its audio handler supports byte-range requests for seeking. No server is needed for Open_Animated_Mockup.html.

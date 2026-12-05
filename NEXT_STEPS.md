# Be-You — curation and implementation handoff

The frontend is packaged with the new images already applied. No image download, asset selection or setup script is required to see them.

## The three curated connections

| Vibe | Feeling | Things to do | Food | Painting |
| --- | --- | --- | --- | --- |
| One more song | Warm, playful city nights | Live music, record browsing, a riverside walk | Pesto pasta, gelato | Henry Ossawa Tanner, *The Seine* |
| Nowhere to rush | Quiet closeness and sea air | Cliff walks, reading, a gentle paddle | Coffee and pastries, seafood | Claude Monet, *Sainte-Adresse* |
| Take the long way | Curiosity and outdoor adventure | Hiking, canoeing, camping, road trips | Campfire supper and pan-fried breakfast | Albert Bierstadt, *Mountain Scene* |

Each profile contains ten distinct images. The first sets the atmosphere; the next images suggest shared activities and food; a painting adds a different way to feel the connection. The remaining moments deepen that same world. These are cohesive collections, rather than ten unrelated attractive pictures.

Both the six-panel introduction and Discover read the same VIBE_MEDIA model in app.js. Keep that single source when adjusting the collection. Source pages and reuse terms are recorded in VIBE_COLLECTION.json and VIBE_MEDIA_CREDITS.txt.

## Product meaning retained

- A Twin learns from what a person writes and swipes, including attraction preferences and how they connect with others.
- Twins meet independently on virtual dates and assess compatibility and mutual attraction. Uploaded photos are for Twin assessment during that stage; a person chooses whether to share a photo with another person later.
- A person initially swipes on the feeling of a possible connection. The collections do not display a match's face as the basis for that choice.
- Human chat follows mutual interest. Date ideas and booking assistance belong in that conversation.
- BeSafe is a separate feature for date plans, trusted contacts, check-ins and getting help.

## Connect these services next

1. **Twin dates and attraction:** connect the real agent scheduler and matching service. Use explicit user preferences and photo access controls, retain the two separate assessments, and surface uncertainty instead of invented certainty. The animated assessment labels currently show the intended interaction.
2. **Live matching and messages:** replace the three curated sample connections with authorised match records, mutual-interest checks, and persistent conversation delivery.
3. **Bookings:** connect venue search and reservation availability, ask the person to approve the reservation details, and show a confirmed booking only after the provider confirms it. The booking shown in the introductory conversation is a product demonstration.
4. **BeSafe delivery:** implement a durable server scheduler, contact consent and verification, notification delivery receipts, cancellation, time zones, retries and missed-check-in escalation. Until that is connected, the running planning interface must continue to say that it does not send an automatic alert. A browser tab cannot provide reliable background safety monitoring.
5. **Account and photo storage:** use authenticated storage and server-side access rules before collecting real customer data. Preserve existing local data when integrating this frontend; the supplied package does not migrate or replace your backend.
6. **Optional sound:** verify the selected recordings in the deployment environment and host authorised local copies if offline music is also required. All thirty visual assets are already bundled.

For future curation, use human photography and paintings with a source record for every file. Avoid mixing a nightlife hero with unrelated wilderness or domestic images. Keep the hero, activities, food, artwork and colour palette coherent while making the three profiles visibly different.

# Be-You Collection

Preferences now has **Submit your work** and **About the collection**. The direct entry page is `website/submit-art.html`; when hosted, that page can be shared with artists.

The form has five categories: photographs, paintings, drawings, music, and poetry/writing. It asks for one work, its title and meaning, optional feelings, a creator name, a private contact email and a preferred credit. A process/source link is optional. Visual works accept JPG/PNG/WebP; music accepts MP3/WAV/OGG; writing can be pasted or supplied as TXT/PDF. An existing work link is also accepted.

The collection popup and review step state that the work and submission answers will not be used to train AI. The collection code and receiver contain no AI calls and do not forward entries to the Twin backend.

## Try a real local submission

Run `website/Preview_Windows.bat`, `website/Preview_Mac.command`, or:

```
python website/serve_frontend.py
```

Open `http://127.0.0.1:8770/submit-art.html`. Completed entries and uploaded files are saved in the package’s `collection_inbox/` folder, outside the served website directory. The confirmation explicitly says this is a local inbox, not an online delivery. The receiver listens on this computer only and leaves the existing AI backend unchanged.

To list the entries:

```
python website/collection_inbox.py
```

Each entry has a receipt, `submission.json`, the file when one was uploaded, the creator’s declarations, optional exhibition choices and `awaiting_human_review` status. Duplicate retries with the same submission ID reuse the receipt. Links are stored for review; the server does not fetch them. Files and contact details are not public.

## Open directly or use a static host

The self-contained mock-up and a static site still offer the full form. Without a receiver, the last button is **Download submission**. It creates a ZIP containing the details and any file or writing, and explicitly says the entry has not been sent. This is a working export, not a simulated success message.

Text drafts can be saved on the device deliberately. Uploaded file bytes are not saved in that browser draft. Reopening a draft requires selecting the file again and reconfirming the creator statements. Discard draft or Clear browser data removes the saved text.

## Public submissions

No public destination was supplied, so none has been invented. To accept entries on a hosted site, configure `website/collection/collection-config.js` with your HTTPS receiver URL and run `python website/rebuild_frontend.py`. Cross-origin receivers must allow your actual frontend origin. The local preview receiver is not a production hosting service.

The receiving API accepts `multipart/form-data` with:

- `entry`: JSON, including `clientId`, category, title, creator, contact email, story and creator declarations.
- `work`: an optional file.

It returns JSON with `receipt` only after saving successfully. Preserve idempotency by `clientId`. The included receiver shows the request shape, size limits and validation. A public deployment still needs private persistent storage, controlled curator access, abuse protection and an agreed contact/deletion/retention policy. Decide those before opening public intake.

## Permissions and review

The four required statements cover authorship/rights, human creation, third-party permissions where needed, and permission to review/contact. They are creator declarations, not automatic proof of originality. Entries stay in human review; no submitted work is automatically published in the app or added to the existing vibe collections.

Permission to contact the artist about featuring the work is optional and unchecked. Interest in a future gallery or pop-up is optional. Visual artists can say whether an original or print might be available. Neither choice commits the work to an exhibition or sale. Publication or exhibition requires a separate agreement with the artist and an agreed credit.

## Source files

- `website/collection/collection.js`: popup, form, validation, draft and ZIP export.
- `website/collection/collection.css`: presentation matching the existing warm palette.
- `website/collection/collection-config.js`: public receiver configuration.
- `website/collection_receiver.py`: local receiver and validation.
- `website/collection_inbox.py`: private local entry listing.

After source changes, run `python website/rebuild_frontend.py` and `python build_mockup.py` from the package root. The full dating frontend and existing 30 credited vibe images are included.

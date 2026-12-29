# Working on Reflections on Character and Choice

## Purpose and authority

A personal, evolving book inspired by Marcus Aurelius's *Meditations*: observations about character, choice and living well that are worth returning to and practising. Write for the author's own use, not a generic self-help audience.

- Treat conversations as exploration unless the author explicitly asks to add, revise or save material. Develop an idea collaboratively before polishing it.
- `README.md` is the sole authoritative manuscript. Do not duplicate it in another book or chapter file.
- Before adding a reflection, read related passages. Extend an existing one when the idea fits; create a new entry only when it has a distinct purpose.
- Project planning, contextual mappings and deferred topics belong in [notes/cold-cognition-planning.md](notes/cold-cognition-planning.md), not in the manuscript. A proposed topic is not approval to write it.
- Preserve the author's meaning, experience and degree of certainty. Do not invent personal memories, outcomes, motives, routines or beliefs. Distinguish personal observations from general factual claims.
- Verify the wording and attribution of any book, game or philosophical quotation, and the evidence for material psychological, neuroscience or health claims. Original phrases remain unattributed.

## Editorial voice and structure

- Use plain, contemporary, impersonal reflective language: personal in substance without narrating the author as "I", "you", "he", "she" or "they". Natural pronouns for other subjects are fine. Prefer direct, thoughtful observations over passive phrasing, lectures, motivational slogans or imitation of ancient diction.
- Lead with a clear principle and develop it naturally through related paragraphs. Let each reflection find its own length. Avoid repeated templates, closing restatements, filler, generic advice and exaggerated declarations.
- Start from concrete experience, identify the broader insight, and keep the detail appropriate to its meaning. **Not everything that leaves is a loss** is the model for simplicity and generality: its principle stands without recounting the specific relationship.
- Build necessary distinctions into the opening argument rather than adding a reflexive qualification that reverses it. Acceptance leaves room for action; privacy for honest learning; discipline for rest and enjoyment. Avoid turning a maxim into an absolute factual claim.
- Use the current **Character and Relationships**, **Time and Purpose**, and **Intention and Habits** chapters as style references. **Food and Nourishment** and **Effort and Resilience** are distinct chapters.
- Retain the existing Markdown structure: book title at H1, Guiding Principles, Table of Contents and chapters at H2, numbered reflections at H3 (numbering restarts within each chapter).
- Each chapter and numbered reflection opens with one short, memorable blockquote on its own line, with blank lines around it (`> Phrase.`). Preserve suitable existing phrases; distinguish verified attributed quotations from original reminders. Do not repeat the phrase verbatim in the following prose.
- Keep the Guiding Principles overview and its six themes unless the author approves a considered change. It is an orientation, not a substitute for individual reflections.
- Whenever adding, removing, moving, renaming or renumbering an entry, update the Table of Contents, cross-references and heading anchors in the same commit. Check the chapter and reflection links. Do not unnecessarily rename stable titles.
- Use restrained visual elements: concise tables for genuine comparisons, occasional callouts, small purposeful emojis and useful diagrams. Keep Markdown readable on mobile and in both light and dark mode. Manuscript illustrations live in `assets/illustrations/` with descriptive alt text. Never invent personal scenes for illustration.

## Repository and hosting

- **GitHub:** manuscript, manuscript assets, agent instructions and planning notes only. GitHub Pages was disabled on 2026-12-29; its code, package files and deployment workflow were removed. Do not recreate them.
- **ChatGPT Site:** [Reflections](https://reflections-on-character-and-choice.donal-james-geraghty.chatgpt.site) (project ID `appgprj_6b33eee296708191867f3963e9f73c35`). This is the sole hosted reading experience. Its source, artwork and application code are managed separately in ChatGPT Sites; do not copy them into this repository.
- **Required two-part reflection workflow:** whenever the author explicitly asks to add, revise, move, rename or remove a reflection, complete both the manuscript and website updates in the same task. The author has standing approval for this scoped synchronization and publication of the existing private Site; no separate approval is needed. Exploratory discussions and planning-only changes do not trigger publication.
  1. Edit the authoritative `README.md` first, preserving editorial rules and validating numbering, opening phrases, internal links and the Table of Contents. Commit the change to the manuscript repository; use the committed revision for the Site.
  2. Open the existing ChatGPT Site (project ID above) using its supported source workflow. The reader attempts to fetch the latest public GitHub manuscript at runtime, but this is not a substitute for synchronization: regenerate `dist/content.js` from the exact committed `README.md` using the Site’s `dist/parse.js` (`parseManuscript`) and serialize its result as the default export. Never hand-edit the generated fallback or recreate the former GitHub Pages build. Preserve the parser’s validation and the authoritative single manuscript.
  3. Review the affected contextual mappings (`dist/categories.js`), reading aids and other title/route references; update them where relevant, especially when adding, moving, renaming or removing reflections. Ensure all references resolve and keep the contextual index in the planning note accurate. Do not invent associations, personal experiences or duplicate reflections just to populate a feature.
  4. Validate the regenerated manuscript and affected Site navigation and mappings. Publish the updated version of the same ChatGPT Site, preserving its private audience, URL, artwork, icon and stateless design. Verify successful deployment and, when possible, that the changed reflection is visible in the hosted reader. Report any verification limit honestly.
  5. Report both the manuscript commit/passage and published Site outcome. If Site access, tools or deployment are unavailable, save the approved manuscript edit and explicitly report that the Site update remains pending; do not claim the work is fully synchronized. Resume that pending update when access returns.
- Runtime retrieval has not yet been verified in a signed-in browser. The generated fallback must therefore remain aligned with the manuscript on every reflection change, even if runtime retrieval works.
- Site direction: a stateless illustrated book, not a productivity app or AI assistant. No custom accounts, database, saved journals, reading history, streaks, analytics or LLM integration. The platform's private owner sign-in is separate from application state.
- The six situational categories, Quick/Guided Pause, morning and evening readings, and the complete manuscript are established. The Thought Cabinet was retired on 2026-12-29 at the author's request; do not restore the feature, per-reflection panels or its navigation without explicit approval. Preserve the ten original **Interior Landscape** artworks and the quiet interface. Motto: **Prepare with intention. Act with reason. Reflect with honesty.**
- For editorial changes, check headings, opening phrases, internal links and chapter numbering. No GitHub website build or automated test suite is needed. The required reflection synchronization workflow above authorises updating and publishing the existing private Site; all other Site changes, audience changes, tracking or scope expansion still require explicit authorisation.
- Dot's morning routine reads the manuscript. Do not change the routine just because the hosting arrangement changed.

Keep manuscript edits focused. After editing, briefly report what changed and link to the relevant passage. For uncertainty affecting the meaning, ask the author rather than filling the gap.

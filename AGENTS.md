# Working on Reflections on Character and Choice

## Purpose and authority

A personal, evolving book inspired by Marcus Aurelius's *Meditations*: observations about character, choice and living well to return to and practise. Write for the author's own use, not a generic self-help audience.

- Treat conversations as exploration unless the author explicitly asks to add, revise or save material. Develop an idea collaboratively before polishing it.
- `README.md` is the sole authoritative manuscript. Do not duplicate it in another book or chapter file.
- Read related passages before making changes. Extend an existing reflection when the idea fits; create a new one only when it serves a distinct purpose.
- Keep exploratory and deferred topics in [ideas.md](ideas.md). A proposed topic is not approval to write it.
- Preserve the author's meaning, experience and degree of certainty. Do not invent personal memories, outcomes, motives, routines or beliefs. Ask when uncertain about meaning.
- Verify attributed book, game and philosophical quotations and material psychological, neuroscience or health claims. Distinguish original writing from quotations and personal observations from general factual claims.

## Editorial voice and structure

- Use plain, contemporary, impersonal reflective language: personal in substance without narrating the author as "I", "you", "he", "she" or "they". Natural pronouns for other subjects are fine.
- Start from concrete experience, identify the broader insight and retain only details that serve it. Lead with a clear principle and develop it naturally; let each reflection find its own length.
- Avoid lectures, generic advice, motivational slogans, ancient diction, repeated templates, stock phrases, redundant conclusions and exaggerated declarations.
- Draw inspiration from the introspective, melancholic atmosphere of *Disco Elysium*, particularly the compassionate resolve associated with Volition. Seek a balance between vulnerability, quiet determination, self-respect and philosophical clarity. Favour original, memorable imagery without imitating the game's dialogue or sacrificing the author's own voice. Allow melancholy where it serves the reflection; do not force it into every passage.
- Build necessary distinctions into the argument rather than adding a reflexive qualification that reverses it. Acceptance leaves room for action; privacy for honest learning; discipline for rest and enjoyment.
- Use **Not everything that leaves is a loss** as a model for simplicity and generality. **Character and Relationships**, **Time and Purpose**, and **Intention and Habits** are useful style references. Keep **Food and Nourishment** and **Effort and Resilience** distinct.
- Keep the existing Markdown structure: book title at H1; Guiding Principles, Table of Contents and chapters at H2; numbered reflections at H3 (numbering restarts within each chapter).
- Open every chapter and numbered reflection with one short, memorable blockquote on its own line, with blank lines around it. Preserve suitable existing phrases; do not repeat them verbatim in subsequent prose.
- Keep the six Guiding Principles unless the author approves a considered change. They orient the reader, rather than replace individual reflections.
- Update the contents, anchors and cross-references whenever a heading is added, removed, moved, renamed or renumbered. Preserve stable titles where possible.
- Keep visual elements restrained, purposeful and readable on mobile and in both light and dark mode. Use descriptive alt text for illustrations; the book's artwork is versioned in `website/dist/assets/`. Never invent personal scenes for illustration.

## Repository and reader

- GitHub contains the manuscript, instructions, deferred ideas, and the complete versioned website source under `website/`. GitHub Pages is disabled; do not re-enable it or add a GitHub Pages deployment workflow.
- [Reflections](https://reflections-on-character-and-choice.donal-james-geraghty.chatgpt.site) is the sole hosted reading experience (ChatGPT Site project ID `appgprj_6b33eee296708191867f3963e9f73c35`). The production Site has a separate source repository; `website/` in GitHub is the canonical versioned copy of its deployable source, including artwork and hosting manifest. Keep both trees identical for approved changes. GitHub commits do not automatically deploy the Site. Never store Site credentials in GitHub.
- To preview the static reader locally, run `python3 -m http.server 8000 --directory website/dist` from the repository root and open `http://localhost:8000`. No build or dependencies are required.
- Preserve the private audience, URL, icon, established artwork and stateless design. It is an illustrated book, not a productivity app or AI assistant; no custom accounts, database, saved journals, reading history, streaks, analytics or LLM integration.
- The homepage is the illustrated contents: compact title, motto, Guiding Principles and nine chapter entrances. Chapters open their reflection galleries; each full reflection has a small portrait and simple back/previous/next navigation.
- Motto: **Prepare with intention. Act with reason. Reflect with honesty.**
- The former Prepare, Pause and Reflect practices are incorporated into **Make decisions in moments of clarity**, **Pause between the event and the judgement**, and **Begin with intention, end with reflection**. Do not revive separate practices, contextual menus, search, a large introductory banner, Thought Cabinet, abbreviated reflections or supplementary reading modes without explicit approval.
- Keep `#/read` as a home alias and preserve existing chapter/reflection routes. Retired practice and situational URLs may resolve to existing reflections or the contents, but must not expose retired UI.
- Dot reads the manuscript each morning; do not change that routine.

## Required manuscript and Site synchronization

For every explicitly approved reflection addition, revision, move, rename or removal, complete the manuscript, GitHub website source and published Site updates in the same task. Standing approval covers this scoped synchronization and publication of the existing private Site; other Site changes, audience changes, tracking and scope expansion require explicit approval. Exploration and planning-only edits do not trigger publication.

1. Edit and commit `README.md`. Validate reflection numbering, opening phrases, internal links and contents; use the exact committed revision for the Site. No GitHub website build or automated test suite is needed.
2. Open the existing Site through its supported source workflow and compare its tracked source with `website/` before editing. Reconcile any unexpected differences instead of overwriting them. Regenerate `website/dist/content.js` from the committed README using `parseManuscript` in `website/dist/parse.js`, serializing the result as its default export. Never hand-edit the generated fallback. Runtime GitHub retrieval is not a substitute for synchronization; production owner-signed-in retrieval has not yet been verified. All remaining `dist/` paths below are relative to `website/` in GitHub or the root of the Site checkout.
3. Review affected legacy deep links (`dist/categories.js`), title/route references and Guiding Principles links. Maintain existing routes and update affected mappings; do not create new associations just to populate retired features.
4. Maintain `dist/reflection-art.js`: every reflection needs one unique, existing portrait painting. Keep the existing painting on text edits; rekey and move assets when routes change; remove orphaned assets only when a reflection is removed. New reflections require original artwork; if generation is temporarily unavailable, report it as pending and finish when possible. Never permanently substitute repeated chapter art.
5. Validate regenerated content, affected navigation and legacy links, artwork uniqueness and existence, gallery links and responsive presentation. Commit the complete updated `website/` source to GitHub and synchronize its tracked files into the existing Site checkout through the supported workflow, including deletions. Confirm their tracked file contents match before publishing the same private Site. Verify deployment and, when possible, the changed reflection in the hosted reader.
6. Report the manuscript commit/passage, website source commit, Site outcome and any verification limits. If Site access or deployment is unavailable, save the approved manuscript edit and explicitly report synchronization as pending; resume when access returns.

For approved website-only changes, follow the same compare, edit, validate, commit, synchronize and publish process, without changing the manuscript unless needed. Preserve the hosting manifest and existing private Site identity.

## Illustration direction

Preserve the ten original Interior Landscape artworks and six illustrated Guiding Principles. The revised individual reflection portraits use restrained semi-abstract, faceted oil painting: recognizable symbolic forms emerge from broad, fractured impasto planes and darkness. Preserve each reflection’s distinct subject, colour family and composition; avoid photographic realism, total nonrepresentational abstraction, excessive colour and repeated motifs. The approved Volition and Acceptance cover paintings in `artwork/print/cover/` establish the visual direction. No text in paintings.

- Reflection portraits: 4:5, darker lower area for title overlays, optimized WebP (480×600 baseline), lazy-loaded in galleries; store in `dist/assets/reflections/<chapter-slug>/`. Retain higher-resolution print masters (same paths and filenames) under `artwork/print/reflections/<chapter-slug>/`. For new or revised portraits, save both versions; use the print masters for the illustrated print edition.
- Chapter palettes: Time and Purpose — gold/ochre/charcoal; Intention and Habits — ember/steel; Judgement and Inner Freedom — midnight blue/slate; Change and Learning — violet dusk; Character and Relationships — muted rose/plum; Simplicity and Restraint — burnt copper; Effort and Resilience — ochre/olive; Food and Nourishment — earth/amber; Rest and Recovery — quiet indigo.
- Guiding Principles: preserve six landscape paintings alongside text and related-reflection links, mapped by theme title in `dist/principle-art.js`, stored as 600×400 WebP in `dist/assets/principles/`. Rekey when an approved title changes.

Keep edits focused. After editing, briefly report what changed and link to the relevant passage.

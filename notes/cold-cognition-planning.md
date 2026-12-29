# Deferred planning: rational self-governance and contextual reading

Status: the ChatGPT website was explicitly approved and built on 2026-12-29. Deferred philosophical topics remain exploratory and are not approved manuscript changes.
Recorded 2026-12-29. Companion to README.md.

## Purpose

Treat rational self-governance as the overarching philosophy, cold cognition as a practical framework, and reflections as accumulated wisdom to recall before, during and after decisions. Feelings may supply information without deciding our actions. Consider present needs and new evidence rather than obeying earlier intentions blindly.

Seven principles: awareness, delay, precommitment, self-distancing, physiological maintenance, decision economy, reflection.

Three stages: prepare before difficulty; govern judgement during it; reflect afterwards. Study informs all three.

## Agreed website direction

An interactive book, not a productivity application or AI assistant. GitHub README.md is the sole manuscript. A second contextual index helps a reader find an existing passage when it is needed.

- Completely stateless: no accounts, database, persistent preferences, histories, stored journal entries, scores, streaks or analytics.
- No LLM. Curated mappings and simple rule-based selection; multiple passages may match a situation. Rotate or choose another passage without persistent history.
- Mobile-first, quiet, timeless typography, restrained visual frameworks; no dashboards or clutter.
- Main experience: choose a situation, retrieve a relevant reflection quickly (ideally two taps), show its existing opening reminder and a way to read its full passage or another perspective.
- Morning and evening practices are guided readings and mental exercises, not forms to complete.
- Preserve full manuscript reading and the existing Thought Cabinet for deeper study.
- No new manuscript reflections or significant site changes until explicitly requested. The author wants to measure twice, write once.

## Proposed contextual index (71 existing numbered reflections)

These are proposed primary associations checked against README.md on 2026-12-29 (blob ccebf008114edb1863ca559350e1c0cbf0e32ba9). Each reflection is represented once as a primary association; secondary links are encouraged where genuinely relevant. Preserve titles and stable manuscript anchors. Validate against the latest README before implementation. This index is planning material, not the book.

### Judgement (14)

- My judgement may be compromised: Make decisions in moments of clarity; Pause between the event and the judgement; Remember what experience has taught.
- I am overthinking: Above the clouds; Examine the weight added by judgement; The great, unceasing disco of the mind.
- I am worrying about things outside my control: Recognise what is up to us; Do not carry the weight of the world.
- I am struggling with change: Make room for a new beginning; Not everything that leaves is a loss; Accept that time moves forward.
- I am dwelling on the past: The road not taken; Let regret become wisdom; Wisdom comes with time.

### Desire and restraint (14)

- I am experiencing a strong desire: Seek mastery over desire; Find freedom from excess; Keep appetite within the bounds of choice.
- I am considering a purchase: Begin with a budget; Wanting less is often easier than acquiring more; Simple living leaves more room for good living.
- I am choosing what to eat: Consider how long pleasure lasts; Consider the hours after a meal; Decide meals while the mind is relaxed.
- I am reconsidering my eating habits: Give weight to what has worked; Review what actually happens; Keep an honest record of food; Make eating well easier to sustain; Shop with a plan.

### Effort and discipline (15)

- I am procrastinating: If nothing changes, nothing changes; Embody the philosophy; Remember how it feels afterwards.
- I lack motivation: Build systems that support the intention; Create a vision of the future self; Prepare the environment.
- I am facing difficulty: Endurance is easier when the purpose is clear; Prepare for obstacles; Turn obstacles into opportunities.
- I feel discouraged by my progress: Allow the awkwardness of learning; Give ambitious goals a realistic pace.
- I am considering exercise: Build through progressive overload; Give aerobic fitness a central place; Arrange training in advance; Train beyond comfort.

### Character and relationships (13)

- I am about to respond emotionally: Take time before responding; A calm mind is a stronger fortress than anger; Meet this moment with reason and good character.
- I am seeking approval: Do not live in the minds of others; Do not depend on recognition; Let a decision stand on its own.
- I am about to speak: Speak about others with care; Share with discernment; Speak with purpose, not compulsion.
- I want to act with good character: Let repeated actions define identity; Let kindness be the baseline; Never arrive empty-handed; Contribute to the conversation worth having.

### Time and purpose (8)

- I am lacking direction: Know the destination; Do things with intention.
- I am wasting time: Avoid the space between work and rest; Live while life is yours; Life is long enough when it is used well.
- I am struggling to be present: Value the life that is here.
- I am reconsidering my priorities: Choose how far to pursue mastery; Begin with intention, end with reflection.

### Rest and recovery (7)

- I am mentally or physically exhausted: Rest is not wasted time; Give sleep the priority it deserves.
- I feel guilty about leisure: Let leisure be leisure.
- I am struggling to switch off: Allow the mind to settle before bed.
- I want to improve my rest: Keep a consistent sleep schedule; Prepare the environment for rest; Protect sleep through daytime choices.

## Deferred philosophical topics

Discuss these individually with the author. Check related passages first; extend existing ones rather than create redundant sections where appropriate. These are exploratory ideas, not approved additions:

- Awareness: recognising when emotions, stress, fatigue, hunger or other states are influencing judgement.
- Self-distancing: examine a decision from another person's perspective; ask what advice would be given to someone else.
- Decision economy: reduce avoidable decisions without claiming willpower is a literal finite resource.
- Delay: recognise the feeling of urgency and create distance from nonessential impulses; distinguish real urgency from emotional urgency.
- Rational flexibility: reconcile precommitment with meaningful changes in circumstances and new evidence.

Do not turn this into a doctrine of emotion suppression, forced restraint or rigid adherence to earlier plans. Distinguish philosophical proposals from empirical claims and verify attributed quotes and psychological or neuroscience claims before publication.

## Deferred agent work

- [ ] Review and refine situational labels with the author; avoid wording that assumes the correct action.
- [ ] Confirm primary mappings, add secondary mappings (e.g. Make decisions in moments of clarity also fits emotional responses, food and financial choices), and check there are no missing or stale titles.
- [ ] Decide final navigation and morning/evening reading formats.
- [ ] Review existing GitHub Pages implementation and Thought Cabinet (site/src/content/cabinet.js and explorers.js); preserve useful existing features.
- [ ] Establish a verified GitHub-to-ChatGPT Site synchronisation strategy without duplicating manuscript maintenance. A separate ChatGPT Site was not found when checked on 2026-12-29.
- [ ] Set visual identity and review a mobile-first prototype before building.
- [ ] Implement and verify the stateless site only after instruction from the author. Preserve manuscript and existing published GitHub site.
- [ ] Discuss deferred philosophical topics before adding any prose to README.md.

This note is an agent handoff. The manuscript remains unchanged.

## Implementation decision (2026-12-29)

- Private ChatGPT Site: https://reflections-on-character-and-choice.donal-james-geraghty.chatgpt.site.
- Site ID: `appgprj_6b33eee296708191867f3963e9f73c35`.
- Existing GitHub Pages source/build workflow removed in favour of ChatGPT hosting; the repository retains the manuscript and its literary illustration.
- Stateless interactive book with Pause (quick/guided five questions), six situational categories, morning preparation, evening examination, full book, and Thought Cabinet/reading aids. Original artwork: The Interior Landscape, ten paintings. Motto: Prepare with intention. Act with reason. Reflect with honesty.
- Manuscript retrieval: fetch current public README.md from GitHub, validate its structure, and fall back to the bundled manuscript if retrieval or validation fails. New entries are readable from the manuscript; manually curate new situational associations and Thought Cabinet content when requested.
- Live browser verification requires owner sign-in; deployment and content validation succeeded. GitHub Pages hosting was separately disabled on 2026-12-29 in the repository settings (publishing branch set to None; GitHub confirmed Pages is disabled).

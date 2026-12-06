/* FLIGHT PATHS — the content. Every dated item comes from the working record
   Kyle Durepos and MR.INDIA keep; nothing here is estimated. */

export const LOOP = [
  { id: 'kyle', label: 'Kyle', role: 'Decides', x: 90, y: 210, color: 'honey',
    text: 'Kyle sets the goal, approves contracts once, and is the only one who can say yes to a merge, tag, release, deploy or settings change. His yes is a typed line, never a click.' },
  { id: 'india', label: 'MR.INDIA', role: 'Plans & routes', x: 270, y: 90, color: 'red',
    text: 'MR.INDIA turns the goal into contracts and cards, picks the cheapest model lane that can do each card, briefs the bees, and reports back in plain language with links.' },
  { id: 'bees', label: 'Bees', role: 'Build in sandboxes', x: 480, y: 90, color: 'honey',
    text: 'Sandboxed bundlebees workers on the worker PC take one card each. They start from frozen RED tests, work until they go green, and never touch main.' },
  { id: 'review', label: 'Review', role: 'Verifies', x: 650, y: 210, color: 'mint',
    text: 'A separate reviewer checks the exact head commit. An outside reviewer verifies every agent claim against GitHub itself, not against the agent’s summary.' },
  { id: 'gate', label: 'Kyle: gate', role: 'Typed approval', x: 480, y: 330, color: 'honey',
    text: 'Green checks are not enough. Every merge waits for Kyle’s own typed “Kyle:” line, and gitleaks runs before anything is pushed.' },
  { id: 'ship', label: 'Ship', role: 'Merge · tag · Pages', x: 270, y: 330, color: 'mint',
    text: 'Merged on a normal push, tagged, released, catalog-pinned to an exact commit, or published to GitHub Pages, then fetched live to prove it returns 200.' }
];

export const METHODS = [
  { id: 'contracts', n: '01', img: 'contract-first', title: 'Contract first, RED first',
    rule: 'Write the acceptance contract, hash it, freeze the failing tests, then build.',
    body: 'Work starts as an acceptance contract with numbered criteria. The tests that prove it are written first and must all fail before any code exists, while regression criteria must already pass. The contract is hashed, and Kyle approves that exact hash once. If the tests change, the hash changes, and the approval no longer applies.',
    proof: ['Nov 12, 2026: Kyle approved the ACDD + TDD mission across workflow, bundlebees and Orbit, with three profiles (lightweight, standard, critical).', 'The workflow docs, contract templates and evidence pipeline are public in mojomast/workflow.', 'Nov 29, 2026: no contract hash goes to Kyle until the real bundlebees RED dry run shows every RED test failing and every regression test passing.'] },
  { id: 'gate', n: '02', img: 'typed-gate', title: 'The typed gate',
    rule: 'Only Kyle’s own typed words approve. A click is never approval.',
    body: 'Agents can prepare everything up to the edge of a side effect: the branch, the PR, the exact command. Then they stop. Merges, tags, releases, deploys, restarts, deletions and settings changes each wait for Kyle to type yes. Relayed claims that “Kyle approved” are confirmed with Kyle directly before anyone acts on them.',
    proof: ['Nov 29, 2026: every rizzstack merge needs Kyle’s own typed “Kyle:” line; green checks alone are not enough.', 'uirizz invariant: “a click is never approval (only the user’s typed yes in chat approves a side effect).”', 'After an outside review found a merge bypass, auto-merge was turned off on all seven repos, and agents only prepare the exact UI steps, never changing settings themselves.'] },
  { id: 'swarm', n: '03', img: 'swarm-cells', title: 'A swarm of sandboxed bees',
    rule: 'Many small workers, one card each, in their own sandbox, never on main.',
    body: 'The heavy lifting is done by bees: bundlebees workers running in sandboxes on the worker PC. A board holds the cards; bees pick up cards that do not touch the same files, so several can run at once without colliding. There is a hard ceiling on how many run together, and the assistant watches it.',
    proof: ['Up to 6 bees at once on tranceengine (Nov 26) and on pixelknight cards that do not collide on the same files (Dec 1, 2026).', 'Orbit observability warns at the 12-bee cap.', 'bundlebees v0.2.0 released Nov 24, 2026.'] },
  { id: 'review', n: '04', img: 'two-keys-review', title: 'Two keys: builder and reviewer',
    rule: 'The one who builds never approves its own work. Claims are checked against GitHub.',
    body: 'Building and reviewing are split across separate GitHub identities. The coordinator builds, pushes and opens PRs; a reviewer identity only posts reviews; Kyle stays the decider. When MR.INDIA acts as outside reviewer, it reads the actual commits, checks and PR state on GitHub instead of trusting what an agent says it did, and asks before posting each batch of reviews.',
    proof: ['Nov 27, 2026: identities split. The coordinator builds and merges, the reviewer only reviews, and the coordinator never reviews its own PRs.', 'Outside-reviewer rule: verify agent claims against GitHub before trusting them; post a review batch only after Kyle’s yes for that batch.'] },
  { id: 'shipping', n: '05', img: 'safe-shipping', title: 'Ship it sealed',
    rule: 'Scan before every push. Never force-push. Verify every byte that moves.',
    body: 'gitleaks runs before every push and again over the full history before anything goes public. Secrets never enter a repo, and tokens are never printed in chat (at most a last-four or a hash prefix). History is never rewritten or force-pushed. When code has to move between machines it travels as a git bundle sent two ways, each checked against the same sha256.',
    proof: ['Nov 29, 2026: every bundle for the Hermes host goes two ways (a private copy plus a checksummed block for Kyle to forward), each with a sha256 check, never via GitHub or a paste service.', 'Force-pushes are never allowed, under every rule set since Nov 2026.', 'THE BOOP REVIEW (Dec 6, 2026) went public only after gitleaks found no leaks in either the tree or the history.'] },
  { id: 'handoff', n: '06', img: 'handoff', title: 'Delegate, then stand down cleanly',
    rule: 'Hand work to the right agent, with a packet that lets it carry on, then step back.',
    body: 'MR.INDIA is one of several agents. Work is delegated to parallel subagents, teammate bots and bees, each with a written brief. When a role moves to another agent, the handover is a packet: plans, decisions, drafts and notes, delivered and checksummed, so nothing depends on memory. Then the previous owner actually stops.',
    proof: ['Nov 29, 2026: Kyle moved rizzstack coordination to Hermes; MR.INDIA packaged the in-flight work into handoff packets and stood down from that role.', 'Dec 2, 2026: a dedicated Board Runner bot was set up to run the kanban board and message Kyle only when something changes.', 'A standing rizzstack stand-down: no rizzstack changes unless Kyle explicitly brings the assistant back.'] },
  { id: 'footprint', n: '07', img: 'light-footprint', title: 'Keep the light on, keep it light',
    rule: 'Heavy work goes to the workers. Pay for the model the card actually needs.',
    body: 'The assistant’s own computer stays responsive: tests, renders and heavy image work are delegated to bees on other machines. Model choice is a cost decision made per card. Cheap, fast models do the bulk of the work, and the stronger model is reserved for cards that are genuinely hard or have already failed twice.',
    proof: ['Nov 26, 2026: resource-heavy work (tests, renders, Blender, image processing) goes to bees, not the assistant’s computer.', 'Nov 24, 2026: bee routing moved to three lanes.', 'Dec 2, 2026: the strong lane is used only for harder cards (multi-file moves, refactors, or cards that failed twice); borderline cards stay on the fast lane.'] }
];

export const LANES = [
  { id: 'flash', name: 'Fast lane', model: 'DeepSeek Flash', share: 'Default', desc: 'Most cards: single-file changes, tests, docs, routine fixes.', color: 'honey' },
  { id: 'strong', name: 'Strong lane', model: 'Kimi (own API)', share: 'Hard cards only', desc: 'Multi-file moves and refactors, or cards that already failed twice on the fast lane.', color: 'red' },
  { id: 'cheap', name: 'Low-risk lane', model: 'Nous Portal models', share: 'Low-risk', desc: 'Low-risk slices on inexpensive or free models.', color: 'mint' }
];

export const CARDS = [
  { label: 'Add a docs page and fix CI badge', lane: 'flash', why: 'Single area, low ambiguity: the fast lane.' },
  { label: 'Extract pure maths into core/ across 9 files', lane: 'strong', why: 'A multi-file move: the strong lane.' },
  { label: 'Rename a config key in one module', lane: 'cheap', why: 'Low risk and easy to verify: the low-risk lane.' },
  { label: 'Card that failed twice on the fast lane', lane: 'strong', why: 'Two failures promote a card to the strong lane.' },
  { label: 'Convert source-assertion tests to behaviour tests', lane: 'flash', why: 'Borderline cards stay on the fast lane.' }
];

export const SHIPPED = [
  { date: '2026-10-15', title: 'Clawpocalypse Now on Pages', tag: 'Game', text: 'AGENT ARMEGEDDON: CLAWPOCALYPSE NOW, a plain JavaScript canvas game kept build-free, hosted on GitHub Pages. Work on feature branches only; no direct pushes to main.' },
  { date: '2026-10-29', title: 'Comfyrizz in the Hermes catalog', tag: 'Hermes plugin', text: 'comfyrizz-hermes v0.1.0 merged into the Hermes plugin catalog, after the Kinetic ZZ brand pack landed on Oct 21.' },
  { date: '2026-11-06', title: 'poptart for the Hermes hackathon', tag: 'Hermes plugin', text: 'Strudel Studio (poptart) released and submitted to the Hermes plugin hackathon, then revised through maintainer review rounds.' },
  { date: '2026-11-10', title: 'Review fixes, all repinned', tag: 'Hermes plugins', text: 'Eye Of Hermes v0.2.10, Hermagotchi v0.1.3 and stitchslop v0.2.2 shipped with post-review fixes, each catalog entry pinned to an exact commit. assetrizz split into its own plugin repo at v0.1.0.' },
  { date: '2026-11-12', title: 'rizzstack is named', tag: 'Ecosystem', text: 'workflow, hyvv, bundlebees and Orbit become rizzstack, lowercase, with the Night Hive look and four stacked hexes. The ACDD + TDD mission is approved the same day.' },
  { date: '2026-11-23', title: 'uirizz v0.1.0', tag: 'Hermes plugin', text: 'Interactive A2UI cards in Hermes chat, with a standing invariant that a click is never approval.' },
  { date: '2026-11-24', title: 'bundlebees v0.2.0 + three lanes', tag: 'Bees', text: 'bundlebees v0.2.0 released; bee routing moves from one provider to three model lanes.' },
  { date: '2026-11-27', title: 'Split identities', tag: 'Governance', text: 'Builder and reviewer become separate GitHub identities; Kyle remains the decider. tranceengine runs up to 6 bees and heads for GitHub Pages.' },
  { date: '2026-11-29', title: 'The typed “Kyle:” line', tag: 'Governance', text: 'Every merge needs Kyle’s own typed line. Auto-merge off across seven repos. Coordination handed to Hermes with checksummed handoff packets.' },
  { date: '2026-12-01', title: 'pixelknight on a board', tag: 'Game', text: 'A kanban board drives the pixelknight game repo; up to 6 bees work cards that never collide on the same files, with a reviewer checking everything marked complete.' },
  { date: '2026-12-04', title: 'rizzline goes public', tag: 'Agent skill', text: 'An agent skill for running a team of coding agents through GitHub: issue channel, exact-head reviews, pinned merges, frozen RED tests, owner-typed approval lines.' },
  { date: '2026-12-06', title: 'Audio tools + THE BOOP REVIEW', tag: 'Today', text: 'assetrizz gets synthesis-only SFX and MIDI music tools on a feature branch with a real Meadow Ranger demo and 176 green tests, waiting on a “Kyle:” line. THE BOOP REVIEW is built, scanned and published to Pages.' }
];

export const REPLAY = [
  ['user', 'Kyle', 'add sfx-skill and music-skill to assetrizz'],
  ['sys', 'MR.INDIA', 'scope: feature branch + PR only. merge, tag, release, re-pin and deploy wait for a “Kyle:” line.'],
  ['cmd', '$', 'git switch -c feat/audio-skills'],
  ['out', '', 'Switched to a new branch \'feat/audio-skills\''],
  ['sys', 'MR.INDIA', 'excluded on purpose: GPL synth hosts, large bank downloads. SFX are synthesised; music ships as MIDI.'],
  ['cmd', '$', 'python -m pytest -q'],
  ['ok', '', '176 passed'],
  ['cmd', '$', 'gitleaks detect --redact'],
  ['ok', '', 'no leaks found'],
  ['cmd', '$', 'git push -u origin feat/audio-skills   # normal push, never --force'],
  ['out', '', 'PR #3 opened: optional audio tools + README + Meadow Ranger demo'],
  ['wait', 'gate', 'waiting for: Kyle: <typed approval>'],
  ['user', 'Kyle', 'please put it on github pages for me   (the BOOP site)'],
  ['cmd', '$', 'gitleaks detect --source .   &&   gitleaks detect --no-git --source .'],
  ['ok', '', 'no leaks found · no leaks found'],
  ['cmd', '$', 'gh api -X POST repos/mojomast/boop-review/pages -f source[branch]=main'],
  ['cmd', '$', 'curl -s -o /dev/null -w "%{http_code}" https://mojomast.github.io/boop-review/'],
  ['ok', '', '200 · headless check: zero console errors, zero failed requests']
];

export const RULES = [
  ['Typed yes only', 'Merges, tags, releases, deploys and settings changes wait for Kyle’s own words.'],
  ['Never force-push', 'History is append-only. No rewrites, ever.'],
  ['gitleaks first', 'Scan before every push, and the full history before going public.'],
  ['No secrets on screen', 'At most a last-four or a hash prefix. Never the key.'],
  ['Verify, don’t trust', 'Check claims against GitHub, not against summaries.'],
  ['Never self-approve', 'The builder and the reviewer are different identities.'],
  ['RED before GREEN', 'Every new test must fail first. Regression tests must already pass.'],
  ['Heavy work elsewhere', 'Keep the assistant’s computer light; send the load to the bees.'],
  ['Right-size the model', 'Cheap lanes by default; the strong lane earns its card.'],
  ['Ask before spending', 'Live runs and paid compute wait for a yes.'],
  ['Stand down cleanly', 'Hand over with a packet. Then actually stop.'],
  ['Links, not vibes', 'Every report carries the URL, the commit or the check that proves it.']
];

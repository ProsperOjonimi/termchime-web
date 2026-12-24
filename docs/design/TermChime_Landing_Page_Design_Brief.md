# TermChime — Landing Page Design Brief
**Give your terminal a voice.**

Prosper Joseph Ojonimi | Product design and implementation brief | v1.0 | 23 December 2026

Status: proposed visual direction for review. Build the marketing site locally in a separate repository (`termchime-web` is the suggested name). The CLI product will be built later, independently, using the free coding workflow. Codex may be used for the website. No deployment, publication, or CLI development is authorized by this brief.

## 01 | Product positioning and scope

TermChime is an intended free, open-source voice layer for existing terminal-based AI coding agents. It is not another model, terminal emulator, hosted coding service or agent orchestrator. The first release targets Windows and OpenCode; other integrations and platforms are future research, not current compatibility claims. The developer speaks, sees the transcription, chooses to submit it, reads the agent's reply and can hear a spoken version. The agent stays responsible for code and native permission checks. The written conversation remains visible. The developer can stop, mute or type instead.

**Audience:** engineers already using terminal coding agents, especially developers who prefer to talk through a decision, review a change or ask a follow-up without typing a long instruction. The most important value is a natural two-way conversation while keeping the engineer in control. Do not position it merely as dictation, a productivity hack, or permissionless automation.

**The page's job:** in the first five seconds, establish what TermChime is and demonstrate the two-way experience visually. Then explain why it is different, show the intended workflow, answer privacy and compatibility questions and provide a specific next step. Make the page credible to an engineer, not just impressive to a designer.

**Local build boundary:** no public launch or coming-soon banner required at this stage. Use clearly marked illustrative conversations (e.g. “Example conversation”) and planned capabilities. No live microphone, agent connection, account, signup form, server, database, payments, fake downloads, fabricated GitHub stars, endorsements, benchmark claims or false release claims. The hero is a designed HTML/CSS demonstration; it is not an actual product screenshot. When the CLI works, substitute real terminal captures, verified install instructions, repository and documentation links. Do not invent npm package names, version numbers or shortcuts.

## 02 | Reference research and conclusions

Public primary sources consulted on 23 December 2026. The six named visual references below were inspected in a live browser at the stated viewport; the remaining references were read as their official product pages or repositories. These are design observations and interpretations, not claims that TermChime already matches those tools.

### Visual references (inspect again before implementation)

- **OpenCode** — https://opencode.ai/ — desktop 1363 × 936. Restrained white canvas, numbered navigation, monospace headline (approximately 54 px with 56.5 px line-height in the observed viewport), black product panels and direct install actions. Adapt: respect developer literacy, use monospace for technical content, make the product visible early. Avoid: copying its pixel wordmark, navigation system or four-product carousel. Our narrower product needs one demonstration, not a platform catalog.
- **Warp Terminal** — https://www.warp.dev/terminal — desktop 1363 × 936. Large left-aligned semi-mono heading, faint gridded background, strong download action and an editorial product figure. Adapt: precise type hierarchy, deliberately aligned margins, product-specific figure caption. Avoid: copying the black pill navigation, yellow CTA or enterprise marketing and customer logos.
- **OpenMimir** — https://openmimir.com/claude-code-voice — desktop 1363 × 936. Dark background, compact centered editorial column, simple green voice motif and a prominent captioned video. Adapt: immediately distinguish spoken replies from speech-to-text; use one understandable demonstration. Avoid: its teal ring identity, hands-free promises and multi-agent scope. Its own implementation uses a cloud voice model; TermChime's intended local speech path is a separate choice.
- **Fono** — https://fono.page/ — narrow 500 × 868. Short bold centered headline, plain-language subheading, an install snippet and full-width action; the product preview begins just below the fold. Adapt: give the value and a concrete interaction before feature detail; make narrow layouts comfortable. Avoid: its dominant red accent, copied command or broad personal-assistant positioning.
- **Ghostty** — https://ghostty.org/ — narrow 500 × 868. A single dark terminal frame, text-art identity and two simple actions. Adapt: treat the terminal as the central visual object, not a stock illustration. Avoid: its ghost artwork or terminal-emulator claims.
- **Wispr Flow** — https://wisprflow.ai/ — narrow 500 × 868. Cream editorial background, expressive mixed typography, single action, speech mark along a curving transcript. Adapt: show voice as a human interaction, not abstract AI power. Avoid: its waveform logo, serif styling, colors, speed claims or dictation-only message.

### Category references (official content reviewed)

- **Parlar** — https://github.com/agent-sh/parlar — voice exchange with established coding agents while transcripts, diffs and tool activity remain visible. Lesson: explicitly show the developer's speech, the agent response and preserved terminal control; don't imply TermChime invented the category.
- **OpenMimir** — https://github.com/openmimir/openmimir — conversation across coding sessions, including OpenCode, with approval prompts. Lesson: distinguish the planned single supported integration, push-to-talk and local speech goals rather than claiming broad compatibility.
- **Fono for coding agents** — https://fono.page/voice-coding-agents/ — explains voice input/output tools and agent integration directly. Lesson: explain the relationship between speech layer and existing agent without implying TermChime replaces it.
- **Starship** — https://starship.rs/ — succinct product proposition, compatibility details and practical installation steps. Lesson: publish accurate platform-specific commands only after the distribution method is approved and tested.
- **Charm / Gum** — https://charm.land/ and https://github.com/charmbracelet/gum — polished terminal-native product demonstrations. Lesson: use the visible command-line behavior itself as visual evidence; later record an actual session rather than a decorative dashboard.

**Synthesis:** the best references make the tool itself the proof. TermChime should be a small, precise, editorial site: technical enough to earn trust, human enough to make speaking to an agent feel natural. Use one hero demonstration, a deliberate narrative, restrained interactions and accurate scope. No imitation, downloaded competitor artwork, invented statistics, generic multidimensional AI graphics or unnecessary component grid. The practical opportunity to validate is push-to-talk, open-source, local-first speech and modest-hardware usability with OpenCode; it is not a verified market advantage yet.

## 03 | Visual direction and brand

### A. Signal Room (recommended)

An understated dark developer-tool aesthetic, like a thoughtfully designed audio instrument next to a terminal. Near-black ink, off-white typography, warm amber for intentional voice actions, a quiet grid only inside the hero stage, precise hairlines and generous whitespace. Product visuals are editable terminal text rather than images. Use asymmetry in the hero and a deliberately plain information hierarchy below. The site should feel engineered, tactile and calm, not cyberpunk. Amber makes the voice layer distinct from neighboring blue/green AI-product identities; preserve a high-contrast readable surface and do not use hue alone to communicate state.

### B. Paper Terminal (alternative)

Warm paper canvas, charcoal ink, a single indigo accent and a dark terminal figure. More of a technical field guide, less immersive. Excellent for long documentation and daytime readability, but Signal Room has stronger atmosphere and a clearer visual match for a terminal-focused voice tool. Choose ONE direction before coding. Dark-only marketing theme for the first version is intentional; do not add a theme toggle unless separately requested. Respect browser settings and accessible contrast regardless of theme.

### Identity and tone

- Name is always **TermChime**, tagline **Give your terminal a voice.** Use a simple medium-weight wordmark; no trademark or availability claim.
- Proposed mark: a restrained terminal chevron paired with a short upright stroke and two subtle offset arcs suggesting a chime. Draw an original single-color SVG on a 24 × 24 grid, 1.75–2 px stroke, rounded caps, no surrounding gradient or copied logo. Test at 16, 24 and 48 px, light/dark and monochrome. The wordmark must stand alone if the mark is not approved. Propose two quick variants for approval; do not finalize an identity by default.
- Typography should signal care, not decoration. Readable proportional font for headings and prose; monospaced type only for role labels, terminal content and figure numbers. Proposed: Space Grotesk (display), Inter (body), IBM Plex Mono (terminal). Use freely licensed, locally hosted WOFF2 files with license notices after verifying license and available glyphs; system sans/mono fallback. Do not download proprietary font files. Three families maximum; use only necessary weights.
- Voice: short, conversational, concrete, technically honest. Avoid phrases such as “revolutionize your workflow,” “supercharge,” “10x,” “seamless,” “ultimate” and vague claims about speed, security or intelligence. Use the words developers use: agent, session, transcript, review, approval. No forced jargon.

## 04 | Design system — recommended tokens

Implement semantic CSS variables with a single source of truth. These are starting decisions for review, not an invitation to introduce an elaborate token framework. Verify contrast on rendered components and adjust if necessary.

| Token | Value | Purpose |
| --- | --- | --- |
| `--background` | `#101114` | Page canvas |
| `--surface` | `#17191D` | Panels and demo control strip |
| `--terminal` | `#0C0D10` | Transcript window |
| `--surface-raised` | `#202328` | Hover and secondary controls |
| `--foreground` | `#F4F0E9` | Main text |
| `--muted` | `#A8A9AD` | Supporting copy and labels |
| `--border` | `#34373E` | Decorative hairline separators |
| `--control-border` | `#777C86` | Visible outlines where needed for controls |
| `--signal` | `#F2B87A` | Primary action, active voice cue, focus ring |
| `--signal-hover` | `#FFD09E` | Hover/active action |
| `--on-signal` | `#15110C` | Text on amber button |
| `--success` | `#A7D6B0` | Ready/connected feedback + text label |
| `--warning` | `#E8C67B` | Waiting/caution + text label |
| `--danger` | `#F1A3A3` | Error/mic denied + text label |

Calculated WCAG contrast for base token pairs: main text on canvas 16.62:1; muted text on surface 7.50:1; dark text on amber 10.66:1; control border on surface 4.20:1; amber on canvas 10.71:1. Decorative borders intentionally have less contrast and must never be the sole sign of an interactive control. Recheck actual rendered combinations.

**Type scale (desktop / mobile):** H1 76/44 px (line-height 1.02/1.08, weight 500–600, tracking -0.045em); H2 46/32 px (1.12; -0.035em); H3 24/22 px (1.25); body prominent 19/17 px (1.55); standard 16 px (1.65); label 12–13 px (1.45); terminal 14/13 px (1.65); footnotes >=12 px. Use fluid clamps rather than abrupt changes. A 60–68 character prose line is the target. Do not render important text in tiny or low-opacity fonts.

**Spacing and layout:** use a base 4 px unit and 8, 12, 16, 24, 32, 48, 64, 96, 128 px scale. Max content width 1200 px, centered; desktop gutters 48–64 px, tablet 32 px, mobile 20 px; full-page rails where useful. Desktop 12 columns with 24 px gaps; mobile single column. Major sections 96–128 px vertical desktop, 64–80 px mobile. Keep full-width hairlines aligned. Header height 72 desktop / 64 mobile. Radius 6 px on buttons, 10 px on surfaces and 12–14 px terminal frame; no endless pill shapes. One understated shadow under the terminal (`0 24px 64px rgba(0,0,0,.32)`) only if it benefits separation; other sections flat. Use overline `01 / THE LOOP` sparingly. Icons 16–20 px from one family (e.g. Lucide with license verified), stroke 1.6–2, with labels for important actions.

**Motion:** 150–220 ms simple opacity/transform/outline transitions, ease-out. Use a single 8–12 s, user-started conversation demo; never autoplay audio. A voice waveform can move during speaking/listening only, then stop. Provide explicit replay and pause, static reduced-motion behavior and readable transcript independent of animation. No scroll hijacking, perpetual cursor blink, parallax, video background, particle effects or expensive WebGL.

## 05 | Information architecture and exact copy direction

One responsive page. At the local stage top nav links are real anchors: How it works, Principles, FAQ. Wordmark returns to top. CTA scrolls to the demonstration. GitHub/Docs links may be added only when the actual destinations exist; no dead buttons. Suggested public information architecture later: homepage `/`, external repository/docs, no account.

### 1. Hero — the product in one glance

Overline: `OPEN-SOURCE VOICE LAYER` (describes intended product, not a release claim).

Headline: `Give your terminal a voice.`

Supporting line: `Talk through ideas, ask questions about code, and hear your coding agent respond. Stay in the terminal, with the conversation right in front of you.`

Primary CTA: `See how it works` (jumps to #demo). Secondary: `Explore the workflow` (jumps to #how-it-works) or omit if it competes. Small note: `Designed for OpenCode first · Push-to-talk · Local-first speech` (all design intent). No “Coming soon” label on this private local page.

Composition: at desktop, start main content 80–96 px after header. Left five columns: headline two or three lines, supporting copy and action. Right seven columns: a carefully built terminal figure approx. 640 × 410 px, centered vertically with text. Let a faint 32 px grid fade at the bounds of the right illustration, no heavy background. Add a tiny caption outside: `FIG. 01 / EXAMPLE CONVERSATION`. At 390 px, text and CTA first, terminal below with no horizontal scroll; at 768–1023 px use stacked layout unless both columns remain readable. Avoid first-screen clutter; the visitor should see the terminal or its beginning.

**Terminal stage:** header `termchime / my-project` and `OpenCode · Example`; thin divider; show transcript roles. First frame:

```text
YOU  [spoken]
Before we implement this, walk me through the auth flow.

AGENT  [reply]
The client sends the credentials to the server.
The server validates them and creates a session.
Let's review the failure cases before we change anything.
```

Bottom strip: accessible voice-state label, short 9-bar waveform rendered in CSS/SVG, `Replay demo` button (simulate only), `Pause` while animation is running; text `Illustrative demo · No microphone access`. Second frame shows the developer follow-up: `What happens when a session expires?` and a brief reply. The response is an example, not a promise about a particular framework or security behavior. Final state shows `Ready for your next question`. Voice states distinguish ready, listening, transcribing, awaiting confirmation, agent processing, speaking, paused and error; use concise human-readable state labels. Do not use a fake working command or real microphone permission on the landing page.

### 2. How it works (#how-it-works)

Eyebrow `01 / THE LOOP`. Heading: `Talk it through. Keep it in view.` Body: `TermChime sits between you and the coding agent you already use.` Three ordered steps as an editorial row (not three giant icon cards):

1. `Speak.` Hold the push-to-talk control and ask a question or give an instruction.
2. `Review and send.` See the transcription before it reaches your agent.
3. `Listen and follow up.` Read the response or hear it aloud, then continue the conversation.

Show a thin connected flow diagram using local HTML/CSS/SVG: `Microphone → Speech-to-text → Existing agent → Text-to-speech → Speaker`, with the transcript and approval checkpoint visible. Label local speech as design intent; the agent may use its own network/model provider. Do not imply offline inference of the coding agent.

### 3. Use cases

Eyebrow `02 / WHERE IT FITS`. Heading: `A conversation, not another interface to learn.` Use two editorial rows with cropped transcript examples and explanatory text. First: `Think through a feature` / “What would change if we used a simpler data model?” Second: `Understand the code` / “Explain why this function needs a generic.” Show follow-up questions or a paused approval request. The contrast to ordinary typing should be obvious. Do not cram in every possible use case or suggest fully autonomous multi-agent execution.

### 4. Principles (#principles)

Eyebrow `03 / BUILT FOR CONTROL`. Heading: `Your agent. Your code. Your call.` Four concise rows separated by hairlines, each with an original simple icon and one sentence:

- `Keep your existing agent.` OpenCode is the initial integration target.
- `See what was said.` The visible transcript keeps text and speech aligned.
- `Stay in control.` Commands and file changes keep the agent's native approval boundaries.
- `Local-first by design.` The aim is to process speech locally and avoid mandatory paid voice services; the agent's own model access is separate.

No absolute statement such as “nothing leaves your machine” until the full data path is verified. No performance metrics, unsupported OS badges or claims that it is already independent of all paid services.

### 5. FAQ (#faq)

Use a single-column accordion (accessible `details` / `summary` or equivalent). Keep answers succinct; open only on request, meaningful keyboard focus. Questions: “Is TermChime another coding agent?” (No, it adds voice to an existing agent.) “Which agents will it work with?” (Initial target OpenCode; others to be evaluated.) “Will it work offline?” (Local speech is the goal; the chosen agent/model may still require internet.) “Can it approve commands for me?” (No automatic approvals; existing approval controls must be preserved.) “Which operating systems are supported?” (Windows is the initial target; portability will be evaluated.) “Will the tool be free?” (The MVP is intended to be open source with no mandatory paid speech services; your chosen agent/provider has its own terms.) Replace conditional answers with verified release details when safe.

### 6. Closing and footer

Heading `Give your terminal a voice.` One action `Replay the demo` or `Back to top` while private. Later, substitute a verified install/get-started link and actual GitHub repository. Footer: wordmark, one brief sentence about the tool, back-to-top link. No mailing list, Discord link, social icons with no destinations, or fabricated licensing language. Keep creator credit optional and honest.

## 06 | Component inventory and states

Build reusable but small primitives: `Container`, `SectionHeader`, `Button`, `TextLink`, `Wordmark`, `TerminalFrame`, `TranscriptTurn`, `VoiceState`, `DemoControls`, `WorkflowStep`, `PrincipleRow`, `FaqItem` and `Footer`. Use supplied semantic tokens. No full design-system platform or hundreds of variants for a single-page site.

- **Navigation:** desktop links, accessible mobile menu if needed (focus return, Escape, closes after selection), clear current anchor and skip-to-content. A simple wrapping compact nav is preferable to a menu if it fits.
- **Buttons and links:** primary amber with dark text; secondary either hairline border and off-white text or quiet link. Default, hover, pressed, focus-visible (2 px amber outline offset 3 px), disabled only when genuinely unavailable. Button height >=44 px with 12–16 px padding. No fake clickable elements; use a real button for actions and anchors for navigation.
- **Terminal:** monospace, readable line height; wrap prose without breaking the layout. Header, transcript, status strip. Distinct roles via text labels, spacing and subtle color. No terminal contenteditable or shell execution. A simulated error may be represented in the component gallery; it must not request mic or system permissions. A user-started simulated animation may be paused or reset; reduced motion uses the entire static transcript. Screen readers receive meaningful state changes without reading each typed character.
- **FAQ:** expanded/collapsed states; chevron rotates minimally, visible focus, no hidden actionable descendants when closed. Ensure heading hierarchy and keyboard navigation.
- **Responsive:** use 320, 390, 768, 1024, 1366 and 1440 px review widths; check 200% zoom. Avoid horizontal overflow, clipped controls, overlapping text, unusable terminal columns and desktop-only content. Minimum practical touch hit area 44 × 44 px; content stays navigable when zoomed and text wraps.
- **Accessibility:** WCAG 2.2 AA target, https://www.w3.org/TR/WCAG22/. Contrast >=4.5:1 normal text, >=3:1 large text and meaningful UI boundaries/icons; verify actual pairs including hover/disabled (disabled controls exempt but should remain understandable). Color is supplementary to text and icons. Use semantic HTML, descriptive links, visible keyboard focus, reduced motion, no audio autoplay and no focus traps. Test both light OS preference and dark OS preference against the intentional fixed theme.

## 07 | Implementation and repository plan

**Read before work:** this design brief, TermChime_Project_Brief.md and Personal_Engineering_Standard_v1.3.md. The design brief controls visual direction; the project brief controls product claims; the engineering standard controls the process. This page is a different repository and release lifecycle from the terminal tool. Use the Project Initiation Playbook only as needed for the website's small planning phase. Do not install the CLI dependencies into the frontend or start implementing the CLI here.

Suggested stack: Next.js App Router, TypeScript, Tailwind CSS, minimal client-side React only where interaction requires it. Static-first site with local assets and no hosted service requirements. Use existing supported versions when a repo is supplied; verify official docs for selected versions. CSS transitions plus a small state machine for the demo are sufficient. No external audio generation, WebGL, complex animation libraries, analytics or backend by default. Keep it runnable offline after dependencies/assets are installed. Consider native static output only if it fits the chosen stack, but do not deploy.

**Review gates:**
1. Research and design proposal: open the visual references in Playwright, inspect actual typography, spacing and responsive structure; capture 1440 and 390 px hero screenshots where possible. Compare principles, not source copying. Keep captures in private local planning storage, excluded via `.git/info/exclude` if inside the repo; no reference screenshot becomes a marketing asset. Show a compact moodboard and original hero concept options. Wait for approval of direction, token changes and brand mark.
2. Foundation: propose the separate repo setup, scripts, base tokens, fonts, page structure and components. After approval implement only the foundation. Provide a local gallery of primitive states if useful; do not add work unrelated to the landing page.
3. Hero and demonstration: implement the approved hero with accessible static transcript then scoped interactive replay; verify behavior and mobile layout. Stop for review.
4. Remaining sections: implement the narrative in small coherent tasks, checking consistent styling and working anchors. Stop at each task boundary for review.
5. Polish and verification: desktop and mobile captures, actual interaction tests, accessibility checks and performance review. Keep code and design decisions understandable. No automatic commit, push, deploy or publication. Ask Prosper for approval before each commit; he may use VS Code Source Control himself. Site stays on his laptop until he separately chooses to publish.

Use existing conventions and keep task changes narrow. Explain what changed, why, what each new component or function accepts/returns/does, effects and failure handling, and what tests establish. Do not present an unverified implementation as finished. Never claim a test or screenshot was captured if it was not.

## 08 | Visual quality and release gate

**Visual bar (before Prosper approves):** at 1366 × 768 and 1440 × 900, the hero feels complete and purposeful, the headline is legible, the key CTA is obvious, and the terminal demonstrates a real conversation shape, with generous margins and consistent alignment. At 390 px the heading, action and terminal remain legible. The proposed amber accent emphasizes voice rather than every link or decorative object. Typography, spacing, icons and states feel coherent. No generic dashboard screenshot, stock illustration, AI gradients, excessive cards, huge blur, pop-up, fake social proof or copied brand assets. Every section must add a new piece of information.

**Functional checks:** all anchors and CTA controls work; demo starts, pauses, resumes/replays and resets predictably; no permission dialogs, real network calls for speech, or audio playback on load; FAQ works with keyboard and touch; mobile nav handles Escape and selection if used. Static content renders without JS where practical; no layout shift from fonts or demo; reduced motion shows complete static text; no console errors, broken links or accidental horizontal page overflow. Use Playwright screenshots of desktop and mobile plus behavior tests where relevant. Run project lint, typecheck, tests and build. Report actual evidence and remaining limitations. Aim for fast loading on a modest laptop: lightweight local assets, no giant videos, no unnecessary JS; use Lighthouse if available, record observed result rather than inventing scores. Test with throttling and reduced motion.

**Before any future public launch:** confirm real CLI behavior and actual written/speech interaction; replace illustrative hero with real capture or mark example plainly; verify supported OS, agent integration, voice processing and privacy data flow; test installation commands and link targets from a clean environment; confirm license and repository visibility; remove placeholders; verify open graph image, favicon, title, description, canonical URL and social previews. Publish only after explicit go-ahead. No false claims of release, support, performance or public adoption.

### Copyable Codex handoff

Read and follow my Personal Engineering Standard at [path]. Read the TermChime Project Brief at [path] and this Landing Page Design Brief at [path]. We are planning the separate TermChime marketing website, not the CLI. It must remain local until I approve publication. First inspect the reference websites using Playwright, compare the visual principles, propose the final design direction and an original hero concept, then present a small task-by-task implementation plan. Do not scaffold or write implementation code yet. Wait for my approval before proceeding with one task at a time. Use the approved design tokens and maintain the review, testing and no-auto-commit rules in my engineering standard. Do not invent a command, package, repository link, compatibility claim or actual product capability. The example conversation is illustrative until the real CLI exists.

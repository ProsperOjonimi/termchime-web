# TermChime

**Give your terminal a voice.**

Open-source side project | Project initiation brief

## 1. Project overview

TermChime is a lightweight, open-source voice interface for terminal-based AI coding agents. It enables developers to have natural, two-way spoken conversations with their existing coding agents, rather than constantly typing instructions and reading lengthy responses.

The developer can discuss features, explore architecture, ask questions about code, understand implementation decisions and hear updates while keeping the code, diffs and written conversation visible and retaining control over their development workflow.

TermChime is not itself a coding agent. It is a voice layer that connects to an existing agent, converts speech into prompts and converts the agent's responses back into speech.

## 2. User journey

1. The developer opens a terminal in their project and launches TermChime.
2. They connect to a supported coding agent, initially OpenCode.
3. They use push-to-talk to speak a question or instruction.
4. TermChime transcribes the speech, displays the transcript and forwards the instruction to the existing agent when the developer is ready.
5. The agent responds. TermChime displays the response in text and reads a suitable spoken response aloud.
6. The developer asks follow-up questions, explores implementation choices and reviews changes, without losing the conversation context.
7. When an operation requires approval, the developer sees the request and explicitly approves or rejects it. TermChime must not bypass the agent's permission boundaries.
8. The developer can mute voice, stop recording, return to typing or end the conversation at any time.

Example:

> Developer: Let's work on the availability feature. Read my engineering standard and propose a plan.
>
> Agent: I have identified three tasks. The first is to define the data model for recurring availability.
>
> Developer: Explain why you chose that model before we proceed.

## 3. Intended MVP scope

- One coding-agent integration, preferably OpenCode.
- Push-to-talk voice input and speech-to-text.
- Spoken responses using text-to-speech.
- Conversation continuity using the agent's existing session where supported.
- Visible written transcripts and clear listening, processing, speaking, waiting-for-approval and error states.
- Explicit permission controls that preserve the agent's native safety checks.
- Reliable cancellation, recovery and lightweight resource usage.
- A simple, accessible terminal interface.

Potential later extensions include additional agent adapters, hands-free conversation, interruption during speech, voice-guided code review and richer status notifications. These are not requirements for the first release.

## 4. Product and engineering principles

- Open source; choose a suitable license after researching the intended dependencies and distribution model.
- Free and local-first speech processing where practical, with clearly documented optional providers and costs.
- Lightweight enough to target modest laptops; measure CPU, memory and latency on real hardware rather than assuming performance.
- Model-agnostic, with clear boundaries between audio processing, conversation state and agent integration.
- Target Windows first while assessing portability to macOS and Linux.
- Avoid storing raw microphone audio by default; explain exactly what leaves the device.
- Preserve agent permissions. Never automatically approve terminal commands, file changes or external actions.
- Use existing agent interfaces rather than recreating their coding capabilities.
- Keep the CLI visually coherent. Define a small terminal visual language for colors, spacing, labels, progress, focus and error messages, including readable non-color indicators. A full graphical design system is not required for the CLI MVP.
- Avoid unnecessary dependencies and abstractions.

## 5. Hard constraint: zero paid service costs

The MVP must be designed, built, tested, distributed and usable without paying for any additional service. This is a strict architecture requirement, not an optimization to consider later.

- No paid speech recognition or text-to-speech APIs, subscriptions, paid inference credits, mandatory billing accounts or time-limited paid-service trials.
- Prefer local, openly licensed speech models and runtimes. Evaluate whisper.cpp and Kokoro as candidates, not predetermined choices; benchmark alternatives on the target 8 GB Windows laptop.
- Use existing free coding-agent access through supported interfaces (initially OpenCode). Do not bypass provider terms or usage limits. If free access is unavailable or exhausted, pause or switch to an authorized free provider; never silently fall back to a paid model.
- No required hosted backend, database, object storage or managed queue. Keep configuration and session metadata local unless research establishes a necessary zero-cost alternative.
- Use free development tooling and open-source dependencies. Prefer free public distribution channels such as GitHub and npm, subject to their current terms.
- Compare recurring cost, per-use cost, quotas, license and redistribution conditions, offline capability, hardware requirements, and privacy for every proposed dependency or service.
- Include a cost inventory with the proposed architecture: each component, its role, how it remains free, its limits and a no-cost fallback. Distinguish free local execution from hosted free tiers that can change. No paid service may become a required dependency without my explicit approval.

The existing laptop, electricity and internet connection are assumed available; zero cost refers to additional software and service spending.

## 6. Research questions

Use existing open-source projects as references, not as templates to copy indiscriminately:

- Parlar: https://github.com/agent-sh/parlar
- OpenMimir: https://github.com/openmimir/openmimir
- Fono: https://github.com/bogdanr/fono

Investigate how each addresses audio input/output, agent sessions, permissions, portability and latency. Identify a concrete opportunity for differentiation, especially simple setup, low-resource use and conversation-based learning or code review.

Compare suitable free speech-to-text and text-to-speech options, their licenses, accuracy, hardware requirements and latency. Verify the supported OpenCode integration mechanisms against official documentation. Recommend the simplest reliable architecture that meets the zero-paid-service constraint and identify any risks, technical unknowns or proof-of-concept tasks.

## 7. Current assignment: project initiation only

Read and follow my Project Initiation Playbook. Use this brief as the product context for research, requirements, feasibility assessment, technology selection and architecture planning. Develop an incremental implementation plan and propose a small, independently testable MVP.

Keep the design and technical decisions open until I review the research. Do not force a web framework into a terminal application. Do not produce application code, scaffold the project, install dependencies, commit or begin feature implementation in this phase. Present the findings, proposed architecture and plan; wait for approval.

After approval, implementation will follow my Personal Engineering Standard: one reviewable task at a time, relevant tests, explanations of changed code, human review, and explicit approval before commits.

I intend to build TermChime with my free AI coding workflow, using OpenCode and other free tools as appropriate. This is a portfolio side project and an opportunity to validate my engineering process without relying on paid frontier models.

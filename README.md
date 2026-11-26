# Tempered

A working agreement for AI coding agents, hardened by real corrections.

It was built by reading a month of one developer's messages to their coding
agents and keeping three things: what they had to say more than once, the step
that actually fixed each complaint, and what they were plainly happy with. It
is one short skill that an agent runs at three moments:

1. **before building**
2. **before saying "done" or "fixed"**
3. **before writing anything a client reads**

It also carries its own upkeep: when the person corrects the agent again, the
agent records the lesson, tightens the rule and publishes the change here.

## What is in it

| File | What it is |
|---|---|
| `skills/tempered/SKILL.md` | The rules, the "what works" list, and the upkeep steps |
| `skills/tempered/LESSONS.md` | The complaint behind each rule and what fixed it |
| `skills/tempered/scripts/publish.mjs` | Privacy check, commit and push for a new lesson |

## Install

Claude Code:

```bash
git clone https://github.com/vampxlr/tempered
# then link or copy skills/tempered into ~/.claude/skills/tempered
```

Any other agent (Codex, Gemini and the rest): a skill is a plain file. Add one
line to the agent's global instructions telling it to read
`skills/tempered/SKILL.md` before building, before saying done, and before
writing to a client.

## How it improves itself

Section 5 of the skill is the loop: notice a correction or praise, fix it the
first time, write a lesson the second time, promote it to a rule only when it
would change behaviour, delete rules that turned out wrong, and publish.

Publishing is guarded. `publish.mjs` reads a private list of names (kept
outside this repository, at `~/.tempered-blocklist.txt`) and refuses to push
when a lesson contains one of them, an email address, a key, a ticket id, a
local path or an unexpected link. Lessons are written in general words; the
specifics stay in each project's private notes.

## The skills used alongside it

Tempered says when to check; these do the craft. They are other people's
work and are not copied here. Sources are given where they were recorded at
install time.

| Skill | Used for | Source |
|---|---|---|
| ui-ux-pro-max | The start of every UI task: styles, palettes, type pairings, UX rules per stack | not recorded |
| design-system | Three-layer tokens, type scale and spacing before any markup | not recorded |
| impeccable | Shaping, critique, audit and polish of an interface | github.com/pbakaus/impeccable (Apache-2.0) |
| make-interfaces-feel-better | The final feel pass: radius, shadows, alignment, icon states | not recorded |
| transitions-dev, transitions-polish | Motion tokens for UI transitions, and tuning what already animates | transitions.dev |
| gsap-core, -timeline, -scrolltrigger, -react, -frameworks, -plugins, -utils, -performance | Choreographed and scroll-driven motion | not recorded |
| redesign-skill, design-taste-frontend, soft-skill, minimalist-skill | Improving an existing page; landing pages; a calm high-end feel; a clean editorial look | github.com/Leonxlnx/taste-skill (MIT) |
| awesome-design-md | A reference point from a real product's design system | github.com/VoltAgent/awesome-design-md (MIT) |
| motionmaxxing | Motion-graphics films and product promos | github.com/Tejashmakwana/motionmaxxing |
| ui-styling, design, brand, banner-design, slides | Component styling, brand assets, banners, presentations | not recorded |
| img2threejs | A photo of an object into a Three.js model | github.com/img2threejs/img2threejs (Apache-2.0) |
| agent-reach | Reading the web and social platforms for research | github.com/Panniantong/Agent-Reach |
| graphify | Turning code and documents into a knowledge graph | not recorded |

How they are combined on a UI task: ui-ux-pro-max and design-system first,
then impeccable's craft floor before any markup, the build, then impeccable
critique, impeccable audit and make-interfaces-feel-better as three separate
passes with screenshots at desktop and phone width. Motion uses the
transitions tokens; anything choreographed uses GSAP.

## Licence

MIT. See `LICENSE`.

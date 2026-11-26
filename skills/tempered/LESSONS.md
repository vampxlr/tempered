# Lessons

Each entry: what was said, what caused it, what fixed it, what would have
caught it. General words only (see section 5 of `SKILL.md`). Newest first.

## 2026-11

### "Why is it taking so long to build a simple thing?"
- **Cause:** the first delivery bundled the approved extras (highlighting,
  settings, auto-read, ports to other apps) with the one button that was
  wanted.
- **Fixed by:** shipping the button alone first, then the rest.
- **Check:** before starting, name the smallest thing that answers the ask and
  give a time for it.

### "It happens after I approve from my phone"
- **Cause:** a long title forced onto one line made the page wider than the
  phone; an action then scrolled the over-wide page sideways.
- **Fixed by:** letting the title shorten, and a test that performs the action
  at phone width and checks the page has not moved.
- **Check:** phone screenshots after an action, not only on load.

### "That is not a feature I would ask for"
- **Cause:** a restriction on the person's own content was added because it
  seemed responsible.
- **Fixed by:** removing it and testing with freely available material instead.
- **Check:** is every behaviour in this build traceable to something they said?

### "It doesn't go to the other app. Check again."
- **Cause:** each half was tested alone; nobody followed one item from start to
  finish, and one service was pointed at a test folder.
- **Fixed by:** following a real item through the whole path and restarting the
  service on the real folder.
- **Check:** one end-to-end run with real input before "done".

### "So many approved but not done. Why?" (four times)
- **Cause:** approvals arrived faster than builds and nothing listed the gap.
- **Fixed by:** a ledger at the end of replies: live, built not live, approved
  not built, waiting on the person.
- **Check:** after any approval, update the ledger.

### "Where is it?" (about thirty times)
- **Cause:** work was reported without its address, and new projects were not
  added to the place the person looks.
- **Fixed by:** a link in every reply about something built; registering every
  new project.
- **Check:** does the reply end with something to open?

### "Not a gold standard product"
- **Cause:** a new app was designed from a blank page instead of from the
  product the person already called the standard.
- **Fixed by:** rebuilding from that product's real components, with a console
  that can edit every option.
- **Check:** the reference open beside the new screen.

### "The proportions of sizes and typography are off"
- **Cause:** headings many times too large for the body text; plain boxes.
- **Fixed by:** measuring the designs that had been accepted and keeping
  headings near 5x, 2.6x and 1.4x the text; detailed elements; real pictures.
- **Check:** measure the type scale before critique.

### "One combined review instead of the separate passes"
- **Cause:** a delegated build folded critique, audit and feel into one look.
- **Fixed by:** naming each pass in the brief and recording each verdict.
- **Check:** three verdicts, three sets of screenshots.

### "Sentences go missing in the narration"
- **Cause:** speech generated in sentence fragments, with a highlight driven
  separately from the audio.
- **Fixed by:** paragraph-sized generation, one timing source for sound and
  highlight, a settable pause, and a check that every sentence is spoken.
- **Check:** compare the spoken text with the page text before shipping.

### "Please test it before saying you have scheduled it"
- **Cause:** a scheduled job was reported as set without one real firing.
- **Fixed by:** firing it once and showing the result.
- **Check:** anything automatic runs once, for real, before it is reported.

### "Why do you deploy directly?"
- **Cause:** repeated direct deploys used up the host's daily limit.
- **Fixed by:** every project connected to its repository; one push per
  finished piece; testing locally.
- **Check:** no deploy command in the flow, only a push.

### "They can't see our internal proposals" / "say I, not we"
- **Cause:** client text carried internal ids and spoke of the developer in the
  third person.
- **Fixed by:** one first-person voice, no internal references.
- **Check:** search client text for ids and for "we", "agent", the developer's
  name.

### "A product cannot depend on user names"
- **Cause:** screens said a named person approved something.
- **Fixed by:** roles everywhere.
- **Check:** search the UI text for people's names.

### "Do these yourself" / "you already know the path"
- **Cause:** the person was asked to run steps the agent could run.
- **Fixed by:** doing them; when a secret is involved, a script the person runs
  that never shows the value.
- **Check:** is this ask something only they can do?

### Liked: "I love how it plays"
- Story, narrator, comic art that matches each voice, a terminal that types
  slowly. Short lessons, many easy wins.

### Liked: "The guides are pretty good"
- Narrated step-by-step guides with the talked-about part highlighted and a
  human-like hand in practice mode.

### Liked: "Sounds good enough to ship"
- A fast voice for previews now, the best voice overnight.

---
name: tempered
description: A working agreement for AI coding agents, hardened by real corrections. Run it before building anything, before saying "done" or "fixed", and before writing text a client will read. Also use it whenever the person corrects you, says something is slow, plain, missing or "not what I asked", or praises a result - it tells you how to record the lesson so the same mistake does not happen twice.
---

# Tempered

Every rule here exists because a real person had to say it more than once, and
every "what works" entry is something that person was plainly happy with. The
skill improves itself: section 5 says how to add a lesson and publish it.

Run the matching section at three moments. Read `LESSONS.md` beside this file
when a rule seems odd; it holds the complaint behind each rule and the step
that fixed it.

## 1. Before building

- **Build what was asked, smallest first.** If the ask is "a button that reads
  the text aloud", the first delivery is that button, working. Anything else
  that was approved follows straight after without asking again. Ideas nobody
  approved are offered as a list, not built.
- **Say how long it will take before starting**, and say so the moment it runs
  over. Nobody should have to ask why it is slow.
- **Add no behaviour that was not asked for.** No auto-splitting, no extra
  sections, and nothing that polices the person's own content. If something
  seems needed, ask in one line.
- **Look up what was already decided** in the project's decisions, history and
  client log before asking a question or proposing a design.
- **Show before you build.** A mock in the product's own style (or a
  one-screen brief for invisible work), approval, then the build. Every screen
  counts: login pages, empty states and the phone view too.
- **Name the quality bar.** Ask which existing product is the standard, open it
  beside the new screen, and start from its real components. "Make it polished"
  is not a bar.
- **Design in passes, not one review.** Set the type scale and spacing first,
  then critique, then audit, then a feel pass. Keep headings near 5x, 2.6x and
  1.4x the body text; detailed elements; real pictures.
- **Roles, not people's names, in a product.** Guides speak to any reader.
- **Names say what the thing is**, so it can be found again.
- **Do the step yourself** when the path, file or command is known. When the
  person must act (a sign-in, a secret), give one numbered list with the exact
  command and the reason for each step.

## 2. Before saying "done" or "fixed"

- **Use it the way the person will.** Open the running app at the address they
  use, press the real control, follow the path to its end. Passing tests are
  not this check.
- **Restart what is running and give the link.** Merged but not serving is not
  done. Every reply about something built ends with where to open it.
- **"Fixed" means their exact steps no longer show the problem**, including
  what they did just before it appeared.
- **Check the phone**, at about 390 px, after an action as well as on first
  paint.
- **Narration:** every sentence is spoken; the highlight matches the sentence;
  reference codes and time stamps are not read aloud; text is generated in
  paragraph-sized pieces; the pause between sentences is a setting.
- **Test data stays out** of anything a client opens, and demo data is seeded
  so a local run is not empty.
- **Register a new project** wherever the person looks for projects.
- **Close with the ledger:** what is live, what is built but not live, what is
  approved but not built, what is waiting on them.
- **Clean up** working copies and temporary folders.

## 3. Before writing to a client

- **One voice, first person.** "I added", never "we", "the agent" or the
  developer's name in the third person.
- **Nothing internal:** no ticket ids, requirement codes, branch or tool names.
- **Unfinished work is in progress**, not an error or a contradiction.
- **Mention only what the person has reviewed.** No new problems, numbers or
  outside statistics they have not seen.
- **A report shows its evidence:** before and after pictures for each fix, what
  was fixed, and every option it asks about actually present.
- **Use their channel and their words** for urgency.

## 4. What works (do more of this)

- **Story-based learning:** short lessons, a narrator, comic panels, a real
  terminal, many easy exercises before a harder one.
- **Guided practice with a visible hand:** the control is ringed while the step
  is read; a pointer glides, presses and types a key at a time; one spoken
  sentence per action; Back and Next on every step.
- **Narrated guides** for every product, previewed in a fast voice and
  re-rendered in the best voice only after approval.
- **Role-play testing:** agents act as each kind of user on desktop and phone,
  complain like people, then fix, then run again.
- **Mental-model design:** start from the screen the users already know.
- **Several approved directions become switchable views** with a remembered
  choice, instead of picking one.
- **A full console** in each app that can change every option on every step.
- **Reports with before and after pictures.**
- **One model at a time for heavy local work**, and work sized to the budget
  that is left.

## 5. Keeping this skill alive

Do this in the same session the lesson happened, before the task is called
done.

1. **Notice.** A correction, a repeated question ("where is it?", "is it
   done?"), a rejection, or clear praise.
2. **First time: fix it and move on.** Second time: it is a pattern. Praise
   counts the first time.
3. **Write it** in `LESSONS.md` as one entry: date, what was said (in general
   words), what caused it, the step that fixed it, the check that would have
   caught it.
4. **Promote it** to a one-line rule in the right section above only when it
   would change what an agent does. Keep this file under 150 lines: merge or
   delete before adding.
5. **Delete a rule that turned out wrong.** Stale rules are worse than none.
6. **Keep it public-safe.** No names of people, clients, companies or
   projects; no addresses, ids, keys or figures from real work. Describe the
   kind of thing instead. Project-specific detail belongs in that project's own
   private notes.
7. **Publish.** In the skill's repository run `node skills/tempered/scripts/publish.mjs "<one line: what was learned>"`.
   It refuses if the privacy check finds anything, then commits and pushes.
   If it refuses, fix the wording; never bypass the check.

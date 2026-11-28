---
ongoing_work_file: "philosophy-scout searches through navigation.sh explore, a cluster per call. Empty when the steps below are taken or dropped."
rank: 5
---

# philosophy-scout

The scout (`agents/philosophy-scout.md`) is called by `philosophy-guide` and by kaizen sessions, both with a loaded context: each splits a user question into sub-questions, one scout per sub-question, and reads whole the files it returns. A test calls it as the `philosophy-scout` subagent type.

## Runs, 2026-10-30

Question: "How should we use an agent to handle our gitflow?" Corpus: 52 files. ON: files a judge, reading them whole, says an answer would cite; six exist for this question (agentic-trunk-based-development, trunk-based-development, atomic-commit, continuous-delivery, batch-size-economics, agentic-extreme-programming).

| | model | files | ON of 6 | calls | time | tokens |
|---|---|---|---|---|---|---|
| index + Read, run 1 | Fable | 16 | | 31 | 75 s | 72k |
| index + Read, run 2 | Fable | 10 | | 6 | 42 s | 53k |
| explore | Fable | 9 | 3 | 6 | 36 s | 53k |
| explore, registered type | Fable | 9 | 3 | 6 | 27 s | 48k |
| explore, fog-of-war bullet, A | Fable | 9 | 5 | 10 | 58 s | 64k |
| explore, fog-of-war bullet, B | Fable | 10 | 4 | 9 | 50 s | 61k |
| explore, fog-of-war bullet | Opus | 6 | 3 | 12 | 21 s | 47k |
| explore, fog-of-war bullet | Sonnet | 5 | 4 | 8 | 12 s | 35k |
| explore, neighbourhood whole, 4 files a move | Fable | 10 | 6 | 12 | 104 s | 85k |
| explore, neighbourhood whole, 1 file a move | Fable | 13 | 6 | 10 | 85 s | 71k |

Where the time goes, run A: tool 7 s, model 50 s. Turns 1–4 take 2 s each; turns 5–10 take 5–11 s, each preceded by 450–750 output tokens of deliberation on which links bear. The pages are not the cost; the turns are, and what the scout writes before each call. Opus and Sonnet ran every command twice (relative path, then with a cd): their real calls are half the column.

Explore against the old index + Read scout on three questions, judged file by file: equal recall (11 against 12 of 14 ON files), 20 calls against 32. Half of every return is on the subject only, from both scouts; accepted, the cut from 52 is the point.

`continuous-delivery` is ON by inference (every commit releasable makes a release branch pointless) and came back in one run of eight (Sonnet): its thesis never names what it displaces. A philosophy edit if any, not a scout one.

A run is counted from the task notification (tokens, tool uses, duration) and from the subagent's transcript, the `output_file` the Agent tool names: one JSON object per line, the calls are the `tool_use` blocks of the `assistant` lines, a tool result opening with `<persisted-output>` is a call lost to the cap. Extracted by script, never read whole.

⚠️ Claude Code loads `agents/*.md` at session start: an edited scout is tested in the session that edited it as a general-purpose agent told to read the file and be it, the registered type only in a fresh session.

## Steps

- A move is a teleport to one file, served whole with the files it links to: 6 of 6 ON in both runs against 4–5 with previews. Four files a move queued 32 files and 7 pages with no exit; one file a move, 6 moves, 28 files read, one of them (process-units, 10 neighbours, the harness cluster) worth 3 pages and 7 of the 13 returned. The scout picks process-units from the index every run: its thesis draws the gitflow question.
- Parked: `more` as "keep exploring on this one" against moving on.
- [ ] `model: opus` is in the agent file for Claude Code; the runs above go on Opus too. **← current** Opencode wants `provider/model-id` and the models usable there are not committable: test on the opencode laptop whether an `agent.philosophy-scout.model` entry in a file named by `$OPENCODE_CONFIG` overrides the frontmatter, and whether `opus` chokes it at load. Plugins have no config hook.
- [ ] The corpus bullet's first command as `<harness-root>/philosophy/navigation/navigation.sh explore start`: the relative form cost Opus and Sonnet a retry per command.
- [ ] Angles step, the pull-request question: three runs today returned `zoom-levels` and `compounding-decisions` every time and `model-tiers` never, which a judge rated off the question. Drop the step, or its criterion becomes the two.
  > My agent keeps forcing itself to find feedback in pull requests. What do I do? (an agent asked to review a PR always produces findings, inventing nitpicks when there is nothing real). Files I already know bear on it: attractors.
- [ ] Kaizen group to take or drop: the guide showed the scout's whole haul, ideas off the reader's case included.
- [ ] Align on `philosophy/exploring.md`, Carry light: the guide sends a sub-question without the user's question it serves, and the scout's return drops what speaks only to the question's subject; the scout needs the situation to bring back opportunities beyond its sub-question.
- Parked: `harness-design` is 21 files, 13k words, never a dump unit; a sub-tag cut only if a scout is seen dumping it whole.

# YouTube Agent Crew

**14 YouTube creator skills and 3 production agents for Codex, Claude Code, Antigravity, and more.** Draft a script, pair a title with its thumbnail, and check the cut against the recording.

A YouTube production toolkit for AI coding assistants, from the first spoken line to the checked delivery. Eleven project skills cover writing, packaging and analytics. Three specialist agents review the recording, story frames and release files.

## Install in your terminal

Open PowerShell, Terminal, or your editor’s terminal and choose one of the two commands below. Copy the line starting with `npx` exactly as shown. Choose the full kit for named subagents and Python helpers. Choose the skills installer to add workflows to an existing project.

**Full toolkit.** With Node.js 18+ and Git installed, run this from the parent directory of your new project:

```sh
npx --yes github:msherazabc-bot/youtube-agent-crew init my-video-project
```

Open the newly created `my-video-project` folder in your assistant. Choose a different folder name if that path already exists.

**Skills only.** Run this inside an existing project, then select your assistant and the skills to install:

```sh
npx skills add https://github.com/msherazabc-bot/youtube-agent-crew/tree/main/.agents/skills
```

This follows the [open-source skills CLI](https://github.com/vercel-labs/skills). The three production roles are available as individual skills with this method. Use the full kit for native named subagents.

## Run a skill in chat

After installation, open the project folder in your assistant and start a fresh chat. To try the same title and thumbnail skill in each assistant, enter the example for your chat box.

| Where to type | What to enter |
| --- | --- |
| Codex chat | `$ytcrew-package Give me two title and thumbnail ideas for a story about a frog who takes the drummer's seat.` |
| Claude Code chat | `/ytcrew-package Give me two title and thumbnail ideas for a story about a frog who takes the drummer's seat.` |
| Antigravity chat | `/ytcrew-package Give me two title and thumbnail ideas for a story about a frog who takes the drummer's seat.` |

In Codex, the dollar sign (`$`) selects a skill. In Claude Code and Antigravity, use a forward slash (`/`). Keep the prefix directly against the skill name.

## Project setup notes

If you downloaded the source ZIP, extract it and open the folder containing this README. Keep the hidden directories. Python 3 runs the six bundled helpers using only the standard library. The delivery verifier needs FFmpeg and ffprobe for media checks.
Optionally copy templates/voice.md to voice.md in the root and fill in your channel preferences. Keep private production inputs in work/, which Git ignores.

In Codex, open the repository itself as a trusted project. If Codex reports that project-local configuration is disabled, the three custom agent names may be unavailable. Check the project trust setting and start a new chat after enabling project configuration.

## Choose your assistant

The eleven editorial skills and three production roles share their instructions across tools. Native agent names use hyphens outside Codex, for example `cue-editor`. Every role is also available as a skill, for example `ytcrew-cue-editor`.

| Assistant | Production roles | Editorial and production skills |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/subagents) | Ask for `cue_editor`, `continuity_reviewer` or `delivery_verifier` | Use `$ytcrew-package` or another skill name |
| [Claude Code](https://code.claude.com/docs/en/sub-agents) | Ask Claude to use the named subagent | Type `/ytcrew-package` in the project |
| [Google Antigravity](https://antigravity.google/docs/subagents) | Select a workspace subagent or request it by name | Open Skills or type `/ytcrew-package` |
| [Cursor](https://cursor.com/docs/subagents) | Request a project subagent by name | Request a skill from the shared project catalog |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents) | Select the role in the chat agent picker | Open Agent chat and request the installed ytcrew-package skill |
| [Gemini CLI](https://geminicli.com/docs/core/subagents/) | Request the project subagent with custom subagents enabled | Start Gemini CLI in the project and list its skills |
| [OpenCode](https://opencode.ai/docs/agents/) | Mention the subagent, e.g. `@cue-editor` | Request the shared project skill by name |
| [Cline](https://docs.cline.bot/customization/skills) | Use the production role as a skill | Enable Skills, reopen the project and request ytcrew-package |
| [Windsurf / Devin Local](https://docs.devin.ai/desktop/devin-local/customizations) | Use the production role as a skill | Use the shared project skills directory |

### First run in each client

Open the project root containing this README. For a quick check, try: “Use ytcrew-package to propose two title and thumbnail pairs for a story about a frog who steals the drummer’s seat.”

| Client | Setup and discovery check |
| --- | --- |
| Codex | Add the project folder in Codex, allow its project configuration and start a fresh chat. Type `$ytcrew-package` in the skill picker. For an agent test, ask it to delegate to `cue_editor`. |
| Claude Code | Run `claude` in a terminal from the project root. Once Claude Code opens, type `/ytcrew-package` in its chat. Use `/agents` to inspect the three project roles. |
| Antigravity | Open the folder as a workspace. Look under Customizations → Skills for `ytcrew-package`. Ask Antigravity to delegate to `cue-editor`. In its CLI, use `/skills reload` after installing. |
| Cursor | Use Open Folder, start Agent chat and request `ytcrew-package`. Ask for the `continuity-reviewer` subagent to review two frames. |
| GitHub Copilot | Open the folder in VS Code with Copilot enabled. Open Chat, select `cue-editor` in the agent picker, and supply a transcript. Use Agent chat to request `ytcrew-package`. |
| Gemini CLI | Launch `gemini` at the root, enable project trust and custom subagents if required by your version, then start a fresh session. Ask it to list project skills and delegate to `cue-editor`. |
| OpenCode | Launch `opencode` at the root. Mention `@cue-editor` with your timed transcript. Ask the primary agent to load `ytcrew-package` for a title review. |
| Cline | Open the project in your editor, enable Agent Skills in Cline, and start a task asking for `ytcrew-cue-editor`. The workspace skill carries the full review procedure. |
| Windsurf / Devin Local | Open the folder, start a local agent chat and request the `ytcrew-continuity-reviewer` skill with two ordered frames. It uses the shared skill directory. |

For another assistant that can read repository files, give it this prompt: “Read AGENTS.md and follow .agents/skills/ytcrew-cue-editor/SKILL.md using the narration and storyboard I provide.” This runs the workflow in the current conversation. Media verification also needs access to local execution tools.

### Maintaining the adapters

Edit editorial workflows in `.agents/skills/` and production roles in `.codex/agents/`. In a terminal at the project root, run `python tools/adapters.py --skills-for claude copilot gemini cline` to refresh the shipped adapters. The adapter builder requires Python 3.11 or newer. Add `--check` to detect missing or stale definitions without editing files.

## Example prompts for Codex chat

> Use $ytcrew-package for a picture story about a frog who takes the drummer's seat. Give me two title and thumbnail pairs. The thumbnail has room for one character and a drum.

> Ask cue_editor to compare work/narration.srt with work/storyboard.md. Keep the final thinking pause and flag any reveal that comes early.

## Skills

The table uses Codex chat syntax. In Claude Code or Antigravity chat, replace the leading `$` with `/`.

| Task | Codex skill |
| --- | --- |
| Draft spoken scripts and openings | `$ytcrew-script` |
| Pair titles and thumbnails | `$ytcrew-package` |
| Find candidate edits in a transcript | `$ytcrew-edit` |
| Draft comment replies | `$ytcrew-comment` |
| Plan a production calendar | `$ytcrew-plan` |
| Compare videos against channel baselines | `$ytcrew-viral` |
| Read audience-retention exports | `$ytcrew-retention` |
| Find self-contained excerpts for Shorts | `$ytcrew-shorts` |
| Draft descriptions and search metadata | `$ytcrew-seo` |
| Suggest chapters from timestamps | `$ytcrew-chapters` |
| Review channel priorities | `$ytcrew-audit` |

## Production agents
| Ask Codex to use | Supply | Receive |
| --- | --- | --- |
| cue_editor | Approved words, timed recording or transcript, storyboard | Cue sheet linking speech, captions and picture changes, with unresolved timings marked |
| continuity_reviewer | Character board, ordered frames and action cues | Frame-specific corrections for props, poses, handoffs and early reveals |
| delivery_verifier | Final video, captions, expected files and source ZIP | Evidence for decode, timing and archive checks, plus outstanding issues |

The assistant needs file access to inspect local inputs. Uploads and channel analytics exports stay under the creator's control.

## Credits and license
Adapted from Jake Schincariol's [YouTube agent skill](https://github.com/Jakeschincariol/youtube-agent-skill). The original eleven workflows, hook catalogue and six Python helpers are distributed under the [MIT License](LICENSE). YouTube Agent Crew adds cross-tool project integration and three production review agents. The same license covers this adaptation.

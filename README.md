# VidNib

**YouTube agent skills for Codex, Claude Code and Google Antigravity.** Draft a script, pair a title with its thumbnail, and check the cut against the recording.

A YouTube production toolkit for AI coding assistants, from the first spoken line to the checked delivery. Eleven project skills cover writing, packaging and analytics. Three specialist agents review the recording, story frames and release files.

## Install with npx

Use Node.js 18 or newer for the VidNib installer. Choose the full kit for named subagents and Python helpers. Choose the skills installer to add workflows to an existing project.

**Install now:** download the release file `vidnib-0.1.0.tgz`. From the folder containing that file, run:

```sh
npx --yes --package=./vidnib-0.1.0.tgz vidnib init my-video-project
```

Open the newly created `my-video-project` folder. The installer writes into a new directory and exits if that path already exists. Alternatively, extract the source ZIP and open its vidnib folder directly.

**From GitHub after publication:** replace `OWNER` with the publishing account. The GitHub installer requires Git. The full kit includes the client-specific files.

```sh
npx --yes github:OWNER/vidnib init my-video-project
```

**Skills only:** run the following in an existing project after publication. Select the skills and assistant in the installer's prompts. The URL targets the canonical skill catalog on the main branch. To use a local extraction today, replace the URL with the absolute path to its `.agents/skills` directory.

```sh
npx skills add https://github.com/OWNER/vidnib/tree/main/.agents/skills
```

This follows the [open-source skills CLI](https://github.com/vercel-labs/skills). The three production roles are available as individual skills with this method. Use the full kit for native named subagents.

## Open the project
Extract or clone the whole repository and open the extracted vidnib folder in your assistant. Keep all hidden directories. Start a fresh chat rooted in that folder so project discovery can find the definitions. Python 3 runs the six bundled helpers using only the standard library. The delivery verifier needs FFmpeg and ffprobe for media checks.
Optionally copy templates/voice.md to voice.md in the root and fill in your channel preferences. Keep private production inputs in work/, which Git ignores.

In Codex, open the repository itself as a trusted project. If Codex reports that project-local configuration is disabled, the three custom agent names may be unavailable. Check the project trust setting and start a new chat after enabling project configuration.

## Choose your assistant

The eleven editorial skills and three production roles share their instructions across tools. Native agent names use hyphens outside Codex, for example `cue-editor`. Every role is also available as a skill, for example `vidnib-cue-editor`.

| Assistant | Production roles | Editorial and production skills |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/subagents) | Ask for `cue_editor`, `continuity_reviewer` or `delivery_verifier` | Use `$vidnib-package` or another skill name |
| [Claude Code](https://code.claude.com/docs/en/sub-agents) | Ask Claude to use the named subagent | Type `/vidnib-package` in the project |
| [Google Antigravity](https://antigravity.google/docs/subagents) | Select a workspace subagent or request it by name | Open Skills or type `/vidnib-package` |
| [Cursor](https://cursor.com/docs/subagents) | Request a project subagent by name | Request a skill from the shared project catalog |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents) | Select the role in the chat agent picker | Open Agent chat and request the installed vidnib-package skill |
| [Gemini CLI](https://geminicli.com/docs/core/subagents/) | Request the project subagent with custom subagents enabled | Start Gemini CLI in the project and list its skills |
| [OpenCode](https://opencode.ai/docs/agents/) | Mention the subagent, e.g. `@cue-editor` | Request the shared project skill by name |
| [Cline](https://docs.cline.bot/customization/skills) | Use the production role as a skill | Enable Skills, reopen the project and request vidnib-package |
| [Windsurf / Devin Local](https://docs.devin.ai/desktop/devin-local/customizations) | Use the production role as a skill | Use the shared project skills directory |

### First run in each client

Open the project root containing this README. For a quick check, try: “Use vidnib-package to propose two title and thumbnail pairs for a story about a frog who steals the drummer’s seat.”

| Client | Setup and discovery check |
| --- | --- |
| Codex | Add the project folder in Codex, allow its project configuration and start a fresh chat. Type `$vidnib-package` in the skill picker. For an agent test, ask it to delegate to `cue_editor`. |
| Claude Code | Run `claude` from the root. Type `/vidnib-package` for the skill. Use `/agents` to inspect the three project roles. |
| Antigravity | Open the folder as a workspace. Look under Customizations → Skills for `vidnib-package`. Ask Antigravity to delegate to `cue-editor`. In its CLI, use `/skills reload` after installing. |
| Cursor | Use Open Folder, start Agent chat and request `vidnib-package`. Ask for the `continuity-reviewer` subagent to review two frames. |
| GitHub Copilot | Open the folder in VS Code with Copilot enabled. Open Chat, select `cue-editor` in the agent picker, and supply a transcript. Use Agent chat to request `vidnib-package`. |
| Gemini CLI | Launch `gemini` at the root, enable project trust and custom subagents if required by your version, then start a fresh session. Ask it to list project skills and delegate to `cue-editor`. |
| OpenCode | Launch `opencode` at the root. Mention `@cue-editor` with your timed transcript. Ask the primary agent to load `vidnib-package` for a title review. |
| Cline | Open the project in your editor, enable Agent Skills in Cline, and start a task asking for `vidnib-cue-editor`. The workspace skill carries the full review procedure. |
| Windsurf / Devin Local | Open the folder, start a local agent chat and request the `vidnib-continuity-reviewer` skill with two ordered frames. It uses the shared skill directory. |

For another assistant that can read repository files, give it this prompt: “Read AGENTS.md and follow .agents/skills/vidnib-cue-editor/SKILL.md using the narration and storyboard I provide.” This runs the workflow in the current conversation. Media verification also needs access to local execution tools.

### Maintaining the adapters

Edit editorial workflows in `.agents/skills/` and production roles in `.codex/agents/`. Run `python tools/adapters.py --skills-for claude copilot gemini cline` to refresh the shipped adapters. The adapter builder requires Python 3.11 or newer. Add `--check` to detect missing or stale definitions without editing files.

## Try it
> Use $vidnib-package for a picture story about a frog who takes the drummer's seat. Give me two title and thumbnail pairs. The thumbnail has room for one character and a drum.

> Ask cue_editor to compare work/narration.srt with work/storyboard.md. Keep the final thinking pause and flag any reveal that comes early.

## Skills
| Task | Codex skill |
| --- | --- |
| Draft spoken scripts and openings | `$vidnib-script` |
| Pair titles and thumbnails | `$vidnib-package` |
| Find candidate edits in a transcript | `$vidnib-edit` |
| Draft comment replies | `$vidnib-comment` |
| Plan a production calendar | `$vidnib-plan` |
| Compare videos against channel baselines | `$vidnib-viral` |
| Read audience-retention exports | `$vidnib-retention` |
| Find self-contained excerpts for Shorts | `$vidnib-shorts` |
| Draft descriptions and search metadata | `$vidnib-seo` |
| Suggest chapters from timestamps | `$vidnib-chapters` |
| Review channel priorities | `$vidnib-audit` |

## Production agents
| Ask Codex to use | Supply | Receive |
| --- | --- | --- |
| cue_editor | Approved words, timed recording or transcript, storyboard | Cue sheet linking speech, captions and picture changes, with unresolved timings marked |
| continuity_reviewer | Character board, ordered frames and action cues | Frame-specific corrections for props, poses, handoffs and early reveals |
| delivery_verifier | Final video, captions, expected files and source ZIP | Evidence for decode, timing and archive checks, plus outstanding issues |

The assistant needs file access to inspect local inputs. Uploads and channel analytics exports stay under the creator's control.

## Credits and license
Adapted from Jake Schincariol's [YouTube agent skill](https://github.com/Jakeschincariol/youtube-agent-skill). The original eleven workflows, hook catalogue and six Python helpers are distributed under the [MIT License](LICENSE). VidNib adds cross-tool project integration and three production review agents. The same license covers this adaptation.

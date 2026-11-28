# Frameweave Studio
A YouTube production toolkit for AI coding assistants, from the first spoken line to the checked delivery. Eleven project skills cover writing, packaging and analytics. Three specialist agents review the recording, story frames and release files.

## Open the project
Extract or clone the whole repository and open the extracted frameweave-studio folder in your assistant. Keep all hidden directories. Start a fresh chat rooted in that folder so project discovery can find the definitions. Python 3 runs the six bundled helpers using only the standard library. The delivery verifier needs FFmpeg and ffprobe for media checks.
Optionally copy templates/voice.md to voice.md in the root and fill in your channel preferences. Keep private production inputs in work/, which Git ignores.

In Codex, open the repository itself as a trusted project. If Codex reports that project-local configuration is disabled, the three custom agent names may be unavailable. Check the project trust setting and start a new chat after enabling project configuration.

## Choose your assistant

The eleven editorial skills and three production roles share their instructions across tools. Native agent names use hyphens outside Codex, for example `cue-editor`. Every role is also available as a skill, for example `fw-cue-editor`.

| Assistant | Production roles | Editorial and production skills |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/subagents) | Ask for `cue_editor`, `continuity_reviewer` or `delivery_verifier` | Use `$fw-package` or another skill name |
| [Claude Code](https://code.claude.com/docs/en/sub-agents) | Ask Claude to use the named subagent | Type `/fw-package` in the project |
| [Google Antigravity](https://antigravity.google/docs/subagents) | Select a workspace subagent or request it by name | Open Skills or type `/fw-package` |
| [Cursor](https://cursor.com/docs/subagents) | Request a project subagent by name | Request a skill from the shared project catalog |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents) | Select the role in the chat agent picker | Run the optional setup below for the Copilot skills directory |
| [Gemini CLI](https://geminicli.com/docs/core/subagents/) | Request the project subagent with custom subagents enabled | Run the optional setup below for the Gemini skills directory |
| [OpenCode](https://opencode.ai/docs/agents/) | Mention the subagent, e.g. `@cue-editor` | Request the shared project skill by name |
| [Cline](https://docs.cline.bot/customization/skills) | Use the production role as a skill | Run the optional setup below with skills enabled |
| [Windsurf / Devin Local](https://docs.devin.ai/desktop/devin-local/customizations) | Use the production role as a skill | Use the shared project skills directory |

### Optional project setup

With Python 3.11 or newer, run the following from the repository root, choosing the clients you use. It creates project-local skill entries pointing to the shared instructions. Restart the client or reload skills afterward.

```sh
python tools/adapters.py --skills-for copilot gemini cline
```

For another assistant that can read repository files, give it this prompt: “Read AGENTS.md and follow .agents/skills/fw-cue-editor/SKILL.md using the narration and storyboard I provide.” This runs the workflow in the current conversation. Media verification also needs access to local execution tools.

### Maintaining the adapters

Edit editorial workflows in `.agents/skills/` and production roles in `.codex/agents/`. Run `python tools/adapters.py --skills-for claude` to refresh the shipped adapters. Include any optional clients you previously generated. Add `--check` to detect missing or stale definitions without editing files.

## Try it
> Use $fw-package for a picture story about a frog who takes the drummer's seat. Give me two title and thumbnail pairs. The thumbnail has room for one character and a drum.

> Ask cue_editor to compare work/narration.srt with work/storyboard.md. Keep the final thinking pause and flag any reveal that comes early.

## Skills
| Task | Codex skill |
| --- | --- |
| Draft spoken scripts and openings | `$fw-script` |
| Pair titles and thumbnails | `$fw-package` |
| Find candidate edits in a transcript | `$fw-edit` |
| Draft comment replies | `$fw-comment` |
| Plan a production calendar | `$fw-plan` |
| Compare videos against channel baselines | `$fw-viral` |
| Read audience-retention exports | `$fw-retention` |
| Find self-contained excerpts for Shorts | `$fw-shorts` |
| Draft descriptions and search metadata | `$fw-seo` |
| Suggest chapters from timestamps | `$fw-chapters` |
| Review channel priorities | `$fw-audit` |

## Production agents
| Ask Codex to use | Supply | Receive |
| --- | --- | --- |
| cue_editor | Approved words, timed recording or transcript, storyboard | Cue sheet linking speech, captions and picture changes, with unresolved timings marked |
| continuity_reviewer | Character board, ordered frames and action cues | Frame-specific corrections for props, poses, handoffs and early reveals |
| delivery_verifier | Final video, captions, expected files and source ZIP | Evidence for decode, timing and archive checks, plus outstanding issues |

The assistant needs file access to inspect local inputs. Uploads and channel analytics exports stay under the creator's control.

## Credits and license
Adapted from Jake Schincariol's [YouTube agent skill](https://github.com/Jakeschincariol/youtube-agent-skill). The original eleven workflows, hook catalogue and six Python helpers are distributed under the [MIT License](LICENSE). Frameweave adds cross-tool project integration and three production review agents. The same license covers this adaptation.

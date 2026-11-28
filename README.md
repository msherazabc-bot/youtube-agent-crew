# Frameweave Studio
A YouTube production toolkit for Codex, from the first spoken line to the checked delivery. Eleven project skills cover writing, packaging and analytics. Three specialist agents review the recording, story frames and release files.

## Start in Codex
Extract or clone the whole repository and open its root folder as a trusted Codex project. Keep the hidden .agents and .codex directories. Start a new chat in that project. Python 3 runs the six bundled helpers using only the standard library. The delivery verifier needs FFmpeg and ffprobe for media checks.
Optionally copy templates/voice.md to voice.md in the root and fill in your channel preferences. Keep private production inputs in work/, which Git ignores.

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

The skills and agents run when invoked in Codex. Uploads and channel analytics exports stay under the creator's control.

## Credits and license
Adapted from Jake Schincariol's [YouTube agent skill](https://github.com/Jakeschincariol/youtube-agent-skill). The original eleven workflows, hook catalogue and six Python helpers are distributed under the [MIT License](LICENSE). Frameweave adds Codex project integration and three production review agents. The same license covers this adaptation.

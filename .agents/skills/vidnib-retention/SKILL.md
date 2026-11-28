---
name: vidnib-retention
description: >-
  Read a YouTube Studio audience-retention export and find where viewers
  actually leave, then say what to change. Use for "why do people stop
  watching", "my retention is bad", a pasted retention chart or CSV, or "fix
  my pacing".
---

# vidnib-retention

The retention graph is the only honest feedback YouTube gives you. Almost nobody exports it.

Run the helper from this installed skill folder. Supply absolute paths for input files outside it.

```bash
python retention.py retention.csv --duration 600
python retention.py retention.csv --transcript transcript.srt
```

Getting the file: Studio -> a video -> Analytics -> Engagement -> the audience-retention chart ->
the download icon -> "Audience retention".

## Interpret the curve
Check the export axis before quoting seconds. The helper assumes positions up to 100 are percentages. For short videos with a seconds axis, read the CSV positions directly. Supply the duration for percentage-based exports before matching a drop to a transcript.
Compare the opening, the largest local drop and the middle trend with the corresponding scene. Report the measured change, one plausible explanation and one test for a future episode. For a closing question, locate the drop relative to the question and its pause before suggesting an edit.

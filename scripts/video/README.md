# Local explainer production

The homepage student journey section now offers the film and the original `JourneyExperiment` through `JourneyComparison`. Open `/#career-journey` for the film, `/?journey=animation#career-journey` for the original animation, or `/video-preview.html` for the separate chaptered player. The original animation source is unchanged.

Outputs in `public/media/`:

- `vcampus-explainer-60s.mp4`: 1920×1080, 24 fps, H.264/AAC, exactly 60 seconds, fast-start metadata.
- `vcampus-explainer-poster.jpg`: opening composition.
- `.vtt` and `.srt`: English captions; narration text is also burned into the film.
- `vcampus-explainer-transcript.txt`: chaptered narration.

The original code-drawn artwork, UI panels, animation timing and text are rendered locally with Pillow/numpy and FFmpeg. The first version used Microsoft Zira Desktop; the current narration is **Jennifer — Smooth & Warm**, synthesized through HeyGen's Orca engine after the user approved the retry. Local word-timing alignment and audio-only remuxing preserve the original video stream. This is a motion-graphics film, not cloud-generated live action.

The current file, original Zira backup, downloaded neural speech and aligned narration are retained locally. The published preview still uses the same canonical MP4 path. `vcampus-explainer-natural-voice.mp4` is an identical copy of the updated film for a fresh review player.

## Reproduce on this Windows host

Prerequisites: Python with Pillow/numpy; FFmpeg and FFprobe on PATH; System.Speech and Microsoft Zira Desktop installed. No additional JavaScript dependency is needed.

1. Edit `scripts/video/story.json` for scene timing, copy and narration. Durations must total 60 seconds.
2. The current production reuses `video-production/narration-natural-aligned.wav` when `narration-upgrade.json` has status `complete`. The old `narrate.ps1` command generates the legacy Zira source only; it is not the current voice.
3. Run `python scripts/video/render.py`. Use the bundled Python path if the default Python lacks Pillow/numpy.
4. Run `python scripts/video/preview.py` to regenerate the standalone review page.
5. Inspect `video-production/contact-sheet.jpg`, scene stills, `audio-timing.json`, `encode.log` and `verification.json`.

`--stills-only` renders a contact sheet and chapter images without re-encoding the video. Speech segments are paced conservatively, padded into their scene slots and normalized; rendering aborts if a segment would need more than 1.3× tempo. The maximum used in the initial film is approximately 1.16×. Chapter captions and narration share the same source text.

## Current narration upgrade

`replace-narration.py` consumes the downloaded `narration-jennifer-source.wav` and `natural-narration-provider.json` word timestamps. It checks all eleven passages against the unchanged storyboard, fits each passage to its existing scene, preserves sentence-level pauses, normalizes the audio, and stream-copies H.264 into the final MP4. The largest correction is approximately 1.125×; most passages remain at their natural speed. Final audio/video are both exactly 60 seconds. Encoded audio peak is -4.4 dB.

Before promotion, it verifies the video packet hash is identical, decodes the full candidate and confirms the original journey source hash. `video-production/narration-upgrade.json` records these checks and timing. It refuses to apply twice automatically. The previous film is retained as `video-production/vcampus-explainer-zira-backup.mp4`.

Production intermediates are under `video-production/`; only encoded deliverables and the preview page are served. No changes to the original scroll animation are needed to reproduce this film.

# Student journey — AI video experiment

The existing `src/components/journey-experiment.jsx` remains unchanged and active. This experiment explores a more natural human depiction before replacing any homepage artwork.

## Direction revised after review

The user rejected the first footage-led concept because it did not explain the business. The user then selected 45–60 seconds with English narration and text. HeyGen Video Agent rejected the full explainer request because it is not included in the free plan in this region. The user explicitly authorized local video production as the alternative.

## Completed local explainer

- Homepage: `/#career-journey` shows the film with a play button; “Explore the scroll journey” switches to the original animation. `/?journey=animation#career-journey` opens that comparison view directly. The standalone `/video-preview.html` remains available.
- Film: `public/media/vcampus-explainer-60s.mp4`, 60.000 seconds, 1920×1080, 24 fps, H.264 video and stereo AAC narration. Approximately 5 MB.
- Eleven scenes introduce the business, explain all eight modules, reconnect the stakeholders and end with “Book a demo now.”
- Original illustrated student preparation, college placement team and recruiter scenes; code-drawn product mockups, animated evidence, charts and transitions. No HeyGen output was used in this local film.
- English narration was initially generated with Microsoft Zira Desktop. Following feedback about robotic speech, it was replaced with Jennifer — Smooth & Warm through HeyGen's Orca engine, then aligned/remuxed locally. Burned-in text, VTT/SRT captions and the narration script remain unchanged. The original H.264 stream is bit-identical, with the same 60-second duration and scene timings.
- Reproduction sources: `scripts/video/README.md`, `story.json`, `narrate.ps1`, `render.py` and `preview.py`.
- QA artifacts: `video-production/contact-sheet.jpg`, chapter stills, `audio-timing.json` and `verification.json`. Full decoding completed without FFmpeg errors. Browser metadata, playback, chapter seeking and responsive review are checked separately in the verification report.

The user authorized homepage integration. Both views are now available through `JourneyComparison`, with the film selected by default and the original SVG journey preserved. Only the active view is mounted; leaving the film pauses it. The shared controls remain available while scrolling the original animation, with keyboard tab switching and stable return-to-section behavior.

## Earlier HeyGen concept — retained history

- Provider: HeyGen Video 1, text-to-video.
- Requested: 15 seconds, 16:9, 1080p.
- Video ID: `bcc005ba8aa2422ca9415d0e75746909`.
- Submitted: 23 October 2026.
- Last confirmed status: **processing**. The connected inline player tracks completion; the finished film has not yet been reviewed or added to the website.

## Superseded footage direction

Photorealistic, premium enterprise film featuring one consistent fictional adult Indian engineering student. Prioritize a natural gait, relaxed expressions, believable hands and fabric. Navy and electric-blue lighting with restrained warm accents connect five short shots:

1. Walk through a contemporary university courtyard at blue hour.
2. Refine a resume and project evidence at a laptop workstation.
3. Practise an interview with attentive, natural movement.
4. A placement advisor and human recruiter review candidate evidence.
5. The student approaches a modern corporate building, suggesting the next career conversation.

No generated readable copy, logos, third-party brands, offer letters or guaranteed hiring outcome. Designed for muted playback; use actual HTML for accurate module labels and accessible explanations.

## Review and integration

- Review the completed clip for natural movement, protagonist continuity, screen artifacts and visual fit.
- Compare it with the retained scroll animation before choosing the homepage treatment.
- Once selected, add a verified video source and poster with responsive sizing, explicit dimensions and appropriate lazy loading. Keep the current animation available as the alternate implementation.
- Respect reduced motion, provide playback controls as needed, and retain readable journey content independently of the film.

Local production, homepage integration and engineering verification are complete. Final user creative review of the film and comparison remains pending.

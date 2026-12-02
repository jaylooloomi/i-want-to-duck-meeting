# Screenshot provenance

- Captured on 2026-12-03 from released source `302eb19` (v0.3.11), not from unmerged feature branches.
- The screenshots show real Duck Meeting HTML/CSS, controls, lists, notes and mail UI rendered by headless Chrome.
- All meeting titles, speakers, notes, dates, translations and email content are fictional local fixture data. The audio is a synthetic tone. No private meeting, account, microphone, or mailbox was accessed.
- The placeholder Teams URL in the capture fixture is synthetic and is never opened. No real meeting URL appears in the images.
- Translation text is supplied by the fixture, not a live translation-service validation. Summary and mail content are seeded, not an Agent-quality evaluation.
- Floating controls are installed using the production `attachMeetingPanel` code on a local blank fixture. Pause and resume are exercised before capture.
- Main screenshots use a 1280×960 viewport. Close-ups use the product's existing single-pane views, not a redesigned or composited mockup.
- Images are not retouched. English and Traditional Chinese screenshots use the corresponding UI language. The floating panel currently has Chinese labels in both READMEs.

Regenerate from the repository root with the existing dependencies:

```powershell
node test/qa/capture-readme.mjs
node test/qa/verify-readme.mjs
```

The second command checks relative files and renders all three README entry points with GitHub's Markdown API and styles at desktop and mobile widths. It needs network access. Verification screenshots and logs remain in `test/.tmp/readme-proof`, outside published product screenshots.

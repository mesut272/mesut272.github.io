# Parallax sample implementation plan

User-approved design: an isolated, bilingual demo of the existing envelope and Imagine Dragons ticket, with subtle 4–6° tilt, independent depth layers, soft glare and stable captions. Preserve production files.

- Add parallax-demo/ with buildless HTML, scoped CSS, input controller and a small pure geometry module.
- Test bounded tilt, centered reset and static/reduced-motion states before controller implementation.
- Add static comparison, explicit automatic demonstration for touch and keyboard input. Never intercept touch scrolling or request motion permissions.
- Reuse the authorized Özil photograph; keep musicians’ identities separate.
- Verify desktop layout and controls with CUA, run existing tests, then publish only the demo folder and its docs/tests to GitHub Pages. Return its independent URL.

# Product gallery

- `gallery/`: reusable gallery engine (controller + events). Knows nothing about the DOM it's given.
- `lightbox/`: the modal. Creates its own gallery instance and keeps it in sync with the page gallery.
- `index.js`: the only public entry point; wires the page gallery and the lightbox together.

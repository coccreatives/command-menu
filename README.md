# Command Bar

A keyboard-first command bar, built from scratch. A design engineering exploration by [Chuck Odoemelam](https://iamchuck.online).

The same bar runs my whole portfolio: jump to any case study, copy my email, switch theme, or ask about my work. Dark, monochrome, Inter.

![Command bar](docs/open.png)

## Why

Most designers stop at the Figma file. I design and build, so this is the kind of thing I'd normally hand to an engineer, except I ship it myself. It's a small piece on purpose: the whole point is the detail. Instant open, full keyboard navigation, fuzzy search, sub-pages, and the empty and loading states most people forget.

## Craft notes

- **Keyboard first.** `⌘K` / `Ctrl+K` to open, arrows to move, `Enter` to select, `Esc` to close, `Backspace` on an empty query steps back out of a sub-page.
- **Sub-pages.** The "Ask about my work" view is a nested page; the query clears on entry so you always see the full list.
- **Reduced motion.** All animation is disabled under `prefers-reduced-motion`.
- **No framework lock-in.** The command primitive is [`cmdk`](https://github.com/pacocoursey/cmdk); everything else, the design system, the interactions, the content, is hand-built.

## Stack

React · TypeScript · Vite · Tailwind · cmdk

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # static output in dist/
```

## Credit

Inspiration from the command menus in Linear, Raycast and Vercel. Design, code and content are my own.

---

© Chuck Odoemelam · [iamchuck.online](https://iamchuck.online)

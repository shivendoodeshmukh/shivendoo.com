# Design: shivendoo.com

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Letter
- Theme: Formwork (cast by day, night pour by choice)
- Axes: mid/display-condensed/warm · posture: restrained

## Tokens
`src/styles/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(74% 0.008 80);  --color-paper-2: oklch(69% 0.009 80);  --color-paper-3: oklch(64% 0.01 80);
  --color-ink: oklch(18% 0.005 270);  --color-ink-2: oklch(28% 0.006 80);  --color-muted: oklch(31.5% 0.008 80);  --color-rule: oklch(64% 0.01 80);
  --color-accent: oklch(66% 0.21 38);  --color-accent-ink: oklch(18% 0.005 270);  --color-focus: oklch(42% 0.15 38);
  --font-display: "Oswald", ui-sans-serif, sans-serif;  --font-body: "Archivo", ui-sans-serif, sans-serif;  --font-outlier: "Archivo Narrow", ui-sans-serif, sans-serif;
  --radius-card: 0;  --radius-pill: 0;  --rule-hair: 1px;  --shadow-card: 6px 6px 0 var(--color-ink);
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`. Night pour overrides sit in the same file.

## Controls
- Primary: safety orange fill, square, hard press, 48px
- Secondary: ink text link, same hit height

## Motion
- Character: still; a control presses in; nothing on scroll. Under reduced motion the press lands at once.

## Exports
`src/styles/tokens.css` and `src/styles/base.css` in this project.

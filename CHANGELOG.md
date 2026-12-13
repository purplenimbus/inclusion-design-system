# Changelog

## 1.4.0

- Rich messages (`rich-message`): `MessageLocation` (OpenStreetMap embed, no key), `MessageDocument`, `MessageList` (pick-list, collapses past 4 rows), `MessageCard` (image, label/value lines, action or link buttons, footer) and `MessageChart` (bar or line, plain SVG, money or number formatting, tap a column for values). `RichMessage` renders any `RichPart`; list and button taps call `onAction(id, label)`.
- `ChatBubble` takes `rich` to show one above the text.
- Chat demo page.

## 1.3.0

- Chat: `ChatBubble` (mine / assistant / other, with photo or file, time, sending/sent/failed and retry), `ChatThread` (sticks to the bottom, "New messages" pill, keeps your place when older messages load), `ChatComposer` (grows as you type, Enter sends, attach), `QuickReplies`, `TypingIndicator`, `ChatDivider`.
- `Drawer`: right-hand sheet, full screen on phones; Radix Dialog underneath (focus trap, Esc).

## 1.2.2

- PhoneInput: the picked country no longer snaps back (empty number, or +1 Canada vs US); the box keeps what was typed (a leading 0, a lone "+" while typing +44…) and tidies it on blur; typing "+1 604…" now switches the country instead of swallowing the "+".

## 1.2.1

- Combobox: accent-insensitive matching now uses a Unicode property escape, so the regex survives any bundler or charset.

## 1.2.0

- New `PhoneInput`: country picker plus number, always reports E.164; handles 0803…, spaces and pasted +234….
- New `AddressFields`: street, landmark, area, city and a Nigerian state picker; postcode and free-text region elsewhere; `formatAddress` for one-line display.

## 1.1.0

- New `Combobox`: a searchable single-select for long lists (banks, countries), with keywords, match highlighting and keyboard navigation.

## 1.0.0

- First release as its own package, `@purplenimbus/inclusion-design-system` (previously copied into each app as `@workspace/inclusion-design-system`).
- Published to GitHub Packages on every `v*` tag.

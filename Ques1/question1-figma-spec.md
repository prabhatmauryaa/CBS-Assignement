# StudyNest — Figma design and prototype handoff

Figma authorization was unavailable in this session. Use this handoff to build the native Figma file; the linked HTML screens and shared stylesheet provide the matching visual reference.

## File setup

- File: `StudyNest — Student Study Space`
- Pages: `01 — Screens`, `02 — Components`, `03 — Prototype`
- Desktop frame: 1440 × 1000 px; tablet reference: 768 px wide; mobile frame: 390 × 844 px.
- Use Auto Layout for navigation, cards, buttons, form fields, and page content. Keep page gutters at 32 px desktop, 24 px tablet, and 18 px mobile.

## Visual system

| Token | Value | Use |
|---|---|---|
| Ink | `#1D2735` | Headlines, dark CTA |
| Paper | `#FBFAF7` | Page background |
| Purple | `#7665DF` | Primary action, links, highlights |
| Lavender | `#EEEAFF` | Focus card |
| Mint | `#D7F3E7` | Community card |
| Warm yellow | `#F8EDCD` | Planning card |
| Muted text | `#6F7782` | Body copy |
| Divider | `#E9E7E1` | Hairlines and form borders |

- Type: Manrope for UI and body text; DM Serif Display italic for expressive word accents.
- Type scale: display 80/0.99, page title 68/1, section title 49/1.05, card title 22/1.3, body 13/1.8, label 9/1.4.
- Spacing: 4 px base; common steps 8, 12, 16, 24, 32, 48, 64, 80.
- Corners: 5 px inputs, 8 px cards, 12 px dashboard card, circular avatars.
- Buttons: 50 px high primary, 42 px compact; purple fill and white label, with visible keyboard-focus ring.

## Screens to create

1. **Landing — desktop / mobile**: header and active Home tab; two-column hero with headline, primary/secondary CTA, student avatars, and dashboard illustration; benefits strip; intro; three feature tiles; dark closing CTA; footer.
2. **Explore — desktop / mobile**: centered introduction followed by three tinted catalog cards (Focus sessions, Weekly planner, Study circles), each with summary, three benefit bullets, and a text CTA; compact encouragement banner.
3. **Community / Inquiry — desktop / mobile**: two-column welcome and inquiry form, stacked on mobile. Include name, email, topic selector, optional message, and submit action. Add a prototype-only form note.

## Prototype flow

- Landing **Find your flow** → Explore.
- Landing **Meet your community**, header **Get started**, or closing **Say hello** → Community / Inquiry.
- Header **Home**, **Explore**, and **Community** tabs navigate among their matching screens and show the active underline.
- Explore card CTA → Community / Inquiry.
- Inquiry **Send your note** validates required name/email/topic fields. For a Figma-only demo, connect the button to a brief “Thanks — your note is ready” confirmation frame, with a “Back to home” action. The static HTML form is intentionally marked as a prototype and has no submission backend.
- Use Smart Animate (200 ms, ease out) for hover/pressed state variants; use instant or dissolve navigation between full screens.

## Accessibility and responsive behavior

- Maintain readable contrast for text, visible focus states, and a logical keyboard order.
- At tablet widths, keep the desktop content hierarchy but reduce gutters; stack catalog cards at 800 px or below.
- At mobile, stack hero art under its copy, stack the three feature tiles, collapse the contact layout to one column, and keep navigation links visible.
- Respect reduced-motion preferences; do not rely on color alone for selected/active states.

## Local visual references

- Landing implementation: [question1.html](./question1.html)
- Catalog implementation: [question1-features.html](./question1-features.html)
- Inquiry implementation: [question1-contact.html](./question1-contact.html)
- Shared responsive styles: [question1.css](./question1.css)

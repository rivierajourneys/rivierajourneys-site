# Design

Set on 1 January 2027. Replaces the Cormorant and terracotta system.

## Idea

Almost every guest opens the site on an iPhone, and every photograph on it was taken with one. The site should feel like something already on that phone: expensive, calm and human.

## Rules

1. **Photographs stay as taken.** No shade, gradient, grain, filter or text over them. The photograph at the top of a page is shown whole, never cropped, and starts below the menu. On a wide screen it stands on the right, with the title, price and buttons on the left, all on the first screen. Words stand underneath.
2. **Two voices.** New York (`ui-serif`) for headings, prices and guests' words. San Francisco (`-apple-system`) for everything a guest reads or taps. Both are already on the iPhone. Newsreader and Inter, in `/fonts/`, load only on other devices.
3. **No weight above 500.** Headings are 400.
4. **One accent.** The deep sea in our photograph of Antibes, for buttons, links and labels. Colour comes from the photographs.
5. **Phone habits.** Glass bar at the top, contact bar at the bottom, grouped white lists, segmented control, cards that swipe sideways, capsule buttons, targets of at least 44px.
6. **Headings ask the guest's question, and the first sentence under them answers it with a figure.** Assistants quote this.
7. **Every word is in the HTML.** Nothing an assistant needs is drawn by a script or placed in a picture.

## Values

| Role | Value | CSS name |
|---|---|---|
| Ground | `#F6F5F2` | `--paper`, `--bone2` |
| Card | `#FFFFFF` | `--bone` |
| Text | `#17181A` | `--warm` |
| Running text | `#3B3A37` | `--slate` |
| Quiet text | `#66645F` | `--stone` |
| Accent | `#13465B` | `--terra` (old name kept) |

Radius: 28px hero (22px on a phone), 28px card, 22px inner photograph, capsule for buttons. Running text 17px.

## Where it lives

- `/nav.css`: the whole system, under "PHONE-FIRST LAYER". Change it there, not page by page.
- `/index.html`: the homepage's own layout.
- The desktop cursor is unchanged.

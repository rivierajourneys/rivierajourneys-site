# Product

<!-- impeccable:product-schema 1 -->

<!-- This repository is public. Keep finances, commissions, client names and internal plans out of this file. -->

## Platform

web

## Users

Three audiences, each with its own path on the site. **Which one leads depends on the season.**

- **Cruise season (summer):** cruise guests lead. Where a homepage, menu or shared block has to choose, it chooses the shore excursion.
- **Winter:** there are no cruise guests to drive, so the lead passes to what can be sold now: transfers, a car with driver by the hour, ski days, mimosa days and congress weeks. Shore excursions stay visible, because guests reserve next season's call during the winter.

The audiences:

- **Cruise guests** calling at Cannes or Villefranche for one day. Job: find a private day ashore that fits the tender window and brings them back before the last tender. Many arrive through the ship schedules and port guides, months ahead of the call.
- **Travellers staying on the coast**, in a hotel or villa around Cannes or Nice. Job: arrange a private day, or a car with driver by the hour, without joining a group.
- **Transfer passengers** landing at or leaving Nice airport. Job: a fixed fare, a clear meeting point, and no uncertainty about a late landing.

Secondary: delegations and agency teams during congress and event weeks in Cannes and Monaco.

Guests increasingly find the bureau by asking an AI assistant (ChatGPT, Gemini, Claude) as well as through search. A page is often read first by an assistant, then by a person checking what it said. AI assistants are the main source of orders, so no visual change may cost them text, headings, prices or structured data.

Almost all guests use an iPhone (98%, by the owner's estimate). The phone is the design's first screen; the desktop follows it.

## Product Purpose

Riviera Journeys is a private driver and tour bureau based in Cannes. It arranges airport transfers, a car with driver by the hour, private day tours, cruise shore excursions, ski-resort days and multi-day journeys.

The site is the bureau's only actively developed sales channel. Success is a direct enquiry, by form, WhatsApp, e-mail or telephone, from a guest who already knows the price, the duration and the place of meeting.

## Positioning

- One price per vehicle, for up to seven passengers, published on the page. No per-person pricing. The same fare at night, on public holidays and in summer.
- One party at a time. No group departures and no shared seats.
- Booked directly with the bureau that arranges the day. Not a marketplace, and not resold through one.
- Local knowledge recorded first-hand: original photographs, and guides that carry the date on which they were last checked.
- Live port information: 2027 and 2028 ship calls at Cannes and Villefranche, updated weekly.

## Operating Context

- Starting points: Cannes, Nice, Villefranche-sur-Mer and Monaco. Roads run from Saint-Tropez to Menton, inland to Grasse and Gourdon, up to Isola 2000, Auron and Valberg, and into Italy.
- **Who carries out the journey is stated plainly.** Some journeys are run by partner drivers, and the site says so. The bureau takes the enquiry, sets the day and answers for it. Pickups inside Monaco are run by a Monaco-licensed partner driver.
- Enquiries are answered personally. Nothing on the site is booked or paid for instantly.
- The homepage carries a dated weekly block with a photograph or short video from the field.
- Demand is seasonal: cruises and day tours in spring to autumn; transfers, ski days and mimosa in winter; congress weeks in between.

## Capabilities and Constraints

**Product facts**

- Vehicle: Mercedes V-Class, up to seven passengers. Larger parties travel in two or more vehicles.
- Transfers are paid at the end of the run. A full day is confirmed by a deposit.
- **Prices are deliberately not recorded here.** The live page and its JSON-LD are the source; they must agree with each other and across every page that shows the same route.
- Day-tour and shore-excursion pages show one price per vehicle.

**Multi-day journeys**

- Accommodation and meals are paid by the guest directly to the hosts, hotel or chef. The bureau charges for the driving and the organisation.
- Transport, accommodation and meals are never offered at one combined price, and the word "package" is not used.
- Never state or imply a tour-operator or travel-agency registration.

**Cruise days**

- The earlier ashore, the more the day holds; by midday routes drop away. This is true of every cruise day, not a result of any regulation.
- Cannes is always a tender port. Tenders land at the Vieux Port, quai Laubeuf. Villefranche and Monaco tenders also land in the town centre, so that is never presented as unique to Cannes.

**Technical**

- Hand-written static HTML, CSS and JavaScript on Cloudflare Workers with Static Assets. No build step. A push to `main` deploys.
- `wrangler.jsonc` is the single source for Cloudflare variables, including the review count. Review numbers in HTML are placeholders filled by `_worker.js`.
- Ship schedules are injected at request time from KV.
- Analytics load only through `/cookie-consent.js`, after consent.
- Canonical URLs have no trailing slash.
- No `aggregateRating` on `TouristTrip`.

**Content limits**

- No page for Cabris as a destination.
- No hotel recommendations.
- No legal judgement about third parties, such as taxi pricing.
- No newsletter sign-up.

## Brand Commitments

- **Name:** Riviera Journeys, trading since 2021 (as Fine Journeys until 2024). Unrelated to Riviera Travel, the British river-cruise operator. Tagline: "Know where you are."
- **Person:** the bureau speaks as "we". No personal name on public pages, except where French law requires it on `/legal`.
- **Voice:** resident, not tourist. Restrained British English, with no contractions and no exclamation marks. Specific hours, distances and street names in place of adjectives.
- **Never announce sincerity or importance.** No "honest", "frankly", "genuinely" or "the important thing here is". State the fact.
- **Avoided words:** luxury, premium, exclusive, bespoke, discover, unforgettable, "book now".
- **Feel:** expensive and premium, yet human. Modern, easy, and at home on an iPhone.
- **Photography:** an ordinary iPhone only, shown without tint or filter.
- **Visual system:** recorded in `DESIGN.md`. The cursor stays, and no font weight goes above 500.
- **Blog name:** the Roadbook. No other editorial sub-brand.
- **Instagram:** `@riviera.journeys`, the only account.

## Evidence on Hand

- Google Business Profile reviews, rated 5.0. Count: `REVIEWS_COUNT` in `wrangler.jsonc`, changed only on a figure confirmed by the owner. Quotes come from that profile only, without driver names.
- Original photographs in `/photos/` and field videos in `/video/`, taken by the bureau on an ordinary iPhone.
- Port guides, cruise schedules, a 2027 congress calendar and a last-bus guide, all live on the site.

Not available, and not to be invented: press coverage, awards, partner logos, guest counts, a stated vetting standard for partner drivers, or reviews from any other source.

## Product Principles

1. **Answer the question on the page.** From where, how long, what price, where to meet, what to watch for that day.
2. **One page, one question.** A guest or an AI assistant should be able to lift the answer without the rest of the site.
3. **The season sets the order.** Cruise guests lead in summer; winter work leads in winter. The other paths stay one step away, never removed.
4. **Show what was seen.** Own photographs, dated checks, first-hand timings. Where there is none, leave the gap.
5. **Say who does what.** Prices, payment, partner drivers and limits are stated before the guest has to ask.

## Accessibility & Inclusion

No formal standard has been set. Site language: English. Guests can also be served in French and Russian.

## Open Decisions

- Dates on which the site changes from winter order to summer order and back.
- Wording for partner drivers on `/about`, on commerce pages and in `/llms.txt`.
- A second price for parties of up to four on day tours: wanted, with price and vehicle undecided. Until then, one price.
- Accessibility target.

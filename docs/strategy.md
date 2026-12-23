# SAMKIEL: strategy stress test (Phase 1, v2)

22 Dec 2026. Updated with the founder's answers. Sources: this repo (`main` @ 82eee3a), the live samkiel.tech, and the Zox repos and docs. No traction has been invented.

## Facts (confirmed)

| | |
|---|---|
| Team | One person: a solo founder. |
| Revenue | One paying client, ELMON. The job is still ongoing. There are no other clients and no product revenue. |
| Zox | 0 active users. It hasn't been submitted to Meta yet and is still in testing. Launch is planned for January. |
| Users from SAMKIEL Bot | 400+ legacy users, not converted yet. Nobody knows whether they'll come back. |
| Kiv | In beta. Usage hasn't been confirmed. |
| Positioning | Global. Remove "Lagos", "Nigeria" and "Africa" from all marketing copy. The legal entity (SAMKIEL Technologies Limited, RC 9540139) stays in the footer and the legal pages. |
| Live site | samkiel.tech still shows the old site, and `main` probably hasn't been deployed. This gets checked in Phase 4. |

## Decision on the table: studio first

**What you want:** put the studio products front and centre. You may later drop the agency altogether and run SAMKIEL as a parent company, with each product as a child brand.

**Verdict: put the studio first, yes, but don't scrap the agency yet. Demote it instead.**

- **You're partly right.** AI tools have made brochure sites and simple apps cheap to build, so a generic "we build websites" agency is a weak pitch.
- **Your one source of cash is client work, though.** That's ELMON. Zox has 0 users and $0 in revenue, and the studio can't pay you yet. Scrapping the agency page doesn't save you anything: the page costs nothing to keep, and it catches the odd inbound lead.
- **What I suggest:** the home page sells the products. Client work moves to one quiet page, "Work with SAMKIEL" (or "Build with us"), linked from the nav and footer. "Start a project" becomes the secondary button, not the hero. Revisit 90 days after Zox launches. If no client leads have come in by then, delete the page.
- **A parent company with child brands works**, and Zox already has its own domain. The parent site's job is then to send visitors to the products and show they're credible, not to sell services.

## 1. Who pays

| Line | Who pays | 2027 outlook |
|---|---|---|
| Zox | WhatsApp users buying $1, $5 or $25 credit packs | **Unproven.** At $5 a pack you need about 400 packs a month to gross about $2k, before AI and Meta costs. |
| Client work | ELMON, plus any inbound leads | It's the only cash today. Keep it, but keep it quiet. |
| Kiv | Nobody yet. There's no pricing. | Not in 2027 unless you add pricing. |
| SAMKIEL ID | Nobody. It's infrastructure. | Never on its own. |

## 2. Why someone would pick a SAMKIEL product

- **Zox:** it lives inside WhatsApp, so there's no app to install, and you pay as you go instead of subscribing. That's a real wedge. The plan says it's "modeled after usebinx.com", so the public pitch has to say what Zox does that Binx doesn't, or Zox ends up competing on price.
- **The SAMKIEL brand:** one account across every product, built by a small team with a clear standard. That's credible as long as the products work. It falls apart if the site oversells.

## 3. Pricing

- **Zox:** the $1/$5/$25 packs are simple, which is good. Two things to check before launch:
  - Price per credit must be above inference cost per credit at **paid** Groq rates. The MVP plan assumes the free tier.
  - Checkout charges in USD. With a global audience that's fine, but test it with a non-US card.
- **Client work:** put no prices on the site. Ask for budget and timeline on the contact form so you can turn away jobs that aren't worth it.

## 4. Biggest risks, ranked

1. **Meta's WhatsApp AI policy (it could end Zox).** Since 15 Jan 2026, Meta's Business Solution Terms have banned general-purpose AI assistants as the main use of the API. Zox is one, and it hasn't been submitted yet.
   - **Before you submit,** frame Zox around specific jobs: documents, study help, downloads, voice notes. The aim is for AI to be "incidental" to those jobs.
   - **Keep a web fallback,** so a rejection doesn't wipe out the product.
   - Find out whether Meta approves Zox **before** the site bets everything on it.
2. **A one-person bus factor.** You're one founder running client work, 3 products, an identity platform and community channels. Pick one product to launch properly.
3. **Cold start.** Zox launches with 0 active users. The 400+ legacy users are your only warm audience, and some of them may never come back. Plan the re-engagement message before launch.
4. **The live site sells the wrong thing.** It's still on the old version, and its headline button is "Create a SAMKIEL ID".
5. **Name confusion.** SAMKIEL is also your personal handle (samkiel.dev, SAMKIEL BOT). The company site should read as a company.

## 5. What to cut

| Cut | Why |
|---|---|
| "From Nigeria" / "based in Nigeria" / Lagos copy | You chose a global position. |
| SAMKIEL ID as a marketed product, and its home-page section | It's plumbing. Mention it on product pages only. |
| The agency as a "pillar" on the home page, plus "Two arms, one standard" | You're putting the studio first. Client work gets one page. |
| The 6 generic services | Replace them with one plain line: "We take on a small number of client builds." |
| `/work` "coming soon" | Fold it into the client-work page. |
| `/careers` in the nav | It lists 0 roles. |
| The community section on the home page | Move the WhatsApp channel link to the footer. |
| GA alongside Vercel Analytics and Speed Insights | Keep one. That helps Lighthouse and privacy. |

## Proposed site structure (feeds Phases 2 and 3)

- **Home:** the hero is "Software with intention" plus the products. Zox is the lead product and Kiv the second. Below that, the studio's principles, then a quiet "Work with SAMKIEL" link, then the footer.
- **/zox (new):** a short parent-brand page that links out to zox.samkiel.tech.
- **/studio/kiv:** keep it.
- **/work-with-us (replaces `/agency` and `/work`):** client builds, with ELMON shown only if you allow it. The contact form gains budget and timeline fields.
- **/contact, /privacy, /terms:** keep them, and fix the contact email escaping.
- **/careers:** unlinked, or removed.

## Still open

1. Can ELMON be named publicly, with its logo?
2. Is PGpoetry a client project, or yours? If it's yours, I'd drop it from client work.

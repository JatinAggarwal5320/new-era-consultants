# New Era Consultants: proposed pages and navigation

Status: architecture proposal, updated 19 December 2026. The homepage, collection
directory, category routes and individual design pages are now implemented locally.
The remaining destinations below describe future milestones. Current scope is in
[collection-milestone.md](collection-milestone.md).

## Confirmed brief

- Delhi is the primary market.
- The site is primarily a showcase, with inquiry delivery implemented later.
- Visitors need useful pages beyond the homepage.
- "Explore a Space" is an optional discovery feature; ordinary product browsing
  works independently.
- The user supplied a product catalogue and permits a mix of real and AI-generated
  imagery. Catalogue branding is not the identity for the rebuilt site.
- The user confirmed hardware is a major range and needs its own prominent category.

## What the catalogue supports

Source: the supplied 51-page `JAROI.pdf`.
All pages were rendered for a visual overview; text was also extracted. The
product index on PDF page 6 was inspected at a larger size.

| Content family | Source coverage | Website implication |
| --- | --- | --- |
| Kitchens | PDF pages 12-19, plus the page 6 product index | A full category, with layout and style distinctions. |
| Wardrobes | PDF pages 20-30 | A full category, including hinged, sliding, and walk-in design examples. |
| Vanities and mirrors | PDF pages 31-36 | A dedicated category rather than a general claim to sell every bath fitting. |
| TV units | PDF pages 37-39 | A category with room to connect to related living-room storage. |
| Doors | PDF pages 40-48 | A full category with varied design and finish imagery. |
| Furniture and other storage | PDF pages 6, 9-11, and 49 | Initial groupings for beds, sofas, tables, dining pieces, bar units, and other storage. Individual ranges need to be confirmed. |
| Hardware and fittings | The owner confirmed it is a major range; this catalogue does not document its detailed inventory | A dedicated top-level destination, with category details populated from the actual hardware range. |

The catalogue is content evidence, not verification of New Era's company history,
client relationships, manufacturing capabilities, delivery promises, or contact
details. The provided branding and corporate claims are not carried into this proposal.

The user subsequently supplied six standalone room photographs and a living-room
walkthrough video. These support living-room and bedroom galleries and room pages
within this structure. Asset groupings and suggested uses are recorded in
[content-inventory.md](content-inventory.md).

## Recommended main navigation

**Logo / Home | Furniture & Interiors | Hardware | Inspiration | About | Contact**

The logo links home. Contact can be the visually distinct navigation action.
"Explore a Space" sits within Inspiration and gets a dedicated invitation on the
homepage. Hardware receives equal prominence with furniture and fitted interiors.
Room browsing is accessible within Furniture & Interiors and from the homepage.

| Main destination | Purpose | Proposed content |
| --- | --- | --- |
| Home | Introduce New Era and invite browsing | Opening brand statement, clear entrances to Furniture & Interiors and Hardware, selected designs, material details, and an Explore a Space invitation. |
| Furniture & Interiors | Help a visitor find furniture or a fitted design | Category directory, relevant filters, links to product or fitted-design details, and an alternate Browse by Room route. |
| Hardware | Give a major business line its own destination | Hardware families, useful product information, finishes, specifications, and links to relevant fittings. Detailed categories require the actual hardware inventory. |
| Inspiration | Offer ideas and deeper discovery | A small set of visual stories about materials, finishes, styles, and rooms; the optional Explore a Space feature. |
| About | Build understanding and trust | New Era's confirmed story, people, approach, and how the business works. |
| Contact | Make the next step clear | Confirmed contact methods, Delhi location or showroom information where applicable, and the inquiry experience when delivery is implemented. |

"Browse by Room" is a normal browsing directory, reached from Furniture & Interiors
and contextual homepage links. "Explore a Space" is the interactive feature.
They serve different levels of engagement and use the same underlying items.

## Furniture & Interiors menu

A desktop panel can show the category links alongside one selected image. On
mobile, use expandable lists controlled by taps. The category names are readable
without relying on an image or hover interaction.

1. **Kitchens** - island, L-shaped, U-shaped, parallel/galley, and breakfast-counter
   designs, grouped as appropriate to the confirmed range.
2. **Wardrobes** - hinged, sliding, and walk-in designs.
3. **TV & Storage Units** - TV units and confirmed ranges of crockery, dressing,
   study, prayer, or other fitted storage.
4. **Furniture** - confirmed seating, tables, beds, dining, and bar pieces.
5. **Vanities & Mirrors** - vanity designs and mirrors.
6. **Doors & Partitions** - the documented door range; partitions added with
   suitable product content.

Include a secondary Browse by Room group: Kitchen, Living Room, Bedroom, Dining
Room, and Bathroom. Hardware has its own primary navigation destination.

These are proposed groupings, not a declaration that every named subcategory has
enough material for its own launch page. Initially, smaller groups can be filters
or sections within a category.

Curated collections can live within categories or Inspiration. They need a
meaningful theme and enough distinct content before receiving their own page.

## Hardware destination

Hardware should have a dedicated landing page, functional category pages, and
product details. An initial classification to validate against actual inventory
could include door handles and locks, hinges and door fittings, drawer and storage
systems, and kitchen fittings. These are provisional examples rather than verified
stock. Digital locks or other additional ranges can be added when confirmed.

Useful category filters may include function, finish, material, size, or compatible
application. A detail page should provide the confirmed model identity and the
specifications a buyer needs, alongside clear photography and relevant downloads.

## Page hierarchy and routes

```text
Home                                      /
Furniture & Interiors                     /collections/
  Category                                /collections/kitchens/
    Product or fitted-design detail       /collections/kitchens/[design]/
  Other confirmed categories              /collections/[category]/
  Browse by Room (secondary route)         /rooms/
    Room                                  /rooms/living-room/
Hardware                                  /hardware/
  Functional category                     /hardware/[category]/
    Product detail                        /hardware/[category]/[product]/
Inspiration                               /inspiration/
  Material or design story                /inspiration/[story]/
  Explore a Space                         /inspiration/explore-a-space/
    Interactive room                      /inspiration/explore-a-space/[room]/
About                                     /about/
Contact                                   /contact/
```

Each product or design gets one canonical detail page. A room, category,
collection, or hotspot links to that same page. A visitor does not need to complete
any guided sequence to reach it.

The sitemap describes the intended structure. Pages go live only when their
content and interactions are ready. Unfinished destinations should not be exposed
as empty pages or inactive controls.

## What the deeper pages contain

### Category page

A short visual introduction, browseable designs, useful attributes, and related
categories. Filters follow the category: layout for kitchens, door type for
wardrobes, and function or finish for hardware. Only offer filters supported by
the actual data and range.

### Product or fitted-design detail

Use a real image gallery, a clear identifying title, available materials and
finishes, relevant dimensions or layout notes, confirmed customization choices,
and related items. The inquiry action can later carry this page's identity.

The catalogue includes fitted interiors, so some entries describe a customizable
design rather than a boxed item. Details should reflect that difference. Product
codes, dimensions, prices, stock, and finish variants must come from confirmed data.

### Room page

An inspiring room image followed by ordinary linked items or categories that
belong in that room. For example, a living-room page might connect seating, a TV
unit, storage, and a suitable door. This works without the interactive room feature.

### Inspiration and Explore a Space

Inspiration is a curated visual library. It can start with a few substantial
stories. Explore a Space is one destination within it: a room scene, accessible
product markers, and a matching list of the featured pieces.

## Image direction

- Use supplied real product imagery as the basis for actual product galleries.
- AI-generated scenes can provide atmosphere, moodboards, and concept rooms.
- Label concept imagery appropriately within Inspiration; completed-work claims
  belong with confirmed real work.
- If a concept scene links to a specific item, represent that actual item
  accurately and distinguish general inspiration from an exact product match.
- Use original photographs where possible for large images; catalogue crops can
  support the early prototype, subject to resolution checks.

No image generation is needed to settle the navigation.

## Navigation behavior

- Desktop: visible primary links, accessible category panels, and a clear
  current-page state.
- Mobile: an expandable menu with readable category lists, keyboard support,
  Escape-to-close behavior, and sensible focus handling.
- Inner pages: breadcrumbs and a useful route back to a category.
- Detail pages: relevant next choices rather than a browsing dead end.
- Footer: repeated product links, About, Contact, confirmed social links, and
  appropriate privacy and legal pages. A downloadable catalogue can follow when
  a suitable New Era version is available.

Search becomes a visible utility when there is enough structured product content
to return useful results. Shortlisting can be considered in a later milestone.

## Build order

1. Agree the navigation and initial category groupings.
2. Design Home, one category, and one detail page together as the first visual concept.
3. Expand the confirmed interiors and hardware families and add About and Contact.
4. Add room browsing and the initial Inspiration stories.
5. Build Explore a Space as its own feature milestone.
6. Implement inquiry delivery and verify the complete site before launch.

A Projects destination can be added when there are coherent, confirmed case
studies with enough information to tell the whole story. Individual installation
photos can already support relevant product galleries.

## Decisions still open

The detailed hardware inventory, available specifications and photography, and
the exact furniture subcategories need to be established. Hardware's importance
is confirmed; its top-level destination and homepage visibility are part of this
proposal. The final wording and grouping of navigation remain open for discussion.

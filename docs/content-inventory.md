# New Era Consultants: supplied content

## Product catalogue

The supplied 51-page `JAROI.pdf` documents kitchens,
wardrobes, vanities, TV units, doors, and broader furniture ideas. See
[site-architecture.md](site-architecture.md) for the category mapping.

## Additional furniture catalogue: OAK.pdf

The user supplied `OAK.pdf` (118 pages, approximately
312 MB). All-page text extraction identified beds, sofas, side tables, accent
chairs, dining tables, consoles/credenzas, centre tables, ottomans, dining chairs,
poufs/stools, and sofa end tables.

Visual review covered the opening catalogue pages and selected category pages.
Standalone embedded images were extracted from PDF pages 5, 17, 39, 51 and 73
for the initial selection. The later collection milestone expanded preparation
to additional reviewed pages. The website now contains 158 designs across 16
families; source locations are recorded in `src/data/media.json` and
`src/data/expanded-designs.json`. See [collection-milestone.md](collection-milestone.md).

The large source PDF remains outside the repository and build output. The source
catalogue's company identity, contact details, manufacturing claims and broad
customization statements have not been adopted as New Era's company information.

## Photo and video batch: 19 December 2026

Source archive: `WhatsApp Unknown 2026-12-19 at 17.05.26.zip`, supplied by the user.
The archive contains six JPEG photographs and one MP4 video.

Original media have been copied without changes to
`content/source/2026-12-19/`. The adjacent `manifest.json` records original
filenames, dimensions, byte sizes, and SHA-256 hashes. The copies were verified
against the source bytes. The original archive remains untouched.

| Assets | Visible subject | Potential website use |
| --- | --- | --- |
| `living-room-01.jpg`, `living-room-02.jpg` | Two views of a living area with curved light-colored sofas, teal chairs, small tables, and a decorative divider | Living-room page, seating gallery, selected homepage imagery, or a candidate Explore a Space scene. |
| `bedroom-a-01.jpg`, `bedroom-a-02.jpg` | Two views of a bedroom with an upholstered bed and patterned wall treatment | Bedroom page, bed gallery, or a room-detail story. |
| `bedroom-b-01.jpg`, `bedroom-b-02.jpg` | Two views of a bedroom with a scalloped upholstered bed, wall detailing, and different lighting conditions | Bedroom page, bed gallery, or a material and lighting story. |
| `living-room-walkthrough.mp4` | A walkthrough of the same living area, showing furniture and the divider from additional angles | An optional video within a living-room gallery or story. |

The living-room photos are 1600 x 1200 pixels. The four bedroom photos are
1200 x 1600 pixels. The video is approximately 26.7 seconds at 1024 x 576 pixels
and includes an audio stream. Its visual content was reviewed using nine frames
sampled at three-second intervals; audio was not reviewed or transcribed.

The six photographs form three room groups. They should not be represented as six
different projects. Product model names, exact materials, dimensions, locations,
and New Era's scope of work are not established by the files themselves.

## Implications for the proposed structure

- The existing Furniture & Interiors destination can now draw on standalone
  living-room and bedroom photography in addition to catalogue imagery.
- Browse by Room can start with living-room and bedroom content alongside the
  kitchen, wardrobe, vanity, and door references in the catalogue.
- Inspiration can include a Real Spaces section. A detailed project story can
  follow when the user supplies the relevant context.
- The living area is a candidate for the optional Explore a Space feature once
  the visible pieces are matched to confirmed product or collection entries.
- This batch contains no dedicated hardware inventory or specification sheets.
  Hardware remains a prominent top-level destination; its internal categories
  will follow the actual supplied range.

No additional primary navigation item is needed for this batch.

## Useful details to collect during content preparation

Match images to product or design identities; establish which finishes and
materials can be named; confirm which room photographs belong together in one
project; and gather an accurate short description of New Era's contribution.
These details can be filled in during the relevant page milestone.

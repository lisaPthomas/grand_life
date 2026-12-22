# Grand Life design guide

## Identity

Grand Life Supper Club — **Hospitality for imaginary worlds.** Social worlds, good times, always grand.

The experience is an editorial travel guide, record collection and supper club in one. It should feel tactile, transportive, human, era-specific and playful, not like a generic food app or an AI art gallery.

The existing production site is the visual baseline. For redesign requests, retain the brand and core functionality unless the owner explicitly directs otherwise.

## Visual system

Use existing CSS tokens and typography when extending the site. Current late stylesheet theme:

| Token | Color |
|---|---|
| Warm cream background | `#fff3df` |
| Deep green ink | `#173f35` |
| Gold | `#fab42a` |
| Coral | `#f24732` |
| Accent red | `#bb321f` |
| Subtle border | `#dfccb0` |

DM Sans for functional text; Fraunces for editorial headings and expressive italic serif details. Retain existing world-specific lettering, logos, fonts and artwork formats. Use clear labels, purposeful copy, generous but efficient spacing, actual accessible buttons and mobile-friendly touch targets. Respect the existing responsive catalog and bottom mobile navigation.

## World and supper storytelling

- Worlds are imaginary venues grounded in a specific place, era, music and mood. The Atlas is editorial geography, not a directory of real businesses.
- The visual scene is a candid souvenir from that world. Every world should look distinct without losing the shared Grand Life presentation.
- Maintain the current **Club Scenes** (photographic/candid), **Menu Prints** (illustrated or designed menu), and **Record Sleeves** (album-art) modes. Each is complementary, not interchangeable.
- For club photography, aim for authentic vintage instant-film/Polaroid snapshots: imperfect framing, subdued or era-appropriate colors, subtle grain, physically plausible lighting, convincing human gestures, believable food placement and natural depth. Avoid hyper-polished stock photography, overly smooth synthetic faces, excessive perfect symmetry, and improbable food styling.
- Keep the established world Polaroid frame proportions and typography. Let the scene's individual character supply the visual interest. Preserve the logo/brand placement unless explicitly changing that edition.
- Check image crops at desktop and mobile card sizes; preserve the focal point in the enlarged view. Use optimized WebP assets consistent with the existing deployment; retain quality and original references.
- Use Grand Life's original branding and approved imagery, not copies of specific third-party proprietary assets.

## Examples of established world direction

| World | Visual direction |
|---|---|
| Bongo Jacks | Mid-century Palm Springs steakhouse; red vinyl, crooners, martinis |
| The Desert Ace | Haunted, sleazy roadside Vegas motel; desert daylight, surf rock pool, rockabilly Diamond Room, nocturnal burlesque buffet |
| The Sheep's Barber | Circa 2015 candlelit Brooklyn/Oakland hipster restaurant; intimate, natural, low-light dining |
| Copa Sol | Vintage Acapulco-style sunlit resort; mambo, Afro-Cuban jazz and pool/beach leisure |
| Lost Lagoon | Vintage tropical tiki bar; lush, escapist, warm lamp glow |
| Zissou's | Italian coastal lido and disco; distinguish sunlit seaside from nighttime dance floor |
| Moon Room | Neon Hong Kong-inspired takeout and nightlife |
| The Satin Purse | Intimate speakeasy/lounge with rich velvet and dark warmth |

Treat these examples as guardrails; inspect the current world's existing assets and descriptions before making more imagery.

## UX rules

Browsing should answer “What's for supper?” naturally. Maintain the ability to explore by world, map, mood, season, cuisine, meal and occasion, and return intuitively to all suppers. Keep cooking functionality practical: the starter/side/main/dessert, cocktails, pairings and playlists need to remain in context; guest count and Baby Grand should be easy to act on. Cooking data and menus should stay readable and not be masked by decoration.

Validate the requested feature visually and functionally in a Netlify preview before any production merge.

# LINIJA — Nail Studio

Offer 1 is a static, bilingual portfolio for a fictional Belgrade nail studio. It runs in **demo mode** by default. All prices, hours, services and locations are examples. No contact details are required to try the site.

Choose a treatment or enlarge a look, then open its message preview. Switch between WhatsApp and Viber or copy the text. The demo never opens an external contact destination. The Instagram preview leads back to the local gallery. There is no calendar, booking storage, backend, login, analytics or payment flow. Even in live mode, only the salon can confirm an appointment.

## Run locally

Use Node.js 22.12+ and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

For a production build and local inspection, run the following.

```sh
npm run build
npm run preview
```

The build generates a standalone **dist/** directory. Use the repository root as the project root, `npm ci` as the install command, `npm run build` as the build command and `dist` as the output directory. Serve at the domain root with HTTPS for clipboard access. The generated directory is ignored by Git. All inputs, including the local images, fonts and lockfile, are tracked.

Vite renders the configured language into HTML at build time. A small browser module handles the language switch, mobile navigation, gallery and contact dialogs. Only the language preference is stored locally. Opening a chat requires an explicit visitor action.

## Adapt to a salon

Start from a copy of [src/salon.js](src/salon.js). Keep one profile per client, choose the active one in that file and export it as `salon`. Treat everything in the profile as public, including values entered in demo mode. Never put credentials, tokens or private data there.

1. **Identity.** Set `brand.name`, the translated `descriptor`, and `brand.logo`. Put an SVG or other square mark in `public/` and reference it with a root-relative path. The logo also serves as the favicon. Edit the SVG stroke for a different logo colour. Short names work best in the circular stamp in `src/icons.js`.
2. **Appearance.** Edit `brand.colors` and `brand.font`. Preserve contrast between white and the primary forest colour. For another typeface, include its licensed web fonts and update the font-face rules in `src/style.css`. Check Latin and Serbian characters, especially č, ć, ž, š and đ.
3. **Language and writing.** Set `defaultLanguage` to `en` or `sr`. Each `t(english, serbianLatin)` pair contains both versions. Edit the two headline lines, introduction, city, optional address, studio title and paragraphs. Generic interface translations and the three appointment steps live in [src/copy.js](src/copy.js). Test the default in a fresh browser profile, since a saved choice takes priority.
4. **Menu.** Set `currency` and edit the `services` array. Each entry uses translated names and descriptions, an integer price in major currency units and a duration in minutes. The displayed order follows the array. Set weekday groups and time ranges in `hours`. Use `null` for a closed day.
5. **Photography.** Place rights-cleared images in `public/images/`. Update the hero, optional mobile variant, studio image and gallery. Supply translated look names and informative alt text. Use square manicure images with the nails near the centre and a landscape 4:3 studio image. Optimise to WebP and keep the hero under about 200 KB. Update the asset credits below.
6. **Messages.** Edit the general, treatment and look templates in `contact.messages`. Keep `{studio}` for the business name and `{name}` for the chosen treatment or look. Text follows the current language.
7. **Channels.** Enable or hide individual options in `contact.buttons`. In live mode, provide verified values for every enabled option and enable at least one messaging app. Disable unused social and phone buttons. The build rejects missing or malformed enabled settings. A format check cannot verify ownership.

| Setting | Live value |
| --- | --- |
| `contact.whatsapp` | Verified international number with country code, digits only. The site builds a wa.me link with an encoded text parameter. |
| `contact.viber` | Exact Viber Business chat URL supplied by the salon. Supported formats include HTTPS links on viber.com and its subdomains, vb.me or viber.me, plus Viber pa and chat deep links. The link is preserved as supplied. Visitors can copy and paste their message into Viber. |
| `contact.phone` | Optional verified international number beginning with +. |
| `contact.instagram` | Optional verified HTTPS profile URL on instagram.com. |

## Location and privacy

Edit the translated `address` and `city` in `src/salon.js` for the text shown in Contact. Set `map.query` to the full place name and city or a latitude/longitude pair for both Google Maps actions. An empty query uses the displayed address. Adjust `map.zoom` for the neighbourhood view. Trg Republike is a sample location. After verifying a client's real address and pin, set `map.sample` to `false` in addition to switching to live mode. Demo mode always displays the sample warning.

The street pattern is a local decorative SVG. The page only embeds Google Maps when the visitor selects the load button. Changing language after that reloads the embed for the selected language. Reloading the page resets the map choice. The separate link opens Google Maps in a new tab. Neither action requires an API key. Google controls its own labels and may use Cyrillic for some controls even when Serbian Latin is requested.

## Check before launch

Keep `mode: 'demo'` while editing. This setting blocks outbound chat, telephone and social links, displays concept notices, adds a noindex directive to the static page and emits a restrictive robots.txt. Search directives do not make a public website private.

Run the prototype tests before replacing the demo with a live profile.

```sh
npx playwright install chromium
npm test
```

The browser install can be skipped when Chromium is already available at `/usr/bin/chromium` or via `CHROMIUM_PATH`. Tests cover offline link generation, invalid settings, bilingual message substitution and the production build. Playwright checks the demo in English and Serbian Latin at 360, 390, 768 and 1440 pixels, including images, overflow, gallery navigation, message copying, the sticky action, opening hours and keyboard focus. axe-core checks the page and dialogs. Map regression tests intercept Google requests to check the opt-in flow, target and locale without contacting Google. Check actual map tiles separately in a connected browser. Browser tests assume the original demo profile and should be adapted for client-specific content. Test fixtures are never included in the production bundle.

After the salon has approved all content and verified every destination, set `mode: 'live'`, rebuild and inspect the output. This removes the demo notices and permits indexing. Verify chat destinations on a phone and desktop before publishing. Check the recipient, text and language without sending a message. A chat is an enquiry only.

## Assets and rights

- The hero, six manicure studies and studio interior are original AI-generated illustrations created for this prototype with OpenAI image generation. The gallery studies were exported from a six-frame sheet. All assets are stored locally as WebP. No third-party salon photographs, customer work or stock assets were used. Use is subject to the applicable [OpenAI terms](https://openai.com/policies/terms-of-use/). These images are fictional and should be replaced with approved client work for a real salon.
- DM Sans variable Latin and Latin Extended were sourced from Fontsource, package `@fontsource-variable/dm-sans` 6.0.0, under the [SIL Open Font License 1.1](public/fonts/DM-Sans-OFL.txt). Keep that file when redistributing the fonts.
- The studio mark, seal and interface symbols are inline or local SVG drawings. WhatsApp, Viber and Instagram names and marks belong to their respective owners. No endorsement is implied.

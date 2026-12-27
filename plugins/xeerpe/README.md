# xeerpe

Build layered CSS backgrounds and gradient text by describing what you want. This plugin adds one skill that teaches Claude to write correct code for [xeerpe](https://www.xeerpe.io), an open source TypeScript library that turns a chain of gradients, patterns, effects and animations into a single inline-style object.

## What you can ask for

- "Add a dark mesh gradient with some grain behind the hero section"
- "Give this card a dotted grid with a soft glow"
- "Make the page background move slowly, like an aurora"
- "Fill this heading with a green to yellow gradient"
- "Pick a xeerpe preset that suits a light pricing page"

Claude loads the skill on its own for requests like these. In Claude Code you can also call it by name, as `/xeerpe:xeerpe`.

## What the skill knows

- The chainable `Builder` API: every method, its options and the formats it accepts for colors, angles, sizes and positions
- More than 300 presets by category, so Claude uses names that exist
- The nine animations, their defaults and the stylesheet they need
- How to apply the result in React, Vue, Angular and plain JavaScript, with complete recipes to adapt

For a single static `linear-gradient`, the skill tells Claude to write plain CSS instead.

## Example

```ts
import { Builder } from 'xeerpe'

const style = new Builder()
  .radialGradient({ from: '#FF7A18', to: 'transparent', position: '75% 25%' })
  .linearGradient({ from: '#1a0b05', to: '#060302', angle: '160deg' })
  .dots({ color: '#FF7A18', size: '24px', opacity: 0.14 })
  .grain({ intensity: 2 })
  .toStyle()
```

## Requirements

The code Claude writes imports the `xeerpe` package from npm, so your project needs it installed. The package has no dependencies.

## Troubleshooting

- **The background shows but does not move.** Animations need their stylesheet: add `import 'xeerpe/animations.css'` once in your app entry.
- **An angle or position seems ignored.** Numbers need a unit, such as `'135deg'` or `'75% 25%'`. Without a valid one, xeerpe uses its default.
- **A color comes out transparent.** The browser console shows `Invalid color` when a color is not in a format xeerpe accepts.
- **`Preset "..." not found`.** The preset name does not exist. Names are lowercase with hyphens; ask Claude to pick one from the skill's list.
- **Claude writes plain CSS instead.** Mention xeerpe in your request, or call the skill by name.

If something still does not work, [open an issue](https://github.com/nicolacentonze/xeerpe/issues) with the code you used.

## Privacy

The plugin contains only text instructions and an icon. It has no hooks, scripts or MCP servers, and it does not collect or send any data. See the [privacy page](https://www.xeerpe.io/privacy).

## Links

- [Documentation](https://www.xeerpe.io)
- [Source code](https://github.com/nicolacentonze/xeerpe)
- [Report a problem](https://github.com/nicolacentonze/xeerpe/issues)

MIT licensed.

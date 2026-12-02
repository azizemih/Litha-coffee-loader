# litha-coffee-loader

A loading modal that brews a coffee while your app loads:
**grinding beans → espresso → milk → a latte-art heart.**
No dependencies. Built-in messages in French, English and Arabic.

## Install

```bash
npm install litha-coffee-loader
```

## Use

Automatic (6 seconds, then closes by itself):

```js
import { showLithaLoader } from 'litha-coffee-loader';

showLithaLoader({ duration: 6000, lang: 'en', onDone: () => console.log('ready') });
```

Driven by your real loading progress:

```js
const loader = showLithaLoader({ duration: 0 });

loader.setProgress(40);   // 0 to 100
loader.setProgress(100);  // glass full, heart appears, modal closes
```

## Options

| Option        | Default               | Description                                                   |
|---------------|-----------------------|---------------------------------------------------------------|
| `duration`    | `5000`                | Milliseconds to brew. `0` = you call `setProgress`            |
| `lang`        | `'auto'`              | `'auto'` (browser language), `'fr'`, `'en'` or `'ar'`         |
| `milk`        | `true`                | `true` = latte, `false` = espresso only                       |
| `showPercent` | `true`                | Show the percentage next to the message                       |
| `color`       | `#0f5a3a`             | Machine color                                                 |
| `coffeeColor` | `#4a2c1a`             | Coffee color                                                  |
| `messages`    | `{}`                  | Override any of `grind`, `pour`, `milk`, `done`               |
| `text`        | `null`                | Shortcut: one message for all "in progress" stages            |
| `textDone`    | `null`                | Shortcut: message when finished                               |
| `closeOnDone` | `true`                | Close the modal automatically                                 |
| `closeDelay`  | `1500`                | Milliseconds before closing                                   |
| `again`       | `false`               | Show an "another cup" button when done (no auto-close)        |
| `inline`      | `false`               | Render inside `container` (must be `position: relative`)      |
| `container`   | `document.body`       | Where the modal is added                                      |
| `onDone`      | `null`                | Called when the coffee is ready                               |
| `onStage`     | `null`                | Called with `'grind'`, `'pour'`, `'milk'` or `'done'`         |

## Returned controller

- `setProgress(percent)`: set progress from 0 to 100.
- `setLang('fr' | 'en' | 'ar')`: change the language while the loader is showing.
- `restart()`: empty the glass and brew again.
- `complete()`: finish immediately.
- `close()`: close the modal now.

## Language

By default (`lang: 'auto'`) the loader uses the user's browser language, and falls back to English
if it is not supported. Let your users choose with your own language button, then call
`loader.setLang(code)`. `detectLang()` is exported if you need the detected code yourself.
Arabic switches the message to right-to-left.

## Performance

Made to stay smooth (the challenge is "faites couler le café, pas les performances"):

- Everything that moves uses only `transform` and `opacity`, which the browser runs on the GPU.
  The coffee and milk levels slide with `translateY`, they do not animate `height`.
- No dependencies, no images, no timers: one `requestAnimationFrame` loop that stops when the coffee is ready.
- The scene is isolated with CSS `contain`, so it never forces the rest of your page to re-layout.

## Accessibility

The modal uses `role="dialog"` and the message is announced through `role="status"`.
Animations are turned off for users who prefer reduced motion.

## Publish to npm

1. Create an account on npmjs.com.
2. If the name is taken, rename the package in `package.json` (for example `@yourname/litha-coffee-loader`).
3. In this folder: `npm login`, then `npm publish --access public`.

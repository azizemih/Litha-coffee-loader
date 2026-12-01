# litha-coffee-loader

A loading modal: an animated coffee machine fills a glass while your app loads.
No dependencies. Works in any web app.

## Install

```bash
npm install litha-coffee-loader
```

## Use

Automatic (fills over 5 seconds, then closes):

```js
import { showLithaLoader } from 'litha-coffee-loader';

showLithaLoader({ duration: 5000, onDone: () => console.log('ready') });
```

Driven by your real loading progress:

```js
const loader = showLithaLoader({ duration: 0 });

loader.setProgress(40);   // 0 to 100
loader.setProgress(100);  // glass full, modal closes
```

## Options

| Option         | Default                  | Description                                        |
|----------------|--------------------------|----------------------------------------------------|
| `duration`     | `5000`                   | Milliseconds to fill. `0` = you call `setProgress` |
| `color`        | `#0f5a3a`                | Machine color                                      |
| `coffeeColor`  | `#4a2c1a`                | Coffee color                                       |
| `text`         | `Votre café coule…`      | Text while loading                                 |
| `textDone`     | `Votre café est prêt`    | Text when finished                                 |
| `closeOnDone`  | `true`                   | Close the modal automatically                      |
| `closeDelay`   | `1200`                   | Milliseconds before closing                        |
| `container`    | `document.body`          | Where the modal is added                           |
| `onDone`       | `null`                   | Called when the glass is full                      |

## Returned controller

- `setProgress(percent)`: set progress from 0 to 100.
- `complete()`: finish immediately.
- `close()`: close the modal now.

## Publish to npm

1. Create an account on npmjs.com.
2. If the name is taken, rename the package in `package.json` (for example `@yourname/litha-coffee-loader`).
3. In this folder: `npm login`, then `npm publish --access public`.

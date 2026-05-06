# BackdropAI ✂️

> Drop any image. Get a transparent PNG in seconds. 100% in your browser — your photos never leave your device.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Browser-based AI** — runs the @imgly/background-removal model entirely in your browser via WebAssembly
- **Privacy-first** — your photos are never uploaded anywhere
- **Free forever** — no API keys, no signup, no watermark
- **Try a sample** — pre-loaded sample images so you can test instantly
- **Multi-background preview** — see your cutout against transparent, white, black, and gradient backgrounds
- **Smart error handling** — file size limits, type validation, GPU→CPU fallback
- **Mobile responsive**

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| AI | @imgly/background-removal (browser-based ONNX model) |
| Hosting | Vercel |

## Run Locally

```bash
git clone <repo-url>
cd backdropai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables required — the AI model runs entirely in the browser.

## How It Works

1. You drop an image into the page
2. The browser fetches a small ONNX model (cached after first use)
3. WebAssembly runs the model on your CPU/GPU to detect the foreground
4. You get back a transparent PNG you can download

## Author

Built by **Rahul** · [LinkedIn](https://www.linkedin.com/in/rahul-reddy-avula-37572b328/)

## Credits

Built on top of the open-source [@imgly/background-removal](https://github.com/imgly/background-removal-js) library by IMG.LY.

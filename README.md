# The City That Remembered Rain

A cinematic narrated visual storytelling experience about memories, loss, and hope. Explore a five-chapter story combining generative artwork, immersive narration, and interactive storytelling.

## Preview

![The City That Remembered Rain - Preview](https://res.cloudinary.com/dcmio3bme/image/upload/v1796633839/Screenshot_2026-12-07_142556_bp8ony.png)

**Live Demo:** https://city-that-remembered-rain.vercel.app/

---

## About the Project

Thirty years have passed since the last rainfall. Rivers have fallen silent, streets have lost their reflections, and people have forgotten the feeling of rain.

In this forgotten city, a young woman named Mira discovers a mysterious glowing raindrop that takes her through fragments of her forgotten past.

**The City That Remembered Rain** is a cinematic, static-image-based art experience that brings an original story to life through generative visuals and audio narration.

## Story Chapters

The experience unfolds across five chapters:

| Chapter | Title | Description |
|---|---|---|
| 01 | The Silent City | A world that has forgotten rain. |
| 02 | The First Drop | An impossible drop awakens something mysterious. |
| 03 | Forgotten Memories | Mira discovers fragments of her past. |
| 04 | What Was Lost | An old photograph reveals the truth. |
| 05 | The Rain Returns | A forgotten memory brings hope back to the city. |

## Features

- Five-chapter cinematic storytelling experience.
- Original generative artwork for every chapter.
- Dedicated audio narration for each chapter.
- Custom play and pause narration controls.
- Automatic progression when narration finishes.
- Previous and next chapter navigation.
- Interactive chapter indicators.
- Cinematic transitions between chapters.
- Responsive user interface.
- Optimized chapter images using Cloudinary.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Generative AI artwork
- MP3 audio narration
- Cloudinary
- Vercel

## Project Structure

```text
city-that-remembered-rain/
├── public/
│   ├── images/
│   │   ├── chapters/
│   │   │   ├── chapter-01.png
│   │   │   ├── chapter-02.png
│   │   │   ├── chapter-03.png
│   │   │   ├── chapter-04.png
│   │   │   └── chapter-05.png
│   │   └── mira/
│   └── audio/
│       └── narration/
│           ├── chapter-01.mp3
│           ├── chapter-02.mp3
│           ├── chapter-03.mp3
│           ├── chapter-04.mp3
│           └── chapter-05.mp3
├── src/
│   └── app/
│       ├── page.tsx
│       ├── globals.css
│       ├── layout.tsx
│       └── favicon.ico
├── package.json
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/SaptakBhattacharyya/the-city-that-remembered-rain.git
```

### 2. Navigate to the Next.js project

```bash
cd the-city-that-remembered-rain/city-that-remembered-rain
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Create a production build

```bash
npm run build
```

## Live Project

Experience the complete story:

https://city-that-remembered-rain.vercel.app/

## Repository

GitHub: https://github.com/SaptakBhattacharyya/the-city-that-remembered-rain

## Author

**Saptak Bhattacharyya**

Computer Science Engineering Student | Full Stack Developer

GitHub: https://github.com/SaptakBhattacharyya

---

"use client";

import { useState, useRef, useEffect } from "react";

const chapters = [
  {
    title: "The Silent City",
    subtitle: "A world without rain",
    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1796634804/mira-reference_q6o6xy.png",
    audio: "/audio/narration/chapter-01.mp3",
    text: "Thirty years had passed since the last rainfall. The rivers had forgotten their songs, the streets had forgotten their reflections, and the people had forgotten the feeling of rain. In this quiet city lived a girl named Mira, who carried a memory she could never quite remember.",
  },
  {
    title: "The First Drop",
    subtitle: "Something impossible",
    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1796634803/chapter-02_lmbqpl.png",
    audio: "/audio/narration/chapter-02.mp3",
    text: "One evening, something impossible happened. A single drop of rain touched her windowsill. It shimmered like a little star. And when Mira reached out to touch it, the world around her disappeared. Suddenly, she was somewhere else. Somewhere familiar. Somewhere she had forgotten.",
  },
  {
    title: "Forgotten Memories",
    subtitle: "A glimpse of the past",
    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1796634803/chapter-03_xsj0fc.png",
    audio: "/audio/narration/chapter-03.mp3",
    text: "A little girl ran through a garden, laughing beneath the rain. A woman followed, her laughter mixing with the sound of falling water. Mira knew that little girl. It was her. One by one, glowing drops appeared across the city, each carrying a piece of the life she had left behind.",
  },
  {
    title: "What Was Lost",
    subtitle: "The memory returns",
    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1796634803/chapter-04_p8shsk.png",
    audio: "/audio/narration/chapter-04.mp3",
    text: "The final drops led Mira to an abandoned railway station. Beneath a broken clock, she found an old photograph. A little girl stood beside a woman, smiling beneath a rainy sky. On its back were five words: Whenever it rains, remember me. And suddenly, Mira remembered everything.",
  },
  {
    title: "The Rain Returns",
    subtitle: "A new beginning",
    image: "https://res.cloudinary.com/dcmio3bme/image/upload/v1796634803/chapter-05_xzrf3j.png",
    audio: "/audio/narration/chapter-05.mp3",
    text: "She held the photograph close and let her tears fall. Then, something beautiful happened. One drop became a thousand. Rain returned to the city. People stepped outside, the fountains came alive, and Mira finally smiled. The city had never forgotten how to rain. It had only been waiting for someone to remember.",
  },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
const shouldAutoPlayRef = useRef(false);
  const chapter = chapters[current];

useEffect(() => {
  chapters.forEach((chapter) => {
    const img = new Image();
    img.src = chapter.image;
  });
}, []);

  // Play or pause narration
async function toggleAudio() {
  const audio = audioRef.current;

  if (!audio) return;

  if (!audio.paused) {
    audio.pause();
    setIsPlaying(false);
  } else {
    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Audio playback failed:", error);
      setIsPlaying(false);
    }
  }
}
  // Play audio when a chapter starts
 useEffect(() => {
  if (shouldAutoPlayRef.current && audioRef.current) {
    shouldAutoPlayRef.current = false;

    audioRef.current.play()
      .then(() => setIsPlaying(true))
      .catch((error) => {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
  }
}, [current]);

  // Automatically open the next chapter when audio ends
 function handleAudioEnd() {
  if (current < chapters.length - 1) {
    shouldAutoPlayRef.current = true;
    setCurrent(current + 1);
  } else {
    setIsPlaying(false);
  }
}

  // Move to next chapter manually
  function nextChapter() {
    if (current < chapters.length - 1) {
      setCurrent(current + 1);
      setIsPlaying(false);
    }
  }

  // Move to previous chapter manually
  function previousChapter() {
    if (current > 0) {
      setCurrent(current - 1);
      setIsPlaying(false);
    }
  }

  // Select a chapter manually
  function selectChapter(index: number) {
    setCurrent(index);
    setIsPlaying(false);
  }

  return (
    <main className="min-h-screen bg-[#101513] text-white">

      {!started ? (

        // INTRO SCREEN

        <section
          className="flex h-screen flex-col justify-between overflow-hidden bg-cover bg-center px-8 py-10 md:px-20 md:py-14"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.35)), url('/images/chapters/chapter-01.png')",
          }}
        >
          <header className="flex justify-between text-xs tracking-widest">
            <span>AN IMMERSIVE ART EXPERIENCE</span>
            <span>A STORY IN FIVE CHAPTERS</span>
          </header>

          <div className="max-w-3xl py-16">
            <p className="mb-6 text-sm tracking-[0.4em] text-amber-200">
              A CINEMATIC VISUAL STORY
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-8xl">
              The City That
              <br />
              Remembered
              <br />
              <span className="italic text-amber-200">Rain.</span>
            </h1>

            <p className="mt-8 max-w-lg leading-8 text-white/75">
              Thirty years without rain. One forgotten memory.
              And a city waiting to feel again.
            </p>

            <button
              onClick={() => setStarted(true)}
              className="mt-10 border border-amber-200 px-9 py-4 text-xs tracking-widest text-amber-100 transition hover:bg-amber-100 hover:text-black"
            >
              BEGIN THE STORY →
            </button>
          </div>

          <footer className="flex justify-between text-xs tracking-widest text-white/50">
            <span>THE CITY THAT REMEMBERED RAIN</span>
            <span>01 — 05</span>
          </footer>
        </section>

      ) : (

        // CHAPTER SCREEN

        <section
  key={current}
  className="chapter-screen flex min-h-screen flex-col justify-between bg-cover bg-center px-8 py-8 md:px-16 md:py-10"
          style={{
            backgroundImage:
              `linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.45)), url('${chapter.image}')`,
          }}
        >
          <header className="flex justify-between">
            <button
              onClick={() => {
                setIsPlaying(false);
                setStarted(false);
              }}
              className="text-xs tracking-widest text-white/70 transition hover:text-amber-200"
            >
              ← BACK TO INTRO
            </button>

            <span className="text-xs tracking-widest text-white/70">
              CHAPTER {current + 1} / 05
            </span>
          </header>

         <div className="chapter-content max-w-2xl py-16">
            <p className="mb-5 text-xs tracking-[0.4em] text-amber-200">
              {chapter.subtitle}
            </p>

            <h1 className="font-serif text-5xl md:text-7xl">
              {chapter.title}
            </h1>

            <div className="my-8 h-px w-20 bg-amber-200" />

            <p className="text-base leading-9 text-white/80 md:text-lg">
              {chapter.text}
            </p>

            {/* Audio Player */}

            <audio
              ref={audioRef}
              key={current}
              src={chapter.audio}
              onEnded={handleAudioEnd}
              className="hidden"
            />

            <button
              onClick={toggleAudio}
              className="mt-10 flex items-center gap-4 border border-amber-200 px-8 py-4 text-sm tracking-widest text-amber-100 transition hover:bg-amber-100 hover:text-black"
            >
              {isPlaying ? "Ⅱ  PAUSE NARRATION" : "▶  PLAY NARRATION"}
            </button>
          </div>

          <footer className="flex items-center justify-between border-t border-white/20 pt-6">

            <button
              onClick={previousChapter}
              disabled={current === 0}
              className="text-xs tracking-widest transition hover:text-amber-200 disabled:opacity-30"
            >
              ← PREVIOUS
            </button>

            <div className="flex gap-2">
              {chapters.map((item, index) => (
                <button
                  key={index}
                  onClick={() => selectChapter(index)}
                  aria-label={`Chapter ${index + 1}`}
                  className={`h-1.5 w-8 transition ${
                    current === index
                      ? "bg-amber-200"
                      : "bg-white/30 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextChapter}
              disabled={current === chapters.length - 1}
              className="text-xs tracking-widest transition hover:text-amber-200 disabled:opacity-30"
            >
              NEXT →
            </button>

          </footer>
        </section>

      )}

    </main>
  );
}
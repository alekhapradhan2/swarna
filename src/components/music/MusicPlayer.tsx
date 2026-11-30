"use client";

import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface MusicPlayerHandle {
  startFromUserInteraction: () => void;
}

interface MusicPlayerProps {
  visible: boolean;
  ref?: React.Ref<MusicPlayerHandle>;
}

/**
 * Gentle procedural ambient pad/harp fallback when `/audio/romantic-instrumental.mp3`
 * is not yet supplied by the user. Zero copyrighted audio, runs only after user gesture.
 */
class AmbientSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private active = false;

  // Dreamy romantic progression (Cmaj9 -> Am9 -> Fmaj7 -> G6)
  private chords = [
    [261.63, 329.63, 392.0, 493.88, 587.33],
    [220.0, 261.63, 329.63, 392.0, 493.88],
    [174.61, 220.0, 261.63, 329.63, 440.0],
    [196.0, 246.94, 293.66, 329.63, 440.0],
  ];

  start(volume: number, muted: boolean) {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = muted ? 0 : volume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    if (this.active) return;
    this.active = true;
    this.playChord();
    this.timerId = window.setInterval(() => this.playChord(), 3800);
  }

  private playChord() {
    if (!this.ctx || !this.masterGain || !this.active) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.step % this.chords.length];
    this.step++;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);

      noteGain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      noteGain.gain.linearRampToValueAtTime(
        idx === 0 ? 0.16 : 0.08,
        now + idx * 0.14 + 0.9
      );
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now + idx * 0.14);
      osc.stop(now + 4.3);
    });
  }

  setVolume(volume: number, muted: boolean) {
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(
      muted ? 0 : volume * 0.25,
      this.ctx.currentTime,
      0.15
    );
  }

  pause() {
    this.active = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === "running") {
      void this.ctx.suspend();
    }
  }

  destroy() {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export function MusicPlayer({ visible, ref }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientSynthEngine | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(siteConfig.music.defaultVolume);
  const [mode, setMode] = useState<"file" | "ambient">("file");
  const [showVolume, setShowVolume] = useState(false);

  useEffect(() => {
    const audio = new Audio(siteConfig.music.src);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = siteConfig.music.defaultVolume;

    const handleError = () => {
      setMode("ambient");
    };

    audio.addEventListener("error", handleError);
    audioRef.current = audio;

    const synth = new AmbientSynthEngine();
    synthRef.current = synth;

    return () => {
      audio.removeEventListener("error", handleError);
      audio.pause();
      audioRef.current = null;
      synth.destroy();
      synthRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.muted = isMuted;
    }
    if (synthRef.current) {
      synthRef.current.setVolume(volume, isMuted);
    }
  }, [volume, isMuted]);

  const startPlayback = async () => {
    if (mode === "file" && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback gracefully to gentle Web Audio ambient progression
        setMode("ambient");
      }
    }
    synthRef.current?.start(volume, isMuted);
    setIsPlaying(true);
  };

  useImperativeHandle(ref, () => ({
    startFromUserInteraction: () => {
      void startPlayback();
    },
  }));

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      synthRef.current?.pause();
      setIsPlaying(false);
    } else {
      void startPlayback();
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  if (!visible) return null;

  return (
    <motion.aside
      aria-label="Romantic music player"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      onMouseLeave={() => setShowVolume(false)}
      className="fixed top-6 right-4 z-40 flex items-center gap-2.5 rounded-full border border-[#ead3b1]/25 bg-[#190813]/82 px-3 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:top-auto sm:right-6 sm:bottom-6 sm:px-3.5 sm:py-2"
    >
      {/* Play / Pause */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#ead3b1]/35 bg-[#2e1022] text-[#faf4f0] transition-colors hover:border-[#ead3b1]/80 hover:bg-[#3f162e] focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 text-[#ead3b1]" />
        ) : (
          <Play className="ml-0.5 h-3.5 w-3.5 text-[#ead3b1]" />
        )}
      </button>

      {/* Sound-wave indicator & track label */}
      <div className="flex items-center gap-2.5 pr-1">
        <div
          aria-hidden="true"
          className="flex h-4 items-end gap-[2.5px]"
        >
          {[0.55, 1, 0.7, 0.9].map((heightRatio, idx) => (
            <motion.span
              key={idx}
              animate={
                isPlaying && !isMuted && !prefersReducedMotion
                  ? {
                      height: ["25%", `${heightRatio * 100}%`, "35%"],
                    }
                  : { height: "25%" }
              }
              transition={
                isPlaying && !isMuted && !prefersReducedMotion
                  ? {
                      duration: 0.75 + idx * 0.14,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }
                  : undefined
              }
              className="w-[2px] rounded-full bg-[#f3c6cf]"
            />
          ))}
        </div>

        <div className="hidden flex-col leading-tight sm:flex">
          <span className="text-[11px] font-medium tracking-wide text-[#faf4f0]/90">
            {siteConfig.music.title}
          </span>
          <span className="text-[10px] text-[#ead3b1]/65">
            {isPlaying
              ? mode === "ambient"
                ? "Ambient Reverie"
                : siteConfig.music.subtitle
              : "Paused"}
          </span>
        </div>
      </div>

      {/* Volume toggle + expandable slider */}
      <div className="relative flex items-center gap-1.5">
        {showVolume && (
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const next = parseFloat(e.target.value);
              setVolume(next);
              if (next > 0 && isMuted) setIsMuted(false);
            }}
            aria-label="Music volume"
            className="hidden h-1 w-16 cursor-pointer accent-[#ead3b1] sm:block"
          />
        )}

        <button
          type="button"
          onClick={toggleMute}
          onMouseEnter={() => setShowVolume(true)}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#ead3b1]/75 transition-colors hover:bg-[#ead3b1]/10 hover:text-[#faf4f0] focus-visible:outline-2 focus-visible:outline-[#ead3b1]"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : isPlaying ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <Music className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </motion.aside>
  );
}

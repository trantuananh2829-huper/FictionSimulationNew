import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../state/gameStore';

// URL-encoded path (& must be %26 in browser URLs)
const SFX_CLICK = '/resources/music%26sfx/clicked.mp3';

// BGM: no dedicated music file yet — set this when a music file is added
// const BGM_TRACK = '/resources/music%26sfx/bgm.mp3';

// Singleton BGM element — uncomment and use when a music file is added
// let bgmAudio: HTMLAudioElement | null = null;
// function getBgm(src: string): HTMLAudioElement {
//   if (!bgmAudio) { bgmAudio = new Audio(src); bgmAudio.loop = true; }
//   return bgmAudio;
// }

/**
 * useAudio
 *   options.bgm = true  → manage background music (call once in App)
 *   playSfx()           → play the click sound effect
 */
export function useAudio(options?: { bgm?: boolean }) {
  const { settings } = useGameStore();
  const sfxRef = useRef<HTMLAudioElement | null>(null);

  // ── BGM ─────────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!options?.bgm) return;

    // No BGM track available yet — skip
    // When you add a music file, uncomment and set BGM_TRACK above
    // const bgm = getBgm(BGM_TRACK);
    // bgm.volume = settings.muted ? 0 : (settings.bgmVolume ?? 70) / 100;
    // const tryPlay = () => bgm.play().catch(() => {});
    // tryPlay();
    // const onGesture = () => { if (bgm.paused) bgm.play().catch(() => {}); };
    // window.addEventListener('click', onGesture, { once: true });
    // return () => window.removeEventListener('click', onGesture);
  }, [options?.bgm]);

  // ── Sync mute/volume when settings change ──────────────────────────────────
  // (BGM not active yet — no music file)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  useEffect(() => {}, [settings.muted, settings.bgmVolume, options?.bgm]);

  // ── Click SFX ──────────────────────────────────────────────────────────────
  const playSfx = useCallback(() => {
    if (settings.muted) return;
    try {
      if (!sfxRef.current) {
        sfxRef.current = new Audio(SFX_CLICK);
      }
      sfxRef.current.volume = Math.max(0, Math.min(1, (settings.sfxVolume ?? 70) / 100));
      sfxRef.current.currentTime = 0;
      sfxRef.current.play().catch(() => {});
    } catch {
      // ignore — audio may not be available in all environments
    }
  }, [settings.muted, settings.sfxVolume]);

  return { playSfx };
}

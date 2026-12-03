import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Pause, Play, Upload, RotateCcw } from 'lucide-react';

export interface HeroScene {
  src: string;
  srcSet: string;
  label: string;
  alt: string;
}

export const HERO_REEL_SCENES: HeroScene[] = [
  {
    src: '/assets/hero_ayurvedic_reel_one_1796184375762-1600.webp',
    srcSet:
      '/assets/hero_ayurvedic_reel_one_1796184375762-768.webp 768w, /assets/hero_ayurvedic_reel_one_1796184375762-1600.webp 1600w',
    label: '01 · Standardized Botanical Formulations',
    alt: 'Amber glass Ayurvedic export bottles with turmeric, tulsi, and vegetarian capsules',
  },
  {
    src: '/assets/hero_ayurvedic_reel_two_1796184383370-1600.webp',
    srcSet:
      '/assets/hero_ayurvedic_reel_two_1796184383370-768.webp 768w, /assets/hero_ayurvedic_reel_two_1796184383370-1600.webp 1600w',
    label: '02 · WHO-GMP Analytical & Extraction Lab',
    alt: 'WHO-GMP Ayurvedic botanical extraction and quality control laboratory',
  },
  {
    src: '/assets/brand_stability_facility_1796184385383-1600.webp',
    srcSet:
      '/assets/brand_stability_facility_1796184385383-768.webp 768w, /assets/brand_stability_facility_1796184385383-1600.webp 1600w',
    label: '03 · Global Air & Sea Export Dispatch Hub',
    alt: 'Modern WHO-GMP Ayurvedic export facility with fiber drums and amber bottles ready for dispatch',
  },
];

interface HeroVideoBackdropProps {
  children: React.ReactNode;
}

export function HeroVideoBackdrop({ children }: HeroVideoBackdropProps) {
  const [activeScene, setActiveScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isPlaying || customVideoUrl) return;
    const interval = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_REEL_SCENES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPlaying, customVideoUrl]);

  useEffect(() => {
    return () => {
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
      }
    };
  }, [customVideoUrl]);

  const togglePlayback = () => {
    if (customVideoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleVideoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoUrl) {
      URL.revokeObjectURL(customVideoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomVideoUrl(nextUrl);
    setIsPlaying(true);
  };

  const clearCustomVideo = () => {
    if (customVideoUrl) {
      URL.revokeObjectURL(customVideoUrl);
    }
    setCustomVideoUrl(null);
    setIsPlaying(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="relative min-h-[600px] sm:min-h-[660px] lg:min-h-[calc(100svh-5.2rem)] flex items-center overflow-hidden bg-brand-blue border-b border-light-outline-variant">
      {/* Background Video or High-Resolution Cinematic Botanical Reel */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-brand-blue">
        {customVideoUrl ? (
          <video
            ref={videoRef}
            src={customVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          HERO_REEL_SCENES.map((scene, index) => {
            const isActive = index === activeScene;
            return (
              <div
                key={scene.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={isActive ? scene.src : undefined}
                  srcSet={isActive ? scene.srcSet : undefined}
                  sizes="100vw"
                  alt={scene.alt}
                  width={1600}
                  height={900}
                  loading={isActive ? 'eager' : 'lazy'}
                  decoding={isActive && index === 0 ? 'sync' : 'async'}
                  fetchPriority={isActive && index === 0 ? 'high' : 'low'}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    isActive && isPlaying ? 'anim-ken-burns' : ''
                  }`}
                />
              </div>
            );
          })
        )}

        {/* Measured Contrast Scrim for Crisp WCAG AAA Legibility */}
        <div
          className="absolute inset-0 z-20 bg-gradient-to-r from-brand-blue-deep/92 via-brand-blue-deep/68 to-brand-blue-deep/28"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-20 bg-gradient-to-t from-brand-blue-ink/75 via-transparent to-brand-blue-ink/28"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-gutter-md sm:px-gutter-lg py-10 sm:py-14 lg:py-12">
        {children}
      </div>

      {/* Subtle Bottom Film Controls (Accessible Tap Targets >= 40px) */}
      <div className="absolute bottom-5 inset-x-0 z-30">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg flex flex-wrap items-center justify-between gap-3">
          {!customVideoUrl ? (
            <div className="flex items-center gap-1">
              {HERO_REEL_SCENES.map((scene, idx) => (
                <button
                  key={scene.label}
                  type="button"
                  onClick={() => setActiveScene(idx)}
                  aria-label={`Show scene: ${scene.label}`}
                  className="py-3 px-1 flex items-center cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeScene
                        ? 'w-10 bg-white'
                        : 'w-4 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                </button>
              ))}
              <span className="hidden sm:inline font-mono text-mono-sm text-light-inverse-primary ml-2">
                {HERO_REEL_SCENES[activeScene].label}
              </span>
            </div>
          ) : (
            <span className="font-mono text-mono-sm text-light-inverse-primary">
              Playing Custom Brand Film
            </span>
          )}

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleVideoUpload}
              className="hidden"
              aria-label="Preview your own brand MP4 video in hero background"
            />
            {customVideoUrl ? (
              <button
                type="button"
                onClick={clearCustomVideo}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-sm border border-white/30 text-white font-label text-label-sm hover:bg-black/65 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Default Reel</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-sm border border-white/30 text-white font-label text-label-sm hover:bg-black/65 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Load Brand Video</span>
              </button>
            )}

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
              className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center hover:bg-black/65 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

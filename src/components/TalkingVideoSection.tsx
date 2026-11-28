import { useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

export function TalkingVideoSection() {
  const { lang } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-14">
        {/* Media Side — Lightweight WebP Poster until user clicks Play */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_48px_rgba(102,19,153,0.16)] aspect-video bg-[#1a0a2e]">
            {!isPlaying ? (
              <>
                <img
                  src="/assets/talking-video-poster.webp"
                  alt={SITE_COPY.talkingVideo.titleLine2[lang]}
                  width={854}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto w-fit h-fit min-h-[48px] inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/95 hover:bg-white text-[#661399] font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-[#661399] text-white flex items-center justify-center shrink-0">
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  </span>
                  <span>{SITE_COPY.talkingVideo.playCta[lang]}</span>
                </button>
                <span className="absolute bottom-4 inset-inline-start-4 px-3.5 py-1.5 rounded-full bg-white/90 text-[#661399] text-xs font-extrabold shadow-xs">
                  {SITE_COPY.talkingVideo.chip[lang]}
                </span>
              </>
            ) : (
              <div className="relative w-full h-full bg-black">
                <video
                  src="/assets/video-2.mp4"
                  poster="/assets/talking-video-poster.webp"
                  controls
                  autoPlay
                  playsInline
                  muted={muted}
                  className="w-full h-full object-cover block"
                />
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? (lang === 'ar' ? 'تشغيل الصوت' : 'Unmute') : (lang === 'ar' ? 'كتم الصوت' : 'Mute')}
                  className="absolute top-3 inset-inline-end-3 z-10 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer"
                >
                  {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Text Side */}
        <div className="lg:col-span-5 order-1 lg:order-2 text-center lg:text-start">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#dbb6f2]/40 text-[#7a4aa3] text-xs sm:text-sm font-extrabold mb-4">
            {SITE_COPY.talkingVideo.eyebrow[lang]}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-[#111111] leading-[1.2] text-balance mb-4">
            {SITE_COPY.talkingVideo.titleLine1[lang]}
            <br />
            <span className="text-[#661399]">{SITE_COPY.talkingVideo.titleLine2[lang]}</span>
          </h2>
          <p className="text-sm sm:text-base text-[#6b5c82] leading-[1.85]">
            {SITE_COPY.talkingVideo.description[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}

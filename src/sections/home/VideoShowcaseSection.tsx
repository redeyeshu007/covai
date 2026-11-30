import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

export interface VideoItem {
  id: string;
  videoSrc?: string;
  posterSrc: string;
}

interface VideoShowcaseSectionProps {
  /**
   * Configurable 3-video gallery array.
   * Replace videoSrc with any MP4, WebM or video stream URL.
   */
  videos?: VideoItem[];
  /**
   * Backwards-compatible single video/poster props for slot 1
   */
  videoSrc?: string;
  posterSrc?: string;
}

const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: 'video-left-featured',
    videoSrc: '', // Replace with video file (e.g. '/videos/brand-showcase.mp4')
    posterSrc: '/images/covai-air-conditioning-banner.webp',
  },
  {
    id: 'video-right-top',
    videoSrc: '', // Replace with video file (e.g. '/videos/installation-work.mp4')
    posterSrc: '/images/expertise-installation.webp',
  },
  {
    id: 'video-right-bottom',
    videoSrc: '', // Replace with video file (e.g. '/videos/products-commercial.mp4')
    posterSrc: '/images/expertise-commercial.webp',
  },
];

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  videos,
  videoSrc,
  posterSrc,
}) => {
  // Merge incoming props with default 3-video collage data
  const galleryVideos: VideoItem[] = (videos && videos.length >= 3 ? videos : DEFAULT_VIDEOS).map(
    (item, index) => {
      if (index === 0) {
        return {
          ...item,
          videoSrc: videoSrc || item.videoSrc,
          posterSrc: posterSrc || item.posterSrc,
        };
      }
      return item;
    }
  );

  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [mutedStates, setMutedStates] = useState<Record<string, boolean>>({
    [galleryVideos[0]?.id || '0']: true,
    [galleryVideos[1]?.id || '1']: true,
    [galleryVideos[2]?.id || '2']: true,
  });

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handlePlayToggle = (video: VideoItem) => {
    const currentVid = videoRefs.current[video.id];
    if (!currentVid) return;

    if (playingVideoId === video.id) {
      currentVid.pause();
      setPlayingVideoId(null);
    } else {
      // Pause any other playing video
      if (playingVideoId && videoRefs.current[playingVideoId]) {
        videoRefs.current[playingVideoId]?.pause();
      }
      currentVid.play().catch(() => {
        // Safe catch for browsers that prevent unmuted autoplay
      });
      setPlayingVideoId(video.id);
    }
  };

  const handleMuteToggle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const vid = videoRefs.current[id];
    if (vid) {
      vid.muted = !vid.muted;
      setMutedStates(prev => ({ ...prev, [id]: vid.muted }));
    }
  };

  const handleFullscreen = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const vid = videoRefs.current[id];
    if (vid && vid.requestFullscreen) {
      vid.requestFullscreen();
    }
  };

  const featuredVideo = galleryVideos[0];
  const sideVideos = [galleryVideos[1], galleryVideos[2]];

  return (
    <section
      id="video-showcase"
      aria-labelledby="how-we-work-heading"
      className="w-full bg-[#A80F18] py-12 sm:py-16 md:py-20 relative overflow-hidden"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2
            id="how-we-work-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight leading-tight font-sans"
          >
            How We Work
          </h2>
          <div className="w-12 h-1 bg-white/80 rounded-xs mx-auto mt-3" aria-hidden="true" />
        </div>

        {/* Asymmetric Masonry Layout (Left: 60% Col-span-3, Right: 40% Col-span-2) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 sm:gap-6 items-stretch w-full">
          {/* LEFT: 1 Large Featured Video (~60% width) */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px] lg:h-full min-h-[320px] lg:min-h-[480px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black group select-none">
              {featuredVideo.videoSrc ? (
                <video
                  ref={el => {
                    videoRefs.current[featuredVideo.id] = el;
                  }}
                  src={featuredVideo.videoSrc}
                  poster={featuredVideo.posterSrc}
                  muted={mutedStates[featuredVideo.id] ?? true}
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  onEnded={() => setPlayingVideoId(null)}
                />
              ) : (
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${featuredVideo.posterSrc}')` }}
                  role="img"
                  aria-label="Video 1"
                />
              )}

              {/* Subtle Dark Vignette Overlay */}
              <div
                className={`absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors duration-300 pointer-events-none ${
                  playingVideoId === featuredVideo.id ? 'opacity-0' : 'opacity-100'
                }`}
              />

              {/* Centered Play Button */}
              {playingVideoId !== featuredVideo.id && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(featuredVideo)}
                    className="pointer-events-auto w-16 h-16 sm:w-20 sm:h-20 bg-white text-[#A80F18] hover:bg-white/95 hover:scale-110 active:scale-95 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/80 cursor-pointer"
                    aria-label="Play video"
                  >
                    <Play className="w-7 h-7 sm:w-9 sm:h-9 translate-x-0.5 fill-current" />
                  </button>
                </div>
              )}

              {/* Active Video Player Controls (Icon-only, No Text) */}
              {featuredVideo.videoSrc && (
                <div
                  className={`absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between text-white bg-gradient-to-t from-black/85 to-transparent transition-opacity duration-300 z-20 ${
                    playingVideoId === featuredVideo.id
                      ? 'opacity-0 group-hover:opacity-100'
                      : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(featuredVideo)}
                    className="p-2 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                    aria-label={playingVideoId === featuredVideo.id ? 'Pause' : 'Play'}
                  >
                    {playingVideoId === featuredVideo.id ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-current" />
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={e => handleMuteToggle(e, featuredVideo.id)}
                      className="p-2 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                      aria-label={mutedStates[featuredVideo.id] ? 'Unmute' : 'Mute'}
                    >
                      {mutedStates[featuredVideo.id] ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={e => handleFullscreen(e, featuredVideo.id)}
                      className="p-2 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                      aria-label="Fullscreen"
                    >
                      <Maximize className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: 2 Smaller Videos Stacked Vertically (~40% width) */}
          <div className="lg:col-span-2 flex flex-col gap-5 sm:gap-6">
            {sideVideos.map((video, idx) => (
              <div
                key={video.id}
                className="relative w-full h-[210px] sm:h-[235px] lg:flex-1 lg:h-auto min-h-[210px] lg:min-h-[227px] rounded-2xl overflow-hidden shadow-xl border border-white/20 bg-black group select-none"
              >
                {video.videoSrc ? (
                  <video
                    ref={el => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={video.videoSrc}
                    poster={video.posterSrc}
                    muted={mutedStates[video.id] ?? true}
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                    onEnded={() => setPlayingVideoId(null)}
                  />
                ) : (
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${video.posterSrc}')` }}
                    role="img"
                    aria-label={`Video ${idx + 2}`}
                  />
                )}

                {/* Subtle Dark Vignette Overlay */}
                <div
                  className={`absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors duration-300 pointer-events-none ${
                    playingVideoId === video.id ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                {/* Centered Play Button */}
                {playingVideoId !== video.id && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    <button
                      type="button"
                      onClick={() => handlePlayToggle(video)}
                      className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 bg-white text-[#A80F18] hover:bg-white/95 hover:scale-110 active:scale-95 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/80 cursor-pointer"
                      aria-label="Play video"
                    >
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 translate-x-0.5 fill-current" />
                    </button>
                  </div>
                )}

                {/* Active Video Player Controls (Icon-only, No Text) */}
                {video.videoSrc && (
                  <div
                    className={`absolute bottom-0 inset-x-0 p-3 sm:p-4 flex items-center justify-between text-white bg-gradient-to-t from-black/85 to-transparent transition-opacity duration-300 z-20 ${
                      playingVideoId === video.id
                        ? 'opacity-0 group-hover:opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePlayToggle(video)}
                      className="p-1.5 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                      aria-label={playingVideoId === video.id ? 'Pause' : 'Play'}
                    >
                      {playingVideoId === video.id ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={e => handleMuteToggle(e, video.id)}
                        className="p-1.5 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                        aria-label={mutedStates[video.id] ? 'Unmute' : 'Mute'}
                      >
                        {mutedStates[video.id] ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={e => handleFullscreen(e, video.id)}
                        className="p-1.5 hover:bg-white/20 rounded-md transition-colors cursor-pointer"
                        aria-label="Fullscreen"
                      >
                        <Maximize className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcaseSection;

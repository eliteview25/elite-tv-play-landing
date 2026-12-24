import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { VIDEO_ID, VIDEO_URL } from "@/lib/site";

const VideoSection = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="como-funciona" className="section video-section" aria-labelledby="video-title">
      <div className="wrap video-layout">
        <div className="video-intro"><h2 id="video-title">Veja a experiência <span className="accent-text">na prática.</span></h2><p>Assista à apresentação do Elite TV Play para conhecer melhor o serviço.</p><a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} className="text-link" target="_blank" rel="noopener noreferrer">Assistir no YouTube <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        <div className="video-player" role="group" aria-label="Demonstração do Elite TV Play">
          {playing ? (
            <iframe src={`${VIDEO_URL}?autoplay=1&playsinline=1&rel=0`} title="Elite TV Play - Como Funciona" width="800" height="450" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          ) : (
            <button className="video-poster" onClick={() => setPlaying(true)} type="button">
              <span className="sr-only">Reproduzir o vídeo. </span>
              <img src="/images/video-poster.webp" width="480" height="360" alt="" loading="lazy" decoding="async" />
              <span className="poster-shade" /><span className="poster-top">ELITE TV PLAY<span>APRESENTAÇÃO</span></span><span className="play-circle"><Play size={26} fill="currentColor" aria-hidden="true" /></span><span className="poster-bottom">Assistir apresentação</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
export default VideoSection;

import { HeroVideoDialog } from '@/registry/magicui/hero-video-dialog';

export function JourneyComparison() {
 return <section className="sales-video-section" aria-label="v campus overview video">
  <div id="career-journey" className="sales-video-frame">
   <HeroVideoDialog animationStyle="from-center"
    videoSrc="/media/vcampus-explainer-natural-voice.mp4"
    thumbnailSrc="/media/vcampus-explainer-poster.jpg"
    thumbnailAlt="v campus: preparation to opportunity. Play the overview video."
    captionSrc="/media/vcampus-explainer-60s.vtt"/>
  </div>
 </section>;
}

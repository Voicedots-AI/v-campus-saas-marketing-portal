// JSX adaptation of Magic UI Hero Video Dialog.
// https://magicui.design/r/hero-video-dialog.json
// Uses the project's existing Framer Motion and Radix Dialog dependencies.
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const animationVariants = {
 'from-bottom': { initial: { y: '100%', opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: '100%', opacity: 0 } },
 'from-center': { initial: { scale: .5, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: .5, opacity: 0 } },
 'from-top': { initial: { y: '-100%', opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: '-100%', opacity: 0 } },
 'from-left': { initial: { x: '-100%', opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: '-100%', opacity: 0 } },
 'from-right': { initial: { x: '100%', opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: '100%', opacity: 0 } },
 fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
 'top-in-bottom-out': { initial: { y: '-100%', opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: '100%', opacity: 0 } },
 'left-in-right-out': { initial: { x: '-100%', opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: '100%', opacity: 0 } },
};

export function HeroVideoDialog({ animationStyle = 'from-center', videoSrc, thumbnailSrc, thumbnailAlt = 'Video thumbnail', captionSrc, title = 'v campus overview video', className }) {
 const [open, setOpen] = useState(false);
 const [error, setError] = useState(false);
 const reduced = useReducedMotion();
 const nativeVideo = /\.(mp4|webm|ogg)(?:[?#]|$)/i.test(videoSrc);
 const animation = reduced ? animationVariants.fade : animationVariants[animationStyle] || animationVariants['from-center'];
 const transition = reduced ? { duration: 0 } : { type: 'spring', damping: 30, stiffness: 300 };
 return <Dialog.Root open={open} onOpenChange={value => { setOpen(value); if (value) setError(false); }}>
  <div className={cn('hero-video-dialog', className)}>
   <Dialog.Trigger asChild><button type="button" className="hero-video-trigger" aria-label="Play video">
    <img src={thumbnailSrc} alt={thumbnailAlt} width="1920" height="1080"/>
    <span className="hero-video-play-area" aria-hidden="true"><span className="hero-video-play-ring"><span className="hero-video-play-core"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M8 5.5v13L19 12Z" fill="currentColor"/></svg></span></span></span>
   </button></Dialog.Trigger>
  </div>
  <AnimatePresence>{open && <Dialog.Portal forceMount>
   <Dialog.Overlay asChild forceMount><motion.div className="hero-video-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}/></Dialog.Overlay>
   <Dialog.Content asChild forceMount aria-describedby={undefined}>
    <motion.div className="hero-video-modal" {...animation} transition={transition}>
     <Dialog.Title className="sr-only">{title}</Dialog.Title>
     <Dialog.Close asChild><button className="hero-video-close" type="button" aria-label="Close video"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></button></Dialog.Close>
     <div className="hero-video-player">{nativeVideo ? <video key={videoSrc} src={videoSrc} controls autoPlay playsInline poster={thumbnailSrc} aria-label={title} onError={() => setError(true)}>
      {captionSrc && <track kind="captions" src={captionSrc} srcLang="en" label="English"/>}
      Your browser does not support video. <a href={videoSrc}>Download video</a>.
     </video> : <iframe src={videoSrc} title={title} allowFullScreen allow="autoplay; encrypted-media; picture-in-picture"/>}</div>
     {error && <p className="hero-video-error" role="status">The video could not load. <a href={videoSrc} download>Download video</a>.</p>}
    </motion.div>
   </Dialog.Content>
  </Dialog.Portal>}</AnimatePresence>
 </Dialog.Root>;
}

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ENTRANCE } from '../data/memes'

const entranceVariants = {
  [ENTRANCE.dropFromTop]: {
    initial: { y: -350, scale: 0.4, opacity: 0, rotate: -20 },
    animate: { y: 0, scale: 1, opacity: 1, rotate: 0 },
    transition: { type: 'spring', stiffness: 320, damping: 22 },
  },
  [ENTRANCE.slideFromLeft]: {
    initial: { x: -450, scale: 0.6, opacity: 0, rotate: -25 },
    animate: { x: 0, scale: 1, opacity: 1, rotate: 0 },
    transition: { type: 'spring', stiffness: 260, damping: 26 },
  },
  [ENTRANCE.slideFromRight]: {
    initial: { x: 450, scale: 0.6, opacity: 0, rotate: 25 },
    animate: { x: 0, scale: 1, opacity: 1, rotate: 0 },
    transition: { type: 'spring', stiffness: 260, damping: 26 },
  },
  [ENTRANCE.diagonal]: {
    initial: { x: -300, y: -300, scale: 0.2, opacity: 0, rotate: -40 },
    animate: { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 },
    transition: { type: 'spring', stiffness: 220, damping: 20 },
  },
  [ENTRANCE.centerReveal]: {
    initial: { scale: 0, opacity: 0, rotate: 180 },
    animate: { scale: 1, opacity: 1, rotate: 0 },
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
  [ENTRANCE.riseFromBelow]: {
    initial: { y: 300, scale: 0.5, opacity: 0 },
    animate: { y: 0, scale: 1, opacity: 1 },
    transition: { type: 'spring', stiffness: 240, damping: 22 },
  },
}

const SIZE_MAP = {
  sm:       { container: 'w-20 h-20',                   fontSize: '2.5rem' },
  md:       { container: 'w-28 h-28',                   fontSize: '3.5rem' },
  lg:       { container: 'w-40 h-40',                   fontSize: '5rem'   },
  xl:       { container: 'w-52 h-52',                   fontSize: '6rem'   },
  epic:     { container: 'w-44 h-44 sm:w-56 sm:h-56',  fontSize: 'clamp(4rem, 8vw, 6.5rem)' },
  champion: { container: 'w-56 h-56 sm:w-72 sm:h-72',  fontSize: 'clamp(5rem, 12vw, 8rem)'  },
}

function EpicEmoji({ emoji, glowColor, shouldReduceMotion, sizeConfig }) {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Pulsing glow halo */}
      {glowColor && (
        <motion.div
          className="absolute w-4/5 h-4/5 rounded-full blur-2xl pointer-events-none"
          style={{ background: glowColor }}
          animate={shouldReduceMotion ? {} : { opacity: [0.2, 0.45, 0.2], scale: [0.9, 1.1, 0.9] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      )}

      {/* Main emoji */}
      <motion.span
        className="select-none leading-none relative z-10"
        style={{
          fontSize: sizeConfig.fontSize,
          filter: glowColor
            ? `drop-shadow(0 0 18px ${glowColor}) drop-shadow(0 4px 10px rgba(0,0,0,0.6))`
            : 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))',
        }}
        animate={
          shouldReduceMotion
            ? {}
            : { y: [0, -8, 0], scale: [1, 1.06, 1] }
        }
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
      >
        {emoji}
      </motion.span>
    </div>
  )
}

export default function AnimalMeme({ meme, size = 'md', glowColor = null }) {
  const [imgStatus, setImgStatus] = useState('loading')
  const shouldReduceMotion = useReducedMotion()

  // Fallback to emoji if media doesn't load within 2.5 s
  useEffect(() => {
    setImgStatus('loading')
    const timer = setTimeout(() => {
      setImgStatus((s) => (s === 'loading' ? 'failed' : s))
    }, 2500)
    return () => clearTimeout(timer)
  }, [meme?.videoUrl, meme?.url])

  if (!meme) return null

  const entranceKey = meme.entrance || ENTRANCE.centerReveal
  const variant = entranceVariants[entranceKey] || entranceVariants[ENTRANCE.centerReveal]
  const sizeConfig = SIZE_MAP[size] || SIZE_MAP.md

  const motionProps = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
    : { initial: variant.initial, animate: variant.animate, transition: variant.transition }

  return (
    <motion.div
      {...motionProps}
      className={`${sizeConfig.container} flex items-center justify-center overflow-hidden flex-shrink-0 relative`}
    >
      {/* Video (mp4) — muted autoplay preferred */}
      {meme.videoUrl && imgStatus !== 'failed' && (
        <video
          src={meme.videoUrl}
          autoPlay muted loop playsInline
          onCanPlay={() => setImgStatus('loaded')}
          onError={() => setImgStatus('failed')}
          className="w-full h-full object-contain"
          style={{ display: imgStatus === 'loaded' ? 'block' : 'none' }}
        />
      )}

      {/* GIF fallback (hidden until loaded, removed on timeout) */}
      {!meme.videoUrl && meme.url && imgStatus !== 'failed' && (
        <img
          src={meme.url}
          alt={meme.alt}
          onLoad={() => setImgStatus('loaded')}
          onError={() => setImgStatus('failed')}
          className="w-full h-full object-contain"
          style={{ display: imgStatus === 'loaded' ? 'block' : 'none' }}
          loading="eager"
          decoding="async"
        />
      )}

      {/* Epic emoji — shown while loading (behind img) or when failed */}
      {(imgStatus === 'loading' || imgStatus === 'failed') && (
        <div className="absolute inset-0 flex items-center justify-center">
          <EpicEmoji
            emoji={meme.fallbackEmoji}
            glowColor={glowColor}
            shouldReduceMotion={shouldReduceMotion}
            sizeConfig={sizeConfig}
          />
        </div>
      )}
    </motion.div>
  )
}

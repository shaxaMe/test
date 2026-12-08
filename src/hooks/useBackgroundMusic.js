import { useEffect, useRef } from 'react'

// Free loopable tracks from Mixkit CDN
const TRACKS = {
  home: {
    src: 'https://assets.mixkit.co/music/preview/mixkit-games-worldbeat-466.mp3',
    volume: 0.18,
  },
  quiz: {
    src: 'https://assets.mixkit.co/music/preview/mixkit-hip-hop-02-738.mp3',
    volume: 0.14,
  },
  resultsWin: {
    src: 'https://assets.mixkit.co/music/preview/mixkit-sleepy-cat-135.mp3',
    volume: 0.22,
  },
  resultsLose: {
    src: 'https://assets.mixkit.co/music/preview/mixkit-sad-game-over-trombone-471.mp3',
    volume: 0.20,
  },
}

const FADE_DURATION = 800 // ms

function fadeVolume(audio, targetVol, duration, onDone) {
  const startVol = audio.volume
  const diff = targetVol - startVol
  const steps = 30
  const stepTime = duration / steps
  let step = 0

  const timer = setInterval(() => {
    step++
    audio.volume = Math.max(0, Math.min(1, startVol + diff * (step / steps)))
    if (step >= steps) {
      clearInterval(timer)
      onDone?.()
    }
  }, stepTime)

  return timer
}

export function useBackgroundMusic(trackKey, isMuted) {
  const audioRef = useRef(null)
  const currentKeyRef = useRef(null)
  const fadeTimerRef = useRef(null)

  useEffect(() => {
    if (isMuted) {
      if (audioRef.current) {
        clearInterval(fadeTimerRef.current)
        fadeTimerRef.current = fadeVolume(audioRef.current, 0, FADE_DURATION, () => {
          audioRef.current?.pause()
        })
      }
      return
    }

    if (!trackKey) return

    const track = TRACKS[trackKey]
    if (!track) return

    // Same track already playing — just unmute it
    if (currentKeyRef.current === trackKey && audioRef.current && !audioRef.current.paused) {
      clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = fadeVolume(audioRef.current, track.volume, FADE_DURATION)
      return
    }

    // Fade out old track, then start new one
    const startNew = () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }

      const audio = new Audio(track.src)
      audio.loop = true
      audio.volume = 0
      audioRef.current = audio
      currentKeyRef.current = trackKey

      audio.play().then(() => {
        clearInterval(fadeTimerRef.current)
        fadeTimerRef.current = fadeVolume(audio, track.volume, FADE_DURATION)
      }).catch(() => {
        // Autoplay blocked or network unavailable — silent fail
      })
    }

    if (audioRef.current && !audioRef.current.paused) {
      clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = fadeVolume(audioRef.current, 0, FADE_DURATION / 2, startNew)
    } else {
      startNew()
    }
  }, [trackKey, isMuted])

  // Stop on unmount
  useEffect(() => {
    return () => {
      clearInterval(fadeTimerRef.current)
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])
}

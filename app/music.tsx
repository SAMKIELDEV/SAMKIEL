'use client'
import { useEffect, useRef, useState } from 'react'

export default function Music() {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const a = ref.current; if (!a) return
    a.volume = 0.18; a.loop = true
    const muted = localStorage.getItem('samkiel-music') === 'muted'
    const start = () => { if (!muted) a.play().then(() => setPlaying(true)).catch(() => {}) }
    window.addEventListener('pointerdown', start, { once: true })
    return () => window.removeEventListener('pointerdown', start)
  }, [])
  const toggle = () => {
    const a = ref.current; if (!a) return
    if (playing) { a.pause(); setPlaying(false); localStorage.setItem('samkiel-music','muted') }
    else { a.volume=0.18; a.play().then(()=>setPlaying(true)).catch(()=>{}); localStorage.setItem('samkiel-music','playing') }
  }
  return <>
    <audio ref={ref} src="/music/maple.mp3" preload="none" />
    <button onClick={toggle} aria-label={playing?'Mute music':'Play music'} title="Maple - Timothy Infinite"
      style={{position:'fixed',top:14,right:14,zIndex:90,width:42,height:42,borderRadius:999,border:'1px solid rgba(255,255,255,.18)',background:'rgba(15,13,11,.72)',backdropFilter:'blur(10px)',display:'flex',alignItems:'center',justifyContent:'center',gap:3,cursor:'pointer'}}>
      {[10,16,22,14].map((h,i)=><span key={i} className="music-wave" style={{width:3,height:playing?h:4,borderRadius:99,background:'#FF7A2F',transition:'height .25s',animation:playing?`musicWave .9s ease-in-out ${i*0.12}s infinite alternate`:'none'}} />)}
    </button>
    <style>{`@keyframes musicWave{from{transform:scaleY(.45)}to{transform:scaleY(1.15)}}`}</style>
  </>
}

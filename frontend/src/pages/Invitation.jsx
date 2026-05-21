import { useState, useRef, useEffect } from "react";
import Envelope from "@/components/Envelope";
import Hero from "@/components/Hero";
import CoupleIllustration from "@/components/CoupleIllustration";
import Events from "@/components/Events";
import Countdown from "@/components/Countdown";
import DressCode from "@/components/DressCode";
import OurStory from "@/components/OurStory";
import RSVPSection from "@/components/RSVPSection";
import Footer from "@/components/Footer";
import Particles from "@/components/Particles";
import MusicToggle from "@/components/MusicToggle";

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (opened) {
      document.body.classList.remove("no-scroll");
      // Attempt to play audio after user gesture
      const a = audioRef.current;
      if (a) {
        a.volume = 0;
        a.play().then(() => {
          // gentle fade-in
          let v = 0;
          const id = setInterval(() => {
            v = Math.min(0.5, v + 0.03);
            a.volume = v;
            if (v >= 0.5) clearInterval(id);
          }, 120);
        }).catch(() => {});
      }
    } else {
      document.body.classList.add("no-scroll");
    }
  }, [opened]);

  const toggleMute = () => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    setMuted(a.muted);
    if (!a.muted && a.paused) a.play().catch(() => {});
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/ambient.mp3" loop preload="auto" data-testid="ambient-audio" />
      <Particles />
      {!opened && <Envelope onOpen={() => setOpened(true)} />}

      <main className={`relative transition-opacity duration-700 ${opened ? "opacity-100" : "opacity-0 pointer-events-none"}`} data-testid="main-content">
        <Hero />
        <CoupleIllustration />
        <Events />
        <Countdown />
        <DressCode />
        <OurStory />
        <RSVPSection />
        <Footer />
      </main>

      {opened && <MusicToggle muted={muted} onToggle={toggleMute} />}
    </>
  );
}

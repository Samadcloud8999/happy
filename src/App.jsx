import { useEffect, useState } from 'react';
import { content } from './content.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import VideoSection from './components/VideoSection.jsx';
import CameraSection from './components/CameraSection.jsx';
import Confetti from './components/Confetti.jsx';

export default function App() {
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    setConfettiKey(1);
  }, []);

  const fireConfetti = () => setConfettiKey((key) => key + 1);

  return (
    <>
      <Confetti burstKey={confettiKey} />
      <Header sections={content.sections} onParty={fireConfetti} />
      <main>
        <Hero content={content} onParty={fireConfetti} />
        <Gallery items={content.photos} title={content.sections.gallery} intro={content.galleryIntro} />
        <VideoSection items={content.videos} title={content.sections.videos} intro={content.videoIntro} />
        <CameraSection copy={content.scanner} intro={content.cameraIntro} onParty={fireConfetti} />
      </main>
    </>
  );
}

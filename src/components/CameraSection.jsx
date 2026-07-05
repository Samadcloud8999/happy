import { useEffect, useRef, useState } from 'react';

export default function CameraSection({ copy, intro, onParty }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    startCamera();

    return () => stopCamera();
  }, [visible]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError(copy.fallback);
      setStatus('result');
      onParty();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      runScan();
    } catch {
      setError(copy.fallback);
      setStatus('result');
      onParty();
    }
  };

  const runScan = () => {
    setError('');
    setStatus('scanning');
    window.setTimeout(() => {
      setStatus('result');
      onParty();
      playAlarm();
    }, 2800);
  };

  const playAlarm = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(180, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(620, audio.currentTime + 0.18);
      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.22, audio.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.42);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.45);
    } catch {
      // Sound is optional; some browsers block it without a fresh tap.
    }
  };

  return (
    <section id="camera" className="section camera-section" ref={sectionRef}>
      <div className="section-head">
        <p className="section-kicker">03</p>
        <h2>Камера</h2>
        <p>{intro}</p>
      </div>

      <div className={`scanner-card ${status}`}>
        <div className="camera-frame">
          {error ? (
            <div className="camera-fallback">
              <strong>{error}</strong>
            </div>
          ) : (
            <video ref={videoRef} autoPlay muted playsInline />
          )}
          <div className="face-box" aria-hidden="true" />
          {status === 'scanning' && <div className="scan-line" aria-hidden="true" />}
        </div>

        <div className="scanner-copy">
          <p>{status === 'scanning' ? copy.scanning : copy.idle}</p>
          {status === 'result' && <strong className="result-flash">{copy.result}</strong>}
          <button className="primary-action scanner-button" type="button" onClick={runScan}>
            {status === 'result' ? copy.repeat : copy.start}
          </button>
        </div>
      </div>
    </section>
  );
}

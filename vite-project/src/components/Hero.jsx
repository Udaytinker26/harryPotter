import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const SCENES = [
  { title: 'Hogwarts Awaits', text: 'Scroll slowly. The boats leave when you do.', end: 0.14 },
  { title: 'A Castle Wrapped in Mist', text: 'Beyond the dark lake, ancient stones hold a thousand years of magic.', end: 0.36 },
  { title: 'The Castle Lets You In', text: 'Candlelight spills out, and somewhere inside a hat clears its throat.', end: 0.56 },
  { title: 'The Great Hall', text: 'A thousand candles drift beneath a ceiling alive with stars.', end: 0.8 },
  { title: 'Your Story Begins Here', text: 'Four tables. One stool. Everybody is looking at you.', end: 1.01 },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    let targetProgress = 0;
    let shownTime = 0;
    let activeIndex = -1;

    const ctx = gsap.context(() => {
      const timelines = gsap.utils.toArray('.hero-scene').map((el) =>
        gsap.timeline({ paused: true })
          .set(el, { autoAlpha: 1 })
          .fromTo(
            el.children,
            { opacity: 0, y: 40, filter: 'blur(14px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.2, ease: 'power3.out' }
          )
      );

      const applyProgress = (progress) => {
        targetProgress = progress;
        const next = SCENES.findIndex((scene) => progress < scene.end);
        if (next === activeIndex) return;
        // Leave quickly so two scenes never sit on top of each other.
        timelines[activeIndex]?.timeScale(4).reverse();
        timelines[next].timeScale(1).play();
        activeIndex = next;
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=450%',
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => applyProgress(self.progress),
      });
      applyProgress(trigger.progress);
    }, section);

    // Ease the video towards the scroll position, one seek at a time.
    const seek = () => {
      if (!video.duration || video.seeking) return;
      const target = targetProgress * (video.duration - 0.05);
      const gap = target - shownTime;
      if (Math.abs(gap) < 0.02) return;
      shownTime += gap * 0.25;
      video.currentTime = shownTime;
    };
    gsap.ticker.add(seek);

    return () => {
      gsap.ticker.remove(seek);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <video
        ref={videoRef}
        className="hero-video"
        src="/video/one.mp4"
        poster="/images/scenes/lake.jpg"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero-vignette" />

      {SCENES.map(({ title, text }, i) => {
        const Heading = i === 0 ? 'h1' : 'h2';
        return (
          <div className="hero-scene" key={title}>
            <Heading>{title}</Heading>
            <p>{text}</p>
            {i === 0 && <span className="hero-cue" aria-hidden="true" />}
            {i === SCENES.length - 1 && (
              <div>
                <a className="btn" href="#sorting">Take your seat</a>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

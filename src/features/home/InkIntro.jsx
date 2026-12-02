import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ink-intro.css";

gsap.registerPlugin(ScrollTrigger);
const artwork = `${import.meta.env.BASE_URL}illustrations/`;

export default function InkIntro() {
  const { theme } = useTheme();
  const root = useRef(null);
  const meter = useRef(null);
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [artFailed, setArtFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const element = root.current;
    let pointerCleanup = () => {};
    const context = gsap.context(() => {
      const stage = element.querySelector(".ink-stage");
      const opening = element.querySelector(".ink-opening");
      const story = element.querySelector(".ink-story");
      const person = element.querySelector(".ink-character-position");
      const media = gsap.matchMedia();
      media.add(
        { desktop: "(min-width: 761px)", phone: "(max-width: 760px)" },
        (match) => {
          const phone = match.conditions.phone;
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: element,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.65,
              onUpdate: (self) => {
                meter.current.style.transform = `scaleX(${self.progress})`;
                const complete = self.progress >= 0.985;
                element.classList.toggle("ink-complete", complete);
                stage.setAttribute("aria-hidden", String(complete));
                stage.inert = self.progress > 0.97;
                opening.inert = self.progress > 0.18;
                story.inert = self.progress < 0.43 || self.progress > 0.88;
              },
            },
          });
          timeline
            .fromTo(
              ".ink-landscape",
              { scale: 1, yPercent: 0 },
              { scale: 1.13, yPercent: -4, duration: 1, ease: "none" },
              0,
            )
            .fromTo(
              ".ink-watermark",
              { yPercent: 0, opacity: 1 },
              { yPercent: -30, opacity: 0, duration: 0.46, ease: "none" },
              0,
            )
            .fromTo(
              opening,
              { y: 0, autoAlpha: 1 },
              { y: -55, autoAlpha: 0, duration: 0.23 },
              0.03,
            )
            .fromTo(
              person,
              { x: 0, y: 0, scale: 1 },
              {
                x: () => (phone ? 0 : -window.innerWidth * 0.42),
                y: phone ? 0 : 15,
                scale: phone ? 0.75 : 0.88,
                duration: 0.28,
                ease: "power1.inOut",
              },
              0.12,
            )
            .fromTo(
              story,
              { y: 35, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.18 },
              0.43,
            )
            .to(
              ".ink-process-line",
              { scaleX: 1, duration: 0.22, ease: "none" },
              0.5,
            )
            .to(story, { y: -30, autoAlpha: 0, duration: 0.15 }, 0.79)
            .fromTo(
              stage,
              { autoAlpha: 1 },
              { autoAlpha: 0, duration: 0.13, ease: "none" },
              0.87,
            );
          return () => {
            element.classList.remove("ink-complete");
            stage.removeAttribute("aria-hidden");
            stage.inert = false;
            opening.inert = false;
            story.inert = true;
          };
        },
      );
      const ambient = [
        gsap.to(".ink-character-art", {
          y: -5,
          duration: 3.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        }),
      ];
      element.querySelectorAll(".ink-leaf").forEach((leaf, i) => {
        ambient.push(
          gsap.to(leaf, {
            x: 60 + i * 9,
            y: 100 + i * 15,
            rotation: 100 + i * 24,
            duration: 9 + i * 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * -1.3,
          }),
        );
      });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const x = gsap.quickTo(".ink-character-pointer", "x", {
          duration: 1,
          ease: "power2.out",
        });
        const y = gsap.quickTo(".ink-character-pointer", "y", {
          duration: 1,
          ease: "power2.out",
        });
        const move = (event) => {
          x((event.clientX / window.innerWidth - 0.5) * 12);
          y((event.clientY / window.innerHeight - 0.5) * 8);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", leave);
        pointerCleanup = () => {
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", leave);
        };
      }
      let sceneVisible = true;
      ScrollTrigger.create({
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          sceneVisible = self.isActive;
          updateActivity();
        },
      });
      function updateActivity() {
        ambient.forEach((animation) =>
          animation.paused(document.hidden || !sceneVisible),
        );
      }
      document.addEventListener("visibilitychange", updateActivity);
      updateActivity();
      return () => {
        document.removeEventListener("visibilitychange", updateActivity);
        media.revert();
      };
    }, element);
    return () => {
      pointerCleanup();
      context.revert();
    };
  }, [reduced]);

  function enterPortfolio() {
    const shell = document.getElementById("portfolio-shell");
    const profile = document.getElementById("portfolio-profile");
    window.scrollTo({
      top: window.scrollY + shell.getBoundingClientRect().top,
      behavior: "instant",
    });
    if (!reduced) root.current.classList.add("ink-complete");
    profile.focus({ preventScroll: true });
  }

  return (
    <section
      ref={root}
      className={`ink-track theme-${theme}${reduced ? " ink-static" : ""}${
        artFailed ? " ink-no-character" : ""
      }`}
      aria-label="An illustrated introduction to Aashikant Kumar"
    >
      <div className="ink-stage">
        <img
          className="ink-landscape"
          src={`${artwork}ink-landscape.webp`}
          alt=""
          decoding="async"
        />
        <div className="ink-paper-wash" aria-hidden="true" />
        <header className="ink-header">
          <a
            className="ink-signature"
            href="#portfolio-profile"
            onClick={(event) => {
              event.preventDefault();
              enterPortfolio();
            }}
            aria-label="Aashikant Kumar, open portfolio"
          >
            ak<span>.</span>
          </a>
          <p className="ink-header-note">A LITTLE ART. A LOT OF CURIOSITY.</p>
          <button className="ink-skip" onClick={enterPortfolio}>
            Enter portfolio <span aria-hidden="true">↗</span>
          </button>
        </header>
        <div className="ink-watermark" aria-hidden="true">
          IMAGINE.
        </div>
        <div className="ink-opening">
          <p className="ink-eyebrow">STUDENT / DEVELOPER / EXPLORER</p>
          <h1>
            Aashikant
            <br />
            <em>Kumar.</em>
          </h1>
          <p className="ink-introduction">
            A curious mind.
            <br />A world of possibilities.
          </p>
          <button className="ink-work-link" onClick={enterPortfolio}>
            Step into my work <span aria-hidden="true">↗</span>
          </button>
        </div>
        {!artFailed && (
          <div className="ink-character-position" aria-hidden="true">
            <div className="ink-character-pointer">
              <img
                className="ink-character-art"
                src={`${artwork}ink-student.webp`}
                alt=""
                decoding="async"
                onError={() => setArtFailed(true)}
              />
            </div>
          </div>
        )}
        <div className="ink-story" inert="">
          <p className="ink-eyebrow">THE ART OF BUILDING</p>
          <h2>
            Thoughtful software.
            <br />
            <em>Intelligent systems.</em>
          </h2>
          <p>
            I explore AI agents and agentic workflows, and build full stack
            applications that turn ideas into useful experiences.
          </p>
          <div
            className="ink-process"
            aria-label="Plan, connect tools, take action"
          >
            <span>PLAN</span>
            <span>TOOLS</span>
            <span>ACT</span>
            <div className="ink-process-line" />
          </div>
          <Link to="/projects" className="ink-work-link">
            Explore projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="ink-floating-leaves" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={`ink-leaf ink-leaf-${i}`} />
          ))}
        </div>
        <div className="ink-fog" aria-hidden="true" />
        <footer className="ink-footer">
          <span>
            {reduced ? "WELCOME TO MY SKETCHBOOK" : "SCROLL TO EXPLORE ↓"}
          </span>
          <p>
            AI AGENTS <span>·</span> AGENTIC AI <span>·</span> FULL STACK
          </p>
          <span className="ink-edition">PORTFOLIO / 01</span>
        </footer>
        <div className="ink-progress" aria-hidden="true">
          <div ref={meter} />
        </div>
      </div>
    </section>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Hero.css";
import Car from "./Car.jsx";

// How long each finished word pair stays visible before the next scramble.
const WORD_HOLD_MS = 2600;
const SCRAMBLE_FRAME_MS = 45;

const HERO_TITLES = [
    ["WEB", "DEVELOPER"],
    ["FITNESS", "ENTHUSIAST"],
    ["GAME", "DEVELOPER"],
    ["COMPUTER", "ENGINEER"],
    ["3D", "ARTIST"],
    ["CLAY", "SCULPTOR"],
    ["CREATIVE", "BUILDER"],
];

function FittedHeroTitle({ id, text, label, shifting, waveDirection }) {
    const headingRef = useRef(null);
    const textRef = useRef(null);

    useLayoutEffect(() => {
        const heading = headingRef.current;
        const span = textRef.current;
        let disposed = false;

        function fitText() {
            if (disposed) return;
            // Measure the actual font, including binary characters during the scramble.
            span.style.fontSize = "inherit";
            const naturalWidth = span.getBoundingClientRect().width;
            const availableWidth = heading.clientWidth;
            const baseSize = parseFloat(window.getComputedStyle(heading).fontSize);
            if (naturalWidth > availableWidth && naturalWidth > 0) {
                span.style.fontSize = `${baseSize * availableWidth / naturalWidth}px`;
            }
            // Keep the line at the last settled word until the scramble finishes.
            if (!shifting) {
                heading.style.setProperty("--underline-left", `${span.offsetLeft + span.offsetWidth * 0.2}px`);
                heading.style.setProperty("--underline-top", `${span.offsetTop + span.offsetHeight + 4}px`);
                heading.style.setProperty("--underline-width", `${span.offsetWidth * 0.6}px`);
            }
        }

        fitText();
        const observer = new ResizeObserver(fitText);
        observer.observe(heading);
        window.addEventListener("resize", fitText);
        document.fonts.ready.then(fitText);
        return () => {
            disposed = true;
            observer.disconnect();
            window.removeEventListener("resize", fitText);
        };
    }, [text, shifting]);

    return (
        <h1 id={id} ref={headingRef} aria-label={label}
            className={shifting ? "is-shifting" : undefined}
            style={{
                "--scramble-duration": `${SCRAMBLE_FRAME_MS * 18}ms`,
                "--wave-direction": waveDirection,
            }}>
            <span ref={textRef} aria-hidden="true" data-text={text}>{text}</span>
        </h1>
    );
}

function Hero({ darkMode, setDarkMode }) {
    const [titles, setTitles] = useState(() =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? HERO_TITLES[0]
            : HERO_TITLES[0].map(word => "0".repeat(word.length))
    );
    const [resolvedTitles, setResolvedTitles] = useState(HERO_TITLES[0]);
    const [shifting, setShifting] = useState(false);
    const [waveDirections, setWaveDirections] = useState(["normal", "reverse"]);

    useEffect(() => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let currentIndex = 0;
        let timeout;
        let interval;

        function scrambleTo(nextIndex) {
            setShifting(true);
            const previous = HERO_TITLES[currentIndex];
            const next = HERO_TITLES[nextIndex];
            setWaveDirections(next.map((word, index) => {
                const growing = word.length >= previous[index].length;
                const leftToRight = index === 0 ? growing : !growing;
                return leftToRight ? "normal" : "reverse";
            }));
            const lengths = next.map((word, index) => Math.max(word.length, previous[index].length));
            setTitles(lengths.map(length => "0".repeat(length)));
            let frame = 0;

            interval = window.setInterval(() => {
                frame += 1;
                const progress = Math.max(0, (frame - 5) / 13);
                setTitles(next.map((word, index) =>
                    Array.from({ length: lengths[index] }, (_, character) => {
                        if (character < Math.floor(progress * lengths[index])) {
                            return word[character] || "";
                        }
                        return Math.random() < 0.5 ? "0" : "1";
                    }).join("")
                ));

                if (frame >= 18) {
                    window.clearInterval(interval);
                    currentIndex = nextIndex;
                    setTitles(next);
                    setResolvedTitles(next);
                    setShifting(false);
                    scheduleNext();
                }
            }, SCRAMBLE_FRAME_MS);
        }

        function scheduleNext() {
            timeout = window.setTimeout(() => {
                // Pick any other pair, keeping both headings in sync.
                const nextIndex = (currentIndex + 1 + Math.floor(Math.random() * (HERO_TITLES.length - 1))) % HERO_TITLES.length;
                scrambleTo(nextIndex);
            }, WORD_HOLD_MS);
        }

        function handleMotionPreference() {
            window.clearTimeout(timeout);
            window.clearInterval(interval);
            setTitles(HERO_TITLES[currentIndex]);
            setResolvedTitles(HERO_TITLES[currentIndex]);
            setShifting(false);
            if (!motionPreference.matches) scrambleTo(0);
        }

        if (!motionPreference.matches) scrambleTo(0);
        motionPreference.addEventListener("change", handleMotionPreference);
        return () => {
            window.clearTimeout(timeout);
            window.clearInterval(interval);
            motionPreference.removeEventListener("change", handleMotionPreference);
        };
    }, []);

    return (
        <section className="hero">

            <Car darkMode={darkMode} />
            <div id="floor"></div>

            <FittedHeroTitle id="form-title" text={titles[0]} label={resolvedTitles[0]} shifting={shifting} waveDirection={waveDirections[0]} />
            <FittedHeroTitle id="function-title" text={titles[1]} label={resolvedTitles[1]} shifting={shifting} waveDirection={waveDirections[1]} />

            <div id="school-info">

                <div className="row">
                    <p>WATERLOO</p>
                    <img
                        className="icon"
                        id="loo-logo"
                        src={`${import.meta.env.BASE_URL}images/Waterloo.png`}
                    />
                </div>

                <p>HONOURS</p>
                <p>COMPUTER ENGINEERING</p>

            </div>

            <div id="top-title">

                <div className="row">
                    <h2>JERRY NING</h2>

                    <a href="https://github.com/fungusfliess" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                        <img
                            className="icon"
                            src={`${import.meta.env.BASE_URL}images/GitHub.png`}
                            alt=""
                        />
                    </a>

                    <a href="https://www.instagram.com/fungusfliess/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
                        <img
                            className="icon"
                            src={`${import.meta.env.BASE_URL}images/Instagram Circle.png`}
                            alt=""
                        />
                    </a>

                    <a href="https://www.linkedin.com/in/jerry-ning/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                        <img
                            className="icon"
                            src={`${import.meta.env.BASE_URL}images/LinkedIn.png`}
                            alt=""
                        />
                    </a>
                </div>

                <p>PORTFOLIO / 2026</p>

            </div>

            <p className="scroll-text">
                        LEARN MORE <br />
                        ↓
            </p>

            <div className="highlight">

                <div id="metadata">
                    <h2>HONDA NSX (NA1)</h2>
                    <p>1991 - 2002</p>
                    <p>WIDE BODY KIT</p>
                    <p>64K tris</p>
                    <p>BLENDER / WEBGL</p>
                </div>

                <div id="mouse-thing">
                    <p>MOVE YOUR MOUSE</p>

                    <img
                        className="icon"
                        src={`${import.meta.env.BASE_URL}images/mouse.png`}
                    />
                </div>

            </div>

        </section>

        
    );
}

export default Hero;


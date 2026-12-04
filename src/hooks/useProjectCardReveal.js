import { useLayoutEffect, useRef } from "react";

// Cards have fixed dimensions, so revealing them never needs a page-wide refresh.
export default function useProjectCardReveal(imageSource) {
    const ref = useRef(null);

    useLayoutEffect(() => {
        const card = ref.current;
        if (!card) return;
        const image = card.querySelector("img");
        let disposed = false;
        let decoded = false;
        let visible = false;
        let started = false;
        let firstFrame;
        let secondFrame;
        let animation;
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const originalOpacity = card.style.opacity;
        card.style.opacity = "0";

        function reveal() {
            if (disposed || started || !decoded || !visible) return;
            started = true;
            observer.disconnect();
            // Allow the decoded image to reach the compositor before starting.
            firstFrame = requestAnimationFrame(() => {
                secondFrame = requestAnimationFrame(() => {
                    if (disposed) return;
                    if (motionPreference.matches) {
                        card.style.opacity = originalOpacity;
                        return;
                    }
                    const columns = getComputedStyle(card.parentElement).gridTemplateColumns.split(" ").length;
                    const index = Array.from(card.parentElement.children).indexOf(card);
                    card.style.willChange = "transform, opacity";
                    animation = card.animate([
                        { opacity: 0, transform: "translate3d(0, 28px, 0)" },
                        { opacity: 1, transform: "translate3d(0, 0, 0)" }
                    ], {
                        duration: 650,
                        delay: (index % columns) * 90,
                        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                        fill: "both"
                    });
                    animation.onfinish = () => {
                        card.style.opacity = originalOpacity;
                        card.style.removeProperty("will-change");
                        animation.cancel();
                    };
                });
            });
        }

        const observer = new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            reveal();
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
        observer.observe(card);

        async function imageReady() {
            image.removeEventListener("load", imageReady);
            image.removeEventListener("error", imageReady);
            if (image.naturalWidth && typeof image.decode === "function") {
                try { await image.decode(); } catch { /* Still show the card on an image error. */ }
            }
            if (disposed) return;
            decoded = true;
            reveal();
        }

        if (image.complete) imageReady();
        else {
            image.addEventListener("load", imageReady);
            image.addEventListener("error", imageReady);
        }

        return () => {
            disposed = true;
            observer.disconnect();
            cancelAnimationFrame(firstFrame);
            cancelAnimationFrame(secondFrame);
            image.removeEventListener("load", imageReady);
            image.removeEventListener("error", imageReady);
            if (animation) {
                animation.onfinish = null;
                animation.cancel();
            }
            card.style.opacity = originalOpacity;
            card.style.removeProperty("will-change");
        };
    }, [imageSource]);

    return ref;
}

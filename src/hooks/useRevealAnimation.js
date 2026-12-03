import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useRevealAnimation(selector = ".reveal", contentKey = null) {
    const scope = useRef(null);

    useLayoutEffect(function () {
        if (!scope.current) return;

        let disposed = false;
        const pendingLoads = new Set();
        const imageReadiness = new WeakMap();
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function waitForImage(image) {
            if (imageReadiness.has(image)) return imageReadiness.get(image);

            const ready = new Promise(resolve => {
                if (image.complete) {
                    resolve();
                    return;
                }

                function finish() {
                    image.removeEventListener("load", finish);
                    image.removeEventListener("error", finish);
                    pendingLoads.delete(finish);
                    resolve();
                }

                pendingLoads.add(finish);
                image.addEventListener("load", finish);
                image.addEventListener("error", finish);
            }).then(async () => {
                if (disposed || !image.naturalWidth) return;
                // A completed download can still need decoding before it can be painted.
                if (typeof image.decode === "function") {
                    try {
                        await image.decode();
                    } catch {
                        // Failed images must not leave the surrounding content hidden.
                    }
                }
            });

            imageReadiness.set(image, ready);
            return ready;
        }

        const context = gsap.context(function () {
            const elements = gsap.utils.toArray(selector);

            elements.forEach(function (element) {
                const images = element.matches("img")
                    ? [element]
                    : Array.from(element.querySelectorAll("img"));
                let imagesReady = images.length === 0;
                let entered = false;

                // Hide before the first paint; loading images retain their layout space.
                const animation = gsap.from(element, {
                    y: reducedMotion ? 0 : 45,
                    opacity: 0,
                    duration: reducedMotion ? 0 : 0.9,
                    ease: "power2.out",
                    paused: true,
                    immediateRender: true
                });

                function revealWhenReady() {
                    if (!disposed && entered && imagesReady) animation.play();
                }

                ScrollTrigger.create({
                    trigger: element,
                    start: "top 88%",
                    once: true,
                    onEnter() {
                        entered = true;
                        revealWhenReady();
                    }
                });

                if (images.length) {
                    Promise.all(images.map(waitForImage)).then(() => {
                        if (disposed) return;
                        imagesReady = true;
                        ScrollTrigger.refresh();
                        revealWhenReady();
                    });
                }
            });
        }, scope);

        ScrollTrigger.refresh();

        return function () {
            disposed = true;
            pendingLoads.forEach(finish => finish());
            context.revert();
        };
    }, [selector, contentKey]);

    return scope;
}

export default useRevealAnimation;

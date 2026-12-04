/**
 * RELEAF - Nonblocking Scroll Reveals
 */

export function observeReveals(root) {

    const targets = [...root.querySelectorAll(
        "[data-reveal]"
    )];

    if (
        !targets.length ||
        typeof IntersectionObserver !== "function" ||
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return () => {};
    }

    function reveal(node) {

        node.classList.remove("reveal-pending");
        node.classList.add("reveal-visible");

        observer.unobserve(node);
    }

    const observer = new IntersectionObserver(entries => {

        for (const entry of entries) {

            if (entry.isIntersecting) {
                reveal(entry.target);
            }
        }

    }, {
        threshold: 0.05,
        rootMargin: "0px 0px -12px 0px"
    });

    for (const target of targets) {

        target.classList.add("reveal-pending");

        observer.observe(target);
    }

    function handleFocus(event) {

        if (!(event.target instanceof Element)) return;

        const target = event.target.closest(
            "[data-reveal]"
        );

        if (
            target &&
            root.contains(target) &&
            target.classList.contains("reveal-pending")
        ) {
            reveal(target);
        }
    }

    root.addEventListener(
        "focusin",
        handleFocus
    );

    return function cleanup() {

        observer.disconnect();

        root.removeEventListener(
            "focusin",
            handleFocus
        );

        for (const target of targets) {

            target.classList.remove(
                "reveal-pending"
            );
        }
    };
}

export function setupMobileNavigation() {
    const button = document.querySelector(".mobile-menu-button");
    const links = document.querySelector(".nav-links");

    if (!button || !links) {
        return;
    }

    function setMenuOpen(isOpen) {
        links.classList.toggle("is-open", isOpen);
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        if (isOpen) {
            links.querySelector("a")?.focus();
        }
    }

    button.addEventListener("click", () => {
        setMenuOpen(button.getAttribute("aria-expanded") !== "true");
    });

    links.addEventListener("click", () => {
        setMenuOpen(false);
    });

    document.addEventListener("click", event => {
        if (
            event.target instanceof Node
            && !button.contains(event.target)
            && !links.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape"
            && button.getAttribute("aria-expanded") === "true"
        ) {
            setMenuOpen(false);
            button.focus();
        }
    });

    window.addEventListener(
        "resize",
        () => {
            if (window.innerWidth > 900) {
                setMenuOpen(false);
            }
        },
        { passive: true }
    );
}


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.setAttribute("aria-expanded", "false");

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// ========================================
// ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll("#navLinks a");

function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }

    });

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + current;

        link.style.color = isActive ? "#38bdf8" : "";

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateNavigation);
updateNavigation();

// ========================================
// SCROLL ANIMATIONS
// ========================================

const cards = document.querySelectorAll(".card");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && "IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0.4,
                            transform: "translateY(20px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 600,
                        easing: "ease-out"
                    }
                );

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    cards.forEach(card => observer.observe(card));

}

// ========================================
// BACK TO TOP BUTTON
// ========================================

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");
topButton.title = "Back to top";

Object.assign(topButton.style, {

    position: "fixed",
    bottom: "25px",
    right: "25px",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    border: "none",
    background: "#38bdf8",
    color: "#080e1c",
    fontSize: "25px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "none",
    zIndex: "9999",
    boxShadow: "0 4px 20px #38bdf850"

});

document.body.appendChild(topButton);

function updateTopButton() {

    topButton.style.display =
        window.scrollY > 400 ? "block" : "none";

}

window.addEventListener("scroll", updateTopButton);
updateTopButton();

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});

// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// ========================================
// APPLICATION STATUS
// ========================================

console.log("Manikethan Portfolio loaded successfully.");

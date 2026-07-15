/* ==========================
   TYPING ANIMATION
========================== */

const words = [
    "Computer Science Engineer",
    "Frontend Developer",
    "Machine Learning Enthusiast",
    "Problem Solver",
    "Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex =
                (wordIndex + 1) % words.length;
        }
    }

    const speed =
        isDeleting ? 60 : 120;

    setTimeout(typeEffect, speed);
}

typeEffect();

/* ==========================
   DARK MODE TOGGLE
========================== */

const themeToggle =
    document.getElementById("theme-toggle");

const currentTheme =
    localStorage.getItem("theme");

if (currentTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (
        document.body.classList.contains("dark")
    ) {

        localStorage.setItem(
            "theme",
            "dark"
        );

        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem(
            "theme",
            "light"
        );

        themeToggle.textContent = "🌙";
    }
});

/* ==========================
   ACTIVE NAVBAR LINK
========================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 120;

            const sectionHeight =
                section.clientHeight;

            if (
                pageYOffset >= sectionTop
            ) {

                current =
                    section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");
            }
        });
    }
);

/* ==========================
   SCROLL REVEAL
========================== */

const revealElements =
    document.querySelectorAll(
        ".project-card, .skill, .cert-card, .experience-card, .about-container, .contact-container"
    );

function revealOnScroll() {

    const windowHeight =
        window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (
            elementTop <
            windowHeight - 100
        ) {

            element.classList.add(
                "show"
            );
        }
    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* ==========================
   NAVBAR SHADOW ON SCROLL
========================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 50
        ) {

            navbar.style.boxShadow =
                "0 10px 25px rgba(0,0,0,0.2)";
        } else {

            navbar.style.boxShadow =
                "none";
        }
    }
);

/* ==========================
   SMOOTH SCROLLING
========================== */

document
.querySelectorAll(
    'a[href^="#"]'
)
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e) {

            e.preventDefault();

            document
            .querySelector(
                this.getAttribute("href")
            )
            .scrollIntoView({

                behavior:"smooth"
            });
        }
    );
});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
    "Portfolio loaded successfully 🚀"
);
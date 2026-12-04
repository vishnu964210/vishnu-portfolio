
// ========================================
// VISHNU VARDHAN PORTFOLIO JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


// 2. DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

function updateThemeIcon() {

    if (!themeToggle) return;

    themeToggle.textContent =
        document.body.classList.contains("light-theme") ? "☀" : "☾";

}


// Load saved theme

try {

    if (localStorage.getItem("portfolio-theme") === "light") {

        document.body.classList.add("light-theme");

    }

} catch (error) {

    console.warn("Theme preference could not be loaded.", error);

}

updateThemeIcon();


// Change theme when clicked

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const selectedTheme =
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

        try {

            localStorage.setItem("portfolio-theme", selectedTheme);

        } catch (error) {
            // Storage may be unavailable.
        }

        updateThemeIcon();

    });

}


// 3. SCROLL PROGRESS BAR

const progressBar = document.getElementById("scrollProgress");

const backToTop = document.getElementById("backToTop");

function handleScroll() {

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent =
        scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

    if (progressBar) {

        progressBar.style.width = `${scrollPercent}%`;

    }

    if (backToTop) {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 500
        );

    }

}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();


// 4. BACK TO TOP BUTTON

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 5. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 6. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


// 7. PROJECT SEARCH AND FILTER

const projectSearch = document.getElementById("projectSearch");

const projectCards = document.querySelectorAll(".project-card");

const noResults = document.getElementById("noResults");

if (projectSearch) {

    projectSearch.addEventListener("input", () => {

        const searchTerm =
            projectSearch.value.toLowerCase().trim();

        let visibleCount = 0;

        projectCards.forEach((card) => {

            const searchableText =
                `${card.dataset.search || ""} ${card.textContent}`
                .toLowerCase();

            const matches = searchableText.includes(searchTerm);

            card.hidden = !matches;

            if (matches) {

                visibleCount++;

            }

        });

        if (noResults) {

            noResults.hidden = visibleCount !== 0;

        }

    });

}


// 8. COPY EMAIL ADDRESS

const copyEmailButton = document.getElementById("copyEmail");

const copyFeedback = document.getElementById("copyFeedback");

if (copyEmailButton) {

    copyEmailButton.addEventListener("click", async () => {

        const email = copyEmailButton.dataset.email;

        if (!email) return;

        try {

            await navigator.clipboard.writeText(email);

            if (copyFeedback) {

                copyFeedback.textContent =
                    "Email copied to clipboard!";

            }

        } catch (error) {

            if (copyFeedback) {

                copyFeedback.textContent =
                    `Please copy: ${email}`;

            }

        }

    });

}


// 9. ACTIVE NAVIGATION HIGHLIGHT

const pageSections =
    document.querySelectorAll("main section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window && pageSections.length) {

    const sectionObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach((link) => {

                        const isCurrent =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle(
                            "active",
                            isCurrent
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    pageSections.forEach((section) => {

        sectionObserver.observe(section);

    });

}

/* =========================================
   CONTACT FORM - EMAIL NOTIFICATION
========================================= */

const contactForm = document.getElementById("contactForm");

const sendMessageBtn = document.getElementById("sendMessageBtn");

const buttonText = document.getElementById("buttonText");

const formNotification = document.getElementById("formNotification");


if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        // Prevent normal page reload
        event.preventDefault();

        // Check required fields
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Check spam protection field
        const honeypot = contactForm.querySelector(
            '[name="_honey"]'
        );

        if (honeypot && honeypot.value.trim() !== "") {

            return;

        }

        // Disable button while sending
        sendMessageBtn.disabled = true;

        buttonText.textContent = "Sending message...";

        formNotification.className = "form-notification";

        formNotification.textContent = "";

        try {

            // Collect form information
            const formData = new FormData(contactForm);

            // Send message through FormSubmit
            const response = await fetch(contactForm.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });

            const result = await response.json();

            // Check server response
            if (!response.ok || result.success !== "true") {

                throw new Error(
                    result.message || "Message could not be sent."
                );

            }

            // Success notification
            formNotification.textContent =
                "✓ Your message has been sent successfully! Thank you for connecting with me.";

            formNotification.className =
                "form-notification success";

            // Clear form
            contactForm.reset();

        }

        catch (error) {

            console.error("Contact form error:", error);

            formNotification.textContent =
                "Sorry! Your message could not be sent. Please try again or email me directly at vardhanvishnu44171@gmail.com.";

            formNotification.className =
                "form-notification error";

        }

        finally {

            // Enable button again
            sendMessageBtn.disabled = false;

            buttonText.textContent = "Send Message";

        }

    });

}

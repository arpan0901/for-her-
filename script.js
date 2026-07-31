document.addEventListener("DOMContentLoaded", () => {
    // Welcome Message
    setTimeout(() => {
        alert("❤️ Happy Girlfriend's Day ❤️\nA Special Surprise is Waiting for You!");
    }, 1000);

    // Countdown Timer
    function updateCountdown() {
        const startDate = new Date("2024-09-15T00:00:00");
        const now = new Date();
        const diff = now - startDate;

        if (diff <= 0) {
            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Floating Hearts
    function createHeart() {
        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = "-20px";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.opacity = Math.random();
        heart.style.zIndex = "999";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        let pos = -20;

        const fall = setInterval(() => {
            pos += 3;
            heart.style.top = pos + "px";

            if (pos > window.innerHeight) {
                clearInterval(fall);
                heart.remove();
            }
        }, 30);
    }

    setInterval(createHeart, 400);

    // Popup Controls
    const popup = document.getElementById("popup");
    const surpriseBtn = document.getElementById("surpriseBtn");
    const enterBtn = document.getElementById("enterBtn");
    const closePopup = document.getElementById("closePopup");

    function openPopup() {
        popup.classList.add("show");
        document.body.classList.add("popup-open");
    }

    function closePopupFn() {
        popup.classList.remove("show");
        document.body.classList.remove("popup-open");
    }

    surpriseBtn?.addEventListener("click", openPopup);
    enterBtn?.addEventListener("click", openPopup);
    closePopup?.addEventListener("click", closePopupFn);

    popup?.addEventListener("click", (event) => {
        if (event.target === popup) {
            closePopupFn();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closePopupFn();
        }
    });

    // Reasons Slider
    const reasonCards = Array.from(document.querySelectorAll(".reason-card"));

    if (reasonCards.length) {
        let activeReasonIndex = 0;

        function updateReasonSlider() {
            const total = reasonCards.length;
            const visibleIndexes = [
                (activeReasonIndex - 1 + total) % total,
                activeReasonIndex,
                (activeReasonIndex + 1) % total
            ];

            reasonCards.forEach((card, index) => {
                const isVisible = visibleIndexes.includes(index);
                const isActive = index === activeReasonIndex;
                const isSide = !isActive && isVisible;

                card.classList.toggle("is-hidden", !isVisible);
                card.classList.toggle("is-active", isActive);
                card.classList.toggle("is-side", isSide);
            });
        }

        updateReasonSlider();
        setInterval(() => {
            activeReasonIndex = (activeReasonIndex + 1) % reasonCards.length;
            updateReasonSlider();
        }, 3500);
    }

    // Fade Animation
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(80px)";
        section.style.transition = "1s";
        observer.observe(section);
    });
});
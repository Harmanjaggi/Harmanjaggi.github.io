(() => {
    const html = document.documentElement;

    // 1. Theme Toggle (defaults to warm light, persisted in localStorage)
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("hj-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        html.setAttribute("data-theme", savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
            html.setAttribute("data-theme", next);
            localStorage.setItem("hj-theme", next);
        });
    }

    // 2. Mobile Navigation Drawer
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.toggle("open");
            mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
            mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
        });

        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileDrawer.classList.remove("open");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                mobileDrawer.setAttribute("aria-hidden", "true");
            });
        });
    }

    // 3. Project Category Filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");

            filterButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            projectCards.forEach((card) => {
                const categories = (card.getAttribute("data-categories") || "").split(" ");
                const shouldShow = filter === "all" || categories.includes(filter);
                card.classList.toggle("hidden", !shouldShow);
            });
        });
    });

    // 4. Copy Email Button
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.getAttribute("data-email");
            const originalText = copyEmailBtn.textContent;
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.textContent = "Copied!";
            } catch {
                copyEmailBtn.textContent = email;
            }
            setTimeout(() => {
                copyEmailBtn.textContent = originalText;
            }, 2200);
        });
    }

    // 5. Dynamic Footer Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();

/* =====================================
   WEBSITE CONFIGURATION
===================================== */

const POLICY_CONFIG = {
  contactURL: "https://wa.me/94752143840",
};

/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* =====================================
   ACTIVE SIDEBAR NAVIGATION
===================================== */

const policySections = document.querySelectorAll(".policy-section");

const policyLinks = document.querySelectorAll(".policy-navigation a");

function updateActiveSection() {
  let currentSection = "overview";

  policySections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 150) {
      currentSection = section.id;
    }
  });

  policyLinks.forEach((link) => {
    const active = link.getAttribute("href") === "#" + currentSection;

    link.classList.toggle("active", active);

    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateActiveSection, { passive: true });

updateActiveSection();

/* =====================================
   COPY MUSIC CREDIT
===================================== */

const copyCredit = document.getElementById("copyCredit");
const creditText = document.getElementById("creditText");

if (copyCredit && creditText) {
  copyCredit.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(creditText.textContent.trim());

      copyCredit.textContent = "Copied!";

      showPolicyToast("Music credit template copied.");

      setTimeout(() => {
        copyCredit.textContent = "Copy Text";
      }, 2000);
    } catch (error) {
      showPolicyToast(
        "Unable to copy. Please select and copy the text manually.",
      );
    }
  });
}

/* =====================================
   FAQ ACCORDION
===================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) {
          other.open = false;
        }
      });
    }
  });
});

/* =====================================
   CONTACT BUTTON
===================================== */

const contactBtn = document.getElementById("contactBtn");

if (contactBtn) {
  contactBtn.addEventListener("click", () => {
    if (!POLICY_CONFIG.contactURL) {
      showPolicyToast("Contact link is currently unavailable.");

      return;
    }

    try {
      const url = new URL(POLICY_CONFIG.contactURL);

      if (url.protocol !== "https:") {
        throw new Error("Invalid URL");
      }

      window.open(url.href, "_blank", "noopener,noreferrer");
    } catch (error) {
      showPolicyToast("Invalid contact link.");
    }
  });
}

/* =====================================
   TOAST NOTIFICATION
===================================== */

let policyToastTimer;

function showPolicyToast(message) {
  const toast = document.getElementById("policyToast");

  if (!toast) return;

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(policyToastTimer);

  policyToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================
   AUTOMATIC COPYRIGHT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =================================
   AUTOMATIC COPYRIGHT YEAR
================================= */

document.getElementById("year").textContent = new Date().getFullYear();



(() => {

    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("soundToggle");
    const icon = document.getElementById("soundIcon");
    const text = document.getElementById("soundText");

    if (!music || !button || !icon || !text) return;

    // Background music volume
    music.volume = 0.5;

    // Sound button interface
    function updateButton() {

        const playing = !music.paused;

        icon.textContent = playing ? "🔊" : "🔇";

        text.textContent = playing
            ? "SOUND ON"
            : "SOUND OFF";

        button.classList.toggle("playing", playing);

        button.setAttribute("aria-pressed", playing);

    }

    // Play background music
    async function playMusic() {

        try {
            await music.play();
        } catch (error) {
            console.log("Autoplay blocked by browser.");
        }

        updateButton();

    }

    // Sound ON / OFF button
    button.addEventListener("click", async () => {

        if (music.paused) {

            localStorage.setItem("aniimsSound", "on");

            await playMusic();

        } else {

            music.pause();

            localStorage.setItem("aniimsSound", "off");

        }

        updateButton();

    });

    // Automatically play when page loads
    if (localStorage.getItem("aniimsSound") !== "off") {

        playMusic();

    } else {

        music.autoplay = false;
        music.pause();

    }

    // Update interface
    music.addEventListener("play", updateButton);
    music.addEventListener("pause", updateButton);

    updateButton();

})();
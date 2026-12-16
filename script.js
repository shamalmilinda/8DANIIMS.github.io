/* =================================
   WEBSITE CONFIGURATION
================================= */

const LINKS = {
  youtube: "",
  tiktok: "",
  facebook: "",
  instagram: "",
  twitter: "",
  zedge: "",
  shutterstock: "",

  visual: "",
  ai: "",
  studio: "",
  archi: "",
  family: "",
};

/* =================================
   FEATURED RELEASES
================================= */

const featuredReleases = [
  {
    title: "Wish You",
    subtitle: "Monthly Special",
    image: "images/poto-274.jpg",
  },

  {
    title: "Alok & Alan Walker - Headlights (feat. KIDDO)",
    subtitle: "Monthly Special",
    image: "images/poto-278.jpg",
  },

  {
    title: "Cross the line",
    subtitle: "Monthly Special",
    image: "images/poto-273.jpg",
  },

  {
    title: "Calling it love",
    subtitle: "Monthly Special",
    image: "images/poto-272.jpg",
  },

  {
    title: "Broken heart",
    subtitle: "Monthly Special",
    image: "images/poto-271.jpg",
  },
];

/* =================================
   MUSIC CATEGORIES
================================= */

const genres = [
  {
    name: "Euphoric Hardstyle",
    image: "images/p 3.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbj0eiuJ81v6ItW156s64oWG",
  },

  {
    name: "Future House",
    image: "images/p 4.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbhg58tCaq2Hg9KLHHc8coda",
  },

  {
    name: "Chill Trap",
    image: "images/p 1.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbjjquk5N6VqJeiigQPaW0jC",
  },

  {
    name: "Liquid Drum & Bass",
    image: "images/p 5.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbjo-oibbkyKYE1pAskHVYY6",
  },

  {
    name: "Phonk",
    image: "images/p 7.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbi941MeEHPha3gDsQfHA8Z2",
  },

  {
    name: "Rock",
    image: "images/p 8.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbg5gaUDgSlu79_4GfHW8Nmq",
  },

  {
    name: "Complextro",
    image: "images/p 2.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbiQUDSZfl3XTHkZimFogrgb",
  },

  {
    name: "Trap",
    image: "images/p 6.jpg",
    url: "https://www.youtube.com/playlist?list=PLfBtGJKhilbjbohRSoKckks4jhme1sVBy",
  },
];

/* =================================
   SOCIAL MEDIA
================================= */

const socialMedia = [
  {
    name: "Facebook",
    icon: "F",
    link: "https://www.facebook.com/profile.php?id=100092211406612&mibextid=ZbWKwL",
  },

  {
    name: "Instagram",
    icon: "◎",
    link: "https://instagram.com/8d_aniims?igshid=ZDdkNTZiNTM=",
  },

  {
    name: "X",
    icon: "𝕏",
    link: "https://twitter.com/8D_ANIIMS?t=2u9lEwOqeysHdHbQ-oKzqg&s=09",
  },

  {
    name: "TikTok",
    icon: "♫",
    link: "http://tiktok.com/@8d_aniims",
  },

  {
    name: "ZEDGE",
    icon: "Z",
    link: "https://shamalmilinda.github.io/visual-aniims-wallpapers/",
  },

  {
    name: "Shutterstock",
    icon: "S",
    link: "https://www.shutterstock.com/g/VISUAL+%20ANIIMS?_gl=1*1xti4gz*_ga*MjAyMzU5MzA5NC4xNjkzNzcyOTU4*_ga_5JRYE4Y8J9*MTcwNzA3Nzg5OS41OS4xLjE3MDcwNzc5MDEuNTguMC4w*_fplc*eXRqRTZYYkVoVGpzZiUyQlZIUE5NJTJGc2hUNnUzUUZONUNjeURJM0ZQa1NQYXl5RXhrOU1HN21CJTJGMlNEQlZKVkp1ZXE1YUp3MFZ1UFFHVlkxekhuc285Q1RyZWR4d2kwRVo5ZFo1Q1VhdEVYNnp0OUxnN1oxdktRd1JKb3FsaCUyQnclM0QlM0Q.&rid=404191823",
  },
];

/* =================================
   NOTIFICATION
================================= */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =================================
   EXTERNAL LINKS
================================= */

function openExternal(url) {

    try {

        if (!url || url === "#") {
            throw new Error("Invalid URL");
        }

        const destination = new URL(url, window.location.href);

        if (
            destination.protocol !== "https:" &&
            destination.protocol !== "http:"
        ) {
            throw new Error("Invalid URL");
        }

        window.open(
            destination.href,
            "_blank",
            "noopener,noreferrer"
        );

    } catch (error) {

        showToast("This link is not available yet.");

    }

}

/* =================================
   MOBILE MENU
================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

/* =================================
   FEATURED CAROUSEL
================================= */

let currentSlide = 0;

const featuredImage = document.getElementById("featuredImage");

const featuredTitle = document.getElementById("featuredTitle");

const featuredSubtitle = document.getElementById("featuredSubtitle");

const slideDots = document.getElementById("slideDots");

featuredReleases.forEach((release, index) => {
  const dot = document.createElement("button");

  dot.className = "slide-dot";

  dot.setAttribute("aria-label", `Show release ${index + 1}`);

  dot.addEventListener("click", () => {
    currentSlide = index;
    updateSlide();
  });

  slideDots.appendChild(dot);
});

function updateSlide() {
  const release = featuredReleases[currentSlide];

  featuredImage.src = release.image;
  featuredImage.alt = release.title;

  featuredTitle.textContent = release.title;
  featuredSubtitle.textContent = release.subtitle;

  document.querySelectorAll(".slide-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);

    dot.setAttribute("aria-pressed", String(index === currentSlide));
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % featuredReleases.length;

  updateSlide();
}

function previousSlide() {
  currentSlide =
    (currentSlide - 1 + featuredReleases.length) % featuredReleases.length;

  updateSlide();
}

document.getElementById("nextSlide").addEventListener("click", nextSlide);

document
  .getElementById("previousSlide")
  .addEventListener("click", previousSlide);

updateSlide();

/* =================================
   GENERATE GENRE CARDS
================================= */

const genreGrid = document.getElementById("genreGrid");

genres.forEach((genre) => {
  const card = document.createElement("a");

  card.className = "genre-card reveal";
  card.href = genre.url || "#";

  card.innerHTML = `

        <div class="genre-art">

            <img src="${genre.image}"
                 alt="${genre.name}"
                 loading="lazy">

            <div class="play-icon"
                 aria-hidden="true">▶</div>

        </div>

        <div class="genre-content">

            <h3>${genre.name}</h3>

            <p>8D Audio · YouTube Playlist</p>

        </div>

    `;

  card.addEventListener("click", (event) => {
    event.preventDefault();

    openExternal(genre.url);
  });

  genreGrid.appendChild(card);
});

/* =================================
   GENERATE SOCIAL CARDS
================================= */

const socialGrid = document.getElementById("socialGrid");

socialMedia.forEach((social) => {
  const card = document.createElement("a");

  card.className = "social-card reveal";

  card.href = social.link;
  card.target = "_blank";
card.rel = "noopener noreferrer";

  card.innerHTML = `

        <div class="social-icon"
             aria-hidden="true">

            ${social.icon}

        </div>

        <h3>${social.name}</h3>

    `;

  card.addEventListener("click", (event) => {
    event.preventDefault();

    openExternal(social.link)
  });

  socialGrid.appendChild(card);
});

/* =================================
   CONNECT CONFIGURED LINKS
================================= */

document.querySelectorAll("[data-link]").forEach((element) => {
  const key = element.dataset.link;

  element.href = LINKS[key] || "#";

  element.addEventListener("click", (event) => {
    event.preventDefault();

    openExternal(LINKS[key]);
  });
});

/* =================================
   SCROLL REVEAL ANIMATIONS
================================= */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
    },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("pending");

    observer.observe(element);
  });
}

/* =================================
   BACK TO TOP
================================= */

const backToTop = document.getElementById("backToTop");

function updateScrollButton() {
  backToTop.classList.toggle("show", window.scrollY > 500);
}

window.addEventListener("scroll", updateScrollButton, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: reducedMotion ? "auto" : "smooth",
  });
});

updateScrollButton();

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
    music.volume = 0.3;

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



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
   INTERACTIVE STEREO PANNING DEMO
===================================== */

const panSlider = document.getElementById("panSlider");
const panValue = document.getElementById("panValue");
const demoDot = document.getElementById("demoDot");

const playDemo = document.getElementById("playDemo");
const autoPanButton = document.getElementById("autoPan");
const demoStatus = document.getElementById("demoStatus");

let audioContext = null;
let oscillator = null;
let gainNode = null;
let stereoPanner = null;

let isPlaying = false;
let autoPanEnabled = false;
let animationFrame = null;
let stopTimer = null;
let starting = false;

/* UPDATE SOUND POSITION */

function updatePan(value) {
  const pan = Math.max(-100, Math.min(100, Number(value)));

  panSlider.value = pan;

  demoDot.style.left = (pan + 100) / 2 + "%";

  if (pan === 0) {
    panValue.textContent = "Center";
  } else if (pan < 0) {
    panValue.textContent = Math.abs(pan) + "% Left";
  } else {
    panValue.textContent = pan + "% Right";
  }

  if (stereoPanner && audioContext) {
    stereoPanner.pan.setTargetAtTime(pan / 100, audioContext.currentTime, 0.05);
  }
}

panSlider.addEventListener("input", () => {
  if (autoPanEnabled) {
    disableAutoPan();
  }

  updatePan(panSlider.value);
});

/* START AUDIO */

async function startAudio() {
  if (starting || isPlaying) return;

  starting = true;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      throw new Error("Web Audio unavailable");
    }

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    await audioContext.resume();

    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();
    stereoPanner = audioContext.createStereoPanner();

    oscillator.type = "sine";
    oscillator.frequency.value = 220;

    const now = audioContext.currentTime;

    gainNode.gain.setValueAtTime(0, now);

    gainNode.gain.linearRampToValueAtTime(0.025, now + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(stereoPanner);
    stereoPanner.connect(audioContext.destination);

    stereoPanner.pan.value = Number(panSlider.value) / 100;

    oscillator.start();

    isPlaying = true;

    playDemo.textContent = "■ Stop Sound Demo";
    demoStatus.textContent = "PLAYING";

    // Automatically stop after 15 seconds.

    stopTimer = setTimeout(stopAudio, 15000);
  } catch (error) {
    stopAudio();

    demoStatus.textContent = "AUDIO UNAVAILABLE";

    console.error(error);
  } finally {
    starting = false;
  }
}

/* STOP AUDIO */

function stopAudio() {
  clearTimeout(stopTimer);

  if (oscillator && gainNode && audioContext) {
    const oldOscillator = oscillator;
    const oldGain = gainNode;
    const oldPanner = stereoPanner;

    const now = audioContext.currentTime;

    oldGain.gain.cancelScheduledValues(now);

    oldGain.gain.setTargetAtTime(0, now, 0.04);

    try {
      oldOscillator.stop(now + 0.2);
    } catch (error) {}

    oldOscillator.onended = () => {
      oldOscillator.disconnect();
      oldGain.disconnect();

      if (oldPanner) {
        oldPanner.disconnect();
      }
    };
  }

  oscillator = null;
  gainNode = null;
  stereoPanner = null;

  isPlaying = false;

  playDemo.textContent = "▶ Play Sound Demo";
  demoStatus.textContent = "READY";
}

playDemo.addEventListener("click", () => {
  if (isPlaying) {
    stopAudio();
  } else {
    startAudio();
  }
});

/* AUTOMATIC STEREO MOVEMENT */

function enableAutoPan() {
  autoPanEnabled = true;

  autoPanButton.textContent = "Disable Auto Pan";

  autoPanButton.setAttribute("aria-pressed", "true");

  const startTime = performance.now();

  function animate(currentTime) {
    if (!autoPanEnabled) return;

    const elapsed = (currentTime - startTime) / 1000;

    const pan = Math.round(Math.sin((elapsed * Math.PI) / 3) * 100);

    updatePan(pan);

    animationFrame = requestAnimationFrame(animate);
  }

  animationFrame = requestAnimationFrame(animate);
}

function disableAutoPan() {
  autoPanEnabled = false;

  autoPanButton.textContent = "Enable Auto Pan";

  autoPanButton.setAttribute("aria-pressed", "false");

  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);

    animationFrame = null;
  }
}

autoPanButton.addEventListener("click", () => {
  if (autoPanEnabled) {
    disableAutoPan();
  } else {
    enableAutoPan();
  }
});

/* STOP AUDIO WHEN LEAVING PAGE */

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopAudio();
    disableAutoPan();
  }
});

window.addEventListener("pagehide", () => {
  stopAudio();
  disableAutoPan();
});

/* =====================================
   FAQ ACCORDION
===================================== */

const faqItems = document.querySelectorAll(".audio-faq details");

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
   COPYRIGHT YEAR
===================================== */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

updatePan(0);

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
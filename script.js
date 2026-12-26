function nextPage(number) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("page" + number).classList.add("active");
  window.scrollTo(0, 0);
  confetti();
}

function openPhoto() {
  document.getElementById("photoPopup").classList.add("show");
}

function closePhoto() {
  document.getElementById("photoPopup").classList.remove("show");
}

function createHeart() {
  const heart = document.createElement("div");

  const symbols = ["💗", "💖", "🌸", "✨", "🎀", "🍓"];
  heart.className = "heart";
  heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 15 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 500);

function confetti() {
  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 40);
  }
}

function blowCandle() {
  document.getElementById("candle").innerText = "✨";
  document.getElementById("wishText").innerText =
    "YAY! Semoga semua harapan kamu jadi kenyataan! 💗🎉";

  confetti();
  playMelody();
}

/* Musik */
let audioContext;
let musicPlaying = false;
let musicInterval;

const notes = [
  261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
  261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
  261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
  466.16, 466.16, 440.00, 349.23, 392.00, 349.23
];

function playMelody() {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    audioContext.resume();

    let time = audioContext.currentTime + 0.1;

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      const duration = index % 6 === 5 ? 0.65 : 0.32;

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.2, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      oscillator.start(time);
      oscillator.stop(time + duration);

      time += duration;
    });
  } catch (error) {
    console.log("Audio tidak didukung");
  }
}

function toggleMusic() {
  const button = document.querySelector(".music-button");

  if (!musicPlaying) {
    playMelody();
    musicInterval = setInterval(playMelody, 11000);
    button.innerText = "🎵 Music ON";
    musicPlaying = true;
  } else {
    clearInterval(musicInterval);
    button.innerText = "🎵 Music OFF";
    musicPlaying = false;
  }
}
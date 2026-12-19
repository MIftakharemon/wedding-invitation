"use strict";

/*
  Wedding and reception details
  Fill these values when the dates, times and venues are final.
  Leave a value empty and the page will keep showing "To be announced".
  Set dateISO to the first celebration for the countdown.
  Example dateISO value: "2027-01-15T19:00:00+06:00"
*/
const INVITATION_DETAILS = {
  dateISO: "2026-12-21T14:00:00+06:00",
  weddingDateLabel: "Monday, 21 December 2026",
  weddingDateLabelBn: "সোমবার, ২১ ডিসেম্বর ২০২৬",
  weddingTimeLabel: "2:00 PM",
  weddingTimeLabelBn: "দুপুর ২টা",
  weddingVenueName: "Aliganj",
  weddingVenueNameBn: "আলিগঞ্জ",
  weddingVenueAddress: "Hajiganj, Chandpur",
  weddingVenueAddressBn: "হাজিগঞ্জ, চাঁদপুর",
  weddingMapUrl: "https://www.google.com/maps/search/?api=1&query=Aliganj%2C+Hajiganj%2C+Chandpur",
  receptionDateLabel: "Tuesday, 22 December 2026",
  receptionDateLabelBn: "মঙ্গলবার, ২২ ডিসেম্বর ২০২৬",
  receptionTimeLabel: "2:00 PM",
  receptionTimeLabelBn: "দুপুর ২টা",
  receptionVenueName: "Suchipara",
  receptionVenueNameBn: "সুচিপাড়া",
  receptionVenueAddress: "Shahrasti, Chandpur",
  receptionVenueAddressBn: "শাহরাস্তি, চাঁদপুর",
  receptionMapUrl: "https://www.google.com/maps/search/?api=1&query=Suchipara%2C+Shahrasti%2C+Chandpur"
};

const cover = document.getElementById("cover");
const openButton = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TRANSLATIONS = {
  en: {
    pageTitle: "Md Iftakhar Ahmed Emon and Muntaha Noor | Wedding and Reception Invitation",
    pageDescription: "You are warmly invited to the wedding and reception celebration of Md Iftakhar Ahmed Emon and Muntaha Noor.",
    coverLabel: "Wedding and reception invitation cover",
    coverEyebrow: "The Wedding and Reception Of",
    groomFirst: "Md Iftakhar",
    groomLast: "Ahmed Emon",
    groomName: "Md Iftakhar Ahmed Emon",
    groomNameHtml: "Md Iftakhar<br>Ahmed Emon",
    brideName: "Muntaha Noor",
    coverNote: "You are warmly invited to celebrate our<br>wedding and reception with us.",
    openInvitation: "Open Invitation",
    bismillahTranslation: "In the name of Allah, the Most Gracious, the Most Merciful",
    ringsAlt: "Golden wedding rings with an emerald green gemstone and white flowers",
    ringsAltShort: "Golden wedding rings with an emerald green gemstone",
    lanternAlt: "Golden reception lantern with emerald green glass and white flowers",
    salam: "Assalamu Alaikum Wa Rahmatullah",
    heroCopy: "With hearts full of gratitude to Allah, we request the honour of your presence at the wedding and reception celebration of",
    scrollCue: "Scroll to view the invitation",
    familyBlessings: "With The Blessings Of Our Families",
    coupleTitle: "The Bride and Groom",
    groomRole: "The Groom",
    brideRole: "The Bride",
    parentsLabel: "Son of",
    parentsLabelDaughter: "Daughter of",
    groomFather: "Md Iqbal Hossain",
    groomMother: "Most Amena Sultana",
    brideFather: "Abdur Rob",
    brideMother: "Fatima Akter Shuli",
    saveDate: "Save The Date",
    detailsTitle: "Wedding and Reception Details",
    weddingLabel: "Wedding",
    weddingTitle: "The Wedding",
    receptionLabel: "Reception",
    receptionTitle: "The Reception",
    bouBhat: "Bou Bhat",
    dateLabel: "Date",
    timeLabel: "Time",
    venueLabel: "Venue",
    toBeAnnounced: "To be announced",
    mapButton: "View on Map",
    countdownTitle: "Counting down to the celebration",
    countdownLabel: "Countdown to the celebration",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    closingTitle: "We look forward to<br>celebrating with you",
    closingCopy: "Your presence and your duas will make this occasion truly special for us and for our families.",
    dua: "May Allah bless this union with love, mercy, understanding and barakah, today and always.",
    closingNames: "Md Iftakhar Ahmed Emon <span>&amp;</span> Muntaha Noor",
    footerNames: "Designed & Developed by Iftakhar"
  },
  bn: {
    pageTitle: "মোঃ ইফতেখার আহমেদ ইমন ও মুনতাহা নূর | বিবাহ ও বৌভাতের আমন্ত্রণ",
    pageDescription: "মোঃ ইফতেখার আহমেদ ইমন ও মুনতাহা নূরের বিবাহ ও বৌভাত অনুষ্ঠানে আপনাকে সাদর আমন্ত্রণ জানাচ্ছি।",
    coverLabel: "বিবাহ ও বৌভাতের আমন্ত্রণপত্রের কভার",
    coverEyebrow: "বিবাহ ও বৌভাত অনুষ্ঠান",
    groomFirst: "মোঃ ইফতেখার",
    groomLast: "আহমেদ ইমন",
    groomName: "মোঃ ইফতেখার আহমেদ ইমন",
    groomNameHtml: "মোঃ ইফতেখার<br>আহমেদ ইমন",
    brideName: "মুনতাহা নূর",
    coverNote: "আমাদের বিবাহ ও বৌভাত অনুষ্ঠানে<br>আপনাকে সাদর আমন্ত্রণ জানাচ্ছি।",
    openInvitation: "আমন্ত্রণপত্র খুলুন",
    bismillahTranslation: "পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে",
    ringsAlt: "এমারল্ড সবুজ পাথর ও সাদা ফুলসহ সোনালি বিয়ের আংটি",
    ringsAltShort: "এমারল্ড সবুজ পাথরসহ সোনালি বিয়ের আংটি",
    lanternAlt: "সবুজ কাচ ও সাদা ফুলসহ সোনালি বৌভাতের লণ্ঠন",
    salam: "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ",
    heroCopy: "আল্লাহর প্রতি কৃতজ্ঞতায় ভরা হৃদয় নিয়ে, আমরা আপনাকে আমাদের বিবাহ ও বৌভাত অনুষ্ঠানে উপস্থিত থাকার জন্য সাদর আমন্ত্রণ জানাচ্ছি।",
    scrollCue: "আমন্ত্রণের বিস্তারিত দেখতে নিচে যান",
    familyBlessings: "আমাদের পরিবারের দোয়া ও আশীর্বাদে",
    coupleTitle: "বর ও কনে",
    groomRole: "বর",
    brideRole: "কনে",
    parentsLabel: "পিতা ও মাতা",
    parentsLabelDaughter: "পিতা ও মাতা",
    groomFather: "মোঃ ইকবাল হোসেন",
    groomMother: "মোছাঃ আমেনা সুলতানা",
    brideFather: "আব্দুর রব",
    brideMother: "ফাতেমা আক্তার শিউলি",
    saveDate: "তারিখটি মনে রাখুন",
    detailsTitle: "বিবাহ ও বৌভাতের বিস্তারিত",
    weddingLabel: "বিবাহ",
    weddingTitle: "বিবাহ অনুষ্ঠান",
    receptionLabel: "বৌভাত",
    receptionTitle: "বৌভাত অনুষ্ঠান",
    bouBhat: "রিসেপশন",
    dateLabel: "তারিখ",
    timeLabel: "সময়",
    venueLabel: "ভেন্যু",
    toBeAnnounced: "শীঘ্রই জানানো হবে",
    mapButton: "ম্যাপে দেখুন",
    countdownTitle: "উদযাপনের অপেক্ষায় দিন গণনা",
    countdownLabel: "উদযাপনের দিন গণনা",
    days: "দিন",
    hours: "ঘণ্টা",
    minutes: "মিনিট",
    seconds: "সেকেন্ড",
    closingTitle: "আপনাদের সঙ্গে<br>উদযাপনের অপেক্ষায় রইলাম",
    closingCopy: "আপনার উপস্থিতি ও দোয়া আমাদের এবং আমাদের পরিবারের জন্য এই আয়োজনকে সত্যিই বিশেষ করে তুলবে।",
    dua: "আল্লাহ এই বন্ধনকে ভালোবাসা, রহমত, বোঝাপড়া ও বরকতে ভরিয়ে দিন, আজ এবং সবসময়।",
    closingNames: "মোঃ ইফতেখার আহমেদ ইমন <span>&amp;</span> মুনতাহা নূর",
    footerNames: "Designed & Developed by Iftakhar"
  }
};

function applyLanguage(language) {
  const selected = TRANSLATIONS[language] ? language : "bn";
  const text = TRANSLATIONS[selected];

  document.documentElement.lang = selected;
  document.body.classList.toggle("lang-bn", selected === "bn");
  document.title = text.pageTitle;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", text.pageDescription);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = text[element.dataset.i18n];
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = text[element.dataset.i18nHtml];
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = text[element.dataset.i18nAlt];
    if (value) element.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = text[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });

  const announcementValues = [
    TRANSLATIONS.en.toBeAnnounced,
    TRANSLATIONS.bn.toBeAnnounced
  ];
  [
    "weddingDate",
    "weddingTime",
    "weddingVenue",
    "receptionDate",
    "receptionTime",
    "receptionVenue"
  ].forEach((id) => {
    const element = document.getElementById(id);
    if (element && announcementValues.includes(element.textContent.trim())) {
      element.textContent = text.toBeAnnounced;
    }
  });

  document.querySelectorAll(".language-switcher button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === selected));
  });

  if (typeof updateSoundButton === "function") updateSoundButton();
  if (typeof applyInvitationDetails === "function") applyInvitationDetails();

  try {
    // A newer storage key resets previously saved choices back to Bangla.
    window.localStorage.setItem("invitation-language-v2", selected);
  } catch (error) {
    // Language still changes for this visit when storage is unavailable.
  }
}

function setupLanguageSwitcher() {
  document.querySelectorAll(".language-switcher button").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang));
  });

  let savedLanguage = "bn";
  try {
    savedLanguage = window.localStorage.getItem("invitation-language-v2") || "bn";
  } catch (error) {
    savedLanguage = "bn";
  }
  applyLanguage(savedLanguage);
}

function applyInvitationDetails() {
  const isBangla = document.documentElement.lang === "bn";
  const pick = (english, bangla) => (isBangla && bangla ? bangla : english);
  const fields = [
    ["weddingDate", pick(INVITATION_DETAILS.weddingDateLabel, INVITATION_DETAILS.weddingDateLabelBn)],
    ["weddingTime", pick(INVITATION_DETAILS.weddingTimeLabel, INVITATION_DETAILS.weddingTimeLabelBn)],
    ["weddingVenue", pick(INVITATION_DETAILS.weddingVenueName, INVITATION_DETAILS.weddingVenueNameBn)],
    ["weddingAddress", pick(INVITATION_DETAILS.weddingVenueAddress, INVITATION_DETAILS.weddingVenueAddressBn)],
    ["receptionDate", pick(INVITATION_DETAILS.receptionDateLabel, INVITATION_DETAILS.receptionDateLabelBn)],
    ["receptionTime", pick(INVITATION_DETAILS.receptionTimeLabel, INVITATION_DETAILS.receptionTimeLabelBn)],
    ["receptionVenue", pick(INVITATION_DETAILS.receptionVenueName, INVITATION_DETAILS.receptionVenueNameBn)],
    ["receptionAddress", pick(INVITATION_DETAILS.receptionVenueAddress, INVITATION_DETAILS.receptionVenueAddressBn)]
  ];

  fields.forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element && value.trim()) {
      element.textContent = value.trim();
    }
  });

  const mapButtons = [
    ["weddingMapButton", INVITATION_DETAILS.weddingMapUrl],
    ["receptionMapButton", INVITATION_DETAILS.receptionMapUrl]
  ];

  mapButtons.forEach(([id, url]) => {
    const button = document.getElementById(id);
    if (button && url.trim()) {
      button.href = url.trim();
      button.hidden = false;
    }
  });
}

function startCountdown() {
  if (!INVITATION_DETAILS.dateISO.trim()) return;

  const target = new Date(INVITATION_DETAILS.dateISO);
  if (Number.isNaN(target.getTime())) return;

  const countdown = document.getElementById("countdown");
  const days = document.getElementById("countDays");
  const hours = document.getElementById("countHours");
  const minutes = document.getElementById("countMinutes");
  const seconds = document.getElementById("countSeconds");
  if (!countdown || !days || !hours || !minutes || !seconds) return;

  countdown.hidden = false;

  const pad = (value) => String(value).padStart(2, "0");

  const tick = () => {
    const remaining = Math.max(0, target.getTime() - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);

    days.textContent = String(Math.floor(totalSeconds / 86400));
    hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    seconds.textContent = pad(totalSeconds % 60);
  };

  tick();
  window.setInterval(tick, 1000);
}

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

function startPetals() {
  if (prefersReducedMotion) return;

  const canvas = document.getElementById("petals");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const colours = [
    "rgba(221, 210, 240, 0.62)",
    "rgba(201, 185, 228, 0.52)",
    "rgba(229, 228, 226, 0.66)",
    "rgba(196, 168, 148, 0.38)"
  ];

  let width = 0;
  let height = 0;
  let petals = [];
  let animationId = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = width < 640 ? 22 : 36;
    petals = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 8,
      speed: 0.28 + Math.random() * 0.62,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.004 + Math.random() * 0.01,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.012,
      colour: colours[Math.floor(Math.random() * colours.length)]
    }));
  };

  const drawPetal = (petal) => {
    context.save();
    context.translate(petal.x, petal.y);
    context.rotate(petal.rotation);
    context.fillStyle = petal.colour;
    context.beginPath();
    context.moveTo(0, -petal.size);
    context.bezierCurveTo(
      petal.size * 0.85,
      -petal.size * 0.35,
      petal.size * 0.55,
      petal.size * 0.72,
      0,
      petal.size
    );
    context.bezierCurveTo(
      -petal.size * 0.55,
      petal.size * 0.72,
      -petal.size * 0.85,
      -petal.size * 0.35,
      0,
      -petal.size
    );
    context.fill();
    context.restore();
  };

  const animate = () => {
    context.clearRect(0, 0, width, height);

    petals.forEach((petal) => {
      petal.y += petal.speed;
      petal.drift += petal.driftSpeed;
      petal.x += Math.sin(petal.drift) * 0.42;
      petal.rotation += petal.rotationSpeed;

      if (petal.y > height + 24) {
        petal.y = -24;
        petal.x = Math.random() * width;
      }

      if (petal.x < -24) petal.x = width + 24;
      if (petal.x > width + 24) petal.x = -24;

      drawPetal(petal);
    });

    animationId = window.requestAnimationFrame(animate);
  };

  resize();
  animate();

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

const weddingAudio = document.getElementById("weddingAudio");
const soundToggle = document.getElementById("soundToggle");
let soundOn = true;
let invitationOpened = false;

function updateSoundButton() {
  if (!soundToggle) return;
  const isBangla = document.documentElement.lang === "bn";
  soundToggle.classList.toggle("is-on", soundOn);
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  soundToggle.setAttribute(
    "aria-label",
    soundOn
      ? (isBangla ? "সাউন্ড বন্ধ করুন" : "Turn sound off")
      : (isBangla ? "সাউন্ড চালু করুন" : "Turn sound on")
  );
}

function playWeddingSound() {
  if (!soundOn || !weddingAudio) return;
  weddingAudio.volume = 0.7;
  const playPromise = weddingAudio.play();
  if (playPromise) playPromise.catch(() => {});
  updateSoundButton();
}

function pauseWeddingSound() {
  if (weddingAudio) weddingAudio.pause();
  updateSoundButton();
}

function setupSoundToggle() {
  updateSoundButton();

  if (weddingAudio) {
    weddingAudio.addEventListener("play", () => {
      document.body.classList.add("audio-playing");
    });
    weddingAudio.addEventListener("pause", () => {
      document.body.classList.remove("audio-playing");
    });
  }

  // Try to start on the homepage right away. Most browsers block sound
  // before the first tap or click, so also start on the first interaction
  // anywhere on the homepage.
  playWeddingSound();

  const startOnFirstInteraction = (event) => {
    if (event.target.closest("#soundToggle")) return;
    if (soundOn && weddingAudio && weddingAudio.paused) {
      playWeddingSound();
    }
    document.removeEventListener("pointerdown", startOnFirstInteraction);
    document.removeEventListener("touchstart", startOnFirstInteraction);
    document.removeEventListener("keydown", startOnFirstInteraction);
  };

  document.addEventListener("pointerdown", startOnFirstInteraction);
  document.addEventListener("touchstart", startOnFirstInteraction, { passive: true });
  document.addEventListener("keydown", startOnFirstInteraction);

  if (!soundToggle) return;

  soundToggle.addEventListener("click", () => {
    soundOn = !soundOn;
    if (soundOn) {
      playWeddingSound();
    } else {
      pauseWeddingSound();
    }
  });
}

function openInvitation() {
  if (!cover || cover.classList.contains("is-opening")) return;

  invitationOpened = true;
  playWeddingSound();

  document.body.classList.remove("is-locked");
  document.body.classList.add("is-open");
  invitation.setAttribute("aria-hidden", "false");
  cover.classList.add("is-opening");
  window.scrollTo({ top: 0, behavior: "auto" });

  window.setTimeout(() => {
    cover.classList.add("is-gone");
    revealOnScroll();
    startPetals();
  }, prefersReducedMotion ? 60 : 1180);
}

applyInvitationDetails();
setupLanguageSwitcher();
setupSoundToggle();
startCountdown();

if (openButton) {
  openButton.addEventListener("click", openInvitation);
}

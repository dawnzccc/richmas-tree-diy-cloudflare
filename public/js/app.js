(() => {
  "use strict";

  const root = document.getElementById("experience");
  const spaceStage = document.getElementById("spaceStage");
  const canvas = document.getElementById("sceneCanvas");
  const intro = document.getElementById("intro");
  const sceneUi = document.getElementById("sceneUi");
  const hotspotLayer = document.getElementById("hotspotLayer");
  const startButton = document.getElementById("startButton");
  const zoomToggle = document.getElementById("zoomToggle");
  const zoomValue = document.getElementById("zoomValue");
  const sceneCaption = document.getElementById("sceneCaption");
  const editBlessingButton = document.getElementById("editBlessingButton");
  const editWishButton = document.getElementById("editWishButton");
  const uploadPhotoButton = document.getElementById("uploadPhotoButton");
  const shareButton = document.getElementById("shareButton");
  const photoInput = document.getElementById("photoInput");
  const blessingModal = document.getElementById("blessingModal");
  const blessingBackdrop = document.getElementById("blessingBackdrop");
  const blessingClose = document.getElementById("blessingClose");
  const blessingForm = document.getElementById("blessingForm");
  const blessingInput = document.getElementById("blessingInput");
  const blessingCancel = document.getElementById("blessingCancel");
  const wishModal = document.getElementById("wishModal");
  const wishBackdrop = document.getElementById("wishBackdrop");
  const wishClose = document.getElementById("wishClose");
  const wishView = document.getElementById("wishView");
  const wishForm = document.getElementById("wishForm");
  const wishEditFromView = document.getElementById("wishEditFromView");
  const wishCancel = document.getElementById("wishCancel");
  const wishTo = document.getElementById("wishTo");
  const wishMessage = document.getElementById("wishMessage");
  const wishFrom = document.getElementById("wishFrom");
  const wishToInput = document.getElementById("wishToInput");
  const wishMessageInput = document.getElementById("wishMessageInput");
  const wishFromInput = document.getElementById("wishFromInput");
  const photoModal = document.getElementById("photoModal");
  const photoBackdrop = document.getElementById("photoBackdrop");
  const photoClose = document.getElementById("photoClose");
  const photoPreview = document.getElementById("photoPreview");
  const photoUploadModal = document.getElementById("photoUploadModal");
  const photoUploadBackdrop = document.getElementById(
    "photoUploadBackdrop",
  );
  const photoUploadClose = document.getElementById("photoUploadClose");
  const photoUploadPreview = document.getElementById("photoUploadPreview");
  const photoUploadDone = document.getElementById("photoUploadDone");
  const choosePhotoButton = document.getElementById("choosePhotoButton");
  const shareModal = document.getElementById("shareModal");
  const shareBackdrop = document.getElementById("shareBackdrop");
  const shareClose = document.getElementById("shareClose");
  const shareLoading = document.getElementById("shareLoading");
  const shareError = document.getElementById("shareError");
  const shareErrorText = document.getElementById("shareErrorText");
  const shareRetry = document.getElementById("shareRetry");
  const shareReady = document.getElementById("shareReady");
  const shareQrCanvas = document.getElementById("shareQrCanvas");
  const shareCode = document.getElementById("shareCode");
  const shareLinkInput = document.getElementById("shareLinkInput");
  const copyShareLink = document.getElementById("copyShareLink");
  const shareNative = document.getElementById("shareNative");
  const downloadQr = document.getElementById("downloadQr");
  const sharedLoading = document.getElementById("sharedLoading");
  const photoSlotTabs = [
    ...document.querySelectorAll(".photo-slot-tab"),
  ];
  const replay = document.getElementById("replay");
  const musicToggle = document.getElementById("musicToggle");
  const toast = document.getElementById("toast");
  const status = document.getElementById("status");
  const ctx = canvas.getContext("2d", { alpha: true });

  const TAU = Math.PI * 2;
  const TREE_ROWS = 7;
  const ROW_COUNTS = [3, 6, 7, 8, 9, 10, 11];
  const RIBBON_TURNS = 3.2;
  const RIBBON_STEPS = 96;
  const TRAIL_STEPS = 30;
  const TRAIL_LENGTH = 0.22;
  const CLIMB_START = 0.15;
  const CLIMB_DURATION = 2.35;
  const STAR_HOLD = 0.8;
  const GIFT_OPEN_DELAY = 980;
  const TREE_START_DELAY = 500;
  const FIREWORK_START_DELAY =
    CLIMB_START + CLIMB_DURATION + 0.4;
  const TREE_ROTATION_SPEED = 0.32;
  const SHAKE_INTERVAL = 5;
  const SHAKE_STEP = 0.036;
  const SHAKE_DURATION = 0.82;
  const SHAKE_SQUASH = 0.23;
  const SHAKE_BASE = CLIMB_START + CLIMB_DURATION + STAR_HOLD + 0.25;
  const MUSIC_TEMPO = 132;
  const MUSIC_VOLUME = 0.82;
  const ZOOM_LEVELS = [1, 1.55, 2.15];
  const PHOTO_SRC = "./assets/images/photos/default-photo.png";
  const WISH_CARD_SRC = "./assets/images/decorations/wish-card.png";
  const BLESSING_STORAGE_KEY = "xmas-card-blessing-v1";
  const DEFAULT_BLESSING = "Merry Richmas to Momo";
  const PENDANT_SOURCES = {
    nutcracker: "./assets/images/decorations/nutcracker.png",
    horse: "./assets/images/decorations/horse.png",
    angel: "./assets/images/decorations/angel.png",
    snowman: "./assets/images/decorations/snowman.png",
  };
  const DEFAULT_WISH = {
    to: "Momo",
    message: "金够拜 金够拜\n祝你平安富贵发大财",
    from: "Coco",
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const COLORS = {
    ivory: "#fff8e9",
    cream: "#f0dcc0",
    gold: "#f2c46c",
    amber: "#dc9955",
    rose: "#e27283",
    pink: "#f7b3bb",
    pine: "#78ae91",
    ice: "#cfe6ff",
    blue: "#70b5dc",
    tide: "#78c9ce",
    snow: "#fffaf1",
  };

  const ORNAMENT_TYPES = [
    "polaroid",
    "gem",
    "bell-red",
    "snowflake",
    "lantern",
    "bell-gold",
    "star",
    "candy",
    "wish",
    "mini-gift",
    "bell-red",
    "gem",
    "snowflake",
    "bell-gold",
    "bauble",
    "gem",
    "polaroid",
    "lantern",
    "bell-gold",
    "candy",
    "gem",
    "snowflake",
    "bell-red",
    "mini-gift",
    "pendant-angel",
    "bell-gold",
    "star",
    "lantern",
    "polaroid",
    "gem",
    "snowflake",
    "bell-red",
    "candy",
    "mini-gift",
    "bell-gold",
    "bauble",
    "pendant-nutcracker",
    "pendant-horse",
    "pendant-angel",
    "pendant-snowman",
    "pendant-horse",
    "pendant-angel",
    "pendant-nutcracker",
    "pendant-snowman",
  ];

  const INTERACTIVE_SLOTS = [
    { gap: 0, phase: 0.35 },
    { gap: 2, phase: 2.75 },
    { gap: 3, phase: 5.05 },
    { gap: 5, phase: 1.35 },
  ];

  const ORNAMENT_PALETTE = {
    rose: { base: "#e77283", light: "#ffd5da", dark: "#641b34" },
    gold: { base: "#f1c16a", light: "#fff2c3", dark: "#82451f" },
    ice: { base: "#a8ceff", light: "#eff7ff", dark: "#3c5b9d" },
    pine: { base: "#6ca78c", light: "#c4e8d2", dark: "#1c4738" },
    ivory: { base: "#f3e3c8", light: "#fffaf0", dark: "#8f684c" },
    redBell: { base: "#cf3e4d", light: "#ff9aa3", dark: "#6b1623" },
  };

  const LEAF_COLORS = [
    "#2f9960",
    "#48b974",
    "#70d38d",
    "#94e6aa",
    "#23784c",
  ];
  const AVATAR_SRC = "./assets/images/avatar/caishen-avatar.png";
  const DRAW_LAYER = {
    ribbon: 0,
    mote: 1,
    leaf: 1,
    ornament: 2,
    avatar: 3,
    featured: 4,
  };

  const NOTE = {
    C4: 60,
    D4: 62,
    F4: 65,
    G4: 67,
    C5: 72,
    D5: 74,
    E5: 76,
    F5: 77,
    G5: 79,
  };

  const JINGLE_BELLS_MELODY = [
    [NOTE.E5, 1],
    [NOTE.E5, 1],
    [NOTE.E5, 2],
    [NOTE.E5, 1],
    [NOTE.E5, 1],
    [NOTE.E5, 2],
    [NOTE.E5, 1],
    [NOTE.G5, 1],
    [NOTE.C5, 1.5],
    [NOTE.D5, 0.5],
    [NOTE.E5, 3],
    [null, 1],
    [NOTE.F5, 1],
    [NOTE.F5, 1],
    [NOTE.F5, 1.5],
    [NOTE.F5, 0.5],
    [NOTE.F5, 1],
    [NOTE.E5, 1],
    [NOTE.E5, 1],
    [NOTE.E5, 1],
    [NOTE.E5, 1],
    [NOTE.D5, 1],
    [NOTE.D5, 1],
    [NOTE.E5, 1],
    [NOTE.D5, 2],
    [NOTE.G5, 2],
  ];

  const JINGLE_BELLS_HARMONY = [
    [0, NOTE.C4, 2],
    [2, NOTE.G4, 2],
    [4, NOTE.C4, 2],
    [6, NOTE.G4, 2],
    [8, NOTE.C4, 2],
    [10, NOTE.G4, 2],
    [12, NOTE.C4, 2],
    [14, NOTE.G4, 2],
    [16, NOTE.F4, 2],
    [18, NOTE.C4, 2],
    [20, NOTE.C4, 2],
    [22, NOTE.G4, 2],
    [24, NOTE.G4, 2],
    [26, NOTE.D4, 2],
    [28, NOTE.G4, 2],
    [30, NOTE.D4, 2],
  ];

  const state = {
    phase: "closed",
    sceneStart: 0,
    rotation: 0,
    spinVelocity: 0,
    zoom: 1,
    targetZoom: 1,
    hoverYaw: 0,
    targetHoverYaw: 0,
    appliedHoverYaw: 0,
    dragging: false,
    activeModal: null,
    modalTrigger: null,
    wishReturnToView: false,
    width: 0,
    height: 0,
    dpr: 1,
    layout: null,
    stars: [],
    snow: [],
    meteors: [],
    nextMeteorAt: 0.85,
    autoFireworkAt: 0,
    fireworks: [],
    avatars: [],
    ornaments: [],
    leaves: [],
    avatarTargets: [],
    moneyBursts: [],
    shakeDelays: [],
    blessing: DEFAULT_BLESSING,
    wish: { ...DEFAULT_WISH },
    photoSlots: Array.from({ length: 3 }, () => ({
      src: PHOTO_SRC,
      sprite: null,
      objectUrl: null,
      shareData: null,
    })),
    activeUploadSlot: 0,
    activePhotoSlot: 0,
    shareUrl: "",
    shareCode: "",
    shareRequestId: 0,
    appliedZoom: -1,
    toastTimer: 0,
    openTimer: 0,
    resizeFrame: 0,
    lastFrame: 0,
  };

  const glows = new Map();
  let avatarSprite = null;
  let wishCardSprite = null;
  let defaultPhotoSprite = null;
  let musicSession = null;
  const pendantImages = {};
  const activePointers = new Map();
  let dragPointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragLastX = 0;
  let dragLastY = 0;
  let dragLastTime = 0;
  let dragDistance = 0;
  let tapCandidate = false;
  let pinchStartDistance = 0;
  let pinchStartZoom = 1;
  let pinchMoved = false;
  const avatarImage = new Image();
  avatarImage.decoding = "async";
  avatarImage.addEventListener("load", () => {
    avatarSprite = createAvatarSprite(avatarImage);
  });
  avatarImage.src = AVATAR_SRC;

  const wishCardImage = new Image();
  wishCardImage.decoding = "async";
  wishCardImage.addEventListener("load", () => {
    wishCardSprite = wishCardImage;
  });
  wishCardImage.src = WISH_CARD_SRC;

  const defaultPhotoImage = new Image();
  defaultPhotoImage.decoding = "async";
  defaultPhotoImage.addEventListener("load", () => {
    defaultPhotoSprite = createPolaroidSprite(defaultPhotoImage);
    state.photoSlots.forEach((slot) => {
      if (slot.src === PHOTO_SRC) {
        slot.sprite = defaultPhotoSprite;
      }
    });
  });
  defaultPhotoImage.src = PHOTO_SRC;

  for (const [key, source] of Object.entries(PENDANT_SOURCES)) {
    const image = new Image();
    image.decoding = "async";
    image.addEventListener("load", () => {
      pendantImages[key] = image;
    });
    image.src = source;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function lerp(start, end, amount) {
    return start + (end - start) * amount;
  }

  function smoothstep(min, max, value) {
    const x = clamp((value - min) / (max - min), 0, 1);
    return x * x * (3 - 2 * x);
  }

  function mod(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function hexToRgba(hex, alpha) {
    const value = Number.parseInt(hex.slice(1), 16);
    const red = (value >> 16) & 255;
    const green = (value >> 8) & 255;
    const blue = value & 255;
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  }

  function createGlowSprite(color) {
    const size = 40;
    const sprite = document.createElement("canvas");
    sprite.width = size;
    sprite.height = size;
    const brush = sprite.getContext("2d");
    const gradient = brush.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );

    gradient.addColorStop(0, hexToRgba(color, 1));
    gradient.addColorStop(0.16, hexToRgba(color, 0.96));
    gradient.addColorStop(0.44, hexToRgba(color, 0.5));
    gradient.addColorStop(1, hexToRgba(color, 0));
    brush.fillStyle = gradient;
    brush.fillRect(0, 0, size, size);
    return sprite;
  }

  function getGlow(color) {
    if (!glows.has(color)) {
      glows.set(color, createGlowSprite(color));
    }
    return glows.get(color);
  }

  function midiToFrequency(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function holdAudioParam(param, time) {
    if (typeof param.cancelAndHoldAtTime === "function") {
      param.cancelAndHoldAtTime(time);
    } else {
      param.cancelScheduledValues(time);
    }
  }

  function updateMusicControl(muted) {
    musicToggle.classList.toggle("is-muted", muted);
    musicToggle.setAttribute("aria-pressed", String(!muted));
    const label = muted ? "开启 Jingle Bells 音乐" : "关闭 Jingle Bells 音乐";
    musicToggle.setAttribute("aria-label", label);
    musicToggle.title = label;
  }

  function createNoiseBuffer(context) {
    const length = Math.max(1, Math.floor(context.sampleRate * 0.08));
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < length; index += 1) {
      const decay = 1 - index / length;
      data[index] = (Math.random() * 2 - 1) * decay * decay;
    }
    return buffer;
  }

  function playSleighTick(session, startTime, volume) {
    const { context, bus, noiseBuffer } = session;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    source.buffer = noiseBuffer;
    filter.type = "highpass";
    filter.frequency.setValueAtTime(4300, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.085);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(bus);
    source.start(startTime);
    source.stop(startTime + 0.1);
  }

  function playMusicBoxNote(session, midi, startTime, duration, volume) {
    const { context, bus } = session;
    const frequency = midiToFrequency(midi);
    const ring = Math.max(0.92, duration * 1.22 + 0.4);
    const noteGain = context.createGain();
    const panner =
      typeof context.createStereoPanner === "function"
        ? context.createStereoPanner()
        : null;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.005);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + ring);

    if (panner) {
      panner.pan.value = ((midi % 5) - 2) * 0.025;
      noteGain.connect(panner);
      panner.connect(bus);
    } else {
      noteGain.connect(bus);
    }

    const partials = [
      { frequency, gain: 0.7, detune: 0 },
      { frequency: frequency * 2.01, gain: 0.16, detune: 3 },
      { frequency: frequency * 4.08, gain: 0.055, detune: -4 },
    ];

    for (const partial of partials) {
      const oscillator = context.createOscillator();
      const partialGain = context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(partial.frequency, startTime);
      oscillator.detune.setValueAtTime(partial.detune, startTime);
      partialGain.gain.value = partial.gain;
      oscillator.connect(partialGain);
      partialGain.connect(noteGain);
      oscillator.start(startTime);
      oscillator.stop(startTime + ring + 0.04);
    }
  }

  function scheduleJingleBells(session, startTime) {
    const beatDuration = 60 / MUSIC_TEMPO;
    let cursor = startTime;
    let totalBeats = 0;

    for (const [midi, beats] of JINGLE_BELLS_MELODY) {
      const duration = beats * beatDuration;
      if (midi !== null) {
        playMusicBoxNote(session, midi, cursor, duration, 0.36);
      }
      cursor += duration;
      totalBeats += beats;
    }

    for (const [beat, midi, beats] of JINGLE_BELLS_HARMONY) {
      playMusicBoxNote(
        session,
        midi,
        startTime + beat * beatDuration,
        beats * beatDuration,
        0.105,
      );
    }

    for (let beat = 0; beat < totalBeats; beat += 0.5) {
      const onBeat = Number.isInteger(beat);
      const accent = beat % 4 === 0;
      playSleighTick(
        session,
        startTime + beat * beatDuration,
        onBeat ? (accent ? 0.062 : 0.044) : 0.024,
      );
    }

    return cursor - startTime;
  }

  function startMusic() {
    if (musicSession) {
      return;
    }

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicToggle.hidden = true;
      return;
    }

    let context;
    try {
      context = new AudioContextClass();
    } catch {
      musicToggle.hidden = true;
      return;
    }

    const master = context.createGain();
    const bus = context.createGain();
    const delay = context.createDelay(0.8);
    const feedback = context.createGain();
    const wet = context.createGain();

    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(
      MUSIC_VOLUME,
      context.currentTime + 0.9,
    );
    master.connect(context.destination);

    delay.delayTime.value = 0.14;
    feedback.gain.value = 0.14;
    wet.gain.value = 0.15;
    bus.connect(master);
    bus.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);

    const session = {
      context,
      master,
      bus,
      noiseBuffer: createNoiseBuffer(context),
      timer: 0,
      nextTime: context.currentTime + 0.16,
      stopped: false,
    };
    musicSession = session;
    musicToggle.hidden = false;
    updateMusicControl(false);

    const queueLoop = () => {
      if (session.stopped) {
        return;
      }

      const loopDuration = scheduleJingleBells(session, session.nextTime);
      session.nextTime += loopDuration;
      const wait = Math.max(
        250,
        (session.nextTime - context.currentTime - 0.8) * 1000,
      );
      session.timer = window.setTimeout(queueLoop, wait);
    };

    queueLoop();

    if (context.state === "suspended") {
      context.resume().catch(() => {
        if (musicSession === session) {
          stopMusic();
        }
      });
    }
  }

  function toggleMusic() {
    if (!musicSession) {
      return;
    }

    if (musicSession.context.state === "suspended") {
      musicSession.context.resume().catch(() => {});
    }

    const muted = !musicToggle.classList.contains("is-muted");
    const now = musicSession.context.currentTime;
    holdAudioParam(musicSession.master.gain, now);
    musicSession.master.gain.setTargetAtTime(
      muted ? 0.0001 : MUSIC_VOLUME,
      now,
      0.08,
    );
    updateMusicControl(muted);
  }

  function stopMusic() {
    musicToggle.hidden = true;
    updateMusicControl(false);

    if (!musicSession) {
      return;
    }

    const session = musicSession;
    musicSession = null;
    session.stopped = true;
    window.clearTimeout(session.timer);

    const now = session.context.currentTime;
    holdAudioParam(session.master.gain, now);
    session.master.gain.setTargetAtTime(0.0001, now, 0.06);

    window.setTimeout(() => {
      if (session.context.state !== "closed") {
        session.context.close().catch(() => {});
      }
    }, 430);
  }

  function createAvatarSprite(image) {
    const size = 192;
    const sprite = document.createElement("canvas");
    sprite.width = size;
    sprite.height = size;
    const brush = sprite.getContext("2d");
    const padding = 6;
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const available = size - padding * 2;
    const scale = Math.min(
      available / sourceWidth,
      available / sourceHeight,
    );
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;

    brush.imageSmoothingEnabled = true;
    brush.imageSmoothingQuality = "high";
    brush.drawImage(
      image,
      (size - drawWidth) / 2,
      (size - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
    return sprite;
  }

  function drawCoverImage(brush, image, x, y, width, height) {
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const sourceRatio = sourceWidth / sourceHeight;
    const targetRatio = width / height;
    let sx = 0;
    let sy = 0;
    let sw = sourceWidth;
    let sh = sourceHeight;

    if (sourceRatio > targetRatio) {
      sw = sourceHeight * targetRatio;
      sx = (sourceWidth - sw) * 0.5;
    } else {
      sh = sourceWidth / targetRatio;
      sy = (sourceHeight - sh) * 0.42;
    }

    brush.drawImage(image, sx, sy, sw, sh, x, y, width, height);
  }

  function createPolaroidSprite(image) {
    const sprite = document.createElement("canvas");
    sprite.width = 180;
    sprite.height = 216;
    const brush = sprite.getContext("2d");
    const photoX = 16;
    const photoY = 15;
    const photoWidth = 148;
    const photoHeight = 151;

    brush.imageSmoothingEnabled = true;
    brush.imageSmoothingQuality = "high";
    brush.fillStyle = "rgba(0, 0, 0, 0.18)";
    brush.fillRect(8, 8, 164, 202);
    brush.fillStyle = "#fffaf0";
    brush.fillRect(5, 4, 166, 202);
    brush.strokeStyle = "rgba(111, 72, 54, 0.2)";
    brush.lineWidth = 2;
    brush.strokeRect(6, 5, 164, 200);
    brush.fillStyle = "#17251d";
    brush.fillRect(photoX, photoY, photoWidth, photoHeight);
    brush.save();
    brush.beginPath();
    brush.rect(photoX, photoY, photoWidth, photoHeight);
    brush.clip();
    drawCoverImage(brush, image, photoX, photoY, photoWidth, photoHeight);
    brush.restore();
    brush.strokeStyle = "rgba(255, 251, 238, 0.9)";
    brush.lineWidth = 2;
    brush.strokeRect(photoX, photoY, photoWidth, photoHeight);
    brush.strokeStyle = "rgba(120, 77, 56, 0.3)";
    brush.lineWidth = 2;
    brush.beginPath();
    brush.moveTo(58, 188);
    brush.lineTo(122, 188);
    brush.stroke();
    return sprite;
  }

  function loadImageSource(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = "async";
      image.addEventListener("load", () => resolve(image), { once: true });
      image.addEventListener(
        "error",
        () => reject(new Error("Image load failed")),
        { once: true },
      );
      image.src = source;
    });
  }

  function createSharePhotoData(image) {
    const shareCanvas = document.createElement("canvas");
    shareCanvas.width = 480;
    shareCanvas.height = 600;
    const brush = shareCanvas.getContext("2d");
    brush.imageSmoothingEnabled = true;
    brush.imageSmoothingQuality = "high";
    brush.fillStyle = "#17251d";
    brush.fillRect(0, 0, shareCanvas.width, shareCanvas.height);
    drawCoverImage(
      brush,
      image,
      0,
      0,
      shareCanvas.width,
      shareCanvas.height,
    );
    return shareCanvas.toDataURL("image/jpeg", 0.78);
  }

  function createHotspotButtons(ornaments) {
    hotspotLayer.replaceChildren();
    hotspotLayer.inert =
      state.phase !== "open" || Boolean(state.activeModal);

    for (const ornament of ornaments) {
      if (ornament.type !== "wish" && ornament.type !== "polaroid") {
        continue;
      }

      const button = document.createElement("button");
      const label =
        ornament.type === "wish" ? "查看心愿卡" : "查看纪念照片";
      button.type = "button";
      button.className = "hotspot";
      button.dataset.type = ornament.type;
      if (ornament.type === "polaroid") {
        button.dataset.slot = String(ornament.photoSlot);
      }
      button.setAttribute("aria-label", label);
      button.title = label;
      button.addEventListener("click", () => {
        if (ornament.type === "wish") {
          openWishViewer(button);
        } else {
          openPhotoViewer(button, ornament.photoSlot);
        }
      });
      hotspotLayer.append(button);
      ornament.hotspot = button;
    }
  }

  function roundedRectPath(brush, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    brush.beginPath();
    brush.moveTo(x + r, y);
    brush.lineTo(x + width - r, y);
    brush.quadraticCurveTo(x + width, y, x + width, y + r);
    brush.lineTo(x + width, y + height - r);
    brush.quadraticCurveTo(
      x + width,
      y + height,
      x + width - r,
      y + height,
    );
    brush.lineTo(x + r, y + height);
    brush.quadraticCurveTo(x, y + height, x, y + height - r);
    brush.lineTo(x, y + r);
    brush.quadraticCurveTo(x, y, x + r, y);
    brush.closePath();
  }

  function computeLayout() {
    const { width, height } = state;
    const landscapeShort = height < 560 && width > 650;
    const narrow = width < 820 && !landscapeShort;
    let layout;

    if (landscapeShort) {
      const treeHeight = Math.min(height * 0.6, 420);
      const treeWidth = Math.min(treeHeight * 0.58, width * 0.23);

      layout = {
        narrow: false,
        landscapeShort: true,
        treeX: width * 0.5,
        treeTop: height * 0.06,
        treeHeight,
        treeWidth,
      };
    } else if (narrow) {
      const compact = height < 720;
      const treeHeight = Math.min(height * 0.56, 460);
      const treeWidth = Math.min(width * 0.64, treeHeight * 0.62);

      layout = {
        narrow: true,
        landscapeShort: false,
        treeX: width * 0.5,
        treeTop: height * (compact ? 0.065 : 0.05),
        treeHeight,
        treeWidth,
      };
    } else {
      const treeHeight = Math.min(height * 0.64, 535);
      const treeWidth = Math.min(treeHeight * 0.57, width * 0.31);

      layout = {
        narrow: false,
        landscapeShort: false,
        treeX: width * 0.5,
        treeTop: height * 0.045,
        treeHeight,
        treeWidth,
      };
    }

    const giftHeight = layout.landscapeShort
      ? 64
      : layout.narrow
        ? clamp(height * 0.14, 96, 112)
        : clamp(height * 0.14, 92, 112);
    const treeBaseY = layout.treeTop + layout.treeHeight * 1.06;
    const bottomMargin = layout.landscapeShort ? 32 : 50;

    layout.treeBaseY = treeBaseY;
    layout.giftHeight = giftHeight;
    layout.giftY = treeBaseY - giftHeight * 0.24;
    const captionLift = layout.landscapeShort ? 8 : 12;
    layout.captionY = Math.min(
      height - bottomMargin,
      layout.giftY +
        giftHeight +
        (layout.landscapeShort ? 7 : layout.narrow ? 16 : 10) -
        captionLift,
    );

    return layout;
  }

  function applySceneTransform() {
    const layout = state.layout;
    if (!layout) {
      return;
    }

    const focusX = layout.treeX;
    const focusY = layout.treeTop + layout.treeHeight * 0.48;
    root.style.setProperty("--scene-zoom", state.zoom.toFixed(4));
    root.style.setProperty(
      "--scene-hover-yaw",
      `${state.hoverYaw.toFixed(4)}rad`,
    );
    root.style.setProperty("--scene-focus-x", `${focusX.toFixed(1)}px`);
    root.style.setProperty("--scene-focus-y", `${focusY.toFixed(1)}px`);
    state.appliedZoom = state.zoom;
    state.appliedHoverYaw = state.hoverYaw;
  }

  function buildStars() {
    const { width, height } = state;
    const motionScale = reduceMotion.matches ? 0.45 : 1;
    const count = clamp(
      Math.round(((width * height) / 7800) * motionScale),
      reduceMotion.matches ? 40 : 72,
      reduceMotion.matches ? 90 : 210,
    );

    state.stars = Array.from({ length: count }, () => {
      const roll = Math.random();
      const color =
        roll < 0.28
          ? COLORS.ice
          : roll < 0.55
            ? COLORS.ivory
            : roll < 0.8
              ? COLORS.gold
              : COLORS.cream;

      return {
        x: Math.random() * width,
        y: Math.random() * height * 0.94,
        radius: 0.65 + Math.pow(Math.random(), 2) * 1.75,
        alpha: 0.34 + Math.random() * 0.54,
        twinkle: 0.45 + Math.random() * 1.15,
        phase: Math.random() * TAU,
        color,
        sparkle: Math.random() < 0.16,
      };
    });
  }

  function buildSnow() {
    const { width, height } = state;
    const motionScale = reduceMotion.matches ? 0.5 : 1;
    const count = clamp(
      Math.round(((width * height) / 5600) * motionScale),
      reduceMotion.matches ? 34 : 68,
      reduceMotion.matches ? 70 : 220,
    );

    state.snow = Array.from({ length: count }, () => {
      const depth = Math.pow(Math.random(), 0.82);
      const roll = Math.random();
      const color =
        roll < 0.22 ? COLORS.ice : roll < 0.38 ? COLORS.gold : COLORS.snow;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.68 + depth * 2.15,
        speed: 16 + depth * 30,
        drift: (Math.random() - 0.5) * 10,
        sway: 6 + depth * 20,
        swaySpeed: 0.34 + Math.random() * 0.38,
        alpha: 0.28 + depth * 0.58,
        phase: Math.random() * TAU,
        color,
        sparkle: Math.random() < 0.17,
      };
    });
  }

  function buildTree() {
    const layout = state.layout;
    const maxRadius = layout.treeWidth * 0.5;
    const starY = layout.treeTop + layout.treeHeight * 0.04;
    const rowTopY = layout.treeTop + layout.treeHeight * 0.09;
    const rowBottomY = layout.treeTop + layout.treeHeight * 0.9;
    const rowSpan = Math.max(1, rowBottomY - rowTopY);
    const shapeUnit = clamp(layout.treeHeight / 15, 18, 34);

    layout.maxRadius = maxRadius;
    layout.starY = starY;
    layout.rowTopY = rowTopY;
    layout.rowBottomY = rowBottomY;
    layout.rowSpan = rowSpan;
    layout.shapeUnit = shapeUnit;

    const radiusForRow = (row) =>
      maxRadius *
      (0.2 + 0.8 * Math.pow(row / (TREE_ROWS - 1), 0.95));
    const yForRow = (row) =>
      rowTopY + (row / (TREE_ROWS - 1)) * rowSpan;
    const topAvatarSize =
      (shapeUnit * 0.52 +
        clamp(layout.treeHeight * 0.035, 10, 18)) *
      1.5;
    const avatars = [];

    for (let row = 0; row < TREE_ROWS; row += 1) {
      const rowY = yForRow(row);
      const rowRadius = radiusForRow(row);
      const count = ROW_COUNTS[row] || 6 + row;

      for (let column = 0; column < count; column += 1) {
        const phase = mod(
          ((column + (row % 2) * 0.5) / count) * TAU +
            (Math.random() - 0.5) * 0.028,
          TAU,
        );
        const phaseNorm = phase / TAU;
        const activation = clamp(
          (TREE_ROWS - 1 - row + phaseNorm * 0.86) / TREE_ROWS,
          0,
          0.995,
        );

        avatars.push({
          row,
          phase,
          activation,
          rowY: rowY + (Math.random() - 0.5) * topAvatarSize * 0.09,
          radius: rowRadius * (0.985 + Math.random() * 0.03),
          size: topAvatarSize,
          sizeJitter: 0.98 + Math.random() * 0.04,
          tilt: (Math.random() - 0.5) * 0.16,
          flip: Math.random() < 0.5 ? -1 : 1,
          haloColor:
            row % 3 === 0
              ? COLORS.ice
              : row % 3 === 1
                ? COLORS.gold
                : COLORS.rose,
          phaseOffset: Math.random() * TAU,
        });
      }
    }

    const ornaments = [];
    const ornamentCount = reduceMotion.matches ? 14 : ORNAMENT_TYPES.length;
    let interactiveIndex = 0;
    let polaroidIndex = 0;

    for (let index = 0; index < ornamentCount; index += 1) {
      const type = ORNAMENT_TYPES[index % ORNAMENT_TYPES.length];
      const interactive = type === "polaroid" || type === "wish";
      let rowPosition;
      let phase;

      if (interactive) {
        const slot =
          INTERACTIVE_SLOTS[interactiveIndex % INTERACTIVE_SLOTS.length];
        rowPosition = slot.gap + 0.22 + Math.random() * 0.56;
        phase = mod(
          slot.phase + (Math.random() - 0.5) * 0.9,
          TAU,
        );
        interactiveIndex += 1;
      } else {
        rowPosition =
          Math.floor(Math.random() * (TREE_ROWS - 1)) +
          0.2 +
          Math.random() * 0.6;
        phase = Math.random() * TAU;
      }

      const t = rowPosition / (TREE_ROWS - 1);
      const activation = clamp(
        (TREE_ROWS - 1 - rowPosition + (phase / TAU) * 0.86) / TREE_ROWS +
          0.012,
        0,
        0.996,
      );
      let color;

      if (type === "star") {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.gold
            : ORNAMENT_PALETTE.ivory;
      } else if (type === "bell-red") {
        color = ORNAMENT_PALETTE.redBell;
      } else if (type === "bell-gold") {
        color = ORNAMENT_PALETTE.gold;
      } else if (type === "polaroid") {
        color = ORNAMENT_PALETTE.ivory;
      } else if (type === "wish") {
        color = ORNAMENT_PALETTE.gold;
      } else if (type === "gem") {
        color = [
          ORNAMENT_PALETTE.redBell,
          ORNAMENT_PALETTE.gold,
          ORNAMENT_PALETTE.ice,
        ][index % 3];
      } else if (type === "lantern") {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.redBell
            : ORNAMENT_PALETTE.gold;
      } else if (type === "candy") {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.redBell
            : ORNAMENT_PALETTE.gold;
      } else if (type === "mini-gift") {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.pine
            : ORNAMENT_PALETTE.rose;
      } else if (type.startsWith("pendant-")) {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.gold
            : ORNAMENT_PALETTE.ivory;
      } else if (type === "snowflake") {
        color =
          index % 2 === 0
            ? ORNAMENT_PALETTE.ice
            : ORNAMENT_PALETTE.ivory;
      } else {
        color = [
          ORNAMENT_PALETTE.rose,
          ORNAMENT_PALETTE.gold,
          ORNAMENT_PALETTE.ice,
          ORNAMENT_PALETTE.pine,
        ][index % 4];
      }

      const pendant = type.startsWith("pendant-");
      const photoSlot =
        type === "polaroid" ? polaroidIndex++ % state.photoSlots.length : 0;
      const size =
        shapeUnit *
        lerp(
          interactive ? 1.38 : pendant ? 0.62 : 0.7,
          interactive ? 2.22 : pendant ? 0.98 : 1.12,
          Math.pow(t, 0.9),
        ) *
        (0.94 + Math.random() * 0.12);

      ornaments.push({
        row: rowPosition,
        phase,
        activation,
        rowY: yForRow(rowPosition) + (Math.random() - 0.5) * size * 0.08,
        radius:
          radiusForRow(rowPosition) *
          (interactive
            ? 1.06 + Math.random() * 0.15
            : 0.93 + Math.random() * 0.18),
        size,
        type,
        color,
        photoSlot,
        tilt: (Math.random() - 0.5) * 0.3,
        swingPhase: Math.random() * TAU,
        spinDir: index % 2 === 0 ? 1 : -1,
      });
    }

    const leafCount = reduceMotion.matches ? 280 : 720;
    const leaves = Array.from({ length: leafCount }, () => {
      const t = Math.random();
      const phase = Math.random() * TAU;
      const coneRadius =
        maxRadius * (0.2 + 0.8 * Math.pow(t, 0.95));
      const edgeLeaf = Math.random() < 0.78;
      const activation = clamp(
        1 - t + (phase / TAU) * 0.38,
        0,
        0.996,
      );

      return {
        phase,
        activation,
        rowY: rowTopY + t * rowSpan,
        radius:
          coneRadius *
          (edgeLeaf
            ? 0.95 + Math.random() * 0.15
            : 0.68 + Math.random() * 0.28),
        size: 2.1 + Math.pow(Math.random(), 1.7) * 4.6,
        alpha: 0.44 + Math.random() * 0.46,
        color:
          LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
        phaseOffset: Math.random() * TAU,
      };
    });

    // Anchor each row's sweep to the ribbon helix so the wave descends row by row.
    const spiralOrder = avatars
      .map((avatar, index) => {
        const t = avatar.row / (TREE_ROWS - 1);
        const radialT = 0.2 + 0.8 * Math.pow(t, 0.95);
        const spiralAnchor = mod(radialT * RIBBON_TURNS * TAU, TAU);
        const angularTravel = mod(spiralAnchor - avatar.phase, TAU) / TAU;

        return {
          index,
          progress: avatar.row + angularTravel,
          angularTravel,
        };
      })
      .sort((first, second) => first.progress - second.progress);
    const shakeDelays = new Float32Array(avatars.length);

    spiralOrder.forEach((entry, rank) => {
      shakeDelays[entry.index] = rank * SHAKE_STEP;
      const avatar = avatars[entry.index];
      const rowGrowth = avatar.row / (TREE_ROWS - 1);
      const baseGrowth = lerp(
        1,
        2,
        Math.pow(rowGrowth, 0.94),
      );
      const spiralBias = (entry.angularTravel - 0.5) * 0.1;
      avatar.size =
        topAvatarSize *
        (baseGrowth + spiralBias) *
        avatar.sizeJitter;
    });

    state.avatars = avatars;
    state.ornaments = ornaments;
    state.leaves = leaves;
    state.shakeDelays = shakeDelays;
    createHotspotButtons(ornaments);
  }

  function ribbonPoint(q, rotationAngle) {
    const layout = state.layout;
    const s = 1 - q;
    const radius = layout.maxRadius * Math.pow(s, 0.95);
    const tilt = radius * 0.1;
    const angle = q * TAU * RIBBON_TURNS + rotationAngle;

    return {
      x: layout.treeX + Math.sin(angle) * radius,
      y:
        lerp(layout.rowBottomY, layout.starY, q) +
        Math.cos(angle) * tilt,
      radius,
      depth: Math.cos(angle),
      angle,
      q,
      s,
    };
  }

  function resizeScene() {
    const rect = root.getBoundingClientRect();
    state.width = Math.max(1, Math.round(rect.width));
    state.height = Math.max(1, Math.round(rect.height));
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(state.width * state.dpr);
    canvas.height = Math.round(state.height * state.dpr);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    state.layout = computeLayout();
    state.appliedZoom = -1;
    applySceneTransform();
    buildStars();
    buildSnow();
    buildTree();
    root.style.setProperty("--caption-y", `${state.layout.captionY}px`);
    root.style.setProperty("--gift-y", `${state.layout.giftY}px`);
    fitBlessingCaption();
  }

  function drawBackgroundStars(time) {
    for (const star of state.stars) {
      const shimmer =
        0.58 + 0.42 * Math.sin(time * star.twinkle + star.phase);
      const alpha = star.alpha * shimmer;

      if (star.sparkle) {
        const glowSize = star.radius * 12;
        ctx.globalAlpha = alpha * 0.2;
        ctx.drawImage(
          getGlow(star.color),
          star.x - glowSize / 2,
          star.y - glowSize / 2,
          glowSize,
          glowSize,
        );
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, TAU);
      ctx.fill();

      if (star.sparkle) {
        const arm = star.radius * 4.2;
        ctx.globalAlpha = alpha * 0.52;
        ctx.strokeStyle = star.color;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(star.x - arm, star.y);
        ctx.lineTo(star.x + arm, star.y);
        ctx.moveTo(star.x, star.y - arm);
        ctx.lineTo(star.x, star.y + arm);
        ctx.stroke();
      }
    }
  }

  function spawnMeteor() {
    const fromLeft = Math.random() < 0.5;
    const angle = 0.36 + Math.random() * 0.24;
    const speed = clamp(state.width * 0.55, 340, 650) + Math.random() * 140;
    const vx = Math.cos(angle) * speed * (fromLeft ? 1 : -1);
    const vy = Math.sin(angle) * speed;
    const life = clamp((state.width + 260) / Math.abs(vx), 1.05, 2.35);

    state.meteors.push({
      x: fromLeft ? -80 : state.width + 80,
      y: state.height * (0.03 + Math.random() * 0.36),
      vx,
      vy,
      life,
      maxLife: life,
      length: 86 + Math.random() * 90,
      width: 1.15 + Math.random() * 0.9,
      color: Math.random() < 0.28 ? COLORS.gold : COLORS.ice,
    });
  }

  function drawMeteors(time, dt) {
    if (reduceMotion.matches) {
      state.meteors.length = 0;
      return;
    }

    if (time >= state.nextMeteorAt) {
      const count = Math.random() < 0.22 ? 2 : 1;
      for (let index = 0; index < count; index += 1) {
        spawnMeteor();
      }
      state.nextMeteorAt = time + 2.6 + Math.random() * 3.8;
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (let index = state.meteors.length - 1; index >= 0; index -= 1) {
      const meteor = state.meteors[index];
      meteor.life -= dt;
      if (meteor.life <= 0) {
        state.meteors.splice(index, 1);
        continue;
      }

      meteor.x += meteor.vx * dt;
      meteor.y += meteor.vy * dt;
      const speed = Math.hypot(meteor.vx, meteor.vy) || 1;
      const ux = meteor.vx / speed;
      const uy = meteor.vy / speed;
      const tailX = meteor.x - ux * meteor.length;
      const tailY = meteor.y - uy * meteor.length;
      const alpha = Math.sin(
        clamp(meteor.life / meteor.maxLife, 0, 1) * Math.PI,
      );
      const gradient = ctx.createLinearGradient(
        tailX,
        tailY,
        meteor.x,
        meteor.y,
      );

      gradient.addColorStop(0, hexToRgba(meteor.color, 0));
      gradient.addColorStop(0.62, hexToRgba(meteor.color, alpha * 0.58));
      gradient.addColorStop(1, `rgba(255, 255, 248, ${alpha})`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = meteor.width;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(meteor.x, meteor.y);
      ctx.stroke();

      const glowSize = 18 + meteor.width * 8;
      ctx.globalAlpha = alpha * 0.75;
      ctx.drawImage(
        getGlow(meteor.color),
        meteor.x - glowSize / 2,
        meteor.y - glowSize / 2,
        glowSize,
        glowSize,
      );
      ctx.globalAlpha = alpha;
      ctx.fillStyle = COLORS.ivory;
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, 1.25, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function spawnFirework(x, y) {
    const palette = [
      COLORS.gold,
      COLORS.rose,
      COLORS.ice,
      COLORS.pine,
      COLORS.ivory,
    ];
    const primary = palette[Math.floor(Math.random() * palette.length)];
    let secondary = palette[Math.floor(Math.random() * palette.length)];
    if (secondary === primary) {
      secondary = palette[(palette.indexOf(primary) + 2) % palette.length];
    }
    const count = 44 + Math.floor(Math.random() * 18);

    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * TAU;
      const speed = 60 + Math.pow(Math.random(), 0.62) * 155;
      const life = 0.72 + Math.random() * 0.62;
      state.fireworks.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 62 + Math.random() * 34,
        life,
        maxLife: life,
        size: 1.15 + Math.random() * 1.85,
        color: index % 3 === 0 ? secondary : primary,
        flash: false,
      });
    }

    state.fireworks.push({
      x,
      y,
      px: x,
      py: y,
      vx: 0,
      vy: 0,
      gravity: 0,
      life: 0.34,
      maxLife: 0.34,
      size: 8,
      color: COLORS.ivory,
      flash: true,
    });

    if (state.fireworks.length > 760) {
      state.fireworks.splice(0, state.fireworks.length - 720);
    }
  }

  function launchSideFirework() {
    const layout = state.layout;
    if (!layout) {
      return;
    }

    const sideInset = Math.min(
      layout.treeWidth * 0.82,
      Math.max(
        44,
        Math.min(layout.treeX - 56, state.width - layout.treeX - 56),
      ),
    );
    const minY = layout.treeTop + layout.treeHeight * 0.18;
    const yRange = layout.treeHeight * 0.48;
    const side = Math.random() < 0.5 ? -1 : 1;

    spawnFirework(
      layout.treeX + side * sideInset,
      minY + Math.random() * yRange,
    );
  }

  function updateAutoFireworks(time) {
    if (state.phase !== "open" || reduceMotion.matches) {
      return;
    }

    if (!state.autoFireworkAt) {
      state.autoFireworkAt = time + 1.25;
      return;
    }
    if (time < state.autoFireworkAt) {
      return;
    }

    launchSideFirework();
    state.autoFireworkAt = time + 2 + Math.random();
  }

  function drawFireworks(dt) {
    if (state.fireworks.length === 0) {
      return;
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (let index = state.fireworks.length - 1; index >= 0; index -= 1) {
      const particle = state.fireworks[index];
      particle.life -= dt;
      if (particle.life <= 0) {
        state.fireworks.splice(index, 1);
        continue;
      }

      particle.px = particle.x;
      particle.py = particle.y;
      if (!particle.flash) {
        const drag = Math.exp(-1.55 * dt);
        particle.vx *= drag;
        particle.vy = particle.vy * drag + particle.gravity * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
      }

      const ratio = clamp(particle.life / particle.maxLife, 0, 1);
      const alpha = Math.pow(ratio, 0.7);
      const glowSize =
        particle.size * (particle.flash ? 8 + (1 - ratio) * 16 : 8.5);

      ctx.globalAlpha = alpha * (particle.flash ? 0.42 : 0.34);
      ctx.drawImage(
        getGlow(particle.color),
        particle.x - glowSize / 2,
        particle.y - glowSize / 2,
        glowSize,
        glowSize,
      );

      if (!particle.flash) {
        ctx.globalAlpha = alpha * 0.72;
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = Math.max(0.7, particle.size * 0.55);
        ctx.beginPath();
        ctx.moveTo(particle.px, particle.py);
        ctx.lineTo(particle.x, particle.y);
        ctx.stroke();
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(
        particle.x,
        particle.y,
        particle.flash ? particle.size * (1 - ratio * 0.7) : particle.size,
        0,
        TAU,
      );
      ctx.fill();
    }

    ctx.restore();
  }

  function spawnMoneyBurst(x, y) {
    const type = Math.random() < 0.5 ? "banknote" : "ingot";
    const count = type === "banknote" ? 12 : 10;

    for (let index = 0; index < count; index += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.35;
      const speed = 82 + Math.random() * 150;
      const life = 1.05 + Math.random() * 0.68;
      state.moneyBursts.push({
        type,
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 38,
        gravity: 245,
        rotation: (Math.random() - 0.5) * 0.7,
        spin: (Math.random() - 0.5) * 5.5,
        life,
        maxLife: life,
        size:
          type === "banknote"
            ? 8.5 + Math.random() * 4
            : 7.5 + Math.random() * 3.5,
        variant: Math.random(),
      });
    }

    if (state.moneyBursts.length > 320) {
      state.moneyBursts.splice(0, state.moneyBursts.length - 300);
    }
  }

  function drawMoneyBursts(dt) {
    if (state.moneyBursts.length === 0) {
      return;
    }

    ctx.save();
    ctx.globalCompositeOperation = "source-over";

    for (let index = state.moneyBursts.length - 1; index >= 0; index -= 1) {
      const item = state.moneyBursts[index];
      item.life -= dt;
      if (item.life <= 0) {
        state.moneyBursts.splice(index, 1);
        continue;
      }

      item.px = item.x;
      item.py = item.y;
      item.vx *= Math.exp(-0.85 * dt);
      item.vy = item.vy * Math.exp(-0.28 * dt) + item.gravity * dt;
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      item.rotation += item.spin * dt;

      const alpha = Math.min(1, item.life / 0.38);
      const pop = 0.76 + 0.24 * Math.min(1, (item.maxLife - item.life) / 0.12);
      const size = item.size * pop;

      ctx.save();
      ctx.globalAlpha = alpha * 0.28;
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(
        getGlow(item.type === "banknote" ? COLORS.rose : COLORS.gold),
        item.x - size * 2.2,
        item.y - size * 2.2,
        size * 4.4,
        size * 4.4,
      );
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(item.x, item.y);
      ctx.rotate(item.rotation);

      if (item.type === "banknote") {
        const width = size * 2.15;
        const height = size * 1.08;
        const gradient = ctx.createLinearGradient(
          -width / 2,
          -height / 2,
          width / 2,
          height / 2,
        );
        gradient.addColorStop(
          0,
          item.variant > 0.5 ? "#ef5864" : "#d92e43",
        );
        gradient.addColorStop(1, item.variant > 0.5 ? "#a9192e" : "#851221");
        roundedRectPath(
          ctx,
          -width / 2,
          -height / 2,
          width,
          height,
          height * 0.14,
        );
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 220, 147, 0.88)";
        ctx.lineWidth = Math.max(0.8, size * 0.085);
        ctx.stroke();
        ctx.strokeStyle = "rgba(255, 225, 158, 0.42)";
        ctx.lineWidth = Math.max(0.55, size * 0.045);
        ctx.strokeRect(
          -width * 0.39,
          -height * 0.31,
          width * 0.78,
          height * 0.62,
        );
        ctx.fillStyle = "#ffd98a";
        ctx.beginPath();
        ctx.arc(0, 0, height * 0.22, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#992035";
        ctx.font = `700 ${Math.max(7, height * 0.46)}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("¥", 0, height * 0.025);
      } else {
        const width = size * 1.9;
        const height = size * 1.02;
        const gradient = ctx.createLinearGradient(
          -width / 2,
          -height / 2,
          width / 2,
          height / 2,
        );
        gradient.addColorStop(0, "#fff2b2");
        gradient.addColorStop(0.45, "#edbb55");
        gradient.addColorStop(1, "#a66724");
        ctx.beginPath();
        ctx.moveTo(-width * 0.48, height * 0.08);
        ctx.quadraticCurveTo(
          -width * 0.42,
          -height * 0.28,
          -width * 0.2,
          -height * 0.34,
        );
        ctx.lineTo(width * 0.2, -height * 0.34);
        ctx.quadraticCurveTo(
          width * 0.42,
          -height * 0.28,
          width * 0.48,
          height * 0.08,
        );
        ctx.quadraticCurveTo(0, height * 0.55, -width * 0.48, height * 0.08);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 238, 181, 0.78)";
        ctx.lineWidth = Math.max(0.8, size * 0.09);
        ctx.stroke();

        const topGradient = ctx.createLinearGradient(
          0,
          -height * 0.34,
          0,
          height * 0.06,
        );
        topGradient.addColorStop(0, "#fff5c6");
        topGradient.addColorStop(1, "#d99a3d");
        ctx.fillStyle = topGradient;
        ctx.beginPath();
        ctx.ellipse(
          0,
          -height * 0.16,
          width * 0.27,
          height * 0.2,
          0,
          0,
          TAU,
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(114, 68, 25, 0.42)";
        ctx.lineWidth = Math.max(0.65, size * 0.06);
        ctx.stroke();
      }

      ctx.restore();
    }

    ctx.restore();
  }

  function sceneElapsed(nowMs) {
    if (state.phase === "closed") {
      return -1;
    }

    if (reduceMotion.matches) {
      return 99;
    }

    if (nowMs < state.sceneStart) {
      return -1;
    }

    return (nowMs - state.sceneStart) / 1000;
  }

  function drawLawn(climb, time) {
    const layout = state.layout;
    if (!layout || climb <= 0) {
      return;
    }

    const reduced = reduceMotion.matches;
    const reveal = reduced ? 1 : smoothstep(0.02, 0.28, climb);
    if (reveal <= 0) {
      return;
    }

    const centerY = layout.giftY + layout.giftHeight * 0.52;
    const radiusX = layout.treeWidth * 0.82;
    const radiusY = Math.max(
      layout.giftHeight * 0.36,
      layout.treeWidth * 0.13,
    );
    const fluffCount = reduced ? 46 : 96;
    const fluffColors = [
      "#1f6845",
      "#3f9262",
      "#67bd80",
      "#8edba1",
      "#2b7b52",
    ];

    ctx.save();
    ctx.translate(layout.treeX, centerY);
    ctx.scale(1, 0.55 + 0.45 * reveal);
    ctx.globalAlpha = reveal;
    ctx.globalCompositeOperation = "source-over";

    const lawnGradient = ctx.createRadialGradient(
      -radiusX * 0.12,
      -radiusY * 0.35,
      radiusY * 0.08,
      0,
      0,
      radiusX,
    );
    lawnGradient.addColorStop(0, "#3f8d5c");
    lawnGradient.addColorStop(0.46, "#225f3f");
    lawnGradient.addColorStop(0.78, "#123d2b");
    lawnGradient.addColorStop(1, "rgba(5, 22, 15, 0)");
    ctx.fillStyle = lawnGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, TAU);
    ctx.fill();

    ctx.globalCompositeOperation = "lighter";
    for (let layer = 0; layer < 2; layer += 1) {
      const count = layer === 0 ? Math.round(fluffCount * 0.45) : fluffCount;
      for (let index = 0; index < count; index += 1) {
        const angle = index * 2.3999632297 + layer * 0.8;
        const spread = Math.sqrt((index + 0.5) / count) * 0.94;
        const x = Math.cos(angle) * radiusX * spread * 0.94;
        const y =
          Math.sin(angle) * radiusY * spread * 0.76 +
          Math.sin(time * 1.15 + index * 1.7) * 1.15;
        const size =
          layer === 0
            ? 26 + ((index * 7) % 11) * 1.8
            : 11 + ((index * 5) % 9) * 1.45;
        const color =
          fluffColors[(index + layer * 2) % fluffColors.length];

        ctx.globalAlpha =
          reveal * (layer === 0 ? 0.075 + (index % 4) * 0.014 : 0.1 + (index % 5) * 0.015);
        ctx.drawImage(
          getGlow(color),
          x - size / 2,
          y - size * 0.32,
          size,
          size * 0.64,
        );
      }
    }

    ctx.restore();
  }

  function drawGroundGlow(climb) {
    if (climb <= 0) {
      return;
    }

    const layout = state.layout;
    const baseY = layout.treeBaseY + layout.maxRadius * 0.02;
    const size = layout.treeWidth * 1.95;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.11 * climb;
    ctx.drawImage(
      getGlow(COLORS.pine),
      layout.treeX - size / 2,
      baseY - size * 0.24,
      size,
      size * 0.62,
    );
    ctx.globalAlpha = 0.075 * climb;
    ctx.drawImage(
      getGlow(COLORS.gold),
      layout.treeX - size * 0.3,
      baseY - size * 0.18,
      size * 0.6,
      size * 0.42,
    );
    ctx.restore();
  }

  function drawTrunk(climb) {
    const reveal = reduceMotion.matches
      ? 1
      : smoothstep(0.005, 0.24, climb);

    if (reveal <= 0) {
      return;
    }

    const layout = state.layout;
    const baseY = layout.treeBaseY;
    const height = layout.treeHeight * 0.255;
    const topHalf = layout.treeWidth * 0.075;
    const bottomHalf = layout.treeWidth * 0.105;

    ctx.save();
    ctx.translate(layout.treeX, baseY);
    ctx.scale(1, reveal);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.beginPath();
    ctx.ellipse(
      0,
      bottomHalf * 0.1,
      bottomHalf * 1.52,
      bottomHalf * 0.46,
      0,
      0,
      TAU,
    );
    ctx.fill();

    const gradient = ctx.createLinearGradient(
      -bottomHalf,
      0,
      bottomHalf,
      0,
    );
    gradient.addColorStop(0, "#30131b");
    gradient.addColorStop(0.28, "#6f392d");
    gradient.addColorStop(0.52, "#b37345");
    gradient.addColorStop(0.75, "#743e30");
    gradient.addColorStop(1, "#2f131b");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(-topHalf, -height);
    ctx.quadraticCurveTo(-topHalf * 1.12, -height * 0.54, -bottomHalf, 0);
    ctx.quadraticCurveTo(0, bottomHalf * 0.22, bottomHalf, 0);
    ctx.quadraticCurveTo(topHalf * 1.12, -height * 0.54, topHalf, -height);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 215, 157, 0.24)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 228, 178, 0.2)";
    ctx.beginPath();
    ctx.moveTo(-topHalf * 0.12, -height * 0.92);
    ctx.quadraticCurveTo(
      -topHalf * 0.28,
      -height * 0.45,
      -bottomHalf * 0.26,
      -height * 0.08,
    );
    ctx.lineTo(bottomHalf * 0.08, -height * 0.08);
    ctx.quadraticCurveTo(
      topHalf * 0.2,
      -height * 0.5,
      topHalf * 0.12,
      -height * 0.92,
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawRibbonItem(item) {
    const { p0, p1 } = item;
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length;
    const ny = dx / length;
    const width = lerp(1.55, 4.7, 1 - item.q1);
    const boost = 1 + item.headBoost * 0.58;
    const strength = item.strength * boost;
    const silkOffset = Math.sin(item.q1 * TAU * 4.6) * width * 0.2;
    const warmOffset = Math.sin(item.q1 * TAU * 5.7) * width * 0.78;
    const coralOffset =
      Math.sin(item.q1 * TAU * 4.1 + 1.25) * width * 0.58;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    const strokeStrand = (offset, color, alpha, lineWidth) => {
      ctx.globalAlpha = Math.min(1, alpha * strength);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(0.55, lineWidth);
      ctx.beginPath();
      ctx.moveTo(p0.x + nx * offset, p0.y + ny * offset);
      ctx.lineTo(p1.x + nx * offset, p1.y + ny * offset);
      ctx.stroke();
    };

    const passes = [
      { color: "#4c87b4", alpha: 0.105, width: width * 6.6, offset: 0 },
      { color: COLORS.blue, alpha: 0.2, width: width * 3, offset: 0 },
      { color: COLORS.tide, alpha: 0.24, width: width * 1.65, offset: 0 },
      { color: COLORS.ice, alpha: 0.58, width: width * 0.92, offset: 0 },
      { color: COLORS.ivory, alpha: 0.8, width: width * 0.3, offset: silkOffset },
      { color: COLORS.gold, alpha: 0.09, width: width * 1.8, offset: warmOffset },
      { color: COLORS.gold, alpha: 0.66, width: width * 0.38, offset: warmOffset },
      { color: COLORS.rose, alpha: 0.4, width: width * 0.23, offset: coralOffset },
    ];

    for (const pass of passes) {
      strokeStrand(pass.offset, pass.color, pass.alpha, pass.width);
    }

    if (item.twinkle > 0.74) {
      const sparkle = (item.twinkle - 0.74) / 0.26;
      const glowSize = width * (2.4 + sparkle * 2.8);
      const gx = p1.x + nx * warmOffset;
      const gy = p1.y + ny * warmOffset;

      ctx.globalAlpha = sparkle * 0.62 * strength;
      ctx.drawImage(
        getGlow(COLORS.ivory),
        gx - glowSize / 2,
        gy - glowSize / 2,
        glowSize,
        glowSize,
      );
    }
    ctx.restore();
  }

  function drawMote(item) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const glowSize = item.size * (item.head ? 2.6 : 2.15);
    ctx.globalAlpha = item.alpha;
    ctx.drawImage(
      getGlow(item.color),
      item.x - glowSize / 2,
      item.y - glowSize / 2,
      glowSize,
      glowSize,
    );

    if (item.head) {
      ctx.fillStyle = COLORS.ivory;
      ctx.globalAlpha = item.alpha * 0.92;
      ctx.beginPath();
      ctx.arc(item.x, item.y, Math.max(1.2, item.size * 0.19), 0, TAU);
      ctx.fill();

      const arm = item.size * 1.15;
      ctx.globalAlpha = item.alpha * 0.5;
      ctx.strokeStyle = COLORS.ice;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(item.x - arm, item.y);
      ctx.lineTo(item.x + arm, item.y);
      ctx.moveTo(item.x, item.y - arm);
      ctx.lineTo(item.x, item.y + arm);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBauble(color, size) {
    const radius = size * 0.3;
    const baseAlpha = ctx.globalAlpha;

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.4);
    ctx.lineWidth = Math.max(0.8, size * 0.035);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.62);
    ctx.lineTo(0, -radius * 0.95);
    ctx.stroke();

    ctx.fillStyle = color.dark;
    ctx.fillRect(-radius * 0.28, -radius * 1.18, radius * 0.56, radius * 0.3);

    const gradient = ctx.createRadialGradient(
      -radius * 0.3,
      -radius * 0.36,
      radius * 0.05,
      0,
      0,
      radius,
    );
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.38, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 246, 225, 0.36)";
    ctx.lineWidth = Math.max(0.75, size * 0.028);
    ctx.stroke();

    ctx.globalAlpha = baseAlpha * 0.58;
    ctx.fillStyle = COLORS.ivory;
    ctx.beginPath();
    ctx.ellipse(
      -radius * 0.32,
      -radius * 0.34,
      radius * 0.2,
      radius * 0.11,
      -0.6,
      0,
      TAU,
    );
    ctx.fill();
  }

  function drawStarOrnament(color, size) {
    const radius = size * 0.42;
    const inner = radius * 0.44;
    const gradient = ctx.createLinearGradient(-radius, -radius, radius, radius);
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.5, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.beginPath();
    for (let index = 0; index < 10; index += 1) {
      const arm = index % 2 === 0 ? radius : inner;
      const angle = -Math.PI / 2 + (index * Math.PI) / 5;
      const x = Math.cos(angle) * arm;
      const y = Math.sin(angle) * arm;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 246, 225, 0.44)";
    ctx.lineWidth = Math.max(0.75, size * 0.03);
    ctx.stroke();
  }

  function drawGemOrnament(color, size) {
    const radius = size * 0.38;
    const gradient = ctx.createLinearGradient(-radius, -radius, radius, radius);
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.46, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.48);
    ctx.lineWidth = Math.max(0.8, size * 0.035);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.68);
    ctx.lineTo(0, -radius * 0.98);
    ctx.stroke();

    ctx.fillStyle = "#e4b65f";
    roundedRectPath(
      ctx,
      -radius * 0.25,
      -radius * 1.16,
      radius * 0.5,
      radius * 0.34,
      radius * 0.08,
    );
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.96);
    ctx.lineTo(radius * 0.72, -radius * 0.28);
    ctx.lineTo(radius * 0.56, radius * 0.28);
    ctx.lineTo(0, radius * 0.98);
    ctx.lineTo(-radius * 0.56, radius * 0.28);
    ctx.lineTo(-radius * 0.72, -radius * 0.28);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 244, 214, 0.62)";
    ctx.lineWidth = Math.max(0.8, size * 0.032);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 244, 214, 0.38)";
    ctx.lineWidth = Math.max(0.6, size * 0.022);
    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.96);
    ctx.lineTo(0, radius * 0.98);
    ctx.moveTo(-radius * 0.72, -radius * 0.28);
    ctx.lineTo(radius * 0.72, -radius * 0.28);
    ctx.moveTo(-radius * 0.56, radius * 0.28);
    ctx.lineTo(radius * 0.56, radius * 0.28);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 250, 235, 0.48)";
    ctx.beginPath();
    ctx.moveTo(-radius * 0.44, -radius * 0.22);
    ctx.lineTo(0, -radius * 0.72);
    ctx.lineTo(radius * 0.04, -radius * 0.22);
    ctx.closePath();
    ctx.fill();
  }

  function drawLanternOrnament(color, size) {
    const radius = size * 0.34;
    const gradient = ctx.createLinearGradient(-radius, -radius, radius, radius);
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.5, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.52);
    ctx.lineWidth = Math.max(0.8, size * 0.032);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.72);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.86, radius, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 232, 172, 0.7)";
    ctx.lineWidth = Math.max(0.8, size * 0.032);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 224, 155, 0.66)";
    ctx.lineWidth = Math.max(0.62, size * 0.024);
    for (const ratio of [-0.42, 0, 0.42]) {
      ctx.beginPath();
      ctx.ellipse(
        ratio * radius,
        0,
        radius * Math.max(0.12, 0.42 - Math.abs(ratio) * 0.35),
        radius * 0.92,
        0,
        0,
        TAU,
      );
      ctx.stroke();
    }

    ctx.fillStyle = "#e8b65d";
    roundedRectPath(
      ctx,
      -radius * 0.48,
      -radius * 1.24,
      radius * 0.96,
      radius * 0.28,
      radius * 0.06,
    );
    ctx.fill();
    roundedRectPath(
      ctx,
      -radius * 0.43,
      radius * 0.94,
      radius * 0.86,
      radius * 0.24,
      radius * 0.05,
    );
    ctx.fill();

    ctx.strokeStyle = "#e8b65d";
    ctx.lineWidth = Math.max(0.8, size * 0.03);
    for (const offset of [-0.26, 0, 0.26]) {
      ctx.beginPath();
      ctx.moveTo(offset * radius, radius * 1.18);
      ctx.lineTo(offset * radius * 1.18, radius * 1.72);
      ctx.stroke();
    }
  }

  function drawCandyOrnament(color, size) {
    const radius = size * 0.34;
    const gradient = ctx.createRadialGradient(
      -radius * 0.32,
      -radius * 0.34,
      radius * 0.08,
      0,
      0,
      radius,
    );
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.52, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.48);
    ctx.lineWidth = Math.max(0.8, size * 0.032);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.68);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.clip();
    ctx.fillStyle = gradient;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.strokeStyle =
      color.base === ORNAMENT_PALETTE.redBell.base
        ? "rgba(255, 226, 159, 0.82)"
        : "rgba(185, 43, 55, 0.72)";
    ctx.lineWidth = radius * 0.22;
    for (let offset = -radius * 1.8; offset < radius * 1.8; offset += radius * 0.72) {
      ctx.beginPath();
      ctx.moveTo(offset - radius, -radius);
      ctx.lineTo(offset + radius, radius);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = "rgba(255, 241, 205, 0.7)";
    ctx.lineWidth = Math.max(0.8, size * 0.03);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 251, 236, 0.64)";
    ctx.beginPath();
    ctx.ellipse(
      -radius * 0.33,
      -radius * 0.36,
      radius * 0.18,
      radius * 0.1,
      -0.6,
      0,
      TAU,
    );
    ctx.fill();
  }

  function drawMiniGiftOrnament(color, size) {
    const width = size * 0.66;
    const height = size * 0.56;
    const top = -height * 0.28;

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.48);
    ctx.lineWidth = Math.max(0.75, size * 0.03);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.72);
    ctx.lineTo(0, top);
    ctx.stroke();

    const gradient = ctx.createLinearGradient(
      -width / 2,
      top,
      width / 2,
      top + height,
    );
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.55, color.base);
    gradient.addColorStop(1, color.dark);
    ctx.fillStyle = gradient;
    roundedRectPath(ctx, -width / 2, top, width, height, size * 0.04);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 236, 190, 0.52)";
    ctx.lineWidth = Math.max(0.7, size * 0.026);
    ctx.stroke();

    ctx.fillStyle = "#efc36c";
    ctx.fillRect(-width * 0.075, top, width * 0.15, height);
    ctx.fillRect(-width / 2, top + height * 0.4, width, height * 0.14);

    ctx.strokeStyle = "#f3cb78";
    ctx.lineWidth = Math.max(1, size * 0.05);
    ctx.beginPath();
    ctx.ellipse(
      -width * 0.16,
      top - height * 0.06,
      width * 0.13,
      height * 0.16,
      -0.28,
      0,
      TAU,
    );
    ctx.ellipse(
      width * 0.16,
      top - height * 0.06,
      width * 0.13,
      height * 0.16,
      0.28,
      0,
      TAU,
    );
    ctx.stroke();
  }

  function drawPendantOrnament(type, size) {
    const key = type.replace("pendant-", "");
    const image = pendantImages[key];
    const height = size * 1.44;

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.55);
    ctx.lineWidth = Math.max(0.75, size * 0.032);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.78);
    ctx.lineTo(0, -height * 0.46);
    ctx.stroke();

    ctx.fillStyle = "#e6b65d";
    ctx.beginPath();
    ctx.arc(0, -height * 0.46, Math.max(1.2, size * 0.07), 0, TAU);
    ctx.fill();

    if (image && image.complete && image.naturalWidth > 0) {
      const width = height * (image.naturalWidth / image.naturalHeight);
      ctx.drawImage(
        image,
        -width / 2,
        -height * 0.42,
        width,
        height,
      );
    } else {
      ctx.fillStyle = ORNAMENT_PALETTE.gold.base;
      ctx.beginPath();
      ctx.arc(0, height * 0.08, size * 0.24, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 244, 215, 0.72)";
      ctx.lineWidth = Math.max(0.7, size * 0.03);
      ctx.stroke();
    }
  }

  function drawBellOrnament(color, size) {
    const radius = size * 0.34;
    const gradient = ctx.createLinearGradient(-radius, -radius, radius, radius);
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.52, color.base);
    gradient.addColorStop(1, color.dark);

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.38);
    ctx.lineWidth = Math.max(0.8, size * 0.035);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.6);
    ctx.lineTo(0, -radius * 0.82);
    ctx.stroke();

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(-radius * 0.86, radius * 0.62);
    ctx.quadraticCurveTo(-radius * 0.9, -radius * 0.26, 0, -radius * 0.82);
    ctx.quadraticCurveTo(
      radius * 0.9,
      -radius * 0.26,
      radius * 0.86,
      radius * 0.62,
    );
    ctx.quadraticCurveTo(0, radius * 0.94, -radius * 0.86, radius * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 246, 225, 0.38)";
    ctx.lineWidth = Math.max(0.75, size * 0.03);
    ctx.stroke();

    ctx.fillStyle = color.dark;
    ctx.beginPath();
    ctx.arc(0, radius * 0.78, radius * 0.17, 0, TAU);
    ctx.fill();
  }

  function drawSnowflakeOrnament(color, size) {
    const radius = size * 0.38;
    ctx.strokeStyle = color.light;
    ctx.lineWidth = Math.max(1.15, size * 0.06);
    ctx.lineCap = "round";

    for (let index = 0; index < 6; index += 1) {
      ctx.save();
      ctx.rotate((index * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -radius);
      ctx.moveTo(0, -radius * 0.66);
      ctx.lineTo(-radius * 0.22, -radius * 0.88);
      ctx.moveTo(0, -radius * 0.66);
      ctx.lineTo(radius * 0.22, -radius * 0.88);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = color.base;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.13, 0, TAU);
    ctx.fill();
  }

  function drawPolaroidOrnament(item) {
    const size = item.size;
    const frameWidth = size * 0.8;
    const frameHeight = size * 0.96;
    const top = -frameHeight * 0.48;

    ctx.strokeStyle = hexToRgba(COLORS.ivory, 0.56);
    ctx.lineWidth = Math.max(0.75, size * 0.032);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.76);
    ctx.lineTo(0, top - size * 0.04);
    ctx.stroke();

    ctx.fillStyle = "#d4ad6c";
    roundedRectPath(
      ctx,
      -size * 0.075,
      top - size * 0.1,
      size * 0.15,
      size * 0.2,
      size * 0.025,
    );
    ctx.fill();

    const sprite = state.photoSlots[item.photoSlot]?.sprite;
    if (sprite) {
      ctx.drawImage(
        sprite,
        -frameWidth / 2,
        top,
        frameWidth,
        frameHeight,
      );
    } else {
      ctx.fillStyle = "#fffaf0";
      ctx.fillRect(-frameWidth / 2, top, frameWidth, frameHeight);
      ctx.fillStyle = "#253b2e";
      ctx.fillRect(
        -frameWidth * 0.41,
        top + frameHeight * 0.07,
        frameWidth * 0.82,
        frameHeight * 0.7,
      );
    }
  }

  function drawWishCardOrnament(size) {
    const width = size * 0.78;
    const sourceWidth = wishCardSprite?.naturalWidth || 508;
    const sourceHeight = wishCardSprite?.naturalHeight || 680;
    const height = width * (sourceHeight / sourceWidth);
    const top = -height * 0.44;

    ctx.strokeStyle = hexToRgba(COLORS.gold, 0.58);
    ctx.lineWidth = Math.max(0.75, size * 0.03);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.74);
    ctx.lineTo(0, top + height * 0.1);
    ctx.stroke();

    ctx.save();
    ctx.rotate(-0.04);
    if (wishCardSprite) {
      ctx.drawImage(
        wishCardSprite,
        -width / 2,
        top,
        width,
        height,
      );
      ctx.restore();
      return;
    }

    roundedRectPath(ctx, -width / 2, top, width, height, size * 0.055);
    ctx.fillStyle = "#fff5dd";
    ctx.fill();
    ctx.strokeStyle = "rgba(187, 134, 70, 0.72)";
    ctx.lineWidth = Math.max(0.8, size * 0.032);
    ctx.stroke();

    ctx.fillStyle = "#9d3042";
    ctx.fillRect(-width * 0.16, top + height * 0.04, width * 0.32, height * 0.12);
    ctx.fillStyle = "#87313e";
    ctx.font = `600 ${Math.max(8, size * 0.32)}px "Songti SC", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("愿", 0, top + height * 0.48);

    ctx.strokeStyle = "rgba(132, 86, 59, 0.46)";
    ctx.lineWidth = Math.max(0.65, size * 0.025);
    for (let index = 0; index < 2; index += 1) {
      const y = top + height * (0.72 + index * 0.1);
      ctx.beginPath();
      ctx.moveTo(-width * 0.29, y);
      ctx.lineTo(width * 0.29, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAvatarItem(item) {
    if (!avatarSprite) {
      return;
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const glowSize = item.size * 1.65;
    ctx.globalAlpha = item.alpha * (0.08 + item.depthFactor * 0.1);
    ctx.drawImage(
      getGlow(item.haloColor),
      item.x - glowSize / 2,
      item.y - glowSize / 2,
      glowSize,
      glowSize,
    );

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = item.alpha;
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rotation);
    ctx.scale(item.horizontal, item.verticalScale);
    ctx.drawImage(
      avatarSprite,
      -item.size / 2,
      -item.size / 2,
      item.size,
      item.size,
    );
    ctx.restore();
  }

  function drawLeafItem(item) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const glowSize = item.size * 4.8;
    ctx.globalAlpha = item.alpha * 0.13;
    ctx.drawImage(
      getGlow(item.color),
      item.x - glowSize / 2,
      item.y - glowSize / 2,
      glowSize,
      glowSize,
    );

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = item.alpha;
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rotation);
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, item.size * 1.25, item.size * 0.44, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = item.alpha * 0.55;
    ctx.fillStyle = COLORS.ivory;
    ctx.beginPath();
    ctx.ellipse(
      -item.size * 0.22,
      -item.size * 0.1,
      item.size * 0.38,
      item.size * 0.13,
      0,
      0,
      TAU,
    );
    ctx.fill();
    ctx.restore();
  }

  function drawOrnamentItem(item) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (item.type === "wish") {
      const wishGlow = item.size * (4.3 + item.pulse * 0.5);
      ctx.globalAlpha = item.alpha * (0.16 + item.pulse * 0.12);
      ctx.drawImage(
        getGlow(COLORS.gold),
        item.x - wishGlow / 2,
        item.y - wishGlow / 2,
        wishGlow,
        wishGlow,
      );
      const wishCore = item.size * (2.5 + item.pulse * 0.28);
      ctx.globalAlpha = item.alpha * (0.11 + item.pulse * 0.1);
      ctx.drawImage(
        getGlow(COLORS.ivory),
        item.x - wishCore / 2,
        item.y - wishCore / 2,
        wishCore,
        wishCore,
      );
    }
    const glowSize = item.size * 2.15;
    ctx.globalAlpha = item.alpha * (0.12 + item.pulse * 0.1);
    ctx.drawImage(
      getGlow(item.color.base),
      item.x - glowSize / 2,
      item.y - glowSize / 2,
      glowSize,
      glowSize,
    );

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = item.alpha;
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rotation);
    ctx.scale(item.horizontal, 1);

    if (item.type === "polaroid") {
      drawPolaroidOrnament(item);
    } else if (item.type === "wish") {
      drawWishCardOrnament(item.size);
    } else if (item.type === "gem") {
      drawGemOrnament(item.color, item.size);
    } else if (item.type === "lantern") {
      drawLanternOrnament(item.color, item.size);
    } else if (item.type === "candy") {
      drawCandyOrnament(item.color, item.size);
    } else if (item.type === "mini-gift") {
      drawMiniGiftOrnament(item.color, item.size);
    } else if (item.type.startsWith("pendant-")) {
      drawPendantOrnament(item.type, item.size);
    } else if (item.type === "snowflake") {
      drawSnowflakeOrnament(item.color, item.size);
    } else if (item.type === "bell-red" || item.type === "bell-gold") {
      drawBellOrnament(item.color, item.size);
    } else if (item.type === "star") {
      drawStarOrnament(item.color, item.size);
    } else {
      drawBauble(item.color, item.size);
    }
    ctx.restore();
  }

  function drawTopStar(time, sinceTop, rotationAngle) {
    const layout = state.layout;
    const reduced = reduceMotion.matches;
    const lit = reduced ? 1 : smoothstep(-0.06, 0.3, sinceTop);
    const hold =
      !reduced && sinceTop >= 0 && sinceTop < STAR_HOLD
        ? Math.sin(clamp(sinceTop / STAR_HOLD, 0, 1) * Math.PI)
        : 0;
    const radius = layout.landscapeShort
      ? clamp(layout.treeWidth * 0.08, 11, 15)
      : clamp(layout.treeWidth * 0.072, 15, 21);
    const x = layout.treeX;
    const y = layout.starY;
    const rotation = rotationAngle + Math.PI / 2;
    const scale = 1 + hold * 0.05 + Math.sin(time * 1.6) * 0.02;

    ctx.save();

    if (lit > 0 || hold > 0) {
      ctx.globalCompositeOperation = "lighter";
      const glowSize = radius * (7 + hold * 4.2);
      ctx.globalAlpha = Math.min(1, 0.28 * lit + 0.5 * hold);
      ctx.drawImage(
        getGlow(COLORS.gold),
        x - glowSize / 2,
        y - glowSize / 2,
        glowSize,
        glowSize,
      );

      const coreSize = radius * (3.2 + hold * 1.9);
      ctx.globalAlpha = Math.min(1, 0.2 * lit + 0.4 * hold);
      ctx.drawImage(
        getGlow(COLORS.ivory),
        x - coreSize / 2,
        y - coreSize / 2,
        coreSize,
        coreSize,
      );

      if (hold > 0) {
        const iceGlow = radius * (7.4 + hold * 4.8);
        ctx.globalAlpha = 0.16 + 0.34 * hold;
        ctx.drawImage(
          getGlow(COLORS.ice),
          x - iceGlow / 2,
          y - iceGlow / 2,
          iceGlow,
          iceGlow,
        );
      }
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    ctx.globalAlpha = 0.24 + 0.76 * lit;

    const drawRay = (angle, length, halfWidth, major) => {
      const ux = Math.cos(angle);
      const uy = Math.sin(angle);
      const nx = -uy;
      const ny = ux;
      const shoulder = radius * (major ? 0.24 : 0.21);
      const inner = radius * 0.055;
      const gradient = ctx.createLinearGradient(
        0,
        0,
        ux * length,
        uy * length,
      );

      gradient.addColorStop(0, hexToRgba(COLORS.ivory, major ? 0.96 : 0.8));
      gradient.addColorStop(0.24, hexToRgba(COLORS.gold, major ? 0.9 : 0.66));
      gradient.addColorStop(0.68, hexToRgba(COLORS.amber, 0.4));
      gradient.addColorStop(1, hexToRgba(COLORS.amber, 0));
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(ux * inner, uy * inner);
      ctx.lineTo(
        ux * shoulder - nx * halfWidth,
        uy * shoulder - ny * halfWidth,
      );
      ctx.lineTo(ux * length, uy * length);
      ctx.lineTo(
        ux * shoulder + nx * halfWidth,
        uy * shoulder + ny * halfWidth,
      );
      ctx.closePath();
      ctx.fill();

      if (major) {
        ctx.strokeStyle = hexToRgba(COLORS.ivory, 0.32 + 0.42 * lit);
        ctx.lineWidth = Math.max(0.55, radius * 0.028);
        ctx.beginPath();
        ctx.moveTo(ux * shoulder * 1.08, uy * shoulder * 1.08);
        ctx.lineTo(ux * length * 0.68, uy * length * 0.68);
        ctx.stroke();
      }
    };

    for (let index = 0; index < 8; index += 1) {
      const major = index % 2 === 0;
      const baseLength = radius * (major ? 2.05 : 1.25);
      const holdLength = radius * hold * (major ? 0.6 : 0.3);
      const halfWidth = radius * (major ? 0.15 : 0.09);
      drawRay(
        (index * Math.PI) / 4,
        baseLength + holdLength,
        halfWidth,
        major,
      );
    }

    const coreGradient = ctx.createRadialGradient(
      0,
      0,
      0,
      0,
      0,
      radius * 0.46,
    );
    coreGradient.addColorStop(0, "rgba(255, 255, 248, 1)");
    coreGradient.addColorStop(0.24, hexToRgba(COLORS.ivory, 0.98));
    coreGradient.addColorStop(0.55, hexToRgba(COLORS.gold, 0.78));
    coreGradient.addColorStop(1, hexToRgba(COLORS.amber, 0));
    ctx.fillStyle = coreGradient;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.46, 0, TAU);
    ctx.fill();

    ctx.fillStyle = hexToRgba(COLORS.ivory, 0.96);
    ctx.beginPath();
    for (let index = 0; index < 8; index += 1) {
      const ray = index % 2 === 0 ? radius * 0.38 : radius * 0.085;
      const angle = (index * Math.PI) / 4;
      const px = Math.cos(angle) * ray;
      const py = Math.sin(angle) * ray;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (let index = 0; index < 6; index += 1) {
      const angle = index * (TAU / 6) + 0.42;
      const distance =
        radius * (1.5 + 0.12 * Math.sin(time * 1.8 + index * 1.7));
      const dotSize = radius * (0.14 + 0.035 * Math.sin(time * 2.1 + index));
      const dotX = Math.cos(angle) * distance;
      const dotY = Math.sin(angle) * distance;

      ctx.globalAlpha =
        (0.32 + 0.34 * Math.sin(time * 2.3 + index * 1.2)) * lit;
      ctx.drawImage(
        getGlow(index % 2 === 0 ? COLORS.gold : COLORS.ice),
        dotX - dotSize / 2,
        dotY - dotSize / 2,
        dotSize,
        dotSize,
      );
    }

    if (hold > 0) {
      ctx.globalAlpha = 0.26 + 0.38 * hold;
      ctx.strokeStyle = COLORS.ice;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0, 0, radius * (1.22 + hold * 0.72), 0, TAU);
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  function drawTree(time, elapsed) {
    const layout = state.layout;
    if (!layout) {
      return;
    }

    state.avatarTargets.length = 0;
    const reduced = reduceMotion.matches;
    const climb = reduced
      ? 1
      : clamp((elapsed - CLIMB_START) / CLIMB_DURATION, 0, 1);
    const sinceTop = reduced
      ? STAR_HOLD + 10
      : elapsed - (CLIMB_START + CLIMB_DURATION);
    const trailStrength = reduced
      ? 0
      : sinceTop < 0
        ? 1
        : 1 - smoothstep(0, 0.45, sinceTop);
    const rotationAngle = state.rotation;
    let shakeWaveTime = -1;

    if (!reduced && elapsed >= SHAKE_BASE) {
      const shakeClock = elapsed - SHAKE_BASE;
      shakeWaveTime = mod(shakeClock, SHAKE_INTERVAL);
    }

    drawLawn(climb, time);
    drawGroundGlow(climb);
    drawTrunk(climb);

    const items = [];

    for (let index = 0; index < state.avatars.length; index += 1) {
      const avatar = state.avatars[index];
      const since = climb - avatar.activation;
      if (since <= 0) {
        continue;
      }

      const appear = reduced ? 1 : smoothstep(0, 0.024, since);
      if (appear <= 0) {
        continue;
      }

      const hopPhase = reduced ? 1 : clamp(since / 0.085, 0, 1);
      const hop =
        !reduced && hopPhase > 0 && hopPhase < 1
          ? Math.sin(hopPhase * Math.PI)
          : 0;
      const angle = avatar.phase + rotationAngle;
      const depth = Math.cos(angle);
      const depthFactor = (depth + 1) * 0.5;
      const perspective = 0.8 + 0.2 * depthFactor;
      let squash = 0;

      if (
        !reduced &&
        shakeWaveTime >= 0 &&
        state.shakeDelays.length > index
      ) {
        const shakeTime = shakeWaveTime - state.shakeDelays[index];
        if (shakeTime >= 0 && shakeTime < SHAKE_DURATION) {
          const shakePhase = shakeTime / SHAKE_DURATION;
          const pulse = 0.5 - 0.5 * Math.cos(shakePhase * TAU * 2);
          squash = pulse * Math.pow(1 - shakePhase, 0.36);
        }
      }

      const x = layout.treeX + Math.sin(angle) * avatar.radius;
      const y =
        avatar.rowY +
        depth * avatar.radius * 0.1 -
        avatar.size * hop * 0.23 +
        Math.sin(time * 0.8 + avatar.phaseOffset) * 0.9 * appear;
      const size =
        avatar.size *
        perspective *
        (0.55 + 0.45 * appear) *
        (1 + hop * 0.08);
      const alpha =
        appear *
        (0.55 + 0.45 * depthFactor) *
        (0.94 + 0.06 * Math.sin(time * 1.5 + avatar.phaseOffset));

      items.push({
        kind: "avatar",
        depth,
        depthFactor,
        x,
        y,
        size,
        alpha,
        rotation:
          avatar.tilt +
          Math.sin(time * 0.5 + avatar.phaseOffset) * 0.02,
        horizontal: avatar.flip * (0.82 + 0.18 * depthFactor),
        verticalScale: 1 - SHAKE_SQUASH * squash,
        haloColor: avatar.haloColor,
      });

      if (appear > 0.55) {
        state.avatarTargets.push({
          x,
          y,
          radius: size * 0.4,
        });
      }
    }

    for (const leaf of state.leaves) {
      const since = climb - leaf.activation;
      if (since <= 0) {
        continue;
      }

      const appear = reduced ? 1 : smoothstep(0, 0.04, since);
      if (appear <= 0) {
        continue;
      }

      const angle = leaf.phase + rotationAngle;
      const depth = Math.cos(angle);
      const depthFactor = (depth + 1) * 0.5;
      const perspective = 0.82 + 0.18 * depthFactor;
      const x = layout.treeX + Math.sin(angle) * leaf.radius;
      const y =
        leaf.rowY +
        depth * leaf.radius * 0.1 +
        Math.sin(time * 1.25 + leaf.phaseOffset) * 1.35;
      const size =
        leaf.size *
        perspective *
        (0.45 + 0.55 * appear) *
        (0.9 + 0.1 * Math.sin(time * 2.2 + leaf.phaseOffset));

      items.push({
        kind: "leaf",
        depth,
        x,
        y,
        size,
        alpha: appear * (0.48 + 0.42 * depthFactor) * leaf.alpha,
        color: leaf.color,
        rotation:
          leaf.phaseOffset * 0.35 +
          Math.sin(time * 0.7 + leaf.phaseOffset) * 0.2,
      });
    }

    for (const ornament of state.ornaments) {
      const since = climb - ornament.activation;
      if (since <= 0) {
        continue;
      }

      const appear = reduced ? 1 : smoothstep(0, 0.03, since);
      if (appear <= 0) {
        continue;
      }

      const angle = ornament.phase + rotationAngle;
      const depth = Math.cos(angle);
      const depthFactor = (depth + 1) * 0.5;
      const perspective = 0.8 + 0.2 * depthFactor;
      const pulse = 0.78 + 0.22 * Math.sin(time * 1.9 + ornament.swingPhase);
      const x = layout.treeX + Math.sin(angle) * ornament.radius;
      const y = ornament.rowY + depth * ornament.radius * 0.1;
      const size =
        ornament.size *
        perspective *
        (0.45 + 0.55 * appear) *
        (0.94 + 0.08 * pulse);
      const alpha = appear * (0.62 + 0.38 * depthFactor);
      const spin =
        ornament.type === "snowflake" ? time * 0.18 * ornament.spinDir : 0;

      const featured =
        ornament.type === "polaroid" || ornament.type === "wish";
      items.push({
        kind: featured ? "featured" : "ornament",
        depth,
        x,
        y,
        size,
        alpha,
        rotation:
          ornament.tilt +
          spin +
          Math.sin(time * 1.05 + ornament.swingPhase) * 0.07,
        horizontal: 0.86 + 0.14 * depthFactor,
        type: ornament.type,
        color: ornament.color,
        photoSlot: ornament.photoSlot,
        pulse,
      });

      if (ornament.hotspot) {
        const hotspotRadius = Math.max(
          ornament.type === "polaroid" ? 19 : 18,
          size * (ornament.type === "polaroid" ? 0.62 : 0.58),
        );
        const button = ornament.hotspot;
        button.style.left = `${x}px`;
        button.style.top = `${y}px`;
        button.style.width = `${hotspotRadius * 2}px`;
        button.style.height = `${hotspotRadius * 2}px`;
        button.classList.toggle(
          "is-visible",
          state.phase === "open" && appear > 0.45,
        );
      }
    }

    if (climb > 0) {
      const segmentCount = Math.min(
        RIBBON_STEPS,
        Math.ceil(RIBBON_STEPS * climb),
      );

      for (let index = 0; index < segmentCount; index += 1) {
        const q0 = index / RIBBON_STEPS;
        const q1 = Math.min(climb, (index + 1) / RIBBON_STEPS);
        if (q1 <= q0) {
          continue;
        }

        const p0 = ribbonPoint(q0, rotationAngle);
        const p1 = ribbonPoint(q1, rotationAngle);
        const depth = (p0.depth + p1.depth) * 0.5;
        const depthFactor = (depth + 1) * 0.5;
        const headBoost =
          climb < 0.999 ? smoothstep(climb - 0.07, climb, q1) : 0;

        items.push({
          kind: "ribbon",
          depth,
          p0,
          p1,
          q1,
          strength: 0.48 + 0.52 * depthFactor,
          headBoost,
          twinkle: 0.5 + 0.5 * Math.sin(time * 2.7 + q1 * 42),
        });
      }
    }

    if (!reduced && elapsed >= CLIMB_START - 0.22) {
      const headAppear = smoothstep(
        CLIMB_START - 0.22,
        CLIMB_START + 0.08,
        elapsed,
      );

      if (climb < 0.999) {
        const head = ribbonPoint(climb, rotationAngle);
        const headPulse = 0.86 + 0.14 * Math.sin(time * 5);
        items.push({
          kind: "mote",
          depth: head.depth + 0.012,
          x: head.x,
          y: head.y,
          size: clamp(layout.treeWidth * 0.06, 9, 16) * headPulse,
          alpha: headAppear,
          color: COLORS.ice,
          head: true,
        });
      }

      if (climb > 0 && trailStrength > 0) {
        for (let index = 1; index <= TRAIL_STEPS; index += 1) {
          const q = climb - (index / TRAIL_STEPS) * TRAIL_LENGTH;
          if (q < 0) {
            continue;
          }

          const point = ribbonPoint(q, rotationAngle);
          const fade = 1 - index / TRAIL_STEPS;
          const size =
            lerp(1.6, 5.2, Math.pow(fade, 1.2)) *
            (0.85 + 0.15 * Math.sin(time * 4 + index));

          items.push({
            kind: "mote",
            depth: point.depth,
            x: point.x,
            y: point.y,
            size,
            alpha: trailStrength * Math.pow(fade, 1.25) * 0.88,
            color:
              index % 3 === 0
                ? COLORS.gold
                : index % 2 === 0
                  ? COLORS.ivory
                  : COLORS.ice,
          });
        }
      }
    }

    items.sort(
      (first, second) =>
        DRAW_LAYER[first.kind] - DRAW_LAYER[second.kind] ||
        first.depth - second.depth,
    );

    for (const item of items) {
      if (item.kind === "ribbon") {
        drawRibbonItem(item);
      } else if (item.kind === "mote") {
        drawMote(item);
      } else if (item.kind === "leaf") {
        drawLeafItem(item);
      } else if (item.kind === "avatar") {
        drawAvatarItem(item);
      } else {
        drawOrnamentItem(item);
      }
    }

    drawTopStar(time, sinceTop, rotationAngle);
  }

  function drawSnow(time, dt) {
    const { width, height } = state;

    for (const flake of state.snow) {
      if (!reduceMotion.matches) {
        flake.y += flake.speed * dt;
        flake.x +=
          (flake.drift +
            Math.sin(time * flake.swaySpeed + flake.phase) * flake.sway) *
          dt;
      }

      if (flake.y > height + 24) {
        flake.y = -18;
        flake.x = Math.random() * width;
      }

      if (flake.x < -24) {
        flake.x = width + 20;
      } else if (flake.x > width + 24) {
        flake.x = -20;
      }

      const shimmer = 0.78 + 0.22 * Math.sin(time * 0.8 + flake.phase);
      const alpha = flake.alpha * shimmer;

      if (flake.sparkle) {
        const glowSize = flake.radius * 10;
        ctx.globalAlpha = alpha * 0.18;
        ctx.drawImage(
          getGlow(flake.color),
          flake.x - glowSize / 2,
          flake.y - glowSize / 2,
          glowSize,
          glowSize,
        );
        const arm = flake.radius * 3.2;
        ctx.globalAlpha = alpha * 0.56;
        ctx.strokeStyle = flake.color;
        ctx.lineWidth = 0.72;
        for (let armIndex = 0; armIndex < 3; armIndex += 1) {
          const angle = (armIndex * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(
            flake.x - Math.cos(angle) * arm,
            flake.y - Math.sin(angle) * arm,
          );
          ctx.lineTo(
            flake.x + Math.cos(angle) * arm,
            flake.y + Math.sin(angle) * arm,
          );
          ctx.stroke();
        }
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = flake.color;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, TAU);
      ctx.fill();
    }
  }

  function render(nowMs, dt) {
    const time = nowMs / 1000;
    ctx.clearRect(0, 0, state.width, state.height);
    ctx.globalCompositeOperation = "lighter";

    drawBackgroundStars(time);
    drawMeteors(time, dt);

    const elapsed = sceneElapsed(nowMs);
    if (elapsed >= 0) {
      drawTree(time, elapsed);
    }

    drawSnow(time, dt);
    updateAutoFireworks(time);
    drawFireworks(dt);
    drawMoneyBursts(dt);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(nowMs) {
    if (!state.lastFrame) {
      state.lastFrame = nowMs;
    }

    const dt = Math.min((nowMs - state.lastFrame) / 1000, 0.05);
    state.lastFrame = nowMs;

    if (
      state.phase !== "closed" &&
      !reduceMotion.matches &&
      !state.dragging &&
      activePointers.size === 0
    ) {
      state.rotation -= TREE_ROTATION_SPEED * dt;
    }

    if (!state.dragging && activePointers.size === 0) {
      state.rotation += state.spinVelocity * dt;
      state.spinVelocity *= Math.exp(-2.8 * dt);
      if (Math.abs(state.spinVelocity) < 0.001) {
        state.spinVelocity = 0;
      }
    }

    const hoverBlend = 1 - Math.exp(-5.2 * dt);
    state.hoverYaw +=
      (state.targetHoverYaw - state.hoverYaw) * hoverBlend;

    const zoomBlend = 1 - Math.exp(-10 * dt);
    state.zoom += (state.targetZoom - state.zoom) * zoomBlend;
    if (Math.abs(state.targetZoom - state.zoom) < 0.001) {
      state.zoom = state.targetZoom;
    }
    if (
      Math.abs(state.zoom - state.appliedZoom) > 0.0005 ||
      Math.abs(state.hoverYaw - state.appliedHoverYaw) > 0.0005
    ) {
      applySceneTransform();
    }

    render(nowMs, dt);
    window.requestAnimationFrame(frame);
  }

  function clearOpenTimer() {
    if (state.openTimer) {
      window.clearTimeout(state.openTimer);
      state.openTimer = 0;
    }
  }

  function startExperience() {
    if (state.phase !== "closed") {
      return;
    }

    const now = window.performance.now();
    const giftOpenDelay = reduceMotion.matches
      ? 40
      : GIFT_OPEN_DELAY;
    const treeStartDelay = reduceMotion.matches
      ? 0
      : TREE_START_DELAY;
    const sceneStart = now + giftOpenDelay + treeStartDelay;
    startMusic();
    state.phase = "opening";
    state.sceneStart = sceneStart;
    state.autoFireworkAt = reduceMotion.matches
      ? 0
      : sceneStart / 1000 + FIREWORK_START_DELAY;
    root.dataset.state = "opening";
    startButton.disabled = true;
    startButton.setAttribute("aria-busy", "true");
    intro.setAttribute("aria-hidden", "true");
    sceneUi.setAttribute("aria-hidden", "false");
    status.textContent = "礼盒正在打开。";
    clearOpenTimer();

    state.openTimer = window.setTimeout(
      () => {
        state.phase = "open";
        root.dataset.state = "open";
        hotspotLayer.inert = false;
        startButton.removeAttribute("aria-busy");
        status.textContent = "圣诞树正在出现。";
        state.openTimer = 0;
      },
      giftOpenDelay,
    );
  }

  function closeAllModals(returnFocus = true) {
    for (const modal of [
      blessingModal,
      wishModal,
      photoModal,
      photoUploadModal,
      shareModal,
    ]) {
      if (modal.classList.contains("is-open")) {
        closeModal(modal, returnFocus);
      }
    }
    if (!returnFocus) {
      state.modalTrigger = null;
    }
  }

  function resetExperience() {
    if (state.phase === "closed") {
      return;
    }

    clearOpenTimer();
    closeAllModals(false);
    resetPointerState();
    stopMusic();
    state.phase = "closed";
    state.sceneStart = 0;
    state.autoFireworkAt = 0;
    state.rotation = 0;
    state.spinVelocity = 0;
    state.zoom = 1;
    state.targetZoom = 1;
    state.hoverYaw = 0;
    state.targetHoverYaw = 0;
    applySceneTransform();
    state.fireworks.length = 0;
    state.moneyBursts.length = 0;
    state.avatarTargets.length = 0;
    hotspotLayer
      .querySelectorAll(".hotspot")
      .forEach((button) => button.classList.remove("is-visible"));
    hotspotLayer.inert = true;
    root.dataset.state = "closed";
    startButton.disabled = false;
    startButton.removeAttribute("aria-busy");
    intro.setAttribute("aria-hidden", "false");
    sceneUi.setAttribute("aria-hidden", "true");
    status.textContent = "";
    updateZoomControl();
    replay.blur();
    window.setTimeout(() => {
      if (state.phase === "closed") {
        startButton.focus({ preventScroll: true });
      }
    }, 60);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function openModal(modal, focusTarget, trigger) {
    if (state.activeModal && state.activeModal !== modal.id) {
      closeModal(document.getElementById(state.activeModal), false);
    }

    state.activeModal = modal.id;
    state.modalTrigger = trigger || document.activeElement;
    hotspotLayer.inert = true;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    resetPointerState();

    window.requestAnimationFrame(() => {
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus({ preventScroll: true });
      }
    });
  }

  function closeModal(modal, returnFocus = true) {
    if (!modal.classList.contains("is-open")) {
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (state.activeModal === modal.id) {
      state.activeModal = null;
    }
    if (!state.activeModal) {
      hotspotLayer.inert = false;
    }

    if (returnFocus) {
      const trigger = state.modalTrigger;
      state.modalTrigger = null;
      window.requestAnimationFrame(() => {
        if (trigger && trigger.isConnected) {
          trigger.focus({ preventScroll: true });
        } else {
          zoomToggle.focus({ preventScroll: true });
        }
      });
    }
  }

  function normalizeBlessing(raw) {
    return typeof raw === "string" && raw.trim()
      ? raw.trim().slice(0, 90)
      : DEFAULT_BLESSING;
  }

  function loadBlessing() {
    try {
      const stored = window.localStorage.getItem(BLESSING_STORAGE_KEY);
      if (stored) {
        return normalizeBlessing(JSON.parse(stored));
      }
    } catch {
      // Fall back to the demo blessing when storage is unavailable.
    }
    return DEFAULT_BLESSING;
  }

  function saveBlessing() {
    try {
      window.localStorage.setItem(
        BLESSING_STORAGE_KEY,
        JSON.stringify(state.blessing),
      );
    } catch {
      // The current session still keeps the edited blessing without storage.
    }
  }

  function renderBlessing() {
    sceneCaption.textContent = state.blessing;
    if (state.layout) {
      fitBlessingCaption();
    }
  }

  function fitBlessingCaption() {
    const layout = state.layout;
    if (!layout || !state.width) {
      return;
    }

    const maxWidth = Math.min(state.width * 0.92, 1040) - 12;
    let preferredSize;
    if (layout.landscapeShort) {
      preferredSize = clamp(state.width * 0.031, 21.6, 32);
    } else if (layout.narrow) {
      preferredSize = clamp(state.width * 0.078, 27.2, 40.8);
    } else {
      preferredSize = clamp(
        Math.min(state.width * 0.05, state.height * 0.06),
        28.8,
        54.4,
      );
    }

    const dockBottom = layout.landscapeShort
      ? 10
      : layout.narrow
        ? 14
        : 20;
    const dockHeight = layout.landscapeShort
      ? 36
      : layout.narrow
        ? 40
        : 42;
    const dockTop = state.height - dockBottom - dockHeight;
    const captionTop =
      layout.captionY + clamp(state.height * 0.015, 8, 14);
    const maxHeight = Math.max(30, dockTop - captionTop - 10);
    const lineHeight = 1.06;
    let chosenSize = 14;

    ctx.save();
    for (
      let size = Math.floor(preferredSize);
      size >= 14;
      size -= 1
    ) {
      ctx.font = `500 ${size}px "Apple Chancery", "Apple Chancery MT", "Snell Roundhand", "URW Chancery L", cursive`;
      const textWidth = ctx.measureText(state.blessing).width;
      const lineCount = Math.max(1, Math.ceil(textWidth / maxWidth));

      if (lineCount <= 3 && lineCount * size * lineHeight <= maxHeight) {
        chosenSize = size;
        break;
      }
    }
    ctx.restore();

    sceneCaption.style.fontSize = `${chosenSize}px`;
  }

  function openBlessingEditor(trigger) {
    blessingInput.value = state.blessing;
    openModal(
      blessingModal,
      blessingInput,
      trigger || editBlessingButton,
    );
  }

  function handleBlessingSubmit(event) {
    event.preventDefault();
    state.blessing = normalizeBlessing(blessingInput.value);
    saveBlessing();
    renderBlessing();
    closeModal(blessingModal, true);
    showToast("祝福已保存");
  }

  function normalizeWish(raw) {
    return {
      to:
        typeof raw?.to === "string" && raw.to.trim()
          ? raw.to.trim().slice(0, 40)
          : DEFAULT_WISH.to,
      message:
        typeof raw?.message === "string" && raw.message.trim()
          ? raw.message.trim().slice(0, 180)
          : DEFAULT_WISH.message,
      from:
        typeof raw?.from === "string" && raw.from.trim()
          ? raw.from.trim().slice(0, 40)
          : DEFAULT_WISH.from,
    };
  }

  function loadWish() {
    try {
      const stored = window.localStorage.getItem("xmas-card-wish-v1");
      if (stored) {
        return normalizeWish(JSON.parse(stored));
      }
    } catch {
      // Fall back to the demo wish when storage is unavailable.
    }
    return { ...DEFAULT_WISH };
  }

  function saveWish() {
    try {
      window.localStorage.setItem(
        "xmas-card-wish-v1",
        JSON.stringify(state.wish),
      );
    } catch {
      // The current session still keeps the edited wish without storage.
    }
  }

  function renderWish() {
    wishTo.textContent = `To ${state.wish.to}`;
    wishMessage.textContent = state.wish.message;
    wishFrom.textContent = `From ${state.wish.from}`;
  }

  function fillWishForm() {
    wishToInput.value = state.wish.to;
    wishMessageInput.value = state.wish.message;
    wishFromInput.value = state.wish.from;
  }

  function setWishModalMode(editing) {
    wishView.hidden = editing;
    wishForm.hidden = !editing;
    const title = wishModal.querySelector(".modal__title");
    if (title) {
      title.textContent = editing ? "写贺卡" : "心愿卡";
    }

    if (editing) {
      fillWishForm();
    } else {
      renderWish();
    }
  }

  function openWishViewer(trigger) {
    state.wishReturnToView = false;
    setWishModalMode(false);
    openModal(wishModal, wishClose, trigger || zoomToggle);
  }

  function openWishEditor(trigger, returnToView = false) {
    state.wishReturnToView = returnToView;
    setWishModalMode(true);
    if (wishModal.classList.contains("is-open")) {
      window.requestAnimationFrame(() => {
        wishToInput.focus({ preventScroll: true });
      });
    } else {
      openModal(wishModal, wishToInput, trigger || editWishButton);
    }
  }

  function handleWishCancel() {
    if (state.wishReturnToView) {
      state.wishReturnToView = false;
      setWishModalMode(false);
      window.requestAnimationFrame(() => {
        wishEditFromView.focus({ preventScroll: true });
      });
    } else {
      closeModal(wishModal, true);
    }
  }

  function handleWishSubmit(event) {
    event.preventDefault();
    state.wish = normalizeWish({
      to: wishToInput.value,
      message: wishMessageInput.value,
      from: wishFromInput.value,
    });
    saveWish();
    renderWish();
    state.wishReturnToView = false;
    closeModal(wishModal, true);
    showToast("贺卡已保存");
  }

  function openPhotoViewer(trigger, slotIndex = 0) {
    const index = clamp(
      Math.trunc(slotIndex),
      0,
      state.photoSlots.length - 1,
    );
    const slot = state.photoSlots[index];
    state.activePhotoSlot = index;
    photoPreview.src = slot.src;
    photoPreview.alt =
      slot.src === PHOTO_SRC ? "初始纪念照片" : "纪念照片";
    openModal(photoModal, photoClose, trigger || zoomToggle);
  }

  function updatePhotoUploadModal() {
    const slot = state.photoSlots[state.activeUploadSlot];
    photoUploadPreview.src = slot.src;
    photoSlotTabs.forEach((tab, index) => {
      const active = index === state.activeUploadSlot;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function openPhotoUploadModal(trigger) {
    state.activeUploadSlot = 0;
    updatePhotoUploadModal();
    openModal(
      photoUploadModal,
      photoSlotTabs[0],
      trigger || uploadPhotoButton,
    );
  }

  function selectPhotoUploadSlot(slotIndex) {
    state.activeUploadSlot = clamp(
      slotIndex,
      0,
      state.photoSlots.length - 1,
    );
    updatePhotoUploadModal();
  }

  function handlePhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!file.type.startsWith("image/")) {
      showToast("请选择图片文件");
      photoInput.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    const slotIndex = state.activeUploadSlot;
    const slot = state.photoSlots[slotIndex];
    image.decoding = "async";
    image.addEventListener("load", () => {
      if (slot.objectUrl) {
        URL.revokeObjectURL(slot.objectUrl);
      }
      let shareData = null;
      try {
        shareData = createSharePhotoData(image);
      } catch {
        // The current photo still works locally if compression is unavailable.
      }
      slot.objectUrl = objectUrl;
      slot.src = objectUrl;
      slot.shareData = shareData;
      slot.sprite = createPolaroidSprite(image);
      updatePhotoUploadModal();
      showToast(`拍立得 ${slotIndex + 1} 已更新`);
    });
    image.addEventListener("error", () => {
      URL.revokeObjectURL(objectUrl);
      showToast("照片读取失败，请换一张");
    });
    image.src = objectUrl;
    photoInput.value = "";
  }

  function setShareModalState(mode, message = "") {
    shareLoading.hidden = mode !== "loading";
    shareError.hidden = mode !== "error";
    shareReady.hidden = mode !== "ready";
    if (message) {
      shareErrorText.textContent = message;
    }
  }

  function revokePhotoObjectUrl(slot) {
    if (slot.objectUrl) {
      URL.revokeObjectURL(slot.objectUrl);
      slot.objectUrl = null;
    }
  }

  async function applySharedPhoto(slotIndex, dataUrl) {
    const slot = state.photoSlots[slotIndex];
    revokePhotoObjectUrl(slot);

    if (
      typeof dataUrl !== "string" ||
      !dataUrl.startsWith("data:image/")
    ) {
      slot.src = PHOTO_SRC;
      slot.shareData = null;
      slot.sprite = defaultPhotoSprite;
      return;
    }

    try {
      const image = await loadImageSource(dataUrl);
      slot.src = dataUrl;
      slot.shareData = dataUrl;
      slot.sprite = createPolaroidSprite(image);
    } catch {
      slot.src = PHOTO_SRC;
      slot.shareData = null;
      slot.sprite = defaultPhotoSprite;
    }
  }

  async function applySharedCard(card) {
    state.blessing = normalizeBlessing(card?.blessing);
    renderBlessing();
    state.wish = normalizeWish(card?.wish);
    renderWish();

    const photos = Array.isArray(card?.photos) ? card.photos : [];
    await Promise.all(
      state.photoSlots.map((_, index) =>
        applySharedPhoto(index, photos[index]),
      ),
    );
  }

  async function fetchSharedCard(code) {
    const response = await fetch(
      `/api/cards?id=${encodeURIComponent(code)}`,
      { cache: "no-store" },
    );
    let result = {};
    try {
      result = await response.json();
    } catch {
      // Use the status-based fallback below.
    }
    if (!response.ok) {
      throw new Error(result.message || "分享卡片不存在或已过期。");
    }
    return result;
  }

  function getSharedCodeFromLocation() {
    const code = (
      new URLSearchParams(window.location.search).get("card") || ""
    )
      .trim()
      .toUpperCase();
    return /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/.test(code)
      ? code
      : "";
  }

  async function buildSharePayload() {
    const photos = [];
    for (const slot of state.photoSlots) {
      let photoData = slot.shareData;
      if (
        !photoData &&
        slot.src &&
        slot.src !== PHOTO_SRC
      ) {
        try {
          const image = await loadImageSource(slot.src);
          photoData = createSharePhotoData(image);
          slot.shareData = photoData;
        } catch {
          photoData = null;
        }
      }
      photos.push(photoData || null);
    }

    return {
      version: 1,
      blessing: normalizeBlessing(state.blessing),
      wish: normalizeWish(state.wish),
      photos,
    };
  }

  function renderShareQr(value) {
    if (typeof window.qrcode !== "function") {
      return false;
    }
    const qr = window.qrcode(0, "M");
    qr.addData(value);
    qr.make();

    const moduleCount = qr.getModuleCount();
    const quiet = 4;
    const cellSize = 6;
    const size = (moduleCount + quiet * 2) * cellSize;
    shareQrCanvas.width = size;
    shareQrCanvas.height = size;
    const brush = shareQrCanvas.getContext("2d");
    brush.fillStyle = "#fffaf0";
    brush.fillRect(0, 0, size, size);
    brush.fillStyle = "#07150f";
    for (let row = 0; row < moduleCount; row += 1) {
      for (let column = 0; column < moduleCount; column += 1) {
        if (!qr.isDark(row, column)) {
          continue;
        }
        brush.fillRect(
          (column + quiet) * cellSize,
          (row + quiet) * cellSize,
          cellSize,
          cellSize,
        );
      }
    }
    return true;
  }

  function renderShareReady(id) {
    const shareUrl = new URL(window.location.href);
    shareUrl.search = "";
    shareUrl.hash = "";
    shareUrl.searchParams.set("card", id);

    state.shareCode = id;
    state.shareUrl = shareUrl.toString();
    shareCode.textContent = id;
    shareLinkInput.value = state.shareUrl;
    shareNative.hidden = typeof navigator.share !== "function";
    if (!renderShareQr(state.shareUrl)) {
      throw new Error("二维码组件加载失败，请刷新页面后重试。");
    }
    setShareModalState("ready");
  }

  async function generateShareCard() {
    const requestId = ++state.shareRequestId;
    state.shareUrl = "";
    state.shareCode = "";
    setShareModalState("loading");

    try {
      if (window.location.protocol === "file:") {
        const localError = new Error(
          "本地文件模式不能保存分享卡片，请先部署到 Cloudflare Pages。",
        );
        localError.code = "LOCAL_FILE_MODE";
        throw localError;
      }

      const payload = await buildSharePayload();
      const response = await fetch("/api/cards", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      let result = {};
      try {
        result = await response.json();
      } catch {
        // Use the status-based fallback below.
      }
      if (!response.ok || !result.id) {
        const apiError = new Error(
          result.message || "生成分享链接失败，请稍后重试。",
        );
        apiError.code = result.error || "";
        throw apiError;
      }
      if (requestId !== state.shareRequestId) {
        return;
      }
      renderShareReady(result.id);
    } catch (error) {
      if (requestId !== state.shareRequestId) {
        return;
      }
      const message =
        error.code === "STORAGE_NOT_CONFIGURED"
          ? "分享存储尚未配置。请在 Cloudflare Pages 创建 KV 命名空间并绑定为 CARDS 后重试。"
          : error.message || "生成分享链接失败，请稍后重试。";
      setShareModalState("error", message);
    }
  }

  function openShareModal(trigger) {
    openModal(shareModal, shareClose, trigger || shareButton);
    generateShareCard();
  }

  async function copyShareUrl() {
    if (!state.shareUrl) {
      return;
    }

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(state.shareUrl);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      shareLinkInput.focus({ preventScroll: true });
      shareLinkInput.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
    }
    showToast(copied ? "分享链接已复制" : "请长按链接手动复制");
  }

  async function useNativeShare() {
    if (!state.shareUrl || typeof navigator.share !== "function") {
      return;
    }
    try {
      await navigator.share({
        title: "我为你做了一棵圣诞树",
        text: "打开这个链接，收下我为你准备的圣诞贺卡。",
        url: state.shareUrl,
      });
    } catch (error) {
      if (error?.name !== "AbortError") {
        showToast("系统分享暂时不可用");
      }
    }
  }

  function downloadShareQr() {
    if (!state.shareCode) {
      return;
    }
    const link = document.createElement("a");
    link.href = shareQrCanvas.toDataURL("image/png");
    link.download = `christmas-card-${state.shareCode}.png`;
    document.body.append(link);
    link.click();
    link.remove();
  }

  function updateZoomControl() {
    const value =
      state.targetZoom <= 1.05
        ? "1×"
        : state.targetZoom <= 1.8
          ? "1.6×"
          : "2.2×";
    zoomValue.textContent = value;
    zoomToggle.classList.toggle("is-active", state.targetZoom > 1.05);
    const label =
      state.targetZoom > 1.05 ? "切换圣诞树放大倍率" : "放大圣诞树";
    zoomToggle.setAttribute("aria-label", label);
    zoomToggle.title = label;
  }

  function cycleZoom() {
    const currentIndex = ZOOM_LEVELS.findIndex(
      (level) => Math.abs(level - state.targetZoom) < 0.05,
    );
    const nextIndex = currentIndex === -1 ? 1 : (currentIndex + 1) % ZOOM_LEVELS.length;
    state.targetZoom = ZOOM_LEVELS[nextIndex];
    updateZoomControl();
  }

  function findAvatarTarget(x, y) {
    const layout = state.layout;
    if (!layout) {
      return null;
    }

    const originX = layout.treeX;
    const originY = layout.treeTop + layout.treeHeight * 0.48;
    const transform = window.getComputedStyle(spaceStage).transform;
    let matrix = null;
    if (transform && transform !== "none") {
      try {
        matrix = new DOMMatrixReadOnly(transform);
      } catch {
        matrix = null;
      }
    }

    const project = (localX, localY) => {
      if (!matrix) {
        return { x: localX, y: localY };
      }
      const point = matrix.transformPoint(
        new DOMPoint(localX - originX, localY - originY, 0, 1),
      );
      const w = Math.abs(point.w) > 0.000001 ? point.w : 1;
      return {
        x: originX + point.x / w,
        y: originY + point.y / w,
      };
    };

    let bestTarget = null;
    let bestDistance = Infinity;
    for (const target of state.avatarTargets) {
      const center = project(target.x, target.y);
      const edge = project(target.x + target.radius, target.y);
      const radius = Math.hypot(edge.x - center.x, edge.y - center.y);
      const distance = Math.hypot(x - center.x, y - center.y);
      if (distance <= radius && distance < bestDistance) {
        bestTarget = target;
        bestDistance = distance;
      }
    }
    return bestTarget;
  }

  function handleSceneTap(x, y) {
    if (state.phase !== "open" || state.activeModal) {
      return;
    }

    const avatar = findAvatarTarget(x, y);
    if (avatar) {
      spawnMoneyBurst(avatar.x, avatar.y);
    }
  }

  function isInteractiveTarget(target) {
    return Boolean(
      target instanceof Element &&
        target.closest(
          "button, input, textarea, a, .modal, .utility-dock, .action-dock",
        ),
    );
  }

  function pointerDistance() {
    const points = [...activePointers.values()];
    if (points.length < 2) {
      return 0;
    }
    return Math.hypot(
      points[0].x - points[1].x,
      points[0].y - points[1].y,
    );
  }

  function handleHoverMove(event) {
    if (
      event.pointerType !== "mouse" ||
      state.phase !== "open" ||
      state.activeModal
    ) {
      return;
    }

    const nx = clamp((event.clientX / state.width) * 2 - 1, -1, 1);
    state.targetHoverYaw = nx * 0.095;
  }

  function handleHoverLeave() {
    state.targetHoverYaw = 0;
  }

  function handlePointerDown(event) {
    if (
      state.phase !== "open" ||
      state.activeModal ||
      isInteractiveTarget(event.target) ||
      (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }

    event.preventDefault();
    activePointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    if (typeof root.setPointerCapture === "function") {
      try {
        root.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures from older pointer implementations.
      }
    }

    if (activePointers.size === 1) {
      dragPointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragLastX = event.clientX;
      dragLastY = event.clientY;
      dragLastTime = window.performance.now();
      dragDistance = 0;
      tapCandidate = true;
      pinchMoved = false;
      state.dragging = true;
      state.spinVelocity = 0;
      root.classList.add("is-dragging");
    } else if (activePointers.size === 2) {
      state.dragging = false;
      dragPointerId = null;
      tapCandidate = false;
      pinchMoved = true;
      pinchStartDistance = pointerDistance();
      pinchStartZoom = state.zoom;
      root.classList.remove("is-dragging");
    }
  }

  function handlePointerMove(event) {
    if (!activePointers.has(event.pointerId)) {
      return;
    }

    activePointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (activePointers.size >= 2 && pinchStartDistance > 0) {
      const nextZoom = clamp(
        pinchStartZoom * (pointerDistance() / pinchStartDistance),
        1,
        2.3,
      );
      state.zoom = nextZoom;
      state.targetZoom = nextZoom;
      pinchMoved = true;
      updateZoomControl();
      event.preventDefault();
      return;
    }

    if (!state.dragging || event.pointerId !== dragPointerId) {
      return;
    }

    const dx = event.clientX - dragLastX;
    dragDistance = Math.hypot(
      event.clientX - dragStartX,
      event.clientY - dragStartY,
    );
    if (dragDistance > 7) {
      tapCandidate = false;
    }

    const now = window.performance.now();
    const elapsed = Math.max(0.008, (now - dragLastTime) / 1000);
    const delta =
      (dx * 0.0085) / Math.max(0.65, state.zoom * 0.72);
    state.rotation += delta;
    state.spinVelocity = clamp(
      state.spinVelocity * 0.5 + (delta / elapsed) * 0.5,
      -7,
      7,
    );
    dragLastX = event.clientX;
    dragLastY = event.clientY;
    dragLastTime = now;
    event.preventDefault();
  }

  function handlePointerEnd(event, allowTap) {
    if (!activePointers.has(event.pointerId)) {
      return;
    }

    activePointers.delete(event.pointerId);
    let shouldTap = false;

    if (state.dragging && event.pointerId === dragPointerId) {
      shouldTap =
        allowTap &&
        tapCandidate &&
        dragDistance < 7 &&
        activePointers.size === 0 &&
        !pinchMoved;
      state.dragging = false;
      dragPointerId = null;
      root.classList.remove("is-dragging");
    }

    if (activePointers.size < 2) {
      pinchStartDistance = 0;
    }
    if (activePointers.size === 0) {
      pinchMoved = false;
    }

    if (shouldTap) {
      handleSceneTap(event.clientX, event.clientY);
    }
  }

  function resetPointerState() {
    activePointers.clear();
    state.dragging = false;
    state.targetHoverYaw = 0;
    dragPointerId = null;
    dragDistance = 0;
    tapCandidate = false;
    pinchStartDistance = 0;
    pinchMoved = false;
    root.classList.remove("is-dragging");
  }

  function scheduleResize() {
    if (state.resizeFrame) {
      return;
    }

    state.resizeFrame = window.requestAnimationFrame(() => {
      state.resizeFrame = 0;
      resizeScene();
    });
  }

  startButton.addEventListener("click", startExperience);
  zoomToggle.addEventListener("click", cycleZoom);
  musicToggle.addEventListener("click", toggleMusic);
  replay.addEventListener("click", resetExperience);
  editBlessingButton.addEventListener("click", () => {
    openBlessingEditor(editBlessingButton);
  });
  editWishButton.addEventListener("click", () => {
    openWishEditor(editWishButton);
  });
  uploadPhotoButton.addEventListener("click", () => {
    openPhotoUploadModal(uploadPhotoButton);
  });
  shareButton.addEventListener("click", () => {
    openShareModal(shareButton);
  });
  photoInput.addEventListener("change", handlePhotoUpload);
  choosePhotoButton.addEventListener("click", () => {
    photoInput.click();
  });
  photoSlotTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectPhotoUploadSlot(Number(tab.dataset.slot));
    });
  });
  wishEditFromView.addEventListener("click", () => {
    openWishEditor(wishEditFromView, true);
  });
  wishCancel.addEventListener("click", handleWishCancel);
  wishForm.addEventListener("submit", handleWishSubmit);
  wishClose.addEventListener("click", () => closeModal(wishModal, true));
  wishBackdrop.addEventListener("click", () => closeModal(wishModal, true));
  blessingCancel.addEventListener("click", () => {
    closeModal(blessingModal, true);
  });
  blessingForm.addEventListener("submit", handleBlessingSubmit);
  blessingClose.addEventListener("click", () => {
    closeModal(blessingModal, true);
  });
  blessingBackdrop.addEventListener("click", () => {
    closeModal(blessingModal, true);
  });
  photoClose.addEventListener("click", () => closeModal(photoModal, true));
  photoBackdrop.addEventListener("click", () => {
    closeModal(photoModal, true);
  });
  photoUploadClose.addEventListener("click", () => {
    closeModal(photoUploadModal, true);
  });
  photoUploadBackdrop.addEventListener("click", () => {
    closeModal(photoUploadModal, true);
  });
  photoUploadDone.addEventListener("click", () => {
    closeModal(photoUploadModal, true);
  });
  shareClose.addEventListener("click", () => {
    closeModal(shareModal, true);
  });
  shareBackdrop.addEventListener("click", () => {
    closeModal(shareModal, true);
  });
  shareRetry.addEventListener("click", generateShareCard);
  copyShareLink.addEventListener("click", copyShareUrl);
  shareNative.addEventListener("click", useNativeShare);
  downloadQr.addEventListener("click", downloadShareQr);

  root.addEventListener("pointerdown", handlePointerDown, { passive: false });
  root.addEventListener("pointermove", handlePointerMove, { passive: false });
  root.addEventListener("pointermove", handleHoverMove, { passive: true });
  root.addEventListener("pointerleave", handleHoverLeave);
  root.addEventListener("pointerup", (event) => handlePointerEnd(event, true));
  root.addEventListener("pointercancel", (event) =>
    handlePointerEnd(event, false),
  );
  root.addEventListener("dragstart", (event) => event.preventDefault());

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !state.activeModal) {
      return;
    }
    if (state.activeModal === wishModal.id) {
      closeModal(wishModal, true);
    } else if (state.activeModal === blessingModal.id) {
      closeModal(blessingModal, true);
    } else if (state.activeModal === photoModal.id) {
      closeModal(photoModal, true);
    } else if (state.activeModal === photoUploadModal.id) {
      closeModal(photoUploadModal, true);
    } else if (state.activeModal === shareModal.id) {
      closeModal(shareModal, true);
    }
  });

  window.addEventListener("resize", scheduleResize, { passive: true });
  window.addEventListener("blur", () => {
    resetPointerState();
    handleHoverLeave();
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(scheduleResize).observe(root);
  }

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", scheduleResize);
  } else if (typeof reduceMotion.addListener === "function") {
    reduceMotion.addListener(scheduleResize);
  }

  document.addEventListener("visibilitychange", () => {
    state.lastFrame = window.performance.now();
    if (document.hidden) {
      resetPointerState();
    }
  });

  async function initializeExperience() {
    state.blessing = loadBlessing();
    renderBlessing();
    state.wish = loadWish();
    renderWish();
    updateZoomControl();
    resizeScene();
    window.requestAnimationFrame(frame);

    const sharedCode = getSharedCodeFromLocation();
    if (!sharedCode) {
      return;
    }

    sharedLoading.hidden = false;
    try {
      const card = await fetchSharedCard(sharedCode);
      await applySharedCard(card);
      showToast(`已打开分享码 ${sharedCode}`);
    } catch (error) {
      showToast(error.message || "分享卡片不存在或已过期");
    } finally {
      sharedLoading.hidden = true;
    }
  }

  initializeExperience();
})();

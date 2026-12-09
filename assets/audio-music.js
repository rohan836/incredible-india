/* Regional Instrumental Music & Multilingual Narration Engine for Incredible India.
 * Audio and background music always start OFF by default.
 * Supports local prerecorded MP3 narration (/audio/<slug>/<lang>/<gender>/chapter-<n>.mp3)
 * with graceful fallback to Web Speech API matched to Indian regional locales.
 */
(function () {
  'use strict';

  // Regional musical profiles (original gentle synthesized instrumental textures via Web Audio API).
  // Clearly documented as synthesized regional-inspired instrumentals, not archival folk recordings.
  const MUSIC_PROFILES = {
    hindustani_sitar_flute: {
      label: 'Warm Bansuri & Tanpura Drone (North / Central)',
      droneHz: 146.83, // D3
      scale: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33], // Yaman-inspired pentatonic
      tempoMs: 520,
      wave: 'sine',
      accentWave: 'triangle'
    },
    marathi_bansuri_dholki: {
      label: 'Soft Bansuri, Tanpura & Gentle Dholki Pulse (West)',
      droneHz: 130.81, // C3
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Bhupali pentatonic
      tempoMs: 460,
      wave: 'triangle',
      accentWave: 'sine',
      pulse: true
    },
    punjab_tumbi_folk: {
      label: 'Gentle Tumbi Plucks & Warm Folk Rhythm (Punjab / Haryana)',
      droneHz: 164.81, // E3
      scale: [329.63, 369.99, 415.30, 493.88, 554.37, 659.25],
      tempoMs: 410,
      wave: 'triangle',
      accentWave: 'sine',
      pluck: true
    },
    rajasthan_strings: {
      label: 'Desert Strings & Ravanhatta-Inspired Texture (Rajasthan / Gujarat)',
      droneHz: 146.83,
      scale: [293.66, 311.13, 369.99, 440.0, 466.16, 587.33], // Bhairav / desert colour
      tempoMs: 500,
      wave: 'triangle',
      accentWave: 'sine'
    },
    carnatic_veena: {
      label: 'Serene Veena & Soft Mridangam Pulse (South India)',
      droneHz: 130.81,
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Mohanam
      tempoMs: 480,
      wave: 'sine',
      accentWave: 'triangle',
      pluck: true
    },
    northeast_flute: {
      label: 'Mountain Bamboo Flute & Soft Hand-Drum (North-East)',
      droneHz: 174.61, // F3
      scale: [349.23, 392.0, 440.0, 523.25, 587.33, 698.46],
      tempoMs: 540,
      wave: 'sine',
      accentWave: 'sine'
    },
    himalayan_santoor: {
      label: 'Alpine Santoor Shimmer & Monastery Bell (Himalayas)',
      droneHz: 196.0, // G3
      scale: [392.0, 440.0, 493.88, 587.33, 659.25, 783.99],
      tempoMs: 560,
      wave: 'sine',
      accentWave: 'triangle',
      pluck: true
    },
    coastal_breeze: {
      label: 'Calm Coastal Strings & Island Chimes (Goa / Islands)',
      droneHz: 130.81,
      scale: [261.63, 329.63, 392.0, 493.88, 523.25],
      tempoMs: 580,
      wave: 'sine',
      accentWave: 'sine'
    },
    eastern_baul_flute: {
      label: 'Folk Ektara Drone & Bamboo Flute (East India)',
      droneHz: 146.83,
      scale: [293.66, 329.63, 392.0, 440.0, 523.25, 587.33],
      tempoMs: 510,
      wave: 'triangle',
      accentWave: 'sine'
    }
  };

  const REGION_PROFILE_MAP = {
    0: 'carnatic_veena', 1: 'himalayan_santoor', 2: 'northeast_flute', 3: 'eastern_baul_flute',
    4: 'hindustani_sitar_flute', 5: 'coastal_breeze', 6: 'rajasthan_strings', 7: 'punjab_tumbi_folk',
    8: 'himalayan_santoor', 9: 'eastern_baul_flute', 10: 'carnatic_veena', 11: 'carnatic_veena',
    12: 'hindustani_sitar_flute', 13: 'marathi_bansuri_dholki', 14: 'northeast_flute', 15: 'northeast_flute',
    16: 'northeast_flute', 17: 'northeast_flute', 18: 'eastern_baul_flute', 19: 'punjab_tumbi_folk',
    20: 'rajasthan_strings', 21: 'himalayan_santoor', 22: 'carnatic_veena', 23: 'carnatic_veena',
    24: 'northeast_flute', 25: 'hindustani_sitar_flute', 26: 'himalayan_santoor', 27: 'eastern_baul_flute',
    28: 'coastal_breeze', 29: 'punjab_tumbi_folk', 30: 'coastal_breeze', 31: 'hindustani_sitar_flute',
    32: 'himalayan_santoor', 33: 'himalayan_santoor', 34: 'coastal_breeze', 35: 'carnatic_veena'
  };

  // Music Player State
  let ctx = null;
  let masterGain = null;
  let droneOsc = null;
  let droneOsc2 = null;
  let stepTimer = null;
  let stepIndex = 0;
  let musicEnabled = false;
  let musicVolume = 0.25; // 0..1
  let autoDuck = true;
  let isDucking = false;
  let currentProfileKey = 'hindustani_sitar_flute';
  let customAudio = null;

  function effectiveMusicGain() {
    const base = Math.max(0, Math.min(1, musicVolume)) * 0.22;
    return isDucking && autoDuck ? base * 0.28 : base;
  }

  function updateGainSmooth() {
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(effectiveMusicGain(), ctx.currentTime, 0.25);
    }
    if (customAudio) {
      customAudio.volume = Math.max(0, Math.min(1, musicVolume * (isDucking && autoDuck ? 0.3 : 1)));
    }
  }

  function playNote(freq, durSec, gainLevel, type, isPluck) {
    if (!ctx || !masterGain || !musicEnabled) return;
    const now = ctx.currentTime + 0.04;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainLevel, now + (isPluck ? 0.02 : 0.09));
    g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + durSec + 0.05);
  }

  function startMusic(regionId, profileOverride) {
    stopMusic();
    currentProfileKey = profileOverride || REGION_PROFILE_MAP[regionId] || 'hindustani_sitar_flute';
    if (customAudio) {
      musicEnabled = true;
      updateGainSmooth();
      customAudio.play().catch(() => {});
      return true;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const prof = MUSIC_PROFILES[currentProfileKey] || MUSIC_PROFILES.hindustani_sitar_flute;
      // Soft tanpura-like drone
      droneOsc = ctx.createOscillator();
      droneOsc2 = ctx.createOscillator();
      const droneGain = ctx.createGain();
      droneOsc.type = 'sine';
      droneOsc2.type = 'sine';
      droneOsc.frequency.value = prof.droneHz;
      droneOsc2.frequency.value = prof.droneHz * 1.5; // Fifth
      droneGain.gain.value = 0.22;
      droneOsc.connect(droneGain);
      droneOsc2.connect(droneGain);
      droneGain.connect(masterGain);
      droneOsc.start();
      droneOsc2.start();

      musicEnabled = true;
      stepIndex = 0;
      updateGainSmooth();

      const pattern = [0, 2, 1, 4, 3, 2, 5, 3, 1, 0, 2, 4];
      stepTimer = setInterval(() => {
        if (!musicEnabled || !ctx) return;
        const idx = pattern[stepIndex % pattern.length];
        const freq = prof.scale[idx % prof.scale.length];
        if (stepIndex % 3 !== 2) {
          playNote(freq, (prof.tempoMs / 1000) * 1.4, prof.pluck ? 0.34 : 0.26, prof.wave, prof.pluck);
        }
        if (prof.pulse && stepIndex % 2 === 0) {
          playNote(prof.droneHz * 0.75, 0.14, 0.18, 'sine', true);
        }
        stepIndex++;
      }, prof.tempoMs);

      return true;
    } catch {
      stopMusic();
      return false;
    }
  }

  function stopMusic() {
    musicEnabled = false;
    clearInterval(stepTimer);
    stepTimer = null;
    if (customAudio) {
      try { customAudio.pause(); } catch {}
    }
    if (ctx) {
      const oldCtx = ctx;
      ctx = null;
      masterGain = null;
      droneOsc = null;
      droneOsc2 = null;
      try { oldCtx.close().catch(() => {}); } catch {}
    }
  }

  function setCustomMusicUrl(url) {
    if (customAudio) {
      try { customAudio.pause(); } catch {}
      customAudio = null;
    }
    if (url) {
      customAudio = new Audio(url);
      customAudio.loop = true;
      updateGainSmooth();
    }
  }

  // Narration Engine (MP3 local-first + SpeechSynthesis fallback with sentence-level sync)
  const LOCALE_MAP = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    pa: 'pa-IN',
    gu: 'gu-IN',
    ml: 'ml-IN',
    ta: 'ta-IN',
    kn: 'kn-IN',
    te: 'te-IN',
    or: 'or-IN',
    bn: 'bn-IN',
    as: 'as-IN',
    ne: 'ne-NP',
    kok: 'kok-IN',
    mai: 'mai-IN',
    ur: 'ur-IN',
    mni: 'mni-IN'
  };

  let speechState = {
    active: false,
    paused: false,
    rate: 0.92,
    volume: 1.0,
    gender: 'female',
    mp3Audio: null,
    utterance: null,
    timer: null,
    runId: 0
  };

  function getBestVoice(langCode, gender) {
    if (!('speechSynthesis' in window)) return { voice: null, exact: false, fallbackReason: 'Speech synthesis unsupported in this browser.' };
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return { voice: null, exact: false, fallbackReason: 'Device voices still loading or unavailable.' };

    const target = (LOCALE_MAP[langCode] || langCode || 'en-IN').toLowerCase();
    const prefix = target.split('-')[0];

    let pool = voices.filter(v => v.lang.toLowerCase() === target);
    let exact = pool.length > 0;
    if (!pool.length) {
      pool = voices.filter(v => v.lang.toLowerCase().startsWith(prefix));
    }
    if (!pool.length && prefix !== 'en') {
      // Fall back honestly without pretending it's a regional voice
      return {
        voice: null,
        exact: false,
        fallbackReason: `No native ${target} device voice installed; browser default or text mode active.`
      };
    }
    if (!pool.length) {
      pool = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    }

    const femaleRx = /female|woman|veena|heera|priya|neerja|raveena|aditi|aarohi|lekha|kalpana|swara|dhwani|shruti|pallavi|kanya|samantha|aria|jenny|zira/i;
    const maleRx = /\bmale\b|\bman\b|ravi|prabhat|arjun|madhur|hemant|niranjan|valluvar|mohan|prakash|rishabh|david|mark|guy/i;
    const picked = gender === 'female'
      ? pool.find(v => femaleRx.test(v.name))
      : pool.find(v => maleRx.test(v.name) && !femaleRx.test(v.name));

    const chosen = picked || pool[0] || null;
    const genderMatched = !!picked;
    return {
      voice: chosen,
      exact: exact && genderMatched,
      fallbackReason: !chosen
        ? 'No matching voice available.'
        : (!exact ? `Using closest ${chosen.lang} voice (${chosen.name}).` : (!genderMatched ? `Using ${chosen.name} (${chosen.lang}).` : `Matched ${chosen.name} (${chosen.lang}).`))
    };
  }

  function stopNarration() {
    speechState.runId++;
    speechState.active = false;
    speechState.paused = false;
    clearTimeout(speechState.timer);
    speechState.timer = null;
    if (speechState.mp3Audio) {
      try { speechState.mp3Audio.pause(); } catch {}
      speechState.mp3Audio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    isDucking = false;
    updateGainSmooth();
  }

  function estimateSentenceMs(text, rate) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    const baseMs = Math.max(2200, (words / 2.35) * 1000);
    return Math.round(baseMs / Math.max(0.65, rate || 0.92));
  }

  function speakSentence(text, langCode, opts = {}) {
    stopNarration();
    const myRun = speechState.runId;
    const rate = opts.rate ?? speechState.rate;
    const volume = opts.volume ?? speechState.volume;
    const gender = opts.gender ?? speechState.gender;
    const onDone = typeof opts.onDone === 'function' ? opts.onDone : () => {};
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : () => {};

    speechState.active = true;
    speechState.paused = false;
    isDucking = true;
    updateGainSmooth();

    const finish = () => {
      if (myRun !== speechState.runId) return;
      speechState.active = false;
      isDucking = false;
      updateGainSmooth();
      onDone();
    };

    // Optional prerecorded MP3 override check if provided
    if (opts.mp3Url) {
      try {
        const audio = new Audio(opts.mp3Url);
        audio.volume = volume;
        audio.playbackRate = rate;
        speechState.mp3Audio = audio;
        let fellBack = false;
        audio.onended = finish;
        audio.onerror = () => {
          if (fellBack || myRun !== speechState.runId) return;
          fellBack = true;
          speechState.mp3Audio = null;
          speakViaSynthesis();
        };
        audio.play().then(() => {
          onStatus(`Playing local recording (${opts.mp3Url})`);
        }).catch(() => {
          if (!fellBack && myRun === speechState.runId) {
            fellBack = true;
            speechState.mp3Audio = null;
            speakViaSynthesis();
          }
        });
        return;
      } catch {}
    }

    speakViaSynthesis();

    function speakViaSynthesis() {
      if (myRun !== speechState.runId) return;
      if (!('speechSynthesis' in window)) {
        onStatus('Browser speech synthesis unavailable — using visual reading timer.');
        speechState.timer = setTimeout(finish, estimateSentenceMs(text, rate));
        return;
      }
      const { voice, fallbackReason } = getBestVoice(langCode, gender);
      onStatus(fallbackReason);

      const u = new SpeechSynthesisUtterance(text);
      u.lang = LOCALE_MAP[langCode] || langCode || 'en-IN';
      u.rate = rate;
      u.volume = volume;
      if (voice) u.voice = voice;
      speechState.utterance = u;

      let settled = false;
      const safeFinish = () => {
        if (settled || myRun !== speechState.runId) return;
        settled = true;
        clearTimeout(speechState.timer);
        finish();
      };

      u.onend = safeFinish;
      u.onerror = () => {
        onStatus('Device voice could not speak this script — advancing via reading pace.');
        if (!settled && myRun === speechState.runId) {
          speechState.timer = setTimeout(safeFinish, estimateSentenceMs(text, rate));
        }
      };

      // Guard against browsers where SpeechSynthesis hangs without firing onend
      const maxWait = estimateSentenceMs(text, rate) + 6000;
      speechState.timer = setTimeout(safeFinish, maxWait);
      try {
        window.speechSynthesis.speak(u);
      } catch {
        speechState.timer = setTimeout(safeFinish, estimateSentenceMs(text, rate));
      }
    }
  }

  function pauseNarration() {
    if (!speechState.active) return;
    speechState.paused = true;
    if (speechState.mp3Audio) speechState.mp3Audio.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.pause();
    isDucking = false;
    updateGainSmooth();
  }

  function resumeNarration() {
    if (!speechState.active) return;
    speechState.paused = false;
    if (speechState.mp3Audio) speechState.mp3Audio.play().catch(() => {});
    if ('speechSynthesis' in window) window.speechSynthesis.resume();
    isDucking = true;
    updateGainSmooth();
  }

  if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {});
  }

  window.INDIA_AUDIO = {
    MUSIC_PROFILES,
    REGION_PROFILE_MAP,
    getRegionProfileKey: (id) => REGION_PROFILE_MAP[id] || 'hindustani_sitar_flute',
    startMusic,
    stopMusic,
    isMusicPlaying: () => musicEnabled,
    setMusicVolume: (v) => { musicVolume = Number(v); updateGainSmooth(); },
    setAutoDuck: (flag) => { autoDuck = !!flag; updateGainSmooth(); },
    setCustomMusicUrl,
    getBestVoice,
    speakSentence,
    stopNarration,
    pauseNarration,
    resumeNarration,
    setNarrationRate: (r) => { speechState.rate = Number(r); },
    setNarrationVolume: (v) => { speechState.volume = Number(v); },
    setNarrationGender: (g) => { speechState.gender = g; },
    isNarrating: () => speechState.active && !speechState.paused
  };
})();

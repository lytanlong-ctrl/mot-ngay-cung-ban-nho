// Audio Engine: Web Audio SFX + Vietnamese Narration + English TTS + Slow Chunks + Word-by-Word Pronunciation Grading
window.GameAudio = (function () {
  let audioCtx = null;
  let sfxEnabled = true;
  let speechRate = 0.9;
  let englishVoice = null;
  let vietnameseVoice = null;
  let activeRecognition = null;
  let chunkTimer = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return;

    englishVoice =
      voices.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Jenny|Aria|Zira/i.test(v.name)) ||
      voices.find((v) => /en-US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null;

    vietnameseVoice =
      voices.find((v) => /vi-VN/i.test(v.lang) && /HoaiMy|Google|An|NamMinh/i.test(v.name)) ||
      voices.find((v) => /^vi/i.test(v.lang)) ||
      null;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function setSfxEnabled(val) {
    sfxEnabled = Boolean(val);
  }

  function setSpeechRate(rate) {
    speechRate = Number(rate) || 0.9;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.16, delay = 0) {
    if (!sfxEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(540, 0.08, 'triangle', 0.12);
  }

  function playSuccess() {
    playTone(523.25, 0.14, 'triangle', 0.18, 0.0);
    playTone(659.25, 0.14, 'triangle', 0.18, 0.1);
    playTone(783.99, 0.16, 'triangle', 0.18, 0.2);
    playTone(1046.5, 0.32, 'sine', 0.2, 0.3);
  }

  function playWrong() {
    playTone(320, 0.15, 'sine', 0.14, 0.0);
    playTone(250, 0.22, 'sine', 0.14, 0.12);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const times = [0, 0.12, 0.24, 0.36, 0.52, 0.66];
    notes.forEach((n, idx) => {
      playTone(n, 0.24, 'triangle', 0.18, times[idx]);
    });
  }

  function cancelSpeech() {
    if (chunkTimer) {
      clearTimeout(chunkTimer);
      chunkTimer = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakEn(text, onEnd, customRate) {
    if (!('speechSynthesis' in window)) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    try {
      cancelSpeech();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = customRate || speechRate;
      utter.pitch = 1.08;
      if (englishVoice) utter.voice = englishVoice;
      if (typeof onEnd === 'function') {
        utter.onend = onEnd;
        utter.onerror = onEnd;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (typeof onEnd === 'function') onEnd();
    }
  }

  function speakVi(text, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }
    try {
      cancelSpeech();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = 0.98;
      utter.pitch = 1.05;
      if (vietnameseVoice) utter.voice = vietnameseVoice;
      if (typeof onEnd === 'function') {
        utter.onend = onEnd;
        utter.onerror = onEnd;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (typeof onEnd === 'function') onEnd();
    }
  }

  // Slow word-by-word reading so 7-year-olds can repeat each word clearly
  function speakSlowChunks(chunks, onChunkIndex, onDone) {
    cancelSpeech();
    if (!Array.isArray(chunks) || !chunks.length) {
      if (onDone) onDone();
      return;
    }

    let idx = 0;
    function nextChunk() {
      if (idx >= chunks.length) {
        if (onChunkIndex) onChunkIndex(-1);
        if (onDone) onDone();
        return;
      }
      const current = idx;
      if (onChunkIndex) onChunkIndex(current);
      const word = chunks[current];

      if (!('speechSynthesis' in window)) {
        idx++;
        chunkTimer = setTimeout(nextChunk, 650);
        return;
      }

      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = Math.max(0.68, speechRate - 0.18);
      utter.pitch = 1.08;
      if (englishVoice) utter.voice = englishVoice;
      utter.onend = () => {
        idx++;
        chunkTimer = setTimeout(nextChunk, 320);
      };
      utter.onerror = () => {
        idx++;
        chunkTimer = setTimeout(nextChunk, 320);
      };
      window.speechSynthesis.speak(utter);
    }

    nextChunk();
  }

  function isSpeechRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanWord(w) {
    return (w || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  // Word-by-word pronunciation evaluation for kid-friendly feedback
  function evaluatePronunciation(alternatives, targetChunks, keywords) {
    const targetWords = targetChunks.map((c) => cleanWord(c)).filter(Boolean);
    let bestResult = {
      passed: false,
      score: 0,
      wordMatches: targetChunks.map(() => false),
      bestTranscript: (alternatives && alternatives[0]) || ''
    };

    (alternatives || []).forEach((alt) => {
      const normAlt = normalizeText(alt);
      const spokenSet = new Set(normAlt.split(' ').map(cleanWord).filter(Boolean));

      const wordMatches = targetChunks.map((chunk) => {
        const cw = cleanWord(chunk);
        if (!cw) return true;
        if (spokenSet.has(cw)) return true;
        // Forgive contractions like let's -> lets / let
        if (cw === 'lets' && (spokenSet.has('let') || spokenSet.has('us'))) return true;
        // Forgive close prefix match for 7-year-old pronunciation (length >= 4)
        for (const sw of spokenSet) {
          if (cw.length >= 4 && sw.length >= 4 && (sw.startsWith(cw.slice(0, 3)) || cw.startsWith(sw.slice(0, 3)))) {
            return true;
          }
        }
        return false;
      });

      const matchedCount = wordMatches.filter(Boolean).length;
      const score = targetWords.length ? Math.round((matchedCount / targetChunks.length) * 100) : 0;

      // Pass if >= 60% of words matched OR key phrase matched cleanly
      let keywordHit = false;
      if (Array.isArray(keywords)) {
        keywordHit = keywords.some((kw) => normAlt.includes(normalizeText(kw)));
      }
      const passed = score >= 60 || (keywordHit && score >= 50);

      if (score > bestResult.score || (passed && !bestResult.passed)) {
        bestResult = {
          passed,
          score,
          wordMatches,
          bestTranscript: alt
        };
      }
    });

    return bestResult;
  }

  function startListening({ onStart, onResult, onError, onEnd }) {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      if (onError) onError('not-supported');
      return;
    }
    cancelSpeech();
    stopListening();

    const recognition = new Rec();
    activeRecognition = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 4;

    recognition.onstart = () => {
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      const alternatives = [];
      for (let i = 0; i < event.results[0].length; i++) {
        alternatives.push(event.results[0][i].transcript);
      }
      if (onResult) onResult(alternatives);
    };

    recognition.onerror = (event) => {
      if (onError) onError(event.error || 'unknown');
    };

    recognition.onend = () => {
      activeRecognition = null;
      if (onEnd) onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      if (onError) onError('start-failed');
    }
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (e) {}
      activeRecognition = null;
    }
  }

  return {
    setSfxEnabled,
    setSpeechRate,
    playClick,
    playSuccess,
    playWrong,
    playFanfare,
    cancelSpeech,
    speakEn,
    speakVi,
    speakSlowChunks,
    isSpeechRecognitionSupported,
    evaluatePronunciation,
    startListening,
    stopListening
  };
})();

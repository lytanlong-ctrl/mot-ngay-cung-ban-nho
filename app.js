// Main Game Controller: Vietnamese Narration + 3-Step Mastery (Choose -> Read -> Write)
(function () {
  const state = {
    petId: 'bear',
    sceneIndex: 0,
    stars: 0,
    // Map sceneId -> { chosen, readPassed, writePassed }
    progress: {},
    activeStep: 'choose', // 'choose' | 'read' | 'write'
    typingHint: true,
    autoVi: true,
    strictGate: true,
    showVi: true,
    isListening: false
  };

  const el = {
    screenStart: document.getElementById('screenStart'),
    screenGame: document.getElementById('screenGame'),
    screenFinish: document.getElementById('screenFinish'),
    starCount: document.getElementById('starCount'),
    btnHome: document.getElementById('btnHome'),
    btnSettings: document.getElementById('btnSettings'),
    btnStartGame: document.getElementById('btnStartGame'),
    petGrid: document.getElementById('petGrid'),

    timelineTrack: document.getElementById('timelineTrack'),
    sceneStage: document.getElementById('sceneStage'),
    sceneTimeBadge: document.getElementById('sceneTimeBadge'),
    btnReplayAnim: document.getElementById('btnReplayAnim'),
    sceneDecor: document.getElementById('sceneDecor'),
    sceneForeground: document.getElementById('sceneForeground'),
    petBubble: document.getElementById('petBubble'),
    bubbleEn: document.getElementById('bubbleEn'),
    bubbleVi: document.getElementById('bubbleVi'),
    petCharacter: document.getElementById('petCharacter'),
    confettiLayer: document.getElementById('confettiLayer'),

    btnNarrateVi: document.getElementById('btnNarrateVi'),
    missionPrompt: document.getElementById('missionPrompt'),
    missionTip: document.getElementById('missionTip'),

    stepTabChoose: document.getElementById('stepTabChoose'),
    stepTabRead: document.getElementById('stepTabRead'),
    stepTabWrite: document.getElementById('stepTabWrite'),

    panelChoose: document.getElementById('panelChoose'),
    panelRead: document.getElementById('panelRead'),
    panelWrite: document.getElementById('panelWrite'),
    choicesList: document.getElementById('choicesList'),

    wordChips: document.getElementById('wordChips'),
    phoneticGuide: document.getElementById('phoneticGuide'),
    readMeaningVi: document.getElementById('readMeaningVi'),
    btnListenFull: document.getElementById('btnListenFull'),
    btnListenSlow: document.getElementById('btnListenSlow'),
    btnMic: document.getElementById('btnMic'),
    micBtnText: document.getElementById('micBtnText'),
    micStatus: document.getElementById('micStatus'),
    btnSkipMicFallback: document.getElementById('btnSkipMicFallback'),

    writeTargetDisplay: document.getElementById('writeTargetDisplay'),
    writeTargetMeaning: document.getElementById('writeTargetMeaning'),
    btnListenWrite: document.getElementById('btnListenWrite'),
    optTypingHint: document.getElementById('optTypingHint'),
    typingProgress: document.getElementById('typingProgress'),
    letterSlots: document.getElementById('letterSlots'),
    writeInput: document.getElementById('writeInput'),
    btnClearType: document.getElementById('btnClearType'),
    visualKeyboard: document.getElementById('visualKeyboard'),

    feedbackBox: document.getElementById('feedbackBox'),
    feedbackText: document.getElementById('feedbackText'),
    btnGoStep2: document.getElementById('btnGoStep2'),
    btnGoStep3: document.getElementById('btnGoStep3'),
    btnNextScene: document.getElementById('btnNextScene'),

    finishSummary: document.getElementById('finishSummary'),
    reviewList: document.getElementById('reviewList'),
    btnPlayAgain: document.getElementById('btnPlayAgain'),
    btnChooseOtherPet: document.getElementById('btnChooseOtherPet'),

    settingsModal: document.getElementById('settingsModal'),
    btnCloseSettings: document.getElementById('btnCloseSettings'),
    optAutoVi: document.getElementById('optAutoVi'),
    optStrictGate: document.getElementById('optStrictGate'),
    optShowVi: document.getElementById('optShowVi'),
    optSfx: document.getElementById('optSfx'),
    optSpeechRate: document.getElementById('optSpeechRate')
  };

  function getCurrentScene() {
    return window.DAILY_SCENES[state.sceneIndex];
  }

  function getSceneProgress(sceneId) {
    if (!state.progress[sceneId]) {
      state.progress[sceneId] = { chosen: false, readPassed: false, writePassed: false };
    }
    return state.progress[sceneId];
  }

  function isSceneFullyDone(sceneId) {
    const p = getSceneProgress(sceneId);
    if (!state.strictGate) return p.chosen;
    return p.chosen && p.readPassed && p.writePassed;
  }

  function getPetName() {
    return window.PetRenderer.getPetInfo(state.petId).name;
  }

  function updateStars(delta = 0) {
    state.stars += delta;
    el.starCount.textContent = state.stars;
  }

  function initStartPreviews() {
    ['bear', 'cat', 'dino'].forEach((petId) => {
      const box = document.getElementById(`preview-${petId}`);
      if (box) {
        box.innerHTML = window.PetRenderer.renderSVG(petId, 'idle');
      }
    });
  }

  function showScreen(name) {
    el.screenStart.classList.toggle('hidden', name !== 'start');
    el.screenGame.classList.toggle('hidden', name !== 'game');
    el.screenFinish.classList.toggle('hidden', name !== 'finish');
    el.btnHome.classList.toggle('hidden', name === 'start');
  }

  function getCurrentNarrationText() {
    const scene = getCurrentScene();
    const petName = getPetName();
    if (state.activeStep === 'choose') {
      return scene.narratorVi.replace(/\{pet\}/g, petName);
    }
    if (state.activeStep === 'read') {
      return `Bây giờ bé hãy nghe mẫu, sau đó bấm nút micro màu đỏ và đọc to câu tiếng Anh để luyện phát âm nhé!`;
    }
    return `Giỏi lắm! Bây giờ bé hãy luyện gõ từ "${scene.writeTarget}" trên bàn phím máy tính nhé! Phím tiếp theo sẽ phát sáng màu vàng để gợi ý cho bé.`;
  }

  function narrateIfAuto() {
    if (state.autoVi) {
      window.GameAudio.speakVi(getCurrentNarrationText());
    }
  }

  function renderTimeline() {
    el.timelineTrack.innerHTML = '';
    window.DAILY_SCENES.forEach((scene, idx) => {
      const done = isSceneFullyDone(scene.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'timeline-step';
      if (idx === state.sceneIndex) btn.classList.add('active');
      if (done) btn.classList.add('done');

      btn.innerHTML = `
        <span class="step-ico">${done ? '✅' : scene.icon}</span>
        <span class="step-lbl">${scene.shortLabel}</span>
      `;
      btn.addEventListener('click', () => {
        window.GameAudio.playClick();
        window.GameAudio.stopListening();
        window.GameAudio.cancelSpeech();
        state.sceneIndex = idx;
        state.activeStep = 'choose';
        renderScene(true);
      });
      el.timelineTrack.appendChild(btn);
    });
  }

  function renderDecor(items) {
    el.sceneDecor.innerHTML = '';
    (items || []).forEach((item) => {
      const div = document.createElement('div');
      div.className = item.cls;
      div.textContent = item.text;
      el.sceneDecor.appendChild(div);
    });
  }

  function renderForeground(scene, chosen) {
    el.sceneForeground.innerHTML = '';
    if (scene.hasBlanket) {
      const blanket = document.createElement('div');
      blanket.className = chosen ? 'blanket-overlay off' : 'blanket-overlay';
      el.sceneForeground.appendChild(blanket);
    } else if (scene.blanketAfter && chosen) {
      const blanket = document.createElement('div');
      blanket.className = 'blanket-overlay';
      el.sceneForeground.appendChild(blanket);
    }

    const particles = chosen ? scene.particlesAfter : scene.particlesBefore;
    (particles || []).forEach((p) => {
      const span = document.createElement('span');
      span.className = 'float-particle';
      span.textContent = p.text;
      span.style.left = p.left;
      span.style.top = p.top;
      span.style.fontSize = p.size;
      span.style.color = p.color;
      span.style.animationDelay = p.delay || '0s';
      el.sceneForeground.appendChild(span);
    });
  }

  function setPetVisual(pose, animClass) {
    el.petCharacter.className = `pet-character ${animClass || ''}`;
    el.petCharacter.innerHTML = window.PetRenderer.renderSVG(state.petId, pose);
  }

  function showBubble(en, vi) {
    el.bubbleEn.textContent = en;
    el.bubbleVi.textContent = state.showVi ? vi : '';
    el.bubbleVi.classList.toggle('hidden', !state.showVi);
    el.petBubble.classList.remove('hidden');
  }

  function hideBubble() {
    el.petBubble.classList.add('hidden');
  }

  function launchConfetti() {
    el.confettiLayer.innerHTML = '';
    const colors = ['#ff7b54', '#ffd166', '#2ec4b6', '#4ea8de', '#ff595e', '#9b5de5'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 96 + 2}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      el.confettiLayer.appendChild(piece);
    }
    setTimeout(() => {
      el.confettiLayer.innerHTML = '';
    }, 1800);
  }

  // Update 3-step pill states
  function updateStepPills() {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);
    const readUnlocked = prog.chosen || !state.strictGate;
    const writeUnlocked = (prog.chosen && prog.readPassed) || !state.strictGate;

    el.stepTabChoose.className = 'step-pill';
    if (state.activeStep === 'choose') el.stepTabChoose.classList.add('active');
    if (prog.chosen) el.stepTabChoose.classList.add('passed');

    el.stepTabRead.className = 'step-pill';
    if (state.activeStep === 'read') el.stepTabRead.classList.add('active');
    if (prog.readPassed) el.stepTabRead.classList.add('passed');
    if (!readUnlocked) el.stepTabRead.classList.add('locked');

    el.stepTabWrite.className = 'step-pill';
    if (state.activeStep === 'write') el.stepTabWrite.classList.add('active');
    if (prog.writePassed) el.stepTabWrite.classList.add('passed');
    if (!writeUnlocked) el.stepTabWrite.classList.add('locked');

    el.panelChoose.classList.toggle('hidden', state.activeStep !== 'choose');
    el.panelRead.classList.toggle('hidden', state.activeStep !== 'read');
    el.panelWrite.classList.toggle('hidden', state.activeStep !== 'write');
  }

  function setStep(step, shouldNarrate = false) {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);

    if (step === 'read' && state.strictGate && !prog.chosen) {
      window.GameAudio.playWrong();
      return;
    }
    if (step === 'write' && state.strictGate && !(prog.chosen && prog.readPassed)) {
      window.GameAudio.playWrong();
      return;
    }

    state.activeStep = step;
    window.GameAudio.stopListening();
    setListeningUI(false);
    updateStepPills();
    updateMissionHeader();

    if (step === 'read') {
      renderReadingCoach(scene);
    } else if (step === 'write') {
      renderWritingPanel(scene);
    }

    refreshFeedbackBar();
    if (shouldNarrate) {
      narrateIfAuto();
    }
  }

  function updateMissionHeader() {
    const scene = getCurrentScene();
    const petName = getPetName();

    if (state.activeStep === 'choose') {
      el.missionPrompt.textContent = scene.promptTemplate.replace(/\{pet\}/g, petName);
      el.missionTip.textContent = scene.tip;
    } else if (state.activeStep === 'read') {
      el.missionPrompt.textContent = `Bước 2: Bé hãy đọc to câu tiếng Anh cùng ${petName} nhé!`;
      el.missionTip.textContent = 'Bấm từng từ để nghe lẻ, hoặc bấm "🐢 Đọc chậm từng từ" rồi đọc theo micro!';
    } else {
      el.missionPrompt.textContent = `Bước 3: Bé hãy gõ phím từ "${scene.writeTarget}" nhé!`;
      el.missionTip.textContent = 'Nhìn phím màu vàng phát sáng trên bàn phím minh họa và gõ trên bàn phím máy tính của bé!';
    }
  }

  // STEP 1: Render choices
  function renderChoices(scene) {
    const prog = getSceneProgress(scene.id);
    el.choicesList.innerHTML = '';

    scene.choices.forEach((choice) => {
      const row = document.createElement('div');
      row.className = 'choice-row';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      if (prog.chosen && choice.correct) btn.classList.add('correct');

      btn.innerHTML = `
        <span class="choice-emoji">${choice.emoji}</span>
        <span class="choice-text-wrap">
          <span class="choice-en">${choice.en}</span>
          ${state.showVi ? `<span class="choice-vi">${choice.vi}</span>` : ''}
        </span>
      `;

      const listenBtn = document.createElement('button');
      listenBtn.type = 'button';
      listenBtn.className = 'choice-listen-btn';
      listenBtn.title = 'Nghe câu này';
      listenBtn.textContent = '🔊';
      listenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.GameAudio.speakEn(choice.en);
      });

      btn.addEventListener('click', () => handleChoiceClick(choice, btn));

      row.appendChild(btn);
      row.appendChild(listenBtn);
      el.choicesList.appendChild(row);
    });
  }

  function handleChoiceClick(choice, btnEl) {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);

    if (prog.chosen) {
      window.GameAudio.speakEn(choice.en);
      return;
    }

    if (choice.correct) {
      btnEl.classList.add('correct');
      prog.chosen = true;
      updateStars(1);

      window.GameAudio.playSuccess();
      launchConfetti();
      el.sceneStage.classList.add('scene-completed');
      el.btnReplayAnim.classList.remove('hidden');
      renderDecor(scene.decorAfter);
      renderForeground(scene, true);
      setPetVisual(scene.afterPose, scene.afterAnim);
      showBubble(scene.petReplyEn, scene.petReplyVi);
      updateStepPills();
      renderTimeline();
      refreshFeedbackBar();

      // Speak English phrase -> Pet English reply -> Vietnamese praise
      window.GameAudio.speakEn(scene.targetEn, () => {
        setTimeout(() => {
          window.GameAudio.speakEn(scene.petReplyEn, () => {
            if (state.autoVi && state.strictGate) {
              setTimeout(() => {
                window.GameAudio.speakVi(
                  `Hoan hô! ${getPetName()} làm theo rồi! Bây giờ bé bấm sang Bước 2 để luyện đọc nhé!`
                );
              }, 350);
            }
          });
        }, 260);
      });
    } else {
      btnEl.classList.add('wrong');
      window.GameAudio.playWrong();
      setPetVisual('confused', 'anim-confused');
      const hint = scene.wrongHint.replace(/\{pet\}/g, getPetName());
      showBubble('Oops! Try again!', 'Ơ kìa! Bé thử lại nhé!');

      el.feedbackBox.className = 'feedback-box is-retry';
      el.feedbackText.textContent = `💡 ${hint}`;
      el.btnGoStep2.classList.add('hidden');
      el.btnGoStep3.classList.add('hidden');
      el.btnNextScene.classList.add('hidden');
      el.feedbackBox.classList.remove('hidden');

      if (state.autoVi) {
        window.GameAudio.speakVi(hint);
      }

      setTimeout(() => {
        btnEl.classList.remove('wrong');
        if (!prog.chosen) {
          setPetVisual(scene.beforePose, scene.beforeAnim);
        }
      }, 1100);
    }
  }

  // STEP 2: Reading Coach & Pronunciation Gate
  function renderReadingCoach(scene, wordMatches = null) {
    el.wordChips.innerHTML = '';
    scene.chunks.forEach((word, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'word-chip';
      chip.dataset.idx = idx;
      chip.textContent = word;
      if (wordMatches) {
        chip.classList.add(wordMatches[idx] ? 'word-ok' : 'word-retry');
      }
      chip.addEventListener('click', () => {
        chip.classList.add('speaking');
        window.GameAudio.speakEn(word, () => chip.classList.remove('speaking'), 0.78);
      });
      el.wordChips.appendChild(chip);
    });

    el.phoneticGuide.textContent = `🗣️ Cách đọc dễ nhớ: /${scene.phoneticVi}/`;
    el.phoneticGuide.classList.toggle('hidden', !state.showVi);
    el.readMeaningVi.textContent = `Nghĩa: ${scene.targetVi}`;
    el.readMeaningVi.classList.toggle('hidden', !state.showVi);

    const supported = window.GameAudio.isSpeechRecognitionSupported();
    if (!supported) {
      el.micStatus.textContent =
        'Trình duyệt này chưa có micro nhận diện giọng nói. Phụ huynh mở bằng Chrome/Edge hoặc bấm nút xác nhận bên dưới nhé!';
      el.btnSkipMicFallback.classList.remove('hidden');
    } else {
      const prog = getSceneProgress(scene.id);
      el.micStatus.textContent = prog.readPassed
        ? '✅ Bé đã phát âm rất chuẩn câu này! Bé có thể đọc lại hoặc sang Bước 3.'
        : 'Bé nghe mẫu rồi bấm nút đỏ để đọc to bằng tiếng Anh nhé! (Phát âm đúng mới qua Bước 3)';
      el.btnSkipMicFallback.classList.add('hidden');
    }
  }

  function highlightChunk(activeIdx) {
    el.wordChips.querySelectorAll('.word-chip').forEach((chip) => {
      chip.classList.toggle('speaking', Number(chip.dataset.idx) === activeIdx);
    });
  }

  function setListeningUI(listening) {
    state.isListening = listening;
    el.btnMic.classList.toggle('listening', listening);
    el.micBtnText.textContent = listening ? 'Đang nghe bé đọc...' : 'Bấm để bé đọc to';
  }

  function markReadPassed(heardText) {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);
    const firstPass = !prog.readPassed;
    prog.readPassed = true;
    if (firstPass) updateStars(1);

    window.GameAudio.playSuccess();
    launchConfetti();
    updateStepPills();
    renderTimeline();
    refreshFeedbackBar();

    if (heardText) {
      el.micStatus.textContent = `🌟 Tuyệt vời! Bé đọc rất rõ: "${heardText}" (+1 ⭐)`;
    } else {
      el.micStatus.textContent = '🌟 Tuyệt vời! Bé đã hoàn thành phần luyện đọc!';
    }

    if (state.autoVi) {
      window.GameAudio.speakVi('Giỏi lắm! Bé phát âm rất chuẩn! Bây giờ mình sang Bước 3 luyện viết nhé!');
    }
  }

  function handleMicClick() {
    const scene = getCurrentScene();
    if (!window.GameAudio.isSpeechRecognitionSupported()) {
      el.btnSkipMicFallback.classList.remove('hidden');
      return;
    }

    if (state.isListening) {
      window.GameAudio.stopListening();
      setListeningUI(false);
      return;
    }

    window.GameAudio.startListening({
      onStart: () => {
        setListeningUI(true);
        el.micStatus.textContent = '🎧 Đang nghe... Bé hãy đọc to và rõ ràng nhé!';
      },
      onResult: (alternatives) => {
        const result = window.GameAudio.evaluatePronunciation(
          alternatives,
          scene.chunks,
          scene.micKeywords
        );
        renderReadingCoach(scene, result.wordMatches);

        if (result.passed) {
          markReadPassed(result.bestTranscript);
        } else {
          window.GameAudio.playWrong();
          el.micStatus.textContent = `Máy nghe thấy "${result.bestTranscript}" (${result.score}%). Những từ màu cam bé bấm nghe lại rồi đọc rõ hơn chút nhé!`;
          el.btnSkipMicFallback.classList.remove('hidden');
          if (state.autoVi) {
            window.GameAudio.speakVi('Gần đúng rồi! Bé bấm nghe mẫu rồi đọc lại thật rõ từng từ nhé!');
          }
        }
      },
      onError: (err) => {
        setListeningUI(false);
        el.btnSkipMicFallback.classList.remove('hidden');
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          el.micStatus.textContent = '⚠️ Trình duyệt chưa được cấp quyền Micro. Bé bấm Cho phép (Allow) hoặc dùng nút phụ huynh xác nhận bên dưới!';
        } else if (err === 'no-speech') {
          el.micStatus.textContent = 'Chưa nghe thấy giọng bé, bé bấm nút đỏ rồi nói to hơn chút nhé!';
        } else {
          el.micStatus.textContent = 'Micro tạm chưa nghe rõ. Bé thử bấm lại hoặc nhờ phụ huynh xác nhận bên dưới nhé!';
        }
      },
      onEnd: () => {
        setListeningUI(false);
      }
    });
  }

  // STEP 3: Interactive Keyboard Typing Trainer
  const KB_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
    ['SPACE']
  ];

  function getCleanWriteTarget(scene) {
    return (scene.writeTarget || '').replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
  }

  function normalizeWriteCompare(str) {
    return (str || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
  }

  function buildVisualKeyboard() {
    el.visualKeyboard.innerHTML = '';
    KB_ROWS.forEach((row) => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'kb-row';
      row.forEach((keyCode) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kb-key';
        btn.dataset.key = keyCode;
        if (keyCode === 'SPACE') {
          btn.classList.add('kb-space');
          btn.textContent = 'Phím Cách (Space)';
        } else if (keyCode === 'BACKSPACE') {
          btn.classList.add('kb-back');
          btn.textContent = '⌫ Xóa';
        } else {
          btn.textContent = keyCode;
        }
        btn.addEventListener('click', () => {
          handleVirtualOrPhysicalKey(keyCode);
          el.writeInput.focus();
        });
        rowDiv.appendChild(btn);
      });
      el.visualKeyboard.appendChild(rowDiv);
    });
  }

  function flashKeyboardKey(keyCode, isCorrect) {
    const keyBtn = el.visualKeyboard.querySelector(`.kb-key[data-key="${keyCode}"]`);
    if (!keyBtn) return;
    const cls = isCorrect ? 'key-hit' : 'key-miss';
    keyBtn.classList.add(cls);
    setTimeout(() => keyBtn.classList.remove(cls), 220);
  }

  function updateKeyboardNextHighlight(cleanTarget, typed) {
    el.visualKeyboard.querySelectorAll('.kb-key').forEach((btn) => {
      btn.classList.remove('key-next');
    });

    if (!state.typingHint) return;

    // Find first index where typed differs or ends
    let nextIdx = typed.length;
    for (let i = 0; i < typed.length; i++) {
      if ((typed[i] || '').toLowerCase() !== (cleanTarget[i] || '').toLowerCase()) {
        // Highlight Backspace if there is a typo
        const backBtn = el.visualKeyboard.querySelector('.kb-key[data-key="BACKSPACE"]');
        if (backBtn) backBtn.classList.add('key-next');
        return;
      }
    }

    if (nextIdx >= cleanTarget.length) return;
    const nextChar = cleanTarget[nextIdx];
    const targetKey = nextChar === ' ' ? 'SPACE' : nextChar.toUpperCase();
    const btn = el.visualKeyboard.querySelector(`.kb-key[data-key="${targetKey}"]`);
    if (btn) btn.classList.add('key-next');
  }

  function renderWritingPanel(scene) {
    const cleanTarget = getCleanWriteTarget(scene);
    el.writeTargetDisplay.textContent = state.typingHint ? scene.writeTarget : '• • • (Tự nhớ nhé!)';
    el.writeTargetMeaning.textContent = state.showVi ? `(${scene.writeVi})` : '';
    el.writeInput.value = '';
    renderLetterSlots(cleanTarget, '');
    updateKeyboardNextHighlight(cleanTarget, '');
    el.typingProgress.textContent = `Đã gõ đúng: 0 / ${cleanTarget.length} ký tự — Hãy nhìn phím màu vàng và gõ trên bàn phím máy tính!`;
    setTimeout(() => {
      if (state.activeStep === 'write') el.writeInput.focus();
    }, 60);
  }

  function renderLetterSlots(cleanTarget, typed) {
    el.letterSlots.innerHTML = '';
    const curIndex = typed.length;

    for (let i = 0; i < cleanTarget.length; i++) {
      const ch = cleanTarget[i];
      const slot = document.createElement('div');
      if (ch === ' ') {
        slot.className = 'letter-slot space-slot';
        const userCh = typed[i];
        if (userCh === ' ') {
          slot.classList.add('filled-ok');
          slot.textContent = '␣';
        } else if (userCh !== undefined) {
          slot.classList.add('filled-wrong');
          slot.textContent = userCh;
        } else {
          slot.textContent = '␣';
        }
        if (i === curIndex) slot.classList.add('slot-current');
        el.letterSlots.appendChild(slot);
        continue;
      }

      slot.className = 'letter-slot';
      const userCh = typed[i];
      if (userCh !== undefined) {
        slot.textContent = userCh;
        if (userCh.toLowerCase() === ch.toLowerCase()) {
          slot.classList.add('filled-ok');
        } else {
          slot.classList.add('filled-wrong');
        }
      } else if (state.typingHint) {
        slot.innerHTML = `<span class="slot-hint">${ch}</span>`;
      } else {
        slot.innerHTML = `<span class="slot-hint">_</span>`;
      }
      if (i === curIndex) slot.classList.add('slot-current');
      el.letterSlots.appendChild(slot);
    }
  }

  function handleVirtualOrPhysicalKey(keyCode) {
    if (state.activeStep !== 'write') return;
    if (keyCode === 'BACKSPACE') {
      el.writeInput.value = el.writeInput.value.slice(0, -1);
    } else if (keyCode === 'SPACE') {
      el.writeInput.value += ' ';
    } else {
      el.writeInput.value += keyCode.toLowerCase();
    }
    handleWriteInputChange(keyCode);
  }

  function markWritePassed() {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);
    const firstPass = !prog.writePassed;
    prog.writePassed = true;
    if (firstPass) updateStars(1);

    window.GameAudio.playSuccess();
    launchConfetti();
    updateStepPills();
    renderTimeline();
    refreshFeedbackBar();

    el.typingProgress.textContent = `🌟 Chính xác 100%! Bé gõ phím giỏi quá!`;
    if (state.autoVi) {
      window.GameAudio.speakVi(
        `Xuất sắc quá! Bé đã gõ đúng và hoàn thành cả 3 bước cho hoạt động ${scene.shortLabel}! Bấm để sang hoạt động tiếp theo nhé!`
      );
    }
  }

  function handleWriteInputChange(explicitKeyCode) {
    const scene = getCurrentScene();
    const cleanTarget = getCleanWriteTarget(scene);
    const typed = el.writeInput.value.replace(/[^a-zA-Z0-9\s]/g, '');
    if (el.writeInput.value !== typed) {
      el.writeInput.value = typed;
    }

    renderLetterSlots(cleanTarget, typed);
    updateKeyboardNextHighlight(cleanTarget, typed);

    // Count consecutive correct chars from start
    let okCount = 0;
    let hasTypo = false;
    for (let i = 0; i < typed.length; i++) {
      if ((typed[i] || '').toLowerCase() === (cleanTarget[i] || '').toLowerCase()) {
        okCount++;
      } else {
        hasTypo = true;
        break;
      }
    }

    if (explicitKeyCode && explicitKeyCode !== 'BACKSPACE') {
      flashKeyboardKey(explicitKeyCode, !hasTypo);
      if (hasTypo) {
        window.GameAudio.playWrong();
      } else {
        window.GameAudio.playClick();
      }
    }

    if (hasTypo) {
      el.typingProgress.textContent = `⚠️ Có chữ bị nhầm rồi! Bé bấm phím Backspace (⌫ Xóa) để sửa nhé!`;
    } else {
      el.typingProgress.textContent = `Đã gõ đúng: ${okCount} / ${cleanTarget.length} ký tự`;
    }

    if (normalizeWriteCompare(typed) === normalizeWriteCompare(cleanTarget)) {
      markWritePassed();
    }
  }

  // Feedback & Next-step CTA bar
  function refreshFeedbackBar() {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);
    const petName = getPetName();
    const isLast = state.sceneIndex === window.DAILY_SCENES.length - 1;

    el.btnGoStep2.classList.add('hidden');
    el.btnGoStep3.classList.add('hidden');
    el.btnNextScene.classList.add('hidden');

    if (!prog.chosen) {
      el.feedbackBox.classList.add('hidden');
      return;
    }

    el.feedbackBox.className = 'feedback-box is-success';
    el.feedbackBox.classList.remove('hidden');

    if (isSceneFullyDone(scene.id)) {
      el.feedbackText.textContent = `🏆 Tuyệt vời! Bé đã hoàn thành Chọn câu + Luyện đọc + Luyện viết cùng ${petName}!`;
      el.btnNextScene.textContent = isLast ? '🏆 Xem tổng kết ngày hôm nay!' : 'Hoạt động tiếp theo ➡️';
      el.btnNextScene.classList.remove('hidden');
    } else if (state.activeStep === 'choose' && prog.chosen) {
      el.feedbackText.textContent = `🎉 Hoan hô! ${petName} đã làm theo rồi! Bé sang Bước 2 để luyện đọc to câu tiếng Anh nhé!`;
      el.btnGoStep2.classList.remove('hidden');
    } else if (state.activeStep === 'read' && prog.readPassed) {
      el.feedbackText.textContent = `🎤 Phát âm siêu chuẩn! Giờ bé sang Bước 3 để luyện viết nhé!`;
      el.btnGoStep3.classList.remove('hidden');
    } else if (state.activeStep === 'read') {
      el.feedbackText.textContent = `🎤 Bé hãy bấm nút đỏ đọc to câu tiếng Anh nhé — đọc đúng sẽ mở khóa Bước 3: Luyện viết!`;
    } else if (state.activeStep === 'write') {
      el.feedbackText.textContent = `⌨️ Bé hãy gõ đúng từ tiếng Anh trên bàn phím máy tính để mở khóa hoạt động tiếp theo nhé!`;
    }
  }

  function renderScene(shouldNarrate = false) {
    const scene = getCurrentScene();
    const prog = getSceneProgress(scene.id);

    renderTimeline();
    el.sceneStage.className = `scene-stage ${scene.themeClass}${prog.chosen ? ' scene-completed' : ''}`;
    el.sceneTimeBadge.textContent = scene.timeBadge;
    el.btnReplayAnim.classList.toggle('hidden', !prog.chosen);

    renderDecor(prog.chosen ? scene.decorAfter : scene.decorBefore);
    renderForeground(scene, prog.chosen);
    setPetVisual(
      prog.chosen ? scene.afterPose : scene.beforePose,
      prog.chosen ? scene.afterAnim : scene.beforeAnim
    );

    if (prog.chosen) {
      showBubble(scene.petReplyEn, scene.petReplyVi);
    } else {
      hideBubble();
    }

    renderChoices(scene);
    renderReadingCoach(scene);
    renderWritingPanel(scene);
    updateStepPills();
    updateMissionHeader();
    refreshFeedbackBar();

    if (shouldNarrate) {
      narrateIfAuto();
    }
  }

  function showFinishScreen() {
    window.GameAudio.playFanfare();
    const pet = window.PetRenderer.getPetInfo(state.petId);
    el.finishSummary.textContent = `${pet.fullName} cảm ơn bé thật nhiều! Bé đã đạt được ${state.stars} ngôi sao ⭐ và hoàn thành trọn vẹn Chọn câu – Luyện đọc – Luyện viết cho 8 câu tiếng Anh hằng ngày!`;

    el.reviewList.innerHTML = '';
    window.DAILY_SCENES.forEach((scene) => {
      const card = document.createElement('div');
      card.className = 'review-item';
      card.innerHTML = `
        <div>
          <div class="review-en">${scene.icon} ${scene.targetEn}</div>
          <div class="review-vi">${scene.targetVi} • /${scene.phoneticVi}/</div>
        </div>
        <button type="button" class="choice-listen-btn" title="Nghe lại">🔊</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        window.GameAudio.speakEn(scene.targetEn);
      });
      el.reviewList.appendChild(card);
    });

    showScreen('finish');
    if (state.autoVi) {
      window.GameAudio.speakVi(
        `Chúc mừng bé! Bé thật là giỏi, đã hoàn thành trọn một ngày học tiếng Anh cùng ${pet.fullName} rồi!`
      );
    }
  }

  function startNewDay() {
    state.sceneIndex = 0;
    state.progress = {};
    state.stars = 0;
    state.activeStep = 'choose';
    updateStars(0);
    showScreen('game');
    renderScene(true);
  }

  // Event Wiring
  el.petGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.pet-card');
    if (!card) return;
    window.GameAudio.playClick();
    state.petId = card.dataset.pet;
    el.petGrid.querySelectorAll('.pet-card').forEach((c) => {
      c.classList.toggle('selected', c === card);
    });
  });

  el.btnStartGame.addEventListener('click', () => {
    window.GameAudio.playClick();
    startNewDay();
  });

  el.btnHome.addEventListener('click', () => {
    window.GameAudio.playClick();
    window.GameAudio.stopListening();
    window.GameAudio.cancelSpeech();
    showScreen('start');
  });

  el.btnNarrateVi.addEventListener('click', () => {
    window.GameAudio.speakVi(getCurrentNarrationText());
  });

  el.btnReplayAnim.addEventListener('click', () => {
    const scene = getCurrentScene();
    window.GameAudio.speakEn(scene.targetEn, () => {
      setTimeout(() => window.GameAudio.speakEn(scene.petReplyEn), 250);
    });
  });

  // 3-step tabs
  el.stepTabChoose.addEventListener('click', () => setStep('choose', false));
  el.stepTabRead.addEventListener('click', () => setStep('read', true));
  el.stepTabWrite.addEventListener('click', () => setStep('write', true));

  el.btnGoStep2.addEventListener('click', () => {
    window.GameAudio.playClick();
    setStep('read', true);
  });

  el.btnGoStep3.addEventListener('click', () => {
    window.GameAudio.playClick();
    setStep('write', true);
  });

  // Reading buttons
  el.btnListenFull.addEventListener('click', () => {
    window.GameAudio.speakEn(getCurrentScene().targetEn);
  });

  el.btnListenSlow.addEventListener('click', () => {
    const scene = getCurrentScene();
    window.GameAudio.speakSlowChunks(scene.chunks, highlightChunk, () => highlightChunk(-1));
  });

  el.btnMic.addEventListener('click', handleMicClick);

  el.btnSkipMicFallback.addEventListener('click', () => {
    markReadPassed('');
  });

  // Typing events
  el.btnListenWrite.addEventListener('click', () => {
    window.GameAudio.speakEn(getCurrentScene().writeTarget, null, 0.8);
    el.writeInput.focus();
  });

  el.optTypingHint.addEventListener('change', () => {
    state.typingHint = el.optTypingHint.checked;
    const scene = getCurrentScene();
    const cleanTarget = getCleanWriteTarget(scene);
    el.writeTargetDisplay.textContent = state.typingHint ? scene.writeTarget : '• • • (Tự nhớ nhé!)';
    renderLetterSlots(cleanTarget, el.writeInput.value);
    updateKeyboardNextHighlight(cleanTarget, el.writeInput.value);
    el.writeInput.focus();
  });

  el.writeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace') {
      flashKeyboardKey('BACKSPACE', true);
    }
  });

  el.writeInput.addEventListener('input', (e) => {
    const data = e.data;
    let keyCode = null;
    if (data === ' ') {
      keyCode = 'SPACE';
    } else if (data && /^[a-zA-Z0-9]$/.test(data)) {
      keyCode = data.toUpperCase();
    }
    handleWriteInputChange(keyCode);
  });

  // Allow typing directly anywhere while on Step 3 even if input lost focus
  document.addEventListener('keydown', (e) => {
    if (state.activeStep !== 'write') return;
    if (el.screenGame.classList.contains('hidden')) return;
    if (!el.settingsModal.classList.contains('hidden')) return;
    if (document.activeElement === el.writeInput) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      handleVirtualOrPhysicalKey('BACKSPACE');
    } else if (e.key === ' ') {
      e.preventDefault();
      handleVirtualOrPhysicalKey('SPACE');
    } else if (/^[a-zA-Z0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      handleVirtualOrPhysicalKey(e.key.toUpperCase());
    }
  });

  el.btnClearType.addEventListener('click', () => {
    window.GameAudio.playClick();
    el.writeInput.value = '';
    handleWriteInputChange();
    el.writeInput.focus();
  });

  el.btnNextScene.addEventListener('click', () => {
    window.GameAudio.playClick();
    window.GameAudio.stopListening();
    window.GameAudio.cancelSpeech();
    if (state.sceneIndex < window.DAILY_SCENES.length - 1) {
      state.sceneIndex += 1;
      state.activeStep = 'choose';
      renderScene(true);
    } else {
      showFinishScreen();
    }
  });

  el.btnPlayAgain.addEventListener('click', () => {
    window.GameAudio.playClick();
    startNewDay();
  });

  el.btnChooseOtherPet.addEventListener('click', () => {
    window.GameAudio.playClick();
    window.GameAudio.cancelSpeech();
    showScreen('start');
  });

  // Settings Modal
  el.btnSettings.addEventListener('click', () => {
    window.GameAudio.playClick();
    el.settingsModal.classList.remove('hidden');
  });

  el.btnCloseSettings.addEventListener('click', () => {
    el.settingsModal.classList.add('hidden');
  });

  el.settingsModal.addEventListener('click', (e) => {
    if (e.target === el.settingsModal) {
      el.settingsModal.classList.add('hidden');
    }
  });

  el.optAutoVi.addEventListener('change', () => {
    state.autoVi = el.optAutoVi.checked;
  });

  el.optStrictGate.addEventListener('change', () => {
    state.strictGate = el.optStrictGate.checked;
    if (!el.screenGame.classList.contains('hidden')) {
      updateStepPills();
      renderTimeline();
      refreshFeedbackBar();
    }
  });

  el.optShowVi.addEventListener('change', () => {
    state.showVi = el.optShowVi.checked;
    if (!el.screenGame.classList.contains('hidden')) {
      renderScene(false);
    }
  });

  el.optSfx.addEventListener('change', () => {
    window.GameAudio.setSfxEnabled(el.optSfx.checked);
  });

  el.optSpeechRate.addEventListener('change', () => {
    window.GameAudio.setSpeechRate(el.optSpeechRate.value);
  });

  // Init
  buildVisualKeyboard();
  initStartPreviews();
  showScreen('start');
})();

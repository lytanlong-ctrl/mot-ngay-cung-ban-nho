// Cute Animated SVG Pet Characters: Milo (Bear), Mimi (Cat), Dino (Dinosaur)
window.PetRenderer = (function () {
  const PET_INFO = {
    bear: {
      name: 'Milo',
      fullName: 'Gấu Milo',
      bodyColor: '#c68b59',
      bodyDark: '#a66e3f',
      bellyColor: '#f5d9b8',
      cheekColor: '#ff9aa2',
      earInner: '#f5d9b8'
    },
    cat: {
      name: 'Mimi',
      fullName: 'Mèo Mimi',
      bodyColor: '#ffb35c',
      bodyDark: '#e68a2e',
      bellyColor: '#fff1d6',
      cheekColor: '#ff8fa3',
      earInner: '#ffb3c1'
    },
    dino: {
      name: 'Dino',
      fullName: 'Khủng long Dino',
      bodyColor: '#6bd48a',
      bodyDark: '#47b068',
      bellyColor: '#daf7c8',
      cheekColor: '#ff9aa2',
      earInner: '#ffd166'
    }
  };

  function getPetInfo(petId) {
    return PET_INFO[petId] || PET_INFO.bear;
  }

  function renderEyes(pose) {
    if (pose === 'sleeping') {
      return `
        <path d="M 76 105 Q 84 113 92 105" stroke="#2b2d42" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M 128 105 Q 136 113 144 105" stroke="#2b2d42" stroke-width="4" fill="none" stroke-linecap="round"/>
      `;
    }
    if (pose === 'sleepy') {
      return `
        <ellipse cx="84" cy="105" rx="8" ry="6" fill="#2b2d42"/>
        <ellipse cx="136" cy="105" rx="8" ry="6" fill="#2b2d42"/>
        <rect x="74" y="96" width="20" height="7" rx="3" fill="currentColor" opacity="0.85"/>
        <rect x="126" y="96" width="20" height="7" rx="3" fill="currentColor" opacity="0.85"/>
        <circle cx="81" cy="105" r="2.2" fill="#fff"/>
        <circle cx="133" cy="105" r="2.2" fill="#fff"/>
      `;
    }
    if (pose === 'confused') {
      return `
        <circle cx="84" cy="103" r="8" fill="#2b2d42"/>
        <circle cx="136" cy="103" r="8" fill="#2b2d42"/>
        <circle cx="87" cy="100" r="2.8" fill="#fff"/>
        <circle cx="139" cy="100" r="2.8" fill="#fff"/>
        <path d="M 74 90 Q 84 85 94 91" stroke="#2b2d42" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M 126 92 Q 136 88 146 86" stroke="#2b2d42" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `;
    }
    if (pose === 'awake' || pose === 'brushing' || pose === 'eating' || pose === 'drinking' || pose === 'dinner' || pose === 'school') {
      // Sparkling happy eyes
      return `
        <path d="M 75 106 Q 84 95 93 106" stroke="#2b2d42" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M 127 106 Q 136 95 145 106" stroke="#2b2d42" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      `;
    }
    // Default bright cute eyes
    return `
      <circle cx="84" cy="103" r="8.5" fill="#2b2d42"/>
      <circle cx="136" cy="103" r="8.5" fill="#2b2d42"/>
      <circle cx="81" cy="100" r="3" fill="#fff"/>
      <circle cx="133" cy="100" r="3" fill="#fff"/>
      <circle cx="87" cy="106" r="1.5" fill="#fff"/>
      <circle cx="139" cy="106" r="1.5" fill="#fff"/>
    `;
  }

  function renderMouth(pose) {
    if (pose === 'sleeping') {
      return `<ellipse cx="110" cy="126" rx="6" ry="4.5" fill="#e56b6f"/>`;
    }
    if (pose === 'sleepy' || pose === 'thirsty') {
      return `<ellipse cx="110" cy="126" rx="7" ry="6" fill="#e56b6f"/>`;
    }
    if (pose === 'confused') {
      return `<path d="M 101 126 Q 110 121 119 126" stroke="#2b2d42" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    }
    if (pose === 'hungry') {
      return `<path d="M 99 125 Q 110 131 121 125" stroke="#2b2d42" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    }
    if (pose === 'brushing') {
      return `
        <rect x="97" y="119" width="26" height="12" rx="6" fill="#fff" stroke="#2b2d42" stroke-width="2.5"/>
        <line x1="104" y1="119" x2="104" y2="131" stroke="#dce6f7" stroke-width="2"/>
        <line x1="116" y1="119" x2="116" y2="131" stroke="#dce6f7" stroke-width="2"/>
      `;
    }
    // Big cheerful smile
    return `
      <path d="M 96 121 Q 110 137 124 121 Z" fill="#ff6b6b" stroke="#2b2d42" stroke-width="3" stroke-linejoin="round"/>
      <path d="M 103 128 Q 110 133 117 128" fill="#ffb3c1"/>
    `;
  }

  function renderProps(pose) {
    switch (pose) {
      case 'brushing':
        return `
          <g transform="translate(128, 120) rotate(-18)">
            <rect x="0" y="0" width="54" height="9" rx="4.5" fill="#4ea8de" stroke="#2c82b8" stroke-width="2"/>
            <rect x="0" y="-7" width="16" height="8" rx="3" fill="#fff" stroke="#bfe0ff" stroke-width="1.5"/>
          </g>
          <circle cx="94" cy="126" r="6" fill="#ffffff" opacity="0.92"/>
          <circle cx="126" cy="125" r="5" fill="#ffffff" opacity="0.92"/>
        `;
      case 'eating':
        return `
          <g transform="translate(76, 165)">
            <ellipse cx="34" cy="22" rx="34" ry="10" fill="#fff" stroke="#dce6f7" stroke-width="3"/>
            <ellipse cx="34" cy="16" rx="22" ry="7" fill="#f4a261"/>
            <ellipse cx="34" cy="11" rx="20" ry="6" fill="#f6bd60"/>
            <rect x="29" y="5" width="10" height="5" rx="2" fill="#fff3b0"/>
          </g>
        `;
      case 'dinner':
        return `
          <g transform="translate(76, 164)">
            <path d="M 6 10 Q 34 38 62 10 Z" fill="#ff7b54" stroke="#d94c26" stroke-width="3"/>
            <ellipse cx="34" cy="10" rx="28" ry="8" fill="#fff3d6" stroke="#d94c26" stroke-width="2.5"/>
            <circle cx="24" cy="10" r="3.5" fill="#52b788"/>
            <circle cx="38" cy="11" r="3.5" fill="#ff595e"/>
            <circle cx="46" cy="9" r="3" fill="#ffbe0b"/>
          </g>
        `;
      case 'ready':
      case 'school':
        return `
          <g>
            <rect x="52" y="138" width="16" height="44" rx="8" fill="#ff595e" stroke="#c92a2a" stroke-width="2.5"/>
            <rect x="152" y="138" width="16" height="44" rx="8" fill="#ff595e" stroke="#c92a2a" stroke-width="2.5"/>
            <path d="M 78 148 L 78 184" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>
            <path d="M 142 148 L 142 184" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>
          </g>
        `;
      case 'reading':
        return `
          <g transform="translate(65, 148)">
            <path d="M 45 12 Q 22 2 4 10 L 4 44 Q 22 36 45 46 Z" fill="#fff" stroke="#4ea8de" stroke-width="3"/>
            <path d="M 45 12 Q 68 2 86 10 L 86 44 Q 68 36 45 46 Z" fill="#fff" stroke="#4ea8de" stroke-width="3"/>
            <line x1="14" y1="20" x2="36" y2="20" stroke="#a0c4ff" stroke-width="3" stroke-linecap="round"/>
            <line x1="14" y1="30" x2="34" y2="30" stroke="#a0c4ff" stroke-width="3" stroke-linecap="round"/>
            <line x1="54" y1="20" x2="76" y2="20" stroke="#a0c4ff" stroke-width="3" stroke-linecap="round"/>
            <line x1="54" y1="30" x2="72" y2="30" stroke="#a0c4ff" stroke-width="3" stroke-linecap="round"/>
          </g>
        `;
      case 'drinking':
        return `
          <g transform="translate(134, 130)">
            <path d="M 4 8 L 32 8 L 28 42 L 8 42 Z" fill="#caf0f8" stroke="#4ea8de" stroke-width="3"/>
            <path d="M 6 20 L 30 20 L 28 40 L 8 40 Z" fill="#48cae4"/>
            <line x1="22" y1="8" x2="28" y2="-8" stroke="#ff7b54" stroke-width="4" stroke-linecap="round"/>
          </g>
        `;
      default:
        return '';
    }
  }

  function renderPetHeadAndBody(petId, info) {
    if (petId === 'cat') {
      return `
        <!-- Cat Tail -->
        <path d="M 164 185 Q 202 178 194 146" stroke="${info.bodyColor}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="110" cy="176" rx="54" ry="44" fill="${info.bodyColor}"/>
        <ellipse cx="110" cy="180" rx="34" ry="30" fill="${info.bellyColor}"/>
        <!-- Cat Ears -->
        <polygon points="56,88 66,34 102,64" fill="${info.bodyColor}" stroke="${info.bodyDark}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="65,78 71,48 92,66" fill="${info.earInner}"/>
        <polygon points="164,88 154,34 118,64" fill="${info.bodyColor}" stroke="${info.bodyDark}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="155,78 149,48 128,66" fill="${info.earInner}"/>
        <!-- Head -->
        <ellipse cx="110" cy="105" rx="60" ry="52" fill="${info.bodyColor}"/>
        <!-- Forehead stripes -->
        <path d="M 102 58 L 104 72 M 110 55 L 110 72 M 118 58 L 116 72" stroke="${info.bodyDark}" stroke-width="4" stroke-linecap="round"/>
        <!-- Whiskers -->
        <line x1="42" y1="112" x2="64" y2="115" stroke="#5c4033" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="44" y1="122" x2="64" y2="122" stroke="#5c4033" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="178" y1="112" x2="156" y2="115" stroke="#5c4033" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="176" y1="122" x2="156" y2="122" stroke="#5c4033" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Nose -->
        <polygon points="105,112 115,112 110,118" fill="#ff6b6b"/>
      `;
    }

    if (petId === 'dino') {
      return `
        <!-- Dino Spikes -->
        <polygon points="94,54 110,32 124,54" fill="#ffd166" stroke="#e09f3e" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="66,68 74,46 92,60" fill="#ffd166" stroke="#e09f3e" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="154,68 146,46 128,60" fill="#ffd166" stroke="#e09f3e" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Dino Tail -->
        <path d="M 156 184 Q 198 188 202 162 Q 180 162 162 168 Z" fill="${info.bodyColor}"/>
        <!-- Body -->
        <ellipse cx="110" cy="176" rx="56" ry="44" fill="${info.bodyColor}"/>
        <ellipse cx="110" cy="180" rx="36" ry="30" fill="${info.bellyColor}"/>
        <!-- Head -->
        <ellipse cx="110" cy="105" rx="60" ry="52" fill="${info.bodyColor}"/>
        <!-- Cute nostrils -->
        <circle cx="104" cy="113" r="2.5" fill="${info.bodyDark}"/>
        <circle cx="116" cy="113" r="2.5" fill="${info.bodyDark}"/>
      `;
    }

    // Default: Milo the Bear
    return `
      <!-- Bear Ears -->
      <circle cx="64" cy="64" r="22" fill="${info.bodyColor}"/>
      <circle cx="64" cy="64" r="12" fill="${info.earInner}"/>
      <circle cx="156" cy="64" r="22" fill="${info.bodyColor}"/>
      <circle cx="156" cy="64" r="12" fill="${info.earInner}"/>
      <!-- Body -->
      <ellipse cx="110" cy="176" rx="56" ry="44" fill="${info.bodyColor}"/>
      <ellipse cx="110" cy="180" rx="35" ry="30" fill="${info.bellyColor}"/>
      <!-- Head -->
      <ellipse cx="110" cy="106" rx="60" ry="52" fill="${info.bodyColor}"/>
      <!-- Muzzle -->
      <ellipse cx="110" cy="120" rx="24" ry="18" fill="${info.bellyColor}"/>
      <!-- Nose -->
      <ellipse cx="110" cy="112" rx="8" ry="6" fill="#3d2b1f"/>
    `;
  }

  function renderSVG(petId, pose = 'idle') {
    const info = getPetInfo(petId);
    const raisedArms = pose === 'awake' || pose === 'school';
    const leftArm = raisedArms
      ? `<ellipse cx="52" cy="146" rx="14" ry="24" transform="rotate(-42 52 146)" fill="${info.bodyColor}"/>`
      : `<ellipse cx="56" cy="168" rx="14" ry="22" transform="rotate(24 56 168)" fill="${info.bodyColor}"/>`;
    const rightArm = raisedArms
      ? `<ellipse cx="168" cy="146" rx="14" ry="24" transform="rotate(42 168 146)" fill="${info.bodyColor}"/>`
      : `<ellipse cx="164" cy="168" rx="14" ry="22" transform="rotate(-24 164 168)" fill="${info.bodyColor}"/>`;

    return `
      <svg viewBox="0 0 220 225" xmlns="http://www.w3.org/2000/svg" style="color:${info.bodyColor}">
        <!-- Soft Ground Shadow -->
        <ellipse cx="110" cy="214" rx="62" ry="10" fill="rgba(43,45,66,0.14)"/>

        ${renderPetHeadAndBody(petId, info)}

        <!-- Paws / Arms -->
        ${leftArm}
        ${rightArm}

        <!-- Feet -->
        <ellipse cx="82" cy="208" rx="17" ry="11" fill="${info.bodyDark}"/>
        <ellipse cx="138" cy="208" rx="17" ry="11" fill="${info.bodyDark}"/>

        <!-- Cheeks -->
        <ellipse cx="69" cy="118" rx="9" ry="5.5" fill="${info.cheekColor}" opacity="0.65"/>
        <ellipse cx="151" cy="118" rx="9" ry="5.5" fill="${info.cheekColor}" opacity="0.65"/>

        <!-- Eyes & Mouth -->
        ${renderEyes(pose)}
        ${renderMouth(pose)}

        <!-- Action Props -->
        ${renderProps(pose)}
      </svg>
    `;
  }

  return {
    getPetInfo,
    renderSVG
  };
})();

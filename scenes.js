// 8 Daily Routine Scenes with Vietnamese Narration, Kid Phonetics, Slow Chunks & Writing Practice
window.DAILY_SCENES = [
  {
    id: 'wakeup',
    shortLabel: 'Thức dậy',
    icon: '🌅',
    timeBadge: '🌅 7:00 Sáng • Thức dậy',
    themeClass: 'theme-morning',
    beforePose: 'sleeping',
    afterPose: 'awake',
    beforeAnim: 'anim-sleep',
    afterAnim: 'anim-happy',
    hasBlanket: true,
    promptTemplate: '{pet} đang ngủ say quá! Bé hãy gọi {pet} thức dậy nhé!',
    narratorVi: 'Trời sáng rồi! {pet} vẫn đang ngủ say quá. Bé hãy chọn đúng câu tiếng Anh để gọi {pet} thức dậy nhé!',
    tip: 'Bấm loa 🔊 để nghe thử từng câu rồi chọn câu gọi thức dậy đúng nhất.',
    targetEn: 'Wake up! Good morning!',
    targetVi: 'Dậy thôi! Chào buổi sáng!',
    phoneticVi: 'Wâyk ấp! Gút mo-ning!',
    chunks: ['Wake', 'up!', 'Good', 'morning!'],
    writeTarget: 'Wake up!',
    writeVi: 'Dậy thôi!',
    micKeywords: ['wake up', 'good morning', 'wake'],
    petReplyEn: "Good morning! I'm awake!",
    petReplyVi: 'Chào buổi sáng! Tớ dậy rồi nè!',
    wrongHint: 'Ơ? Bây giờ là buổi sáng, {pet} cần thức dậy cơ mà! Bé thử chọn lại nhé!',
    choices: [
      {
        en: 'Wake up! Good morning!',
        vi: 'Dậy thôi! Chào buổi sáng!',
        emoji: '☀️',
        correct: true
      },
      {
        en: 'Good night! Sweet dreams!',
        vi: 'Chúc ngủ ngon! Mơ đẹp nhé!',
        emoji: '🌙',
        correct: false
      },
      {
        en: 'Drink some water, please!',
        vi: 'Uống chút nước nhé!',
        emoji: '💧',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-sun', text: '🌤️' },
      { cls: 'decor-item decor-alarm ringing', text: '⏰' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-sun', text: '☀️' },
      { cls: 'decor-item decor-alarm', text: '⏰' }
    ],
    particlesBefore: [
      { text: 'Zzz', left: '62%', top: '34%', size: '1.5rem', color: '#5c6bc0', delay: '0s' },
      { text: 'z', left: '68%', top: '26%', size: '1.1rem', color: '#7986cb', delay: '0.8s' }
    ],
    particlesAfter: [
      { text: '✨', left: '28%', top: '32%', size: '1.6rem', color: '#ffbe0b', delay: '0s' },
      { text: '💛', left: '70%', top: '30%', size: '1.5rem', color: '#ff7b54', delay: '0.5s' }
    ]
  },
  {
    id: 'brush',
    shortLabel: 'Đánh răng',
    icon: '😁',
    timeBadge: '😁 7:15 Sáng • Đánh răng',
    themeClass: 'theme-bathroom',
    beforePose: 'sleepy',
    afterPose: 'brushing',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-brush',
    promptTemplate: '{pet} vừa ngủ dậy! Bé hãy nhắc {pet} đi đánh răng nào!',
    narratorVi: '{pet} vừa mới thức dậy. Bé hãy chọn câu tiếng Anh để nhắc {pet} đi đánh răng cho thật sạch nhé!',
    tip: 'Chọn câu nói rủ bạn nhỏ đánh răng cho sạch sẽ nhé!',
    targetEn: "Let's brush your teeth!",
    targetVi: 'Đi đánh răng thôi nào!',
    phoneticVi: 'Lét-x bờ-rất-s do tít!',
    chunks: ["Let's", 'brush', 'your', 'teeth!'],
    writeTarget: 'Brush teeth',
    writeVi: 'Đánh răng',
    micKeywords: ['brush', 'teeth', 'brush your teeth'],
    petReplyEn: 'Yay! My teeth are so clean!',
    petReplyVi: 'Hoan hô! Răng tớ trắng sạch rồi!',
    wrongHint: 'Chưa đúng rồi! Mình đang ở phòng tắm để đánh răng đó bé!',
    choices: [
      {
        en: "Let's go to school!",
        vi: 'Đi học thôi nào!',
        emoji: '🎒',
        correct: false
      },
      {
        en: "Let's brush your teeth!",
        vi: 'Đi đánh răng thôi nào!',
        emoji: '😁',
        correct: true
      },
      {
        en: "Let's read a book!",
        vi: 'Cùng đọc sách nào!',
        emoji: '📖',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-window', text: '✨' },
      { cls: 'decor-item decor-prop-left', text: '😁' },
      { cls: 'decor-item decor-prop-right', text: '🧼' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-window', text: '✨' },
      { cls: 'decor-item decor-prop-left', text: '🌟' },
      { cls: 'decor-item decor-prop-right', text: '💧' }
    ],
    particlesBefore: [],
    particlesAfter: [
      { text: '💧', left: '32%', top: '38%', size: '1.6rem', color: '#4ea8de', delay: '0s' },
      { text: '✨', left: '66%', top: '34%', size: '1.8rem', color: '#4ea8de', delay: '0.6s' },
      { text: '⭐', left: '50%', top: '28%', size: '1.4rem', color: '#ffbe0b', delay: '1.1s' }
    ]
  },
  {
    id: 'breakfast',
    shortLabel: 'Ăn sáng',
    icon: '🥞',
    timeBadge: '🥞 7:30 Sáng • Ăn sáng',
    themeClass: 'theme-breakfast',
    beforePose: 'hungry',
    afterPose: 'eating',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-eat',
    promptTemplate: 'Bụng {pet} đang kêu đói rồi! Bé hãy mời {pet} ăn sáng nhé!',
    narratorVi: 'Bụng {pet} đang kêu đói meo rồi! Bé hãy chọn câu tiếng Anh mời {pet} ăn sáng nhé!',
    tip: 'Từ "breakfast" nghĩa là bữa sáng đó bé!',
    targetEn: 'Time for breakfast! Eat up!',
    targetVi: 'Đến giờ ăn sáng rồi! Ăn ngon nhé!',
    phoneticVi: 'Tham pho bờ-rếch-phớt! Ít ấp!',
    chunks: ['Time', 'for', 'breakfast!', 'Eat', 'up!'],
    writeTarget: 'Eat breakfast',
    writeVi: 'Ăn sáng',
    micKeywords: ['breakfast', 'time for breakfast', 'eat up'],
    petReplyEn: 'Yummy! Thank you!',
    petReplyVi: 'Ngon quá! Cảm ơn cậu nhé!',
    wrongHint: 'Bụng {pet} đang đói meo nè! Bé tìm câu có từ "breakfast" nhé!',
    choices: [
      {
        en: 'Time for breakfast! Eat up!',
        vi: 'Đến giờ ăn sáng rồi! Ăn ngon nhé!',
        emoji: '🥞',
        correct: true
      },
      {
        en: 'Good night! Sweet dreams!',
        vi: 'Chúc ngủ ngon! Mơ đẹp nhé!',
        emoji: '🛏️',
        correct: false
      },
      {
        en: "Let's brush your teeth!",
        vi: 'Đi đánh răng thôi nào!',
        emoji: '😁',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-prop-left', text: '🥞' },
      { cls: 'decor-item decor-prop-right', text: '🥛' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-prop-left', text: '😋' },
      { cls: 'decor-item decor-prop-right', text: '🥛' }
    ],
    particlesBefore: [
      { text: '💭 🥞', left: '64%', top: '30%', size: '1.35rem', color: '#d97706', delay: '0s' }
    ],
    particlesAfter: [
      { text: '❤️', left: '34%', top: '34%', size: '1.4rem', color: '#ff595e', delay: '0s' },
      { text: '⭐', left: '66%', top: '30%', size: '1.5rem', color: '#ffbe0b', delay: '0.5s' }
    ]
  },
  {
    id: 'school',
    shortLabel: 'Đi học',
    icon: '🎒',
    timeBadge: '🎒 8:00 Sáng • Đi học',
    themeClass: 'theme-school',
    beforePose: 'ready',
    afterPose: 'school',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-walk',
    promptTemplate: '{pet} đeo ba lô sẵn sàng rồi! Bé hãy rủ {pet} đi học nào!',
    narratorVi: '{pet} đã đeo ba lô gọn gàng rồi! Bé hãy chọn câu tiếng Anh để rủ {pet} đi học nào!',
    tip: 'Chọn câu nói rủ đi học bằng tiếng Anh nhé!',
    targetEn: "Let's go to school! Goodbye!",
    targetVi: 'Đi học thôi nào! Tạm biệt nhé!',
    phoneticVi: 'Lét-x gâu tu x-kun! Gút-bai!',
    chunks: ["Let's", 'go', 'to', 'school!', 'Goodbye!'],
    writeTarget: 'Go to school',
    writeVi: 'Đi học',
    micKeywords: ['school', 'go to school', 'goodbye'],
    petReplyEn: "Let's go! I love school!",
    petReplyVi: 'Đi thôi! Tớ thích đi học lắm!',
    wrongHint: '{pet} đang đeo ba lô đứng trước cửa rồi! Bé tìm câu có từ "school" nhé!',
    choices: [
      {
        en: 'Wash your hands and eat dinner!',
        vi: 'Rửa tay rồi ăn tối nào!',
        emoji: '🍲',
        correct: false
      },
      {
        en: 'Wake up! Good morning!',
        vi: 'Dậy thôi! Chào buổi sáng!',
        emoji: '☀️',
        correct: false
      },
      {
        en: "Let's go to school! Goodbye!",
        vi: 'Đi học thôi nào! Tạm biệt nhé!',
        emoji: '🎒',
        correct: true
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-sun', text: '☀️' },
      { cls: 'decor-item decor-prop-left', text: '🏫' },
      { cls: 'decor-item decor-prop-right', text: '🌳' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-sun', text: '☀️' },
      { cls: 'decor-item decor-prop-left', text: '🏫' },
      { cls: 'decor-item decor-prop-right', text: '🚌' }
    ],
    particlesBefore: [],
    particlesAfter: [
      { text: '🎵', left: '30%', top: '35%', size: '1.5rem', color: '#2c82b8', delay: '0s' },
      { text: '✨', left: '68%', top: '32%', size: '1.5rem', color: '#ffbe0b', delay: '0.5s' }
    ]
  },
  {
    id: 'reading',
    shortLabel: 'Đọc sách',
    icon: '📖',
    timeBadge: '📖 10:30 Sáng • Đọc sách',
    themeClass: 'theme-reading',
    beforePose: 'curious',
    afterPose: 'reading',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-idle',
    promptTemplate: 'Đến giờ học vui rồi! Bé hãy rủ {pet} cùng đọc sách nhé!',
    narratorVi: 'Đến giờ khám phá sách hay rồi! Bé hãy rủ {pet} cùng đọc sách bằng tiếng Anh nhé!',
    tip: 'Từ "read a book" nghĩa là đọc sách đó!',
    targetEn: "Let's read a book!",
    targetVi: 'Cùng đọc sách nào!',
    phoneticVi: 'Lét-x rít ơ búc!',
    chunks: ["Let's", 'read', 'a', 'book!'],
    writeTarget: 'Read a book',
    writeVi: 'Đọc sách',
    micKeywords: ['read', 'book', 'read a book'],
    petReplyEn: 'Wow! This book is fun!',
    petReplyVi: 'Oa! Quyển sách này hay quá!',
    wrongHint: 'Ở góc học tập có nhiều sách hay lắm! Bé tìm câu có từ "book" nhé!',
    choices: [
      {
        en: "Let's read a book!",
        vi: 'Cùng đọc sách nào!',
        emoji: '📖',
        correct: true
      },
      {
        en: 'Time for breakfast! Eat up!',
        vi: 'Đến giờ ăn sáng rồi! Ăn ngon nhé!',
        emoji: '🥞',
        correct: false
      },
      {
        en: 'Good night! Sweet dreams!',
        vi: 'Chúc ngủ ngon! Mơ đẹp nhé!',
        emoji: '🌙',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-prop-left', text: '📚' },
      { cls: 'decor-item decor-prop-right', text: '✏️' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-prop-left', text: '📚' },
      { cls: 'decor-item decor-prop-right', text: '🌟' }
    ],
    particlesBefore: [],
    particlesAfter: [
      { text: '💡', left: '34%', top: '30%', size: '1.5rem', color: '#ffbe0b', delay: '0s' },
      { text: '✨', left: '66%', top: '34%', size: '1.4rem', color: '#9b5de5', delay: '0.6s' }
    ]
  },
  {
    id: 'water',
    shortLabel: 'Uống nước',
    icon: '💧',
    timeBadge: '💧 3:30 Chiều • Uống nước',
    themeClass: 'theme-water',
    beforePose: 'thirsty',
    afterPose: 'drinking',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-happy',
    promptTemplate: 'Chơi ngoài trời xong {pet} khát nước quá! Bé hãy nhắc {pet} uống nước nhé!',
    narratorVi: 'Vừa chạy chơi ngoài sân xong, {pet} khát nước quá! Bé hãy nhắc {pet} uống nước nhé!',
    tip: 'Từ "water" nghĩa là nước uống đó bé!',
    targetEn: 'Drink some water, please!',
    targetVi: 'Uống chút nước nhé!',
    phoneticVi: 'Đờ-rinh xăm wo-tờ, pờ-li-z!',
    chunks: ['Drink', 'some', 'water,', 'please!'],
    writeTarget: 'Drink water',
    writeVi: 'Uống nước',
    micKeywords: ['drink', 'water', 'drink some water'],
    petReplyEn: 'Ahh! So fresh! Thank you!',
    petReplyVi: 'À! Mát quá đi! Cảm ơn cậu!',
    wrongHint: '{pet} đang khát nước lắm nè! Bé tìm câu có từ "water" nhé!',
    choices: [
      {
        en: "Let's brush your teeth!",
        vi: 'Đi đánh răng thôi nào!',
        emoji: '😁',
        correct: false
      },
      {
        en: 'Drink some water, please!',
        vi: 'Uống chút nước nhé!',
        emoji: '💧',
        correct: true
      },
      {
        en: 'Wake up! Good morning!',
        vi: 'Dậy thôi! Chào buổi sáng!',
        emoji: '☀️',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-sun', text: '🌤️' },
      { cls: 'decor-item decor-prop-left', text: '⚽' },
      { cls: 'decor-item decor-prop-right', text: '🥤' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-sun', text: '🌤️' },
      { cls: 'decor-item decor-prop-left', text: '⚽' },
      { cls: 'decor-item decor-prop-right', text: '💧' }
    ],
    particlesBefore: [
      { text: '💦', left: '64%', top: '32%', size: '1.4rem', color: '#4ea8de', delay: '0s' }
    ],
    particlesAfter: [
      { text: '💧', left: '34%', top: '34%', size: '1.4rem', color: '#4ea8de', delay: '0s' },
      { text: '✨', left: '68%', top: '30%', size: '1.5rem', color: '#2ec4b6', delay: '0.5s' }
    ]
  },
  {
    id: 'dinner',
    shortLabel: 'Ăn tối',
    icon: '🍲',
    timeBadge: '🍲 6:30 Tối • Ăn tối',
    themeClass: 'theme-dinner',
    beforePose: 'hungry',
    afterPose: 'dinner',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-eat',
    promptTemplate: 'Trời tối rồi, cơm tối đã sẵn sàng! Bé hãy nhắc {pet} rửa tay và ăn tối nhé!',
    narratorVi: 'Buổi tối đến rồi, mâm cơm thơm phức đã sẵn sàng! Bé hãy nhắc {pet} rửa tay và ăn tối nhé!',
    tip: 'Từ "dinner" nghĩa là bữa tối đó bé!',
    targetEn: 'Wash your hands and eat dinner!',
    targetVi: 'Rửa tay rồi ăn tối nào!',
    phoneticVi: 'Wót-s do hen-z en ít đin-nờ!',
    chunks: ['Wash', 'your', 'hands', 'and', 'eat', 'dinner!'],
    writeTarget: 'Eat dinner',
    writeVi: 'Ăn tối',
    micKeywords: ['wash', 'hands', 'dinner', 'eat dinner'],
    petReplyEn: 'My hands are clean! Dinner is yummy!',
    petReplyVi: 'Tay tớ sạch rồi! Cơm tối ngon quá!',
    wrongHint: 'Đến giờ ăn tối rồi đó bé! Tìm câu có từ "dinner" nhé!',
    choices: [
      {
        en: "Let's go to school! Goodbye!",
        vi: 'Đi học thôi nào! Tạm biệt nhé!',
        emoji: '🎒',
        correct: false
      },
      {
        en: "Let's read a book!",
        vi: 'Cùng đọc sách nào!',
        emoji: '📖',
        correct: false
      },
      {
        en: 'Wash your hands and eat dinner!',
        vi: 'Rửa tay rồi ăn tối nào!',
        emoji: '🍲',
        correct: true
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-prop-left', text: '🍲' },
      { cls: 'decor-item decor-prop-right', text: '🥗' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-prop-left', text: '🍲' },
      { cls: 'decor-item decor-prop-right', text: '😋' }
    ],
    particlesBefore: [
      { text: '💭 🍲', left: '64%', top: '30%', size: '1.35rem', color: '#c8553d', delay: '0s' }
    ],
    particlesAfter: [
      { text: '✨', left: '30%', top: '36%', size: '1.4rem', color: '#4ea8de', delay: '0s' },
      { text: '❤️', left: '68%', top: '32%', size: '1.4rem', color: '#ff595e', delay: '0.5s' }
    ]
  },
  {
    id: 'sleep',
    shortLabel: 'Đi ngủ',
    icon: '🌙',
    timeBadge: '🌙 9:00 Tối • Đi ngủ',
    themeClass: 'theme-night',
    beforePose: 'sleepy',
    afterPose: 'sleeping',
    beforeAnim: 'anim-idle',
    afterAnim: 'anim-sleep',
    blanketAfter: true,
    promptTemplate: 'Khuya rồi, {pet} đang ngáp ngủ! Bé hãy chúc {pet} ngủ ngon nhé!',
    narratorVi: 'Ông trăng lên cao rồi, {pet} buồn ngủ quá! Bé hãy chúc {pet} ngủ ngon bằng tiếng Anh nhé!',
    tip: 'Chọn câu chúc ngủ ngon bằng tiếng Anh nào!',
    targetEn: 'Good night! Sweet dreams!',
    targetVi: 'Chúc ngủ ngon! Mơ đẹp nhé!',
    phoneticVi: 'Gút nai! X-uýt đờ-rim-z!',
    chunks: ['Good', 'night!', 'Sweet', 'dreams!'],
    writeTarget: 'Good night!',
    writeVi: 'Chúc ngủ ngon!',
    micKeywords: ['good night', 'night', 'sweet dreams', 'sleep'],
    petReplyEn: 'Good night! See you tomorrow!',
    petReplyVi: 'Chúc ngủ ngon! Hẹn gặp lại ngày mai!',
    wrongHint: 'Ông trăng lên cao rồi, {pet} buồn ngủ quá! Bé tìm câu "Good night" nhé!',
    choices: [
      {
        en: 'Good night! Sweet dreams!',
        vi: 'Chúc ngủ ngon! Mơ đẹp nhé!',
        emoji: '🌙',
        correct: true
      },
      {
        en: 'Wake up! Good morning!',
        vi: 'Dậy thôi! Chào buổi sáng!',
        emoji: '☀️',
        correct: false
      },
      {
        en: 'Time for breakfast! Eat up!',
        vi: 'Đến giờ ăn sáng rồi! Ăn ngon nhé!',
        emoji: '🥞',
        correct: false
      }
    ],
    decorBefore: [
      { cls: 'decor-item decor-moon', text: '🌙' },
      { cls: 'decor-item decor-stars', text: '✨ ⭐ ✨' }
    ],
    decorAfter: [
      { cls: 'decor-item decor-moon', text: '🌙' },
      { cls: 'decor-item decor-stars', text: '🌟 ✨ 🌟' }
    ],
    particlesBefore: [],
    particlesAfter: [
      { text: 'Zzz', left: '62%', top: '34%', size: '1.5rem', color: '#ffd166', delay: '0s' },
      { text: '⭐', left: '34%', top: '30%', size: '1.3rem', color: '#ffd166', delay: '0.7s' }
    ]
  }
];

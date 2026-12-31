// All personal wording lives here. Edit this file to change the gift.
window.GIFT = {
  herName: 'Thongta',

  // Anniversary. The passcode is DDMMYYYY; the Buddhist year (2567) also works.
  anniversary: { day: 14, month: 12, year: 2024 },

  wrongCodeHints: [
    'ยังไม่ใช่วันนี้นะอ้วนน้อย ลองนึกดี ๆ อีกที',
    'ใบ้ให้ก็ได้ อยู่ช่วงปลายปี',
    'ใบ้อีกนิด เดือนธันวา กลาง ๆ เดือน',
  ],

  // say: his messages. choices: what she can tap; "then" is his reply to that choice.
  chat: [
    { say: ['อ้วนน้อย', 'ทำไรอยู่'],
      choices: [
        { text: 'นอนเล่นอยู่', then: ['ดี นอนฟังให้จบก่อนนะ'] },
        { text: 'คิดถึงมึงอยู่มั้ง', then: ['เขินเลยกู'] },
      ] },
    { say: ['จริง ๆ แล้วมึงรู้มั้ย จริง ๆ แล้วกูชอบใคร'],
      choices: [{ text: 'ไม่รู้' }] },
    { say: ['ถ้ากูบอกว่ากูชอบมึง มึงจะโกรธมั้ย'],
      choices: [
        { text: 'ไม่โกรธ กูก็ชอบมึง', love: true, then: ['จริงดิ', 'ใจกูเต้นแรงมากตอนนี้'] },
        { text: 'โกรธ ทำไมเพิ่งมาบอก', love: true, then: ['งั้นขอชดเชยด้วยการชอบมึงทุกวันเลย'] },
      ] },
    { say: ['งั้นไปกิน Fame Time กันมั้ยอ้วนน้อย'],
      choices: [
        { text: 'รอแป๊บนึงได้ไหม ดูมาฟ้อกอยู่', then: ['เอนี่น่ารักกว่าเยอะ'] },
        { text: 'ดูหงเสนเก้ายอดอยู่ แป๊บนึง', then: ['กูนี่แหละหงเสนนักเลงฝั่งธน'] },
      ] },
  ],

  // Results of the "random trip" ticket.
  trips: [
    { to: 'Fame Time', when: 'เดี๋ยวนี้เลย', bring: 'อ้วนน้อย' },
    { to: 'Starlympics', when: 'ช่วงเดือนธันวาคม ปี 2027', bring: 'อ้วนน้อย' },
    { to: 'Final EP หงเสน', when: 'ช่วงเดือนกุมภาพันธ์ ปี 2027', bring: 'อ้วนน้อย' },
  ],

  heartsToWin: 14,

  // Leave photo empty to show the drawing. Example: photo: 'photos/1.jpg'
  gallery: [
    { art: 'sea',    photo: '', title: 'ทะเล',        caption: 'ไม่ได้จองอะไรไว้เลย แต่มีมึงนั่งข้าง ๆ ก็พอแล้ว' },
    { art: 'dinner', photo: '', title: 'Fame Time',   caption: 'ร้านเดิม คนเดิม แล้วก็อร่อยเหมือนเดิม' },
    { art: 'mist',   photo: '', title: 'ภูเขา',       caption: 'หมอกหนาแค่ไหน กูก็หามึงเจอ' },
    { art: 'road',   photo: '', title: 'ระหว่างทาง',  caption: 'หลงทางกับมึง ก็นับว่าเป็นที่เที่ยว' },
    { art: 'stars',  photo: '', title: 'ใต้ดาว',      caption: 'ดาวเยอะมาก แต่กูมองอยู่คนเดียว' },
    { art: 'market', photo: '', title: 'ตลาดกลางคืน', caption: 'บอกว่าเดินเล่นเฉย ๆ แล้วก็ได้กินทุกร้าน' },
  ],

  letter: {
    to: 'ถึงอ้วนน้อย',
    body: [
      'ขอบคุณที่ไปไหนไปกัน ทั้งที่บางทีเราสองคนก็ยังไม่รู้เลยว่าจะไปไหน',
      'ขอบคุณที่นั่งกิน Fame Time ด้วยกัน ร้านเดิม คนเดิม แล้วกูก็ยังอยากไปอีกทุกครั้ง',
      'เราไม่เคยวางแผนเที่ยวกันหรอก แต่ถ้าจะมีแผนเดียวที่กูตั้งใจไว้ ก็คือให้มีมึงอยู่ในทุกทริปต่อจากนี้',
      'กูชอบมึงนะ วันนั้นก็ชอบ วันนี้ก็ยังชอบ แล้วก็รักมากขึ้นทุกวันด้วย',
    ],
    from: 'จากอ้วนน้อยอีกคน',
  },
};

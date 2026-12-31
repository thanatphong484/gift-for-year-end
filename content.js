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
    { art: '21DE1B8D-B220-4C6C-B6E7-B3AEE2ED8B26.jpg',    photo: '21DE1B8D-B220-4C6C-B6E7-B3AEE2ED8B26.jpg', title: 'ลอยกระทงครั้งแรก',        caption: 'วันนั้นกูดีใจมากมันเร็วมาก ตั้งตัวไม่ถูกเลย' },
    { art: 'D5FED4D5-D4BC-4F81-B197-B2EA60D380A6.jpg', photo: 'D5FED4D5-D4BC-4F81-B197-B2EA60D380A6.jpg', title: 'หนังเรื่องแรก',   caption: 'หนังเรื่องแรกที่ดูกับอ้วนจำไม่ลืมแน่นอน' },
    { art: '653FEB24-544D-498E-A25F-7DC41470FA6F.png',   photo: '653FEB24-544D-498E-A25F-7DC41470FA6F.png', title: 'photobooth',       caption: 'ถ่ายรูปตู้กันครั้งแรก เพื่อนแซวสุดๆ' },
    { art: 'F447A0F7-5683-4EC4-9A44-C60EB6E1E53F.jpg',   photo: 'F447A0F7-5683-4EC4-9A44-C60EB6E1E53F.jpg', title: 'วันที่ธนัขพงศ์บอกณฤดี',  caption: 'อันนีเค้าไม่มีทางลืม แล้วก็ขอโทดที่ไม่ได้ขอในโดมดูดาวอันนั้นด้วยผิดแผนนิดหน่อย' },
    { art: 'F7A4200C-2116-4A2E-AE31-A065215EC00A.jpg',  photo: 'F7A4200C-2116-4A2E-AE31-A065215EC00A.jpg', title: 'valentines แรก',      caption: 'วาเลนไทน์แรกที่มีอ้วนน้อยดีใจสุดๆ' },
    { art: 'D082C15B-0E73-4262-BA87-C2ED2DC9A3F4.jpg', photo: 'D082C15B-0E73-4262-BA87-C2ED2DC9A3F4.jpg', title: 'ของขวัญที่ชอบที่สุด', caption: 'เค้าไม่อยากได้อะไรเลย ขอให้ปีหน้าๆขึ้นไปมีอ้วนก็พอ รูปนี่เป็นรูปแรกที่ถ่ายเทอหลังจากบอกชอบมึง มึงตัวเล็กมากๆรูปนี้' },
  ],

  letter: {
    to: 'ถึงอ้วนน้อย',
    body: [
      'ขอบคุณที่อ้วนยังเป็นอ้วนเหมือนวันแรก',
      'ขอบคุณที่พาไปรกินของอร่อยๆ ด้วยกัน ร้านเดิม คนเดิม แล้วกูก็ยังอยากไปอีกทุกครั้ง',
      'ปีใหม่แล้ว ปีที่3ละที่อยู่ผ่านปีใหม่กันมา เค้ารักเทอไม่เหมือนเดิมแล้วนะ เพราะรักมากกว่าเดิมเป็นล้านนนเท่า ไม่ให้ไปไหนแล้วนะเว้ย',
      'กูชอบมึงนะ วันนั้นก็ชอบ วันนี้ก็ยังชอบ แล้วก็รักมากขึ้นทุกวันด้วย สุขสันต์วันปีใหม่ 2570',
    ],
    from: 'จากอ้วนน้อยอีกคน',
  },
};

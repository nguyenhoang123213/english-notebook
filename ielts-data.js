'use strict';
/* ielts-data.js – KHO ĐỀ NHẬP CỨNG cho 4 kỹ năng IELTS. AI chỉ dùng để CHẤM và CHỮA BÀI.
   Gửi đề cho Claude, Claude sẽ nhập vào đây. Mỗi mục có "(MẪU)" trong tiêu đề chỉ để minh hoạ định dạng, xoá khi có đề thật.

   reading:   { title, band, passage_no, passage:'A. ...\nB. ...', items:[ câu hỏi ] }
   listening: { title, band, section, script:'A: ...\nB: ...', items:[ câu hỏi ] }
     câu hỏi trắc nghiệm: { kind, t:'mcq', q, o:['..','..'], a:<chỉ số đáp án đúng, bắt đầu từ 0>, exp:'giải thích' }
     câu hỏi điền từ:     { kind, t:'fill', q:'câu có ___', a:['đáp án','cách viết khác'], exp:'giải thích' }
   writing:   { title, band, kind:'w1'|'w2', gt:true nếu là thư General, prompt:'đề bài' }
   speaking:  { title, band, kind:'s1', questions:['...'] }  hoặc  { title, band, kind:'s2', cue:'Describe ... You should say: ...', followups:['...'] } */
window.IDATA = {
  reading: [
    {
      title: '(MẪU) Reading – Bees', band: '5.5', passage_no: 1,
      passage: 'A. Bees are small insects that live in groups called colonies. A single colony may contain tens of thousands of workers, and almost all of them are female.\nB. Workers collect nectar from flowers and carry pollen from one plant to another. This helps many crops to produce fruit and seeds.\nC. In recent years, some beekeepers have reported that their colonies are becoming smaller. Scientists are still studying the causes.',
      items: [
        { kind: 'True/False/Not Given', t: 'mcq', q: 'Almost all the workers in a colony are female.', o: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 0, exp: 'Đoạn A: "almost all of them are female".' },
        { kind: 'True/False/Not Given', t: 'mcq', q: 'Scientists have found the cause of smaller colonies.', o: ['TRUE', 'FALSE', 'NOT GIVEN'], a: 1, exp: 'Đoạn C: scientists "are still studying the causes", tức là chưa tìm ra.' },
        { kind: 'Sentence Completion', t: 'fill', q: 'Workers carry ___ from one plant to another.', a: ['pollen'], exp: 'Đoạn B: "carry pollen from one plant to another".' }
      ]
    }
  ],
  listening: [
    {
      title: '(MẪU) Listening – Library card', band: '5.0', section: 1,
      script: 'A: Good morning, library. How can I help you?\nB: Hello, I would like to get a library card.\nA: Of course. Can I have your family name, please?\nB: It is Nguyen, N-G-U-Y-E-N.\nA: And your phone number?\nB: 0912 345 678.',
      items: [
        { kind: 'Form Completion', t: 'fill', q: 'Family name: ___', a: ['Nguyen'], exp: 'Người nói đánh vần N-G-U-Y-E-N.' },
        { kind: 'Form Completion', t: 'fill', q: 'Phone number: ___', a: ['0912345678', '0912 345 678'], exp: 'Số điện thoại 0912 345 678.' },
        { kind: 'Multiple Choice', t: 'mcq', q: 'What does the man want?', o: ['A library card', 'A book', 'A job'], a: 0, exp: 'Anh ta nói "I would like to get a library card".' }
      ]
    }
  ],
  writing: [
    { title: '(MẪU) Task 2 – Technology', band: '6.0', kind: 'w2', prompt: 'Some people think that children should start learning to use computers at a very young age. Others believe it is better to wait until they are older.\n\nDiscuss both views and give your own opinion.\n\nWrite at least 250 words.' }
  ],
  speaking: [
    { title: '(MẪU) Part 1 – Hometown', band: '5.5', kind: 's1', questions: ['Where is your hometown?', 'What do you like most about your hometown?', 'Has your hometown changed much in recent years?', 'Would you like to live there in the future? Why?'] },
    { title: '(MẪU) Part 2 + 3 – A useful website', band: '6.0', kind: 's2', cue: 'Describe a website you use often.\nYou should say:\n- what the website is\n- how often you use it\n- what you use it for\nand explain why it is useful to you.', followups: ['How has the internet changed the way people study?', 'Do you think people spend too much time online?', 'What problems can young people face on the internet?'] }
  ]
};

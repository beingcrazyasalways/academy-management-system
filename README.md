# BS Academy Karnal, DEMO App (Bolt design copy, preview build)

Preview build hai, live client product nahi. Har jagah DEMO label hai, sample data only.
Asli student, result ya price kuch nahi. Fees amounts sample amounts hain.
Client ko Bolt link nahi jayega, Yantra isko Sahavia link par deploy karega.

## Design reference sach
Bolt reference https://bs-academy-mobile-ap-kwvp.bolt.host is machine ke text fetch par
200 aaya par JS app hone se design text/screenshot extract nahi ho paya. Design saved
spec se rebuild hai: light premium ivory, navy #133769, magenta #730A56, gold #CEA13B,
logo top, premium simplified English, bottom tabs, Join Live Class. Founder phone par
Bolt se side-by-side final judgement hoga, exact copy ka dawa bina us check ke nahi.
Purana dead demo design use nahi hua, naya folder hai.

## Chalana
Static app, build step nahi. Deploy files: index.html, app.css, app.js, logo.png.

## Andar kya hai
Ek app, teen demo login tap karke andar, password nahi:
- Teacher: Today live class + schedule, Classes, Students, Work (assignment, notice,
  marks, attendance), Fees status.
- Student: Today Join Live Class, Timetable + recordings, Work assignments submit,
  Results growth, Fees due/paid.
- Parent: Today attendance PRESENT, Growth chart, Work, Fees, Notices, teacher remarks.
- Live room: DEMO video placeholder (asli video nahi, screen par likha hai), chat,
  Ask doubt, Leave, join par attendance auto present, class end par recording.
Data localStorage mein, refresh par bachta hai, cross-role turant update.

## Proof
Playwright Chromium 390px, 8/8 PASS, console error none: login 3 role, teacher live,
logout, student join button, live room, parent attendance, no side scroll.
Screenshots screenshots/ folder mein login, teacher, student, live room, parent, growth.

## Baaki sach
Backend nahi, data sirf usi browser mein, doosre phone sync nahi. Asli product ke liye
backend, asli login, video provider chahiye hoga. Deploy Yantra karega.

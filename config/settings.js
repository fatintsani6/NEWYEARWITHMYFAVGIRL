/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║       NEW YEAR LOVE LETTER — SEMUA PENGATURAN DI SINI        ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "250826";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "MY PRINCESS INTAN NAJWA";


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Sempurna",
    artist: "Andra and the Backbone",
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Senyum awak buat hari saya jadi lebih tenang dan bahagia." },
  { file: "img2.jpeg", caption: "Saya bersyukur kerana boleh ada awak dalam hidup saya." },
  { file: "img3.jpeg", caption: "Setiap masa bersama awak adalah masa yang paling saya hargai." },
  { file: "img4.jpeg", caption: "Awak adalah bahagian paling indah dalam perjalanan saya." },
  { file: "img5.jpeg", caption: "Awak buat hari biasa pun rasa istimewa." },
  { file: "img6.jpeg", caption: "Hati saya rasa paling selamat bila bersama awak." },
  { file: "img7.jpeg", caption: "Kalau saya boleh ulang semua masa, saya tetap pilih kita." },
  { file: "img8.jpeg", caption: "My princess, always my favorite person." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
"hyee myy princessss🤗🧸💐🤍✨ HAPPY NEW YEAR MY PRETTY GIRLLL😝🥳🥳🤗🤭",
"semogaa dii tahunn yangg baruu nii jadii tahun yang lebihh baikk darii tahun ii yangg lepasss.. semoga tahun nii adalahhh tahunn yangg palinggg happyyy untukk caayangg cayee🤗",
"semogaa tahunn nii relayyy kitaa makinn kuatt dann bahagiaa.. dapatt capaii targett masingg ii dengann senanggg samaa ii.. semogaa tahunn nii kitaa jalaniii dengann tenanggg.. dapattt berkongsii lagii banyakkk ceritaa.. kitaa jalann samaa ii yaa.. tepiss semuaa masalahh yangg datangg.🥺🥺",
"untukk tahunn lepass.. i just wanna sayy THANK YOU SOO MUCHH😖😖💕 becausee u make me feelll happyy, calmm, felll loved byy someonee, feell not alonee, always give me encouragement, i reallyyy ii appreciated u..🤗😖🤍💕",
"andd sorryyy sebabb sayaa lahh kitaa banyak jugakk bergaduhh andd terasaa tahunn lepass😔 im really ii sorryyy saayangg🥺 sayaa azamm takk nakk watt awakk sedihh dahh tahunn nii.. sorryyy tauu awakk dapattt sayaa yangg banyakk kurangg nii😔 amirr saayangg waawaa sangatt ii.",
"amirr sayaangg relayyy kitaaa.. amirr akannn usahaa ubahh dirii amirr jadii lebihh baikk untukk tahunn depann andd akann datanggg okeeyy🫠🫠 amirr harapp wawaaa ponn buatt bende yangg samaa.",
"andd lastlyyy.. thankss sebabbb pilihhh amirr jadii partnerrr awakkk.. sebab buatt sayaa senyumm slaluu terimaa seadaa nyee sayaa nii☺️",
"HAPPY NEW YEAR MY PRINCESS, ALWAYSS MY FAV PERSON🥳 I LOVEE UU SO MUCHH NUR INTAN NAJWA!!😝😝🤗😚😋💝💐💕🧸💖🧸💝🫶🏻💞🤍🩷🌸❤️‍🔥🤍💕🤍💕💗💓🦖"
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year: "Chapter One",
    title: "Where it all began",
    text: "The moment I found someone who made ordinary days feel warmer.",
  },
  {
    depth: "8m",
    year: "Chapter Two",
    title: "Our quiet moments",
    text: "The simple talks, laughs and little moments that became so meaningful.",
  },
  {
    depth: "16m",
    year: "Chapter Three",
    title: "Through every storm",
    text: "We had ups and downs, but we still learned, grew and found our way back.",
  },
  {
    depth: "24m",
    year: "Chapter Four",
    title: "A brighter new year",
    text: "I hope this year brings us closer, stronger and happier together.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "star",    text: "Semoga tahun baru ini membawa banyak kegembiraan dan senyuman untuk awak." },
  { icon: "heart",   text: "Semoga hubungan kita makin kuat, tenang dan bahagia setiap hari." },
  { icon: "compass", text: "Semoga awak capai semua target dengan tenang dan penuh semangat." },
  { icon: "wave",    text: "Semoga semua masalah tahun lepas hilang dan diganti dengan cerita indah." },
  { icon: "anchor",  text: "Semoga kita sentiasa bersama dan saling menyokong." },
  { icon: "shell",   text: "Happy New Year, my princess. Always my favorite person." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE = "heyy i just opened your New Year letter, tysm for everything! ✨";

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
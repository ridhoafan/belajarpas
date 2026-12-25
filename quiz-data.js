/**
 * BelajarPas — Data Kuis & Profil Gaya Belajar
 * 8 pertanyaan kontekstual untuk siswa SMA & mahasiswa di Indonesia.
 * Urutan opsi Visual / Auditori / Kinestetik diacak seimbang di tiap soal.
 */
(function (global) {
  'use strict';

  var QUESTIONS = [
    {
      id: 1,
      category: 'Memahami Materi Baru',
      question: 'Saat guru atau dosen menjelaskan bab baru yang cukup rumit, cara apa yang paling cepat membuatmu paham?',
      options: [
        {
          style: 'visual',
          text: 'Melihat diagram, bagan alur, atau slide yang rapi dengan sorotan poin penting.'
        },
        {
          style: 'auditori',
          text: 'Mendengarkan penjelasan lisan yang runtut sambil sesekali ikut sesi tanya jawab.'
        },
        {
          style: 'kinestetik',
          text: 'Langsung mencoba contoh soal atau praktik langkah demi langkah dari materi tersebut.'
        }
      ]
    },
    {
      id: 2,
      category: 'Kebiasaan Mencatat',
      question: 'Seperti apa gaya catatan belajar yang biasanya paling membantumu saat mengulang materi?',
      options: [
        {
          style: 'auditori',
          text: 'Mencatat kata kunci singkat lalu menjelaskannya kembali dengan suara pelan atau berdiskusi.'
        },
        {
          style: 'kinestetik',
          text: 'Menulis ulang poin inti sambil mengerjakan latihan soal atau menempel sticky notes di meja.'
        },
        {
          style: 'visual',
          text: 'Membuat mind map, tabel perbandingan, panah penghubung, dan menandai pakai stabilo berwarna.'
        }
      ]
    },
    {
      id: 3,
      category: 'Persiapan Ujian',
      question: 'H-3 sebelum ujian (UTS, UAS, atau tryout UTBK), metode belajar mana yang terasa paling efektif bagimu?',
      options: [
        {
          style: 'kinestetik',
          text: 'Memperbanyak simulasi soal dengan timer dan langsung mengecek bagian mana yang masih salah.'
        },
        {
          style: 'visual',
          text: 'Membaca ulang rangkuman visual, infografis, atau lembar rumus satu halaman yang sudah dirapikan.'
        },
        {
          style: 'auditori',
          text: 'Belajar bareng teman untuk saling mengetes materi secara lisan atau menyimak video pembahasan.'
        }
      ]
    },
    {
      id: 4,
      category: 'Menghafal Konsep & Istilah',
      question: 'Ketika harus menghafal istilah asing, rumus, atau urutan proses (misalnya Biologi, Sejarah, atau Ekonomi), kamu cenderung:',
      options: [
        {
          style: 'visual',
          text: 'Membayangkan posisi tulisan, grafik, atau ilustrasi dari halaman buku di dalam kepala.'
        },
        {
          style: 'kinestetik',
          text: 'Menuliskannya berulang kali di kertas buram atau memakai kartu flashcard yang bisa dibolak-balik.'
        },
        {
          style: 'auditori',
          text: 'Mengucapkannya berulang dengan ritme tertentu atau membuat singkatan yang enak didengar.'
        }
      ]
    },
    {
      id: 5,
      category: 'Belajar Mandiri di Rumah',
      question: 'Saat belajar mandiri dari YouTube atau platform belajar online, apa yang paling kamu perhatikan?',
      options: [
        {
          style: 'auditori',
          text: 'Intonasi dan kejelasan suara pengajar—kadang cukup didengarkan seperti podcast sambil fokus.'
        },
        {
          style: 'visual',
          text: 'Kualitas animasi, tulisan di papan digital, dan tampilan grafis yang mudah diikuti mata.'
        },
        {
          style: 'kinestetik',
          text: 'Apakah ada jeda untuk pause video lalu ikut mempraktikkan soal atau proyek kecilnya sendiri.'
        }
      ]
    },
    {
      id: 6,
      category: 'Mengatasi Rasa Bosan',
      question: 'Kalau sudah belajar 45 menit dan mulai kehilangan fokus, apa yang biasanya mengembalikan semangatmu?',
      options: [
        {
          style: 'kinestetik',
          text: 'Berdiri, jalan sebentar, ganti posisi duduk, atau pindah mengerjakan tipe soal yang lebih menantang.'
        },
        {
          style: 'auditori',
          text: 'Mendiskusikan materi yang bikin bingung dengan teman atau mendengarkan musik instrumental ringan.'
        },
        {
          style: 'visual',
          text: 'Merapikan meja belajar, mengganti tampilan catatan jadi skema gambar, atau melihat target belajar tertulis.'
        }
      ]
    },
    {
      id: 7,
      category: 'Presentasi & Tugas Kelompok',
      question: 'Saat dapat tugas kelompok presentasi di kelas atau kampus, peran mana yang paling nyaman kamu ambil?',
      options: [
        {
          style: 'visual',
          text: 'Merancang struktur slide, memilih grafik/ilustrasi, dan merapikan alur tampilan presentasi.'
        },
        {
          style: 'auditori',
          text: 'Menjadi pembicara utama yang menjelaskan materi, memandu diskusi, dan menjawab pertanyaan audiens.'
        },
        {
          style: 'kinestetik',
          text: 'Menyiapkan demo langsung, studi kasus nyata, atau contoh simulasi supaya audiens bisa ikut mencoba.'
        }
      ]
    },
    {
      id: 8,
      category: 'Mengingat Informasi Penting',
      question: 'Setelah selesai kelas atau seminar, hal apa yang paling lama menempel di ingatanmu?',
      options: [
        {
          style: 'auditori',
          text: 'Kalimat penjelasan, analogi unik, atau cerita yang diucapkan langsung oleh pemateri.'
        },
        {
          style: 'kinestetik',
          text: 'Aktivitas praktik, kuis interaktif, atau pengalaman saat kamu ikut mengerjakan sesuatu di kelas.'
        },
        {
          style: 'visual',
          text: 'Sketsa di papan tulis, warna slide, atau bentuk diagram utama yang ditampilkan di layar.'
        }
      ]
    }
  ];

  var STYLES = {
    visual: {
      key: 'visual',
      name: 'Visual',
      tagline: 'Pemikir Gambar, Struktur & Pola',
      previewDesc: 'Cepat paham lewat diagram, warna penanda, peta konsep, dan tata letak catatan yang rapi.',
      previewTip: 'Ubah rangkuman bab menjadi mind map satu halaman dengan 3 warna stabilo berbeda untuk konsep inti, contoh, dan rumus.',
      previewScores: { visual: 63, auditori: 25, kinestetik: 12 },
      description:
        'Otakmu paling cepat memproses dan menyimpan informasi ketika disajikan dalam bentuk visual yang terstruktur—seperti bagan, grafik, warna pembeda, dan tata letak yang rapi. Kamu cenderung mudah mengingat "bentuk" suatu konsep atau di bagian halaman mana informasi tersebut berada.',
      pitfall:
        'Hanya membaca paragraf teks panjang tanpa membuat skema atau mencatat secara monoton satu warna sehingga mata cepat lelah dan sulit membedakan inti materi.',
      tips: [
        {
          title: 'Gunakan Sistem Kode Warna 3 Tingkat',
          detail: 'Pakai maksimal 3 warna stabilo atau pulpen: satu untuk definisi/konsep utama, satu untuk rumus atau tanggal penting, dan satu untuk contoh soal.'
        },
        {
          title: 'Ubah Bab Panjang Jadi Mind Map Satu Halaman',
          detail: 'Setelah selesai 1 bab, gambar cabang hubungan antar-subtopik di kertas A4 polos agar otak melihat gambaran besarnya sekaligus.'
        },
        {
          title: 'Pakai Tabel Perbandingan untuk Materi Mirip',
          detail: 'Saat belajar materi yang mudah tertukar (misalnya teori ekonomi, sistem organ, atau tenses), susun dalam tabel kolom berdampingan.'
        },
        {
          title: 'Manfaatkan Video Animasi & Infografis',
          detail: 'Sebelum membaca buku teks tebal, tonton dulu video visual 5–10 menit untuk membangun kerangka gambar di kepalamu.'
        },
        {
          title: 'Tempel Lembar Rumus di Area Pandang',
          detail: 'Buat cheat-sheet visual berisi rumus atau konsep tersulit lalu tempel di dinding meja belajar agar terserap secara pasif setiap hari.'
        }
      ]
    },
    auditori: {
      key: 'auditori',
      name: 'Auditori',
      tagline: 'Penyerap Suara, Cerita & Diskusi',
      previewDesc: 'Cepat menangkap materi lewat penjelasan lisan, diskusi interaktif, dan mengulang konsep dengan suara.',
      previewTip: 'Rekam rangkuman 3 menit dengan suaramu sendiri lalu dengarkan ulang saat perjalanan menuju sekolah atau kampus.',
      previewScores: { visual: 25, auditori: 63, kinestetik: 12 },
      description:
        'Kamu menyerap informasi paling kuat melalui pendengaran, intonasi, ritme kata, dan percakapan. Materi yang sekadar dibaca dalam hati sering terasa kurang "klik", tetapi begitu kamu mendengarkan penjelasan yang baik atau mengucapkannya ulang dengan bahasamu sendiri, pemahamanmu langsung melonjak.',
      pitfall:
        'Belajar di tempat yang penuh obrolan bising atau terlalu lama membaca diam-diam tanpa pernah menyuarakan atau mendiskusikan ulang materi yang dipelajari.',
      tips: [
        {
          title: 'Terapkan Teknik Feynman Secara Lisan',
          detail: 'Tutup buku lalu jelaskan ulang satu subbab dengan suara lantang seolah-olah sedang mengajari teman yang belum paham.'
        },
        {
          title: 'Buat Voice Note Rangkuman 3 Menit',
          detail: 'Rekam poin inti pelajaran dengan suaramu sendiri di HP, lalu putar kembali saat berangkat ke sekolah/kampus atau sebelum tidur.'
        },
        {
          title: 'Jadwalkan Sesi Tanya Jawab Bersama Teman',
          detail: 'Belajar kelompok singkat 30–45 menit untuk saling melempar pertanyaan lisan jauh lebih efektif daripada membaca sendiri berjam-jam.'
        },
        {
          title: 'Ubah Hafalan Jadi Jembatan Keledai Berirama',
          detail: 'Susun akronim atau kalimat pendek yang enak diucapkan agar daftar istilah, klasifikasi, atau urutan proses cepat melekat.'
        },
        {
          title: 'Pilih Lingkungan Tenang atau Audio Fokus Ringan',
          detail: 'Hindari lagu berlirik saat menghafal; gunakan keheningan atau suara instrumental lembut/white noise agar jalur pendengaranmu tidak terpecah.'
        }
      ]
    },
    kinestetik: {
      key: 'kinestetik',
      name: 'Kinestetik',
      tagline: 'Pembelajar Praktik, Simulasi & Aksi',
      previewDesc: 'Memahami konsep paling dalam saat langsung mencoba soal, simulasi nyata, dan belajar aktif bergerak.',
      previewTip: 'Gunakan pola 25 menit latihan soal aktif + 5 menit jeda gerak, dan pakai kartu flashcard fisik saat mengulang materi.',
      previewScores: { visual: 12, auditori: 25, kinestetik: 63 },
      description:
        'Kamu belajar paling maksimal ketika terlibat langsung—mencoba soal, menulis ulang dengan tangan, membuat simulasi, atau mengaitkan teori dengan contoh nyata. Duduk diam terlalu lama hanya membaca slide pasif membuat energimu cepat turun, padahal saat aktif bergerak atau praktik kamu bisa fokus sangat dalam.',
      pitfall:
        'Memaksa diri duduk 2–3 jam nonstop hanya membaca teori dari awal sampai akhir tanpa jeda gerak atau tanpa langsung mencoba latihan soal.',
      tips: [
        {
          title: 'Terapkan Rumus 30% Teori, 70% Latihan Soal',
          detail: 'Jangan menunggu hafal semua teori dulu—baca konsep inti singkat lalu segera kerjakan soal agar otak belajar lewat pengalaman langsung.'
        },
        {
          title: 'Gunakan Pomodoro Aktif (25 Menit Fokus + 5 Menit Gerak)',
          detail: 'Setiap selesai 1 sesi 25 menit, berdiri, lakukan peregangan, atau berjalan sebentar supaya konsentrasi tetap tajam di sesi berikutnya.'
        },
        {
          title: 'Buat Flashcard Fisik untuk Active Recall',
          detail: 'Tulis pertanyaan di sisi depan dan jawaban di sisi belakang kartu; membolak-balik kartu sambil berdiri melibatkan memori motorikmu.'
        },
        {
          title: 'Tulis Ulang Rumus & Konsep di Kertas Kosong',
          detail: 'Menulis dengan tangan (bukan sekadar membaca layar) mengaktifkan ingatan otot dan membantumu langsung tahu bagian yang masih lupa.'
        },
        {
          title: 'Kaitkan Materi dengan Studi Kasus Nyata',
          detail: 'Cari contoh penerapan konsep di kehidupan sehari-hari, eksperimen kecil, atau mini-proyek agar teori terasa konkret dan mudah diingat.'
        }
      ]
    }
  };

  global.BELAJARPAS_DATA = {
    questions: QUESTIONS,
    styles: STYLES,
    styleOrder: ['visual', 'auditori', 'kinestetik']
  };
})(window);

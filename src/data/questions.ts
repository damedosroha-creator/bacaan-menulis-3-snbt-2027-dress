import { QuestionGroup, QuestionItem } from '../types/exam';
import { SLIDE_MOTIVATIONS } from './motivations';

/**
 * Bank Soal HOTS SNBT 2027 — Pemahaman Bacaan dan Menulis
 * Struktur 100% mengikuti PDF sumber (PROSUS INTEN TO-11):
 * - Total: 20 soal dalam 7 kelompok slide
 * - Jenis stimulus: Paragraf bernomor (Teks 1–6) & kalimat acak bernomor (Soal 20)
 * - Format soal: 18 Pilihan Ganda (A–E) + 2 Isian Singkat Angka (No. 2 dan No. 6)
 * - Seluruh substansi wacana diperbarui dengan tingkat penalaran HOTS lebih tinggi.
 */

export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: 'group-teks-1',
    slideIndex: 0,
    label: 'Teks 1',
    title: 'Teks 1',
    showTitle: true,
    instruction:
      'Bacalah tulisan di bawah ini untuk menjawab soal 01 s.d. 05, kemudian jawablah soal-soal yang tersedia sesuai instruksi masing-masing nomor.',
    sourceNote: 'Adaptasi konseptual kajian historiografi digital & pelestarian arsip',
    stimulusType: 'multi-paragraph',
    questionNumbers: [1, 2, 3, 4, 5],
    motivation: SLIDE_MOTIVATIONS[0],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Bagaimana kita dapat memastikan keutuhan rekaman peradaban masa kini agar tetap terbaca ratusan tahun mendatang?',
          },
          {
            number: 2,
            text: 'Arsip berbasis komputasi awan barangkali menjadi jawaban pertama yang terlintas di benak masyarakat modern.',
          },
          {
            number: 3,
            text: 'Anggapan tersebut berdasar karena inovasi penyimpanan digital mampu mendokumentasikan berbagai peristiwa nyaris tanpa jeda.',
            boldWords: ['mendokumentasikan'],
          },
          {
            number: 4,
            text: 'Di samping itu, perubahan paradigma pengindeksan memungkinkan jutaan berkas multimedia terpelihara secara terstruktur dan mudah diakses lintas benua.',
            boldWords: ['terpelihara'],
          },
          {
            number: 5,
            text: 'Meskipun ekosistem literasi modern terlihat kian mapan, ketahanan informasi digital justru menyimpan paradoks yang jarang disadari.',
          },
          {
            number: 6,
            text: 'Sebab, dokumen fisik yang tampak usang sering kali memiliki ketahanan yang melampaui usia server komersial dan perangkat lunak.',
          },
          {
            number: 7,
            text: 'Sebelum era komputerisasi meluas, transmisi memori kolektif mengandalkan naskah fisik, prasasti, serta catatan tervalidasi yang komprehensif.',
            boldWords: ['komprehensif'],
          },
          {
            number: 8,
            text: 'Sejumlah lembaga penelitian bahkan tetap mempertahankan metode pengarsipan analog sebagai cadangan strategis.',
            boldWords: ['mempertahankan'],
          },
          {
            number: 9,
            text: 'Dalam praktiknya, kerja pengarsipan modern menuntut keterlibatan lintas disiplin antara pustakawan, sejarawan, dan pakar teknologi informasi.',
          },
          {
            number: 10,
            text: 'Para kurator arsip menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini.',
          },
          {
            number: 11,
            text: 'Prosedur tersebut menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma.',
          },
        ],
      },
      {
        sentences: [
          {
            number: 12,
            text: 'Meski menjanjikan efisiensi luar biasa, digitalisasi penuh memiliki kelemahan struktural ketika tim teknis mulai mengkompilasi ribuan data tanpa protokol audit.',
            boldWords: ['mengkompilasi'],
          },
          {
            number: 13,
            text: 'Kerentanan yang paling mendasar yaitu keterbatasan migrasi format berkas yang menyebabkan arsip digital berisiko tidak terbaca dalam dua dekade.',
          },
          {
            number: 14,
            text: 'Sedikit demi sedikit, konteks historis dan integritas dokumen dapat tergerus apabila ketergantungan pada sistem tertutup tidak dikendalikan.',
            boldWords: ['integritas'],
          },
          {
            number: 15,
            text: 'Lebih jauh lagi, peluang penyuntingan tanpa jejak membuat batas antara arsip asli dan rekayasa informasi semakin kabur.',
          },
        ],
      },
    ],
  },
  {
    id: 'group-teks-2',
    slideIndex: 1,
    label: 'Teks 2',
    title: 'Teks 2',
    showTitle: true,
    instruction:
      'Bacalah tulisan di bawah ini untuk menjawab soal 06 s.d. 10, kemudian jawablah soal-soal yang tersedia sesuai instruksi masing-masing nomor.',
    sourceNote: 'Adaptasi konseptual kajian arsitektur vernakular Nusantara',
    stimulusType: 'multi-paragraph',
    questionNumbers: [6, 7, 8, 9, 10],
    motivation: SLIDE_MOTIVATIONS[1],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Tersembunyi di punggung pegunungan yang berkabut di wilayah Kabupaten Manggarai, Flores, Desa Adat Wae Rebo menyimpan warisan arsitektur vernakular yang langka.',
          },
          {
            number: 2,
            text: 'Menurut tradisi lisan setempat, permukiman tersebut dirintis oleh seorang perantau bernama Empu Maro ratusan tahun silam.',
          },
          {
            number: 3,
            text: 'Hingga kini, masyarakatnya mempertahankan tujuh rumah adat Mbaru Niang yang melingkari halaman tengah secara simetris.',
          },
          {
            number: 4,
            text: 'Tidak mengherankan, tatanan ruang permukiman tradisional di lereng curam ini selaras dengan ekosistem hutan hujan.',
          },
        ],
      },
      {
        sentences: [
          {
            number: 5,
            text: 'Jika di Sumatra terdapat rumah panjang berkolong tinggi, maka di Flores hadir Mbaru Niang dengan konstruksi atap lontar berlapis.',
          },
          {
            number: 6,
            text: 'Struktur lima tingkat pada setiap rumah memiliki fungsi sosial, ekologis, dan spiritual yang berbeda.',
          },
          {
            number: 7,
            text: 'Lantai dasar menjadi ruang berkumpulnya keluarga besar, sedangkan empat tingkat di atasnya berfungsi sebagai lumbung pangan dan tempat penyimpanan benda pusaka.',
          },
          {
            number: 8,
            text: 'Di kawasan pegunungan tropis Indonesia, rancangan rumah kerucut berskala besar seperti ini tergolong sangat terbatas.',
          },
          {
            number: 9,
            text: 'Arsitektur yang dirancang tanpa paku besi ini mampu menahan beban berat dan, bahkan, tetap kokoh menghadapi guncangan gempa bumi.',
          },
          {
            number: 10,
            text: 'Teknik pengikatan sambungan kayu menggunakan tali ijuk dipilih agar konstruksi bangunan bersifat lentur.',
          },
          {
            number: 11,
            text: 'Keberadaan Wae Rebo yang dahulu terisolasi kini mulai dikaji oleh para arsitek dan peneliti keberlanjutan internasional.',
          },
        ],
      },
    ],
  },
  {
    id: 'group-teks-3',
    slideIndex: 2,
    label: 'Teks 3',
    title: 'Teks 3',
    showTitle: true,
    instruction:
      'Bacalah tulisan di bawah ini untuk menjawab soal 11 s.d. 14, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    sourceNote: 'Adaptasi konseptual kajian ekologi mikroba tanah & jaringan mikoriza',
    stimulusType: 'single-paragraph',
    questionNumbers: [11, 12, 13, 14],
    motivation: SLIDE_MOTIVATIONS[2],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Implikasi utama dari riset ekologi ini, yang menyoroti jaringan hifa jamur mikoriza serta pola pertukaran nutrisinya, adalah terungkapnya sistem distribusi karbon yang menyerupai jejaring komunikasi biologis.',
          },
          {
            number: 2,
            text: 'Dengan demikian, para peneliti memprediksi semakin tingginya ketergantungan pohon dewasa terhadap koneksi bawah tanah tersebut saat menghadapi kemarau panjang.',
          },
          {
            number: 3,
            text: 'Ketika kadar kelembapan tanah menurun drastis, [...]',
          },
          {
            number: 4,
            text: 'Mekanisme yang dilakukan oleh sebagian besar jaringan mikoriza agar dapat menyeimbangkan pasokan air antarspesies tanaman.',
          },
          {
            number: 5,
            text: 'Namun, eksperimen tersebut masih terbatas pada plot hutan subtropis dan belum mencakup vegetasi gambut tropis.',
          },
          {
            number: 6,
            text: 'Ada berkesimpulan bahwa temuan ini belum konklusif.',
          },
          {
            number: 7,
            text: '[...], pengujian lanjutan di berbagai bioma diharapkan mampu memvalidasi keandalan hipotesis tersebut serta memperkaya strategi konservasi hutan.',
          },
        ],
      },
    ],
  },
  {
    id: 'group-teks-4',
    slideIndex: 3,
    label: 'Teks 4',
    title: 'Teks di bawah ini untuk menjawab soal nomor 15 dan 16.',
    showTitle: true,
    stimulusType: 'single-paragraph',
    questionNumbers: [15, 16],
    motivation: SLIDE_MOTIVATIONS[3],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Kemampuan memahami argumen panjang sebagian besar dipengaruhi oleh kebiasaan literasi seseorang.',
          },
          {
            number: 2,
            text: 'Oleh sebab, pelajar perlu membiasakan diri membaca teks utuh secara bertahap.',
          },
          {
            number: 3,
            text: 'Dalam konteks ini, disiplin mengelola waktu layar memegang peran yang sangat menentukan.',
          },
          {
            number: 4,
            text: 'Lingkungan belajar yang minim distraksi juga menjadi faktor pendukung yang krusial.',
          },
          {
            number: 5,
            text: 'Pendidik perlu berkolaborasi dengan keluarga dan komunitas literasi [...]',
          },
        ],
      },
    ],
  },
  {
    id: 'group-teks-5',
    slideIndex: 4,
    label: 'Teks 5',
    title: 'Teks di bawah ini untuk menjawab soal nomor 17 dan 18.',
    showTitle: true,
    stimulusType: 'single-paragraph',
    questionNumbers: [17, 18],
    motivation: SLIDE_MOTIVATIONS[4],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Laporan oseanografi terbaru menyebutkan seandainya tingkat keasaman permukaan laut tropis meningkat secara signifikan akibat serapan emisi karbon berlebih.',
          },
          {
            number: 2,
            text: 'Fenomena tersebut diukur melalui penurunan indeks pH serta ketersediaan ion karbonat yang krusial bagi biota pembentuk cangkang.',
          },
          {
            number: 3,
            text: 'Perairan yang [...] karbon dioksida berlebih ini menghambat pertumbuhan alga simbiotik dan [...] pada pemutihan karang massal.',
          },
          {
            number: 4,
            text: 'Apabila pemutihan berlangsung berulang tanpa jeda pemulihan, populasi ikan karang ikut menyusut secara drastis.',
          },
          {
            number: 5,
            text: 'Perubahan tersebut tidak hanya dipicu oleh emisi industri, tetapi juga oleh degradasi hutan bakau di kawasan pesisir.',
          },
          {
            number: 6,
            text: 'Tanpa akar bakau yang rapat, sedimen daratan mengalir langsung ke perairan dangkal dan mengurangi kejernihan air.',
          },
          {
            number: 7,
            text: 'Akibatnya, penetrasi cahaya matahari yang dibutuhkan terumbu karang untuk berfotosintesis ikut terhambat.',
          },
          {
            number: 8,
            text: 'Kondisi berlapis ini menegaskan bahwa perlindungan pesisir menuntut integrasi kebijakan darat dan laut.',
          },
        ],
      },
    ],
  },
  {
    id: 'group-teks-6',
    slideIndex: 5,
    label: 'Teks 6',
    showTitle: false,
    stimulusType: 'single-paragraph',
    questionNumbers: [19],
    motivation: SLIDE_MOTIVATIONS[5],
    paragraphs: [
      {
        sentences: [
          {
            number: 1,
            text: 'Sebagai kawasan bahari unggulan, Kabupaten Wakatobi memiliki gugusan pulau yang kaya keanekaragaman hayati.',
          },
          {
            number: 2,
            text: 'Perairan di wilayah Provinsi Sulawesi Tenggara ini memiliki gugusan terumbu karang tepi yang luas.',
          },
          {
            number: 3,
            text: 'Gugusan tersebut tersusun atas empat pulau utama, yakni Pulau Wangi-Wangi, Kaledupa, Tomia, dan Binongko.',
          },
          {
            number: 4,
            text: 'Keempat gugusan itu dikategorikan sebagai Kepulauan Karang yang berperan penting sebagai benteng alami dari gelombang besar.',
          },
          {
            number: 5,
            text: 'Di sebelah utara Pulau Wangi-Wangi terdapat palung laut dalam dengan suhu permukaan yang relatif stabil.',
          },
        ],
      },
    ],
  },
  {
    id: 'group-soal-20',
    slideIndex: 6,
    label: 'Soal 20',
    showTitle: false,
    stimulusType: 'standalone-order',
    questionNumbers: [20],
    motivation: SLIDE_MOTIVATIONS[6],
    paragraphs: [],
  },
];

export const QUESTIONS: QuestionItem[] = [
  // ================= GROUP 1: TEKS 1 (1–5) =================
  {
    id: 1,
    number: 1,
    groupId: 'group-teks-1',
    type: 'mcq',
    prompt: 'Kata yaitu dalam kalimat (13) seharusnya ....',
    options: [
      { key: 'A', text: 'dibiarkan saja (sudah tepat)' },
      { key: 'B', text: 'dihilangkan tanpa pengganti' },
      { key: 'C', text: 'diganti dengan kata adalah' },
      { key: 'D', text: 'diikuti dengan kata merupakan' },
      { key: 'E', text: 'diganti dengan kata antara lain' },
    ],
    correctAnswer: 'C',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.35,
    irtB: 0.75,
    explanation: {
      formal: [
        'Perhatikan struktur kalimat (13): "Kerentanan yang paling mendasar [yaitu] keterbatasan migrasi format berkas yang menyebabkan arsip digital berisiko tidak terbaca dalam dua dekade."',
        'Frasa "Kerentanan yang paling mendasar" berfungsi sebagai subjek (S), sedangkan frasa "keterbatasan migrasi format berkas..." merupakan predikat nominal (P).',
        'Dalam kaidah tata bahasa baku bahasa Indonesia (TBBBI), kata "yaitu" dan "yakni" merupakan konjungsi penjelas/perincian untuk menghadirkan aposisi atau daftar, bukan kata kerja penghubung (kopula) di antara subjek dan predikat nominal.',
        'Penggantian "yaitu" menjadi "adalah" (Opsi C) tepat karena "adalah" berfungsi sebagai verba kopula yang menandai batas subjek dan predikat sekaligus menegaskan definisi tunggal.',
        'Opsi A tidak tepat karena penggunaan "yaitu" sebagai kopula tidak baku. Opsi B membuat kalimat kehilangan penanda predikat yang jelas pada klausa panjang. Opsi D menciptakan pleonasme/struktur rancu ("yaitu merupakan"). Opsi E ("antara lain") tidak logis karena kalimat menyebutkan satu kerentanan paling mendasar (tunggal), bukan contoh dari sekumpulan daftar.',
      ],
      gacor: [
        'Lihat pola "Hal yang paling [utama/mendasar] + yaitu/yakni + [1 hal tunggal]". Itu sinyal kuat jebakan kopula!',
        'Uji cepat: kalau hanya menjelaskan 1 inti utama sebagai definisi di posisi Predikat, coret "yaitu/yakni" lalu masukkan "adalah".',
        'Eliminasi "antara lain" karena tidak ada rincian jamak/daftar; eliminasi "yaitu merupakan" karena boros dua penghubung.',
      ],
      keyInsight: 'Gunakan "adalah/ialah" sebagai penghubung Subjek–Predikat nominal; simpan "yaitu/yakni" untuk perincian atau aposisi.',
      trapWarning: 'Banyak siswa terkecoh menganggap "yaitu" selalu sinonim dengan "adalah" padahal fungsi sintaksisnya berbeda.',
    },
  },
  {
    id: 2,
    number: 2,
    groupId: 'group-teks-1',
    type: 'numeric',
    prompt: 'Penulisan kata bercetak tebal yang salah pada teks tersebut terdapat pada kalimat nomor',
    promptNote: 'Tuliskan jawaban Anda dengan angka!',
    correctAnswer: '12',
    competency: 'Ejaan & Tanda Baca',
    irtA: 1.5,
    irtB: 1.15,
    explanation: {
      formal: [
        'Mari periksa satu per satu seluruh kata bercetak tebal dalam Teks 1 berdasarkan kaidah EYD V dan KBBI:',
        '• Kalimat (3) "mendokumentasikan": dasar dokumentasi + meN-...-kan → huruf /d/ tidak luluh (baku).',
        '• Kalimat (4) "terpelihara": ter- + pelihara → baku.',
        '• Kalimat (7) "komprehensif": serapan baku KBBI dari comprehensive (bukan komprehenship) → baku.',
        '• Kalimat (8) "mempertahankan": mem- + per- + tahan + -kan → baku.',
        '• Kalimat (12) "mengkompilasi": berasal dari kata dasar "kompilasi" yang diawali fonem /k/ diikuti vokal /o/. Berdasarkan kaidah peluluhan K-T-S-P pada awalan meN-, fonem /k/ wajib luluh menjadi /ng/ sehingga bentuk bakunya adalah "mengompilasi" (tidak ada pengecualian untuk kata dasar ini).',
        '• Kalimat (14) "integritas": bentuk baku KBBI (bukan integrasi atau entegritas) → baku.',
      ],
      gacor: [
        'Langsung scan semua kata bercetak tebal yang berawalan "me-"!',
        'Ketemu "mengkompilasi"? Cek hukum K-T-S-P: meN- + [K]ompilasi (konsonan tunggal diikuti vokal) → WAJIB luluh jadi "mengompilasi".',
        'Trik cepat: bedakan dari kata berkluster ganda seperti "mengkredit" atau "mengkritik" yang TIDAK luluh karena ada dua konsonan di awal.',
      ],
      keyInsight: 'Kaidah peluluhan K-T-S-P: awalan meN- meluluhkan konsonan awal /k, t, s, p/ bila diikuti huruf vokal (kompilasi → mengompilasi).',
      trapWarning: 'Hati-hati terkecoh dengan istilah populer di internet; "mengkompilasi" sering dipakai padahal tidak baku menurut KBBI.',
    },
  },
  {
    id: 3,
    number: 3,
    groupId: 'group-teks-1',
    type: 'mcq',
    prompt: 'Kalimat manakah yang paling efektif sebagai hasil penggabungan kalimat (10) dan (11)?',
    options: [
      {
        key: 'A',
        text: 'Para kurator arsip menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini, sehingga prosedur tersebut menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma.',
      },
      {
        key: 'B',
        text: 'Para kurator arsip menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini dengan prosedur yang menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma.',
      },
      {
        key: 'C',
        text: 'Para kurator arsip yang menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini, menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma.',
      },
      {
        key: 'D',
        text: 'Para kurator arsip menelusuri jejak digital lintas platform yang mana prosedur tersebut menuntut verifikasi berlapis untuk menafsirkan dinamika sosial masa kini agar tidak terjebak manipulasi algoritma.',
      },
      {
        key: 'E',
        text: 'Para kurator arsip menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini dengan demikian maka prosedur tersebut menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma.',
      },
    ],
    correctAnswer: 'B',
    competency: 'Kalimat Efektif',
    irtA: 1.4,
    irtB: 0.95,
    explanation: {
      formal: [
        'Kalimat (10): "Para kurator arsip menelusuri jejak digital lintas platform untuk menafsirkan dinamika sosial masa kini." Kalimat (11): "Prosedur tersebut menuntut verifikasi berlapis agar tidak terjebak pada manipulasi algoritma."',
        'Hubungan logis antara kedua kalimat bersifat peluasan cara/prosedur (bukan sebab-akibat langsung).',
        'Opsi B paling efektif: mempertahankan subjek tunggal yang jelas ("Para kurator arsip"), predikat ("menelusuri"), objek, tujuan, dan memadukan isi kalimat (11) sebagai frasa keterangan cara ("dengan prosedur yang menuntut verifikasi berlapis...") tanpa tanda koma berlebih maupun konjungsi tidak baku.',
        'Opsi A tidak tepat karena menyisipkan tanda koma sebelum "sehingga" (konjungsi intrakalimat) serta mengubah relasi cara menjadi kausalitas yang kurang presisi. Opsi C salah secara sintaksis karena tanda koma memisahkan subjek dan predikat serta mengacaukan pelaku "menuntut". Opsi D menggunakan bentuk tidak baku "yang mana" (terjemahan harfiah which). Opsi E boros/pleonastis ("dengan demikian maka").',
      ],
      gacor: [
        'Cari tiga penyakit kalimat langsung untuk eliminasi cepat:',
        '1) Ada "yang mana"? Coret (D gugur).',
        '2) Ada "dengan demikian maka"? Pleonasme, coret (E gugur).',
        '3) Ada koma memisahkan Subjek ("Para kurator arsip yang...") dari Predikat ("menuntut")? Coret (C gugur).',
        '4) Bandingkan A vs B: A pakai ", sehingga" (kurang tepat untuk relasi cara + koma salah), B mulus pakai "dengan prosedur yang...". Kunci B!',
      ],
      keyInsight: 'Penggabungan kalimat efektif tidak boleh memisahkan S dan P dengan koma, tidak memakai "yang mana", dan tidak menggandakan konjungsi.',
    },
  },
  {
    id: 4,
    number: 4,
    groupId: 'group-teks-1',
    type: 'mcq',
    prompt: 'Apa judul yang paling tepat untuk teks tersebut?',
    options: [
      { key: 'A', text: 'Keunggulan Komputasi Awan dalam Mendokumentasikan Peristiwa Modern' },
      { key: 'B', text: 'Sejarah Naskah Fisik sebagai Alternatif Pengarsipan Analog' },
      { key: 'C', text: 'Dampak Manipulasi Algoritma terhadap Keaslian Informasi Publik' },
      { key: 'D', text: 'Perbandingan Biaya Server Komersial dan Perangkat Lunak Arsip' },
      { key: 'E', text: 'Tantangan Verifikasi dan Pelestarian Memori dalam Era Arsip Digital' },
    ],
    correctAnswer: 'E',
    competency: 'Gagasan & Struktur Teks',
    irtA: 1.25,
    irtB: 0.45,
    explanation: {
      formal: [
        'Judul yang baik harus singkat, representatif, logis, serta mampu memayungi gagasan utama paragraf pertama maupun paragraf kedua.',
        'Paragraf 1 membahas peralihan dan paradoks ketahanan informasi digital dibanding arsip analog serta perlunya verifikasi lintas disiplin kurator arsip (kalimat 1–11).',
        'Paragraf 2 menguraikan kelemahan struktural digitalisasi penuh: protokol audit, migrasi format berkas, risiko kehilangan konteks historis, dan kaburnya batas arsip asli vs rekayasa (kalimat 12–15).',
        'Opsi E merangkum keseluruhan poros bahasan (verifikasi + pelestarian memori + era arsip digital) secara proporsional.',
        'Opsi A hanya menyorot bagian awal paragraf 1 (terlalu sempit). Opsi B hanya menyinggung kalimat 7–8. Opsi C terlalu sempit dan hanya merujuk kalimat 11 dan 15. Opsi D tidak dibahas (teks tidak membandingkan biaya server).',
      ],
      gacor: [
        'Gunakan teknik "Atap Paragraf": judul wajib menutupi Paragraf 1 DAN Paragraf 2 sekaligus!',
        'P1 = arsip digital, paradoks, verifikasi kurator. P2 = kelemahan migrasi & keaslian arsip digital.',
        'Satu-satunya opsi yang memuat kata payung untuk P1 + P2 tanpa terlalu sempit adalah E.',
      ],
      keyInsight: 'Hindari opsi judul yang hanya benar untuk satu paragraf atau menyebut detail yang tidak menjadi fokus teks.',
    },
  },
  {
    id: 5,
    number: 5,
    groupId: 'group-teks-1',
    type: 'mcq',
    prompt: 'Penggunaan kata sambung yang tidak tepat terdapat pada ....',
    options: [
      { key: 'A', text: 'kalimat (1).' },
      { key: 'B', text: 'kalimat (3).' },
      { key: 'C', text: 'kalimat (4).' },
      { key: 'D', text: 'kalimat (5).' },
      { key: 'E', text: 'kalimat (6).' },
    ],
    correctAnswer: 'E',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.45,
    irtB: 1.05,
    explanation: {
      formal: [
        'Periksa jenis dan posisi konjungsi pada setiap kalimat yang ditawarkan:',
        '• Kalimat (1): menggunakan kata tanya "Bagaimana" dan konjungsi "agar" secara intrakalimat → tepat.',
        '• Kalimat (3): menggunakan "karena" sebagai konjungsi subordinatif kausal di tengah kalimat tanpa tanda koma di depannya → tepat.',
        '• Kalimat (4): menggunakan "Di samping itu," sebagai konjungsi antarkalimat dengan tanda koma sesudahnya → tepat.',
        '• Kalimat (5): menggunakan "Meskipun ...," pada anak kalimat di awal kalimat diikuti tanda koma sebelum induk kalimat → tepat.',
        '• Kalimat (6): diawali dengan "Sebab," diikuti tanda koma. Kata "sebab" adalah konjungsi intrakalimat (subordinatif kausal), bukan konjungsi antarkalimat, sehingga tidak boleh diletakkan di awal kalimat mandiri dengan koma. Seharusnya diganti konjungsi antarkalimat (misalnya "Oleh karena itu," atau "Pasalnya,") atau digabungkan dengan kalimat sebelumnya.',
      ],
      gacor: [
        'Cek kalimat-kalimat di pilihan jawaban yang dibuka dengan koma tepat setelah kata pertama!',
        'Kandidatnya cuma (4) "Di samping itu," (5) "Meskipun..." dan (6) "Sebab,". "Di samping itu," adalah antarkalimat sah; "Meskipun" sah karena diikuti anak + induk kalimat.',
        'Begitu lihat "Sebab," di awal kalimat mandiri: langsung sikat! Itu konjungsi intrakalimat yang salah tempat.',
      ],
      keyInsight: 'Konjungsi intrakalimat (sebab, karena, sehingga, sedangkan, melainkan) tidak boleh mengawali kalimat mandiri yang berdiri sendiri.',
      trapWarning: 'Bahasa percakapan sering membolehkan "Sebab, ...", sehingga terasa wajar di telinga padahal menyalahi kaidah baku tulis.',
    },
  },

  // ================= GROUP 2: TEKS 2 (6–10) =================
  {
    id: 6,
    number: 6,
    groupId: 'group-teks-2',
    type: 'numeric',
    prompt: 'Penggunaan tanda koma yang tidak tepat terlihat pada kalimat nomor',
    promptNote: 'Tuliskan jawaban Anda dengan angka!',
    correctAnswer: '9',
    competency: 'Ejaan & Tanda Baca',
    irtA: 1.55,
    irtB: 1.25,
    explanation: {
      formal: [
        'Mari evaluasi pemakaian tanda koma pada kalimat-kalimat utama Teks 2 berdasarkan EYD V:',
        '• Kalimat (1) & (2): tanda koma memisahkan keterangan tempat/waktu di awal kalimat dan unsur geografi berjenjang → tepat.',
        '• Kalimat (3) & (4): tanda koma memisahkan keterangan waktu/modalitas di awal kalimat → tepat.',
        '• Kalimat (7): tanda koma sebelum konjungsi pertentangan "sedangkan" → tepat.',
        '• Kalimat (9): "Arsitektur yang dirancang tanpa paku besi ini mampu menahan beban berat dan, bahkan, tetap kokoh menghadapi guncangan gempa bumi."',
        'Pengapitan kata "bahkan" dengan dua tanda koma setelah kata "dan" (", bahkan,") tidak tepat karena memutus hubungan koordinatif frasa verba dan menempatkan "bahkan" seolah-olah sisipan lepas yang tidak diperlukan. Bentuk yang baku adalah "...menahan beban berat dan bahkan tetap kokoh..." atau memecahnya menjadi kalimat baru dengan konjungsi antarkalimat "Bahkan," di awal kalimat.',
      ],
      gacor: [
        'Scan cepat semua koma ganda yang menjepit satu kata di tengah kalimat!',
        'Di kalimat (9) langsung terlihat tanda koma menjepit kata ", bahkan," tepat sesudah "dan". Itu pola klasik koma mubazir di SNBT.',
      ],
      keyInsight: 'Jangan mengapit kata "bahkan/kini/juga" dengan koma ganda di tengah kalimat sesudah konjungsi koordinatif "dan".',
    },
  },
  {
    id: 7,
    number: 7,
    groupId: 'group-teks-2',
    type: 'mcq',
    prompt: 'Kalimat (5) dapat disempurnakan dengan cara ....',
    options: [
      { key: 'A', text: 'mengganti kata konstruksi dengan struktur' },
      { key: 'B', text: 'menghilangkan kata maka' },
      { key: 'C', text: 'menambah kata sedangkan sebelum kata di Flores' },
      { key: 'D', text: 'menambahkan kata terdapat sebelum di Flores' },
      { key: 'E', text: 'menulis Mbaru Niang menjadi mbaru niang' },
    ],
    correctAnswer: 'B',
    competency: 'Kalimat Efektif',
    irtA: 1.3,
    irtB: 0.65,
    explanation: {
      formal: [
        'Kalimat (5): "Jika di Sumatra terdapat rumah panjang berkolong tinggi, maka di Flores hadir Mbaru Niang dengan konstruksi atap lontar berlapis."',
        'Pada kalimat majemuk bertingkat yang sudah menggunakan konjungsi pengandaian/syarat "Jika" pada anak kalimat, penggunaan kata "maka" di awal induk kalimat menimbulkan kelebihan konjungsi (pleonasme sintaksis).',
        'Menghilangkan kata "maka" (Opsi B) menjadikan kalimat baku dan hemat: "Jika di Sumatra terdapat rumah panjang berkolong tinggi, di Flores hadir Mbaru Niang dengan konstruksi atap lontar berlapis."',
        'Opsi A tidak memperbaiki struktur. Opsi C justru menciptakan tumpukan dua konjungsi ("Jika ..., sedangkan ..."). Opsi D merusak posisi predikat ("terdapat di Flores hadir"). Opsi E keliru karena "Mbaru Niang" merupakan nama diri khas budaya setempat.',
      ],
      gacor: [
        'Hafalkan rumus keramat PBM: "Jika ..., maka ..." = BOROS! Wajib pilih salah satu.',
        'Cek opsi yang membuang "maka" (atau "jika"). Langsung ketemu B!',
      ],
      keyInsight: 'Hindari pemakaian ganda konjungsi korelatif semu seperti "jika ... maka", "meskipun ... tetapi", atau "karena ... sehingga".',
    },
  },
  {
    id: 8,
    number: 8,
    groupId: 'group-teks-2',
    type: 'mcq',
    prompt:
      'Kalimat berikut perlu dimasukkan dalam bacaan tersebut.\n\n"Sistem sambungan lentur ini terbukti meredam getaran seismik tanpa mematahkan tiang penyangga utama."\n\nKalimat tersebut paling tepat ditempatkan setelah kalimat ....',
    options: [
      { key: 'A', text: '(7)' },
      { key: 'B', text: '(8)' },
      { key: 'C', text: '(9)' },
      { key: 'D', text: '(10)' },
      { key: 'E', text: '(11)' },
    ],
    correctAnswer: 'D',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.45,
    irtB: 0.9,
    explanation: {
      formal: [
        'Perhatikan penanda kohesi leksikal dan rujukan anaforis dalam kalimat sisipan: "Sistem sambungan lentur ini...".',
        'Frasa "sambungan lentur ini" wajib merujuk langsung pada kalimat sebelumnya yang memperkenalkan konsep sambungan kayu yang bersifat lentur.',
        'Kalimat (10) berbunyi: "Teknik pengikatan sambungan kayu menggunakan tali ijuk dipilih agar konstruksi bangunan bersifat lentur." Di sinilah frasa "sambungan kayu" dan "bersifat lentur" pertama kali muncul secara eksplisit.',
        'Meletakkan kalimat sisipan setelah kalimat (10) membentuk alur sebab-akibat yang mulus sebelum kalimat (11) menutup paragraf dengan pengakuan arsitek internasional.',
        'Penempatan setelah (7), (8), atau (9) mendahului penyebutan teknik "sambungan lentur" (loncat logika), sedangkan setelah (11) membuat rujukan "ini" terlalu jauh dari kalimat (10).',
      ],
      gacor: [
        'Temukan kata berpenanda "ini / tersebut" di kalimat sisipan: "sambungan lentur ini".',
        'Lakukan pemindaian mundur mencari kata kembarannya ("sambungan" + "lentur"). Ketemu persis di kalimat (10)!',
      ],
      keyInsight: 'Kunci soal sisipan kalimat selalu terletak pada kata penunjuk (ini/itu/tersebut) yang harus menempel tepat setelah kalimat induk rujukannya.',
    },
  },
  {
    id: 9,
    number: 9,
    groupId: 'group-teks-2',
    type: 'mcq',
    prompt: 'Kata yang dapat dihilangkan pada kalimat (1) agar menjadi lebih hemat tanpa mengubah makna adalah ....',
    options: [
      { key: 'A', text: 'wilayah' },
      { key: 'B', text: 'pegunungan' },
      { key: 'C', text: 'berkabut' },
      { key: 'D', text: 'warisan' },
      { key: 'E', text: 'langka' },
    ],
    correctAnswer: 'A',
    competency: 'Kalimat Efektif',
    irtA: 1.2,
    irtB: 0.4,
    explanation: {
      formal: [
        'Kalimat (1): "Tersembunyi di punggung pegunungan yang berkabut di wilayah Kabupaten Manggarai, Flores, Desa Adat Wae Rebo menyimpan warisan arsitektur vernakular yang langka."',
        'Kata "Kabupaten Manggarai" secara inheren sudah mengandung makna satuan wilayah administratif. Oleh karena itu, kata "wilayah" sebelumnya bersifat mubazir.',
        'Apabila kata "wilayah" dihilangkan, kalimat menjadi "...di punggung pegunungan yang berkabut di Kabupaten Manggarai, Flores..." yang tetap gramatikal, ringkas, dan tidak kehilangan makna apa pun.',
        'Menghilangkan "pegunungan" mengaburkan lokasi geografis; menghilangkan "berkabut" mengurangi informasi sifat pegunungan; menghilangkan "warisan" mengubah arti objek; menghilangkan "langka" menghilangkan penegasan keunikan arsitektur.',
      ],
      gacor: [
        'Cek kata kategori yang sudah diwakili oleh nama di sebelahnya! "wilayah Kabupaten Manggarai" = seperti menulis "kota Jakarta Selatan" atau "warna merah".',
        'Cukup tulis "di Kabupaten Manggarai" — satu kata hemat, makna 100% utuh!',
      ],
      keyInsight: 'Waspadai kata pengantar kategori (wilayah, daerah, bulan, warna) yang mubazir ketika diikuti nama diri yang sudah jelas.',
    },
  },
  {
    id: 10,
    number: 10,
    groupId: 'group-teks-2',
    type: 'mcq',
    prompt: 'Manakah yang paling tepat sebagai kalimat inti dari kalimat (4)?',
    options: [
      { key: 'A', text: 'Tidak mengherankan, tatanan ruang selaras.' },
      { key: 'B', text: 'Tatanan ruang permukiman di lereng curam ini selaras.' },
      { key: 'C', text: 'Tatanan ruang selaras.' },
      { key: 'D', text: 'Ruang permukiman selaras dengan ekosistem hutan hujan.' },
      { key: 'E', text: 'Tatanan tradisional di lereng curam selaras dengan hutan.' },
    ],
    correctAnswer: 'C',
    competency: 'Kalimat Efektif',
    irtA: 1.5,
    irtB: 1.1,
    explanation: {
      formal: [
        'Kalimat (4): "Tidak mengherankan, tatanan ruang permukiman tradisional di lereng curam ini selaras dengan ekosistem hutan hujan."',
        'Kalimat inti (klausa minimal) hanya menyisakan inti Subjek (S) dan inti Predikat (P) (serta objek/pelengkap wajib bila predikat menuntutnya), tanpa keterangan modalitas, keterangan tempat, maupun perluasan atributif.',
        '• "Tidak mengherankan," → keterangan komentar/modalitas (dibuang).',
        '• "tatanan ruang permukiman tradisional di lereng curam ini" → inti subjeknya adalah "Tatanan ruang" (atribut "permukiman tradisional di lereng curam ini" dibuang).',
        '• "selaras" → inti predikat adjektiva (sudah bermakna utuh tanpa keterangan penyerta).',
        '• "dengan ekosistem hutan hujan" → frasa keterangan penyerta/pelengkap tak wajib (dibuang).',
        'Dengan demikian, kalimat intinya adalah "Tatanan ruang selaras." (Opsi C).',
      ],
      gacor: [
        'Rumus Kalimat Inti: pangkas semua yang bisa dihapus tanpa merusak hubungan S–P!',
        'Buang pembuka ("Tidak mengherankan,"), buang penjelas panjang ("permukiman tradisional di lereng curam ini"), buang ekor ("dengan ekosistem hutan hujan").',
        'Tersisa dua-tiga kata paling padat: "Tatanan ruang selaras."',
      ],
      keyInsight: 'Kalimat inti bukan sekadar ringkasan, melainkan kerangka sintaksis terkecil (Inti S + Inti P + O wajib).',
      trapWarning: 'Jangan memilih opsi yang masih menyisipkan "di lereng curam ini" atau "dengan ekosistem hutan hujan" karena itu perluasan frasa.',
    },
  },

  // ================= GROUP 3: TEKS 3 (11–14) =================
  {
    id: 11,
    number: 11,
    groupId: 'group-teks-3',
    type: 'mcq',
    prompt: 'Pernyataan yang paling tepat untuk melengkapi kalimat (3) adalah ....',
    options: [
      { key: 'A', text: 'jaringan jamur mempercepat transfer fosfat untuk mempertahankan fungsi akar.' },
      { key: 'B', text: 'banyak pohon dewasa yang mampu bertukar sinyal karbon dengan jamur.' },
      { key: 'C', text: 'terjadinya peningkatan kadar kelembapan secara alami melalui daun.' },
      { key: 'D', text: 'karena koneksi bawah tanah membuat ekosistem hutan menjadi lebih tahan.' },
      { key: 'E', text: 'pertukaran air yang terjadi antara akar pohon dan tanah kering.' },
    ],
    correctAnswer: 'A',
    competency: 'Gagasan & Struktur Teks',
    irtA: 1.4,
    irtB: 0.85,
    explanation: {
      formal: [
        'Kalimat (3) dimulai dengan anak kalimat keterangan waktu: "Ketika kadar kelembapan tanah menurun drastis, [...]"',
        'Secara sintaksis, bagian rumpang wajib diisi oleh induk kalimat yang utuh (minimal memiliki Subjek + Predikat) dan tidak boleh diawali konjungsi subordinatif lain.',
        'Secara semantis, isi induk kalimat harus selaras dengan konteks kalimat (2) (ketergantungan pada koneksi bawah tanah saat kemarau) dan membuka penjelasan kalimat (4) ("Mekanisme [ini] dilakukan oleh sebagian besar jaringan mikoriza agar dapat menyeimbangkan pasokan air...").',
        'Opsi A memenuhi syarat sintaksis (S: jaringan jamur; P: mempercepat; O: transfer fosfat; Ket: untuk mempertahankan fungsi akar) sekaligus padu secara logis dengan situasi kekeringan.',
        'Opsi B, C, dan E hanya berupa frasa benda (tidak berpredikat) sehingga menghasilkan kalimat fragmentaris. Opsi D salah karena menyertakan konjungsi "karena" di awal induk kalimat.',
      ],
      gacor: [
        'Anak kalimat ("Ketika...") WAJIB ketemu induk kalimat utuh (Subjek + Predikat jelas)!',
        'Coret B, C, E karena cuma frasa benda ("banyak pohon... yang", "terjadinya...", "pertukaran air yang...").',
        'Coret D karena diawali konjungsi "karena". Tersisa A yang lengkap dan nyambung dengan kondisi kemarau!',
      ],
      keyInsight: 'Selalu cek kelengkapan S–P saat melengkapi rumpang setelah tanda koma anak kalimat.',
    },
  },
  {
    id: 12,
    number: 12,
    groupId: 'group-teks-3',
    type: 'mcq',
    prompt: 'Kata berkesimpulan dalam kalimat (6) tidak tepat sehingga harus diganti dengan kata ....',
    options: [
      { key: 'A', text: 'disimpulkan' },
      { key: 'B', text: 'kesimpulan' },
      { key: 'C', text: 'menyimpulkan' },
      { key: 'D', text: 'penyimpulan' },
      { key: 'E', text: 'tersimpulkan' },
    ],
    correctAnswer: 'B',
    competency: 'Diksi & Morfologi',
    irtA: 1.35,
    irtB: 0.7,
    explanation: {
      formal: [
        'Kalimat (6): "Ada [berkesimpulan] bahwa temuan ini belum konklusif."',
        'Verba eksistensial "ada" secara gramatikal harus diikuti oleh kelas kata nomina (benda) sebagai pengisi fungsi subjek/komplemen.',
        'Kata "berkesimpulan" berkelas kata verba (kata kerja), sehingga tidak padu jika langsung mengikuti "ada".',
        'Pengganti yang tepat adalah nomina abstrak hasil "kesimpulan" (Opsi B): "Ada kesimpulan bahwa temuan ini belum konklusif."',
        'Opsi A, C, dan E masih berkelas verba. Opsi D ("penyimpulan") merujuk pada proses/tindakan menyimpulkan, bukan isi proposisi yang dijelaskan oleh klausa "bahwa temuan ini belum konklusif".',
      ],
      gacor: [
        'Ingat pola emas: "Ada" + [KATA BENDA/NOMINA]!',
        'Langsung coret semua kata kerja (disimpulkan, menyimpulkan, tersimpulkan).',
        'Antara "kesimpulan" (hasil/isi) vs "penyimpulan" (proses): karena diikuti "bahwa...", jelas merujuk pada isi → pilih "kesimpulan".',
      ],
      keyInsight: 'Bedakan akhiran pe-an (proses) dari ke-an/nomina hasil saat mengisi subjek setelah kata "ada/terdapat".',
    },
  },
  {
    id: 13,
    number: 13,
    groupId: 'group-teks-3',
    type: 'mcq',
    prompt: 'Kata penghubung yang paling tepat untuk melengkapi kalimat (7) adalah ....',
    options: [
      { key: 'A', text: 'Sebaliknya' },
      { key: 'B', text: 'Meskipun demikian' },
      { key: 'C', text: 'Selain itu' },
      { key: 'D', text: 'Oleh karena itu' },
      { key: 'E', text: 'Padahal' },
    ],
    correctAnswer: 'D',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.3,
    irtB: 0.6,
    explanation: {
      formal: [
        'Bandingkan gagasan kalimat (6) dan kalimat (7):',
        '• Kalimat (6): "Ada kesimpulan bahwa temuan ini belum konklusif." (sebab/masalah).',
        '• Kalimat (7): "[...], pengujian lanjutan di berbagai bioma diharapkan mampu memvalidasi keandalan hipotesis tersebut serta memperkaya strategi konservasi hutan." (akibat/tindak lanjut logis).',
        'Hubungan kedua kalimat adalah hubungan kausalitas (sebab → akibat/simpulan tindakan). Konjungsi antarkalimat yang tepat adalah "Oleh karena itu," (Opsi D).',
        'Opsi A ("Sebaliknya") menyatakan pertentangan ekstrem; Opsi B ("Meskipun demikian") menyatakan konsesif; Opsi C ("Selain itu") menyatakan penambahan setara; Opsi E ("Padahal") bukan konjungsi antarkalimat baku untuk konsekuensi.',
      ],
      gacor: [
        'Bikin jembatan logika super singkat: Kalimat 6 = "belum tuntas". Kalimat 7 = "perlu pengujian lanjutan".',
        'Apa jembatan paling wajar antara "belum tuntas" dan "perlu pengujian lanjutan"? Pasti "Oleh karena itu,"!',
      ],
      keyInsight: 'Tentukan hubungan logis dua kalimat (pertentangan, penambahan, atau sebab-akibat) sebelum melirik opsi konjungsi.',
    },
  },
  {
    id: 14,
    number: 14,
    groupId: 'group-teks-3',
    type: 'mcq',
    prompt: 'Kalimat manakah yang merupakan perbaikan kalimat (4)?',
    options: [
      {
        key: 'A',
        text: 'Mekanisme yang dilakukan oleh sebagian besar jaringan mikoriza agar menyeimbangkan pasokan air antarspesies tanaman.',
      },
      {
        key: 'B',
        text: 'Mekanisme tersebut agar banyak jaringan mikoriza demi menyeimbangkan pasokan air antarspesies tanaman.',
      },
      {
        key: 'C',
        text: 'Mekanisme ini dilakukan oleh sebagian besar jaringan mikoriza agar dapat menyeimbangkan pasokan air antarspesies tanaman.',
      },
      {
        key: 'D',
        text: 'Mekanisme dilakukan sangat besar oleh jaringan mikoriza supaya menyeimbangkan pasokan air antarspesies tanaman.',
      },
      {
        key: 'E',
        text: 'Mekanisme banyak jaringan mikoriza melakukan agar dapat menyeimbangkan pasokan air antarspesies tanaman.',
      },
    ],
    correctAnswer: 'C',
    competency: 'Kalimat Efektif',
    irtA: 1.4,
    irtB: 0.8,
    explanation: {
      formal: [
        'Kalimat (4) asli: "Mekanisme yang dilakukan oleh sebagian besar jaringan mikoriza agar dapat menyeimbangkan pasokan air antarspesies tanaman."',
        'Kesalahan utama kalimat tersebut adalah hadirnya kata "yang" tepat sesudah "Mekanisme", sehingga seluruh deretan kata berubah menjadi perluasan frasa subjek belaka tanpa memiliki predikat.',
        'Opsi C mengganti "yang" dengan penunjuk anaforis "ini" sehingga menghasilkan kalimat pasif yang utuh dan jelas: Subjek ("Mekanisme ini") + Predikat ("dilakukan") + Pelaku ("oleh sebagian besar jaringan mikoriza") + Keterangan tujuan ("agar dapat menyeimbangkan pasokan air antarspesies tanaman").',
        'Opsi A tetap tidak berpredikat (masih memakai "yang"). Opsi B tidak memiliki predikat verba. Opsi D tidak baku ("dilakukan sangat besar"). Opsi E kacau struktur S–P-nya.',
      ],
      gacor: [
        'Penyakit klasik SBMPTN/SNBT: kata "yang" membunuh predikat!',
        'Ubah "Mekanisme yang dilakukan..." menjadi "Mekanisme ini dilakukan..." → predikat langsung hidup kembali. Kunci C!',
      ],
      keyInsight: 'Kalimat wajib memiliki minimal satu Subjek dan satu Predikat di luar klausa anak yang diawali "yang".',
    },
  },

  // ================= GROUP 4: TEKS 4 (15–16) =================
  {
    id: 15,
    number: 15,
    groupId: 'group-teks-4',
    type: 'mcq',
    prompt: 'Penulisan kata atau ungkapan penghubung yang salah terdapat pada kalimat nomor ....',
    options: [
      { key: 'A', text: '(1)' },
      { key: 'B', text: '(2)' },
      { key: 'C', text: '(3)' },
      { key: 'D', text: '(4)' },
      { key: 'E', text: '(5)' },
    ],
    correctAnswer: 'B',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.35,
    irtB: 0.75,
    explanation: {
      formal: [
        'Periksa ketepatan bentuk kata dan konjungsi pada seluruh kalimat Teks 4:',
        '• Kalimat (1): "Kemampuan memahami argumen panjang sebagian besar dipengaruhi oleh kebiasaan literasi seseorang." → baku.',
        '• Kalimat (2): "Oleh sebab, pelajar perlu membiasakan diri membaca teks utuh secara bertahap." → tidak tepat! Ungkapan penghubung antarkalimat yang baku adalah "Oleh sebab itu," (atau "Oleh karena itu,"). Penghilangan kata "itu" membuat konjungsi terpotong dan kehilangan rujukan anaforis pada kalimat (1).',
        '• Kalimat (3): "Dalam konteks ini, disiplin mengelola waktu layar memegang peran yang sangat menentukan." → baku.',
        '• Kalimat (4): "Lingkungan belajar yang minim distraksi juga menjadi faktor pendukung yang krusial." → baku.',
        '• Kalimat (5): sudah siap dilanjutkan dengan klausa tujuan pada soal berikutnya → baku.',
      ],
      gacor: [
        'Baca cepat setiap awal kalimat: begitu ketemu "Oleh sebab," tanpa "itu", bunyinya langsung menggantung!',
        'Rumus wajib: antarkalimat kausalitas harus lengkap tiga kata → "Oleh sebab itu," atau "Oleh karena itu,".',
      ],
      keyInsight: 'Konjungsi antarkalimat kausalitas selalu membutuhkan penunjuk "itu" (Oleh sebab itu / Oleh karena itu).',
    },
  },
  {
    id: 16,
    number: 16,
    groupId: 'group-teks-4',
    type: 'mcq',
    prompt: 'Pernyataan yang paling tepat untuk mengisi rumpang pada kalimat (5) sehingga menjadi padu dengan kalimat lainnya adalah ....',
    options: [
      { key: 'A', text: 'sehingga nilai rapor siswa dapat melampaui target sekolah.' },
      { key: 'B', text: 'agar tercipta ekosistem belajar yang minim distraksi dan mendukung pembacaan mendalam.' },
      { key: 'C', text: 'yang bersedia menyumbangkan buku pelajaran terbaru di perpustakaan.' },
      { key: 'D', text: 'demi mengurangi beban pekerjaan rumah yang diberikan guru.' },
      { key: 'E', text: 'karena membaca buku cetak merupakan tanggung jawab bersama.' },
    ],
    correctAnswer: 'B',
    competency: 'Gagasan & Struktur Teks',
    irtA: 1.4,
    irtB: 0.9,
    explanation: {
      formal: [
        'Kalimat (5) berfungsi menutup paragraf sehingga wajib merangkum benang merah gagasan kalimat (1)–(4).',
        'Benang merah paragraf: (1) kemampuan memahami argumen panjang / literasi mendalam, (2) membaca teks utuh secara bertahap, (3) mengelola waktu layar, dan (4) lingkungan belajar minim distraksi.',
        'Opsi B paling padu karena mengaitkan langsung kolaborasi pendidik–keluarga–komunitas dengan dua inti paragraf: "ekosistem belajar yang minim distraksi" (merujuk kalimat 3–4) dan "mendukung pembacaan mendalam" (merujuk kalimat 1–2).',
        'Opsi A (nilai rapor), C (donasi buku), dan D (beban PR) melenceng ke topik baru di luar pembahasan. Opsi E terlalu sempit karena paragraf tidak membandingkan buku cetak dengan digital.',
      ],
      gacor: [
        'Cari opsi yang "memeluk semua kata kunci" kalimat (1) sampai (4)!',
        'Cek kata kunci: argumen panjang/teks utuh + minim distraksi. Hanya B yang memuat keduanya secara pas!',
      ],
      keyInsight: 'Pelengkap kalimat penutup harus menyatukan ide pokok kalimat-kalimat sebelumnya, bukan memunculkan isu baru.',
    },
  },

  // ================= GROUP 5: TEKS 5 (17–18) =================
  {
    id: 17,
    number: 17,
    groupId: 'group-teks-5',
    type: 'mcq',
    prompt: 'Kata yang paling tepat untuk melengkapi kalimat (3) adalah ....',
    options: [
      { key: 'A', text: 'menyerap; berdampak' },
      { key: 'B', text: 'menahan; beraksi' },
      { key: 'C', text: 'memuat; berpengaruh' },
      { key: 'D', text: 'mencampur; berujung' },
      { key: 'E', text: 'menampung; berefek' },
    ],
    correctAnswer: 'A',
    competency: 'Diksi & Morfologi',
    irtA: 1.45,
    irtB: 1.0,
    explanation: {
      formal: [
        'Kalimat (3): "Perairan yang [...] karbon dioksida berlebih ini menghambat pertumbuhan alga simbiotik dan [...] pada pemutihan karang massal."',
        'Rumpang pertama harus cocok secara kolokasi ilmiah dengan istilah "karbon dioksida" dalam konteks kalimat (1) ("serapan emisi karbon berlebih"). Verba paling tepat adalah "menyerap".',
        'Rumpang kedua diikuti preposisi "pada" dan menyatakan akibat negatif berantai terhadap pemutihan karang. Bentuk baku dan idiomatis dalam bahasa Indonesia akademik adalah "berdampak" ("berdampak pada pemutihan karang massal").',
        'Opsi B ("beraksi pada") tidak logis secara makna. Opsi C ("memuat") kurang presisi untuk gas terlarut. Opsi D ("mencampur") menyiratkan tindakan aktif pencampuran oleh air. Opsi E menggunakan bentuk kurang baku/tidak lazim ("berefek") dan "menampung" kurang ilmiah.',
      ],
      gacor: [
        'Manfaatkan petunjuk kembar di kalimat (1): ada kata "serapan"! Jadi rumpang pertama kuat mengarah ke "menyerap".',
        'Cek rumpang kedua + kata sesudahnya ("... pada pemutihan karang massal"). Pasangan baku paling akademik: "berdampak pada" → A!',
      ],
      keyInsight: 'Dalam soal diksi rumpang, cocokkan kolokasi kata benda di sebelahnya serta kesesuaian dengan istilah pada kalimat lain.',
    },
  },
  {
    id: 18,
    number: 18,
    groupId: 'group-teks-5',
    type: 'mcq',
    prompt: 'Kata yang paling tepat menggantikan kata seandainya dalam kalimat (1) adalah ....',
    options: [
      { key: 'A', text: 'bahwa' },
      { key: 'B', text: 'apabila' },
      { key: 'C', text: 'jikalau' },
      { key: 'D', text: 'adanya' },
      { key: 'E', text: 'sepertinya' },
    ],
    correctAnswer: 'A',
    competency: 'Konjungsi & Kohesi',
    irtA: 1.3,
    irtB: 0.65,
    explanation: {
      formal: [
        'Kalimat (1): "Laporan oseanografi terbaru menyebutkan [seandainya] tingkat keasaman permukaan laut tropis meningkat secara signifikan akibat serapan emisi karbon berlebih."',
        'Verba pelaporan faktual "menyebutkan" memerlukan perluasan objek berupa klausa pernyataan isi laporan, bukan klausa pengandaian.',
        'Kata "seandainya" adalah konjungsi pengandaian/hipotesis (tidak nyata), sehingga keliru dipakai untuk menyampaikan temuan fakta ilmiah. Pengganti yang tepat adalah konjungsi penerang/komplementer "bahwa" (Opsi A).',
        'Opsi B ("apabila") dan C ("jikalau") sama-sama bermakna pengandaian/syarat. Opsi D ("adanya") membuat struktur kalimat menjadi rancu. Opsi E ("sepertinya") bernuansa ragam lisan dan spekulatif.',
      ],
      gacor: [
        'Lihat kata kerja sebelum rumpang: "menyebutkan", "melaporkan", "menyatakan", "mengatakan".',
        'Hampir pasti wajib disusul "bahwa" (isi fakta laporan), BUKAN "jika/kalau/seandainya"!',
      ],
      keyInsight: 'Setelah verba deklaratif (menyebutkan, menyatakan, melaporkan), gunakan konjungsi "bahwa" untuk mengantar klausa objek.',
    },
  },

  // ================= GROUP 6: TEKS 6 (19) =================
  {
    id: 19,
    number: 19,
    groupId: 'group-teks-6',
    type: 'mcq',
    prompt: 'Penulisan huruf kapital yang salah terdapat pada kalimat nomor ....',
    options: [
      { key: 'A', text: '(1)' },
      { key: 'B', text: '(2)' },
      { key: 'C', text: '(3)' },
      { key: 'D', text: '(4)' },
      { key: 'E', text: '(5)' },
    ],
    correctAnswer: 'D',
    competency: 'Ejaan & Tanda Baca',
    irtA: 1.5,
    irtB: 1.2,
    explanation: {
      formal: [
        'Evaluasi kaidah huruf kapital EYD V pada tiap kalimat:',
        '• Kalimat (1): "Kabupaten Wakatobi" → nama jenis geografi diikuti nama diri, wajib kapital keduanya → benar.',
        '• Kalimat (2): "Provinsi Sulawesi Tenggara" → nama jenis geografi diikuti nama diri → benar.',
        '• Kalimat (3): "Pulau Wangi-Wangi, Kaledupa, Tomia, dan Binongko" → nama geografi dan nama diri pulau → benar.',
        '• Kalimat (4): "Keempat gugusan itu dikategorikan sebagai Kepulauan Karang yang berperan penting..." → salah! Frasa "Kepulauan Karang" pada konteks ini bukan nama diri resmi suatu gugusan pulau tertentu, melainkan pengelompokan jenis bentang alam umum (nomina jenis). Menurut EYD V, wajib ditulis huruf kecil seluruhnya menjadi "kepulauan karang".',
        '• Kalimat (5): "Pulau Wangi-Wangi" kapital, sedangkan "palung laut dalam" huruf kecil (nama jenis umum) → benar.',
      ],
      gacor: [
        'Tanya satu pertanyaan kunci ke setiap frasa kapital: "Bisa ditunjuk tepat satu titiknya di Google Maps sebagai nama resmi?"',
        'Kabupaten Wakatobi? Ya. Provinsi Sulawesi Tenggara? Ya. Pulau Wangi-Wangi? Ya. "Kepulauan Karang"? TIDAK — itu cuma jenis pulau! Jadi (4) salah!',
      ],
      keyInsight: 'Huruf kapital geografi hanya dipakai untuk nama diri resmi, bukan kategori jenis bentang alam (kepulauan karang, pulau vulkanik, palung laut).',
      trapWarning: 'Jangan terkecoh menganggap setiap frasa yang terdengar ilmiah/geografis wajib diawali huruf kapital.',
    },
  },

  // ================= GROUP 7: SOAL 20 =================
  {
    id: 20,
    number: 20,
    groupId: 'group-soal-20',
    type: 'mcq',
    prompt: 'Jika kelima kalimat tersebut disusun menjadi paragraf yang padu, urutan kalimat yang tepat adalah ....',
    orderedItems: [
      {
        number: 1,
        text: 'Perangkat tersebut dikenal sebagai SylvaEar untuk memungkinkan para konservasionis mengenali suara satwa langka secara otomatis di lapangan.',
      },
      {
        number: 2,
        text: 'WildTrack AI, salah satu inisiatif teknologi konservasi terkemuka yang memanfaatkan pemrosesan audio, baru saja meluncurkan perangkat pemantauan hutan generasi terbaru.',
      },
      {
        number: 3,
        text: 'Di tengah ancaman deforestasi global, pemanfaatan kecerdasan buatan (AI) dalam ekologi kian mendapat perhatian luas dari komunitas ilmiah.',
      },
      {
        number: 4,
        text: 'Secara keseluruhan, inovasi ini dipandang sebagai terobosan penting dalam upaya memetakan populasi satwa malam tanpa mengganggu habitat alaminya.',
      },
      {
        number: 5,
        text: 'Sebelumnya, tim peneliti telah melatih algoritma pengenalan pola suara pada perangkat itu selama lebih dari lima tahun menggunakan ribuan rekaman hutan.',
      },
    ],
    options: [
      { key: 'A', text: '3, 2, 1, 5, 4' },
      { key: 'B', text: '3, 2, 1, 4, 5' },
      { key: 'C', text: '3, 2, 4, 5, 1' },
      { key: 'D', text: '3, 1, 4, 5, 2' },
      { key: 'E', text: '3, 1, 2, 5, 4' },
    ],
    correctAnswer: 'A',
    competency: 'Gagasan & Struktur Teks',
    irtA: 1.55,
    irtB: 1.15,
    explanation: {
      formal: [
        'Urutkan kalimat dari gagasan paling umum menuju contoh khusus, lalu penjelasannya, hingga kalimat simpulan:',
        '• (3) Pembuka umum: memperkenalkan konteks besar pemanfaatan AI dalam ekologi di tengah deforestasi global.',
        '• (2) Contoh spesifik: memperkenalkan WildTrack AI yang meluncurkan "perangkat pemantauan hutan generasi terbaru".',
        '• (1) Penamaan rujukan: "Perangkat tersebut dikenal sebagai SylvaEar..." merujuk langsung pada frasa "perangkat pemantauan hutan" di kalimat (2).',
        '• (5) Latar belakang pengembangan: "Sebelumnya, tim peneliti telah melatih algoritma... pada perangkat itu..." menjelaskan proses lahirnya SylvaEar sebelum menutup paragraf.',
        '• (4) Simpulan akhir: penanda wacana "Secara keseluruhan, inovasi ini dipandang sebagai terobosan penting..." merangkum nilai strategis inovasi di akhir paragraf.',
        'Dengan demikian, urutan paling koheren dan padu adalah 3, 2, 1, 5, 4 (Opsi A).',
      ],
      gacor: [
        'Kunci "Pasangan Wajib" (seperti main puzzle):',
        '1) (2) mengenalkan "perangkat pemantauan" → (1) menyebut "Perangkat tersebut dikenal sebagai SylvaEar". Pasangan 2–1 tidak boleh terpisah! (C, D, E langsung gugur!)',
        '2) Bandingkan A (3-2-1-5-4) vs B (3-2-1-4-5): lihat kata "Secara keseluruhan" di (4) → wajib paling belakang sebagai penutup! Kunci A!',
      ],
      keyInsight: 'Pada soal mengurutkan paragraf, kaitkan rujukan kata ganti (tersebut, ini, itu) untuk membentuk pasangan wajib dan cari penanda penutup.',
    },
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
export const EXAM_DURATION_MINUTES = 25;

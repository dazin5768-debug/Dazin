import { SoCComponent, PerformaceFactor, PopularSoC, MythFact, QuizQuestion } from "./types";

export const SoCComponentsData: SoCComponent[] = [
  {
    id: "cpu",
    name: "CPU",
    fullName: "Central Processing Unit",
    iconName: "Cpu",
    description: "Otak komputasi umum dari smartphone yang membimbing jalannya sistem operasi dan aplikasi dasar.",
    function: "Mengeksekusi instruksi program, melakukan perhitungan matematika/logika dasar, dan mengatur pembagian tugas aplikasi.",
    realLifeExample: "Saat Anda membuka browser, menggulir menu, membuka dokumen PDF, atau menjalankan sistem operasi Android atau iOS Anda secara mulus.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    id: "gpu",
    name: "GPU",
    fullName: "Graphics Processing Unit",
    iconName: "Gamepad2",
    description: "Komponen visual khusus yang menangani proses rendering grafis 2D, 3D, dan animasi antarmuka pengguna.",
    function: "Mengolah visual berkecepatan tinggi agar layar dapat merayap mulus di 60, 90, atau 120 FPS tanpa lag.",
    realLifeExample: "Saat bermain game Mobile Legends atau Genshin Impact, merender efek bayangan, atau memperlancar animasi transisi UI yang dinamis.",
    color: "from-indigo-400 to-purple-500",
  },
  {
    id: "npu",
    name: "NPU / AI Engine",
    fullName: "Neural Processing Unit",
    iconName: "BrainCircuit",
    description: "Akselerator perangkat keras khusus yang dirancang khusus untuk memproses komputasi kecerdasan buatan (Machine Learning).",
    function: "Mempercepat tugas machine learning di perangkat (on-device AI) dengan efisiensi daya berkali-kali lipat dibanding CPU biasa.",
    realLifeExample: "Menerjemahkan suara secara langsung, mengenali wajah saat Face Unlock, mendeteksi objek kamera secara pintar (Google Lens), atau menjalankan fitur AI generatif.",
    color: "from-emerald-400 to-teal-500",
  },
  {
    id: "isp",
    name: "ISP",
    fullName: "Image Signal Processor",
    iconName: "Camera",
    description: "Prosesor khusus yang mendedikasikan seluruh kekuatannya untuk memproses data mentah (RAW) dari sensor kamera.",
    function: "Mengonversi miliaran pixel cahaya menjadi foto atau video indah dengan mengoreksi warna, kontras, autofocus, dan peredaman noise.",
    realLifeExample: "Memungkinkan perekaman video 4K HDR secara instan, menghasilkan mode potret latar belakang buram (bokeh), dan mereduksi foto malam (Night Mode) agar terang.",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: "dsp",
    name: "DSP",
    fullName: "Digital Signal Processor",
    iconName: "Volume2",
    description: "Pusat pemrosesan sinyal digital yang mengatur data audio, sensor fisik, dan getaran smartphone dalam koordinasi berdaya rendah.",
    function: "Memproses data sensor (akselerometer, giroskop), mengeliminasi derau suara sekitar sewaktu bertelepon, dan melayani decoding audio.",
    realLifeExample: "Mengaktifkan asisten suara saat layar mati ('Hey Google') tanpa boros baterai, menjaga keakuratan penghitung langkah kaki secara real-time.",
    color: "from-pink-400 to-rose-500",
  },
  {
    id: "modem",
    name: "Modem Seluler",
    fullName: "Cellular Modem / Baseband",
    iconName: "Radio",
    description: "Menghubungkan smartphone Anda dengan menara seluler operator untuk komunikasi data, SMS, dan panggilan telepon.",
    function: "Melakukan enkripsi-dekripsi frekuensi radio radio menjadi paket internet data berkecepatan tinggi (4G LTE atau 5G modern).",
    realLifeExample: "Melakukan panggilan video, menguji kecepatan download 5G di jalan raya, atau mempertahankan stabilitas sinyal saat bepergian.",
    color: "from-violet-400 to-indigo-600",
  },
  {
    id: "memory",
    name: "Memory Controller",
    fullName: "Memory Controller Unit (MCU)",
    iconName: "Database",
    description: "Gerbang lalu lintas berkecepatan ultra-tinggi yang mengatur aliran data antara SoC dengan RAM dan penyimpanan internal (UFS).",
    function: "Menjaga kecepatan baca-tulis memori agar data yang mengalir dari RAM ke CPU/GPU tidak mengalami kemacetan (bottleneck).",
    realLifeExample: "Mempercepat waktu loading game yang berat, dan memungkinkan membuka kembali puluhan aplikasi di latar belakang secara instan.",
    color: "from-sky-400 to-indigo-500",
  }
];

export const PerformanceFactorsData: PerformaceFactor[] = [
  {
    title: "Konfigurasi & Jumlah Core",
    iconName: "Layers",
    value: "Octa-Core (8-Inti)",
    explanation: "Mayoritas SoC menggunakan arsitektur big.LITTLE / Prime, menggabungkan core berkinerja tinggi (untuk game/tugas berat) dan core efisiensi (untuk sekadar chatting) agar baterai awet.",
    importance: "Sangat Tinggi",
    metric: "Pembagian Tugas Pintar"
  },
  {
    title: "Arsitektur CPU",
    iconName: "Cpu",
    value: "ARM Cortex-X925 / Oryon",
    explanation: "Desain rancang bangun mikro-arsitektur dari core itu sendiri. Meski jumlah core dan GHz sama, arsitektur generasi terbaru akan jauh lebih cepat, cerdas, dan dingin dibanding versi lama.",
    importance: "Krusial",
    metric: "Instruksi Per Siklus (IPC)"
  },
  {
    title: "Kecepatan Clock CPU",
    iconName: "Zap",
    value: "Hingga 4.3 GHz",
    explanation: "Seberapa cepat sebuah core bekerja mengeksekusi siklus kalkulasi dalam satu detik. Diukur dalam Gigahertz (GHz). Namun, kecepatan tinggi butuh pendinginan optimal agar tidak overheat (Throttling).",
    importance: "Sedang-Tinggi",
    metric: "Miliar Siklus / Detik"
  },
  {
    title: "Fabrikasi Nanometer (nm)",
    iconName: "Grid",
    value: "3nm / 4nm TSMC",
    explanation: "Menyatakan jarak antar transistor di dalam kepingan silikon. Semakin kecil angka nanometer (misalnya 3nm lebih baik dari 5nm), semakin padat miliaran transistor termuat, menjadikannya kian melesat kencang dan hemat daya secara luar biasa.",
    importance: "Krusial",
    metric: "Skala Kepadatan Silikon"
  },
  {
    title: "Efisiensi Daya & Termal",
    iconName: "Thermometer",
    value: "Arsitektur Thermal & TDP",
    explanation: "Seberapa baik chip menahan panas. SoC yang baik tidak hanya kencang selama 1 menit pertama, melainkan mampu mempertahankan performa tinggi tanpa panas berlebih yang menurunkan umur baterai.",
    importance: "Sangat Tinggi",
    metric: "Suhu & Konsumsi Watt"
  },
  {
    title: "Kemampuan AI (TOPS)",
    iconName: "Sparkles",
    value: "Hingga 50+ TOPS",
    explanation: "Trillions of Operations Per Second. Mengukur seberapa banyak operasi kecerdasan buatan yang bisa diproses oleh NPU per detik untuk mendukung fitur masa depan seputar foto pintar dan asisten AI.",
    importance: "Sangat Tinggi",
    metric: "Triliun Operasi / Detik"
  }
];

export const PopularSoCsData: PopularSoC[] = [
  {
    name: "Snapdragon 8 Elite",
    brand: "Qualcomm",
    fabrication: "3nm (TSMC TSMC)",
    cpuCores: "8 Cores (2x Prime Phoenix L @4.32 GHz + 6x Medium Phoenix M @3.53 GHz)",
    mainFocus: "Performa GPU Ultra, Gaming Berat & Generative AI di Perangkat",
    advantages: [
      "Menggunakan CPU custom Oryon menggantikan desain ARM standar.",
      "GPU Adreno 830 dengan dukungan Ray Tracing super realistis.",
      "NPU Hexagon generasi terbaru super kencang mencapai 45 TOPS."
    ],
    benchmarkScore: "Skor AnTuTu ~3.000.000 (Sangat Kuat)",
    logoColor: "text-amber-500 border-amber-500/20 bg-amber-500/5"
  },
  {
    name: "Dimensity 9400",
    brand: "MediaTek",
    fabrication: "3nm (TSMC N3E)",
    cpuCores: "8 Cores (1x Cortex-X925 @3.63 GHz + 3x Cortex-X4 + 4x Cortex-A720) - Tanpa Core Efek Kecil!",
    mainFocus: "Desain All-Big-Core, Multitasking Padat & Efisiensi Energi Maksimal",
    advantages: [
      "Arsitektur All-Big-Core ekstrem tanpa core hemat daya super kecil, tapi tetap luar biasa irit.",
      "GPU Immortalis-G925 menghadirkan komputasi grafis premium.",
      "Integrasi AI APU 890 untuk asisten suara cerdas on-device."
    ],
    benchmarkScore: "Skor AnTuTu ~2.950.000 (Impulsif)",
    logoColor: "text-cyan-500 border-cyan-500/20 bg-cyan-500/5"
  },
  {
    name: "Apple A18 Pro",
    brand: "Apple",
    fabrication: "3nm TSMC (Generasi ke-2)",
    cpuCores: "6 Cores (2x Performansi @4.04 GHz + 4x Efisiensi @2.2 GHz)",
    mainFocus: "Kinerja Single-Core Tertinggi, Efisiensi Daya Luar Biasa & Videografi Profesional",
    advantages: [
      "Performa single-core teratas di industri berkat perancangan silikon mandiri Apple.",
      "Akselerator hardware untuk Ray Tracing dan Media Engine khusus perekaman ProRes.",
      "Bandwidth memori sangat melimpah didukung Apple Intelligence."
    ],
    benchmarkScore: "Kinerja Single-Core Teratas (Sangat Efisien)",
    logoColor: "text-purple-500 border-purple-500/20 bg-purple-500/5"
  },
  {
    name: "Google Tensor G5",
    brand: "Google",
    fabrication: "3nm (TSMC - Berpindah dari Samsung!)",
    cpuCores: "8 Cores (1x Cortex-X4 @3.4 GHz + 5x Cortex-A725 + 2x Cortex-A520)",
    mainFocus: "Deep integration Google AI, Fotografi Komputasional & Keamanan Maksimal",
    advantages: [
      "Dirancang khusus oleh Google menggunakan fabrikasi TSMC untuk stabilitas suhu yang jauh lebih dingin.",
      "NPU kustom TPU Google yang dioptimalkan untuk Gemini Nano, Voice Typing, dan pemrosesan foto Pixel.",
      "Chip keamanan Titan M2 terintegrasi terpisah."
    ],
    benchmarkScore: "Fokus Optimal AI & Fitur Unik (Bukan Mentah GHz)",
    logoColor: "text-blue-500 border-blue-500/20 bg-blue-500/5"
  }
];

export const MythsAndFactsData: MythFact[] = [
  {
    id: "m1",
    myth: "Semakin banyak jumlah GHz (Kecepatan Clock) pasti smartphone selalu lebih cepat dan tidak lag.",
    fact: "Salah! Kecepatan GHz hanyalah kecepatan frekuensi siklus kerja, namun efektivitas kerja sesungguhnya ditentukan oleh IPC (Instruction Per Cycle) dan arsitektur core-nya.",
    explanation: "Arsitektur CPU modern yang efisien dapat memproses jauh lebih banyak data pada kecepatan clock 3.0 GHz dibandingkan arsitektur chip jadul yang dipaksa bekerja berlebihan hingga kecepatan 3.5 GHz. Selain itu, kecepatan tinggi yang dipaksakan terus-menerus tanpa sistem pembuangan panas yang mumpuni justru memicu 'thermal throttling'—fenomena saat chip sengaja menurunkan kinerjanya secara drastis demi mendinginkan komponen silicon.",
    illustrationTitle: "Ilustrasi Sederhana",
    illustrationText: "Dua orang pekerja: Pekerja A mengetik 30 kata/menit tapi salah-salah terus, sedangkan Pekerja B mengetik 20 kata/menit tapi langsung rapi dan selesai tanpa revisi. Pekerja B menyelesaikan pekerjaan lebih cepat secara total."
  },
  {
    id: "m2",
    myth: "Jumlah core CPU yang lebih banyak (misalnya Octa-core 8-inti atau Deca-core 10-inti) mutlak menjamin performa smartphone berlipat ganda dibanding Quad-core (4-inti).",
    fact: "Faktanya, performa nyata tergantung pada bagaimana core itu dibagi tugasnya, kualitas desain arsitektur masing-masing core, serta sejauh mana pengembang aplikasi mengoptimasi multi-threading.",
    explanation: "Dalam kehidupan sehari-hari, sebagian besar aplikasi konvensional seperti chat, media sosial, atau menjelajah browser hanya mampu memakai 1 atau 2 core saja (single-core performance). Memiliki 8 core tidak akan membantu jika jalan raya aplikasinya hanya mendukung satu lajur kendaraan. Jumlah core yang banyak sangat berguna untuk multitasking dinamis seketika (mengunduh di latar belakang sembari mengedit video) atau saat gaming kelas atas.",
    illustrationTitle: "Analogi Jalan Raya",
    illustrationText: "Menyediakan jembatan selebar 8 lajur lalu lintas akan percuma jika gerbang tol di ujung jembatan hanya membuka 1 loket pembayaran saja. Antrean kendaraan akan tetap macet panjang!"
  },
  {
    id: "m3",
    myth: "Chipset flagship (kelas premium) selalu merupakan pilihan terbaik dan mutlak dibeli oleh semua orang.",
    fact: "Mitos! Chip premium dirancang untuk batas komparasi penggunaan ekstrem (rekam 8K, gaming berat ray tracing). Untuk kebutuhan harian, chip kelas menengah ('mid-range') seringkali jauh lebih optimal.",
    explanation: "Hadirnya SoC mid-range modern (seperti Snapdragon 7 Gen series atau Dimensity 7000/8000 series) saat ini sudah sangat tangguh, jauh lebih dingin di tangan, dan yang paling penting: mengonsumsi baterai jauh lebih irit! Membayar harga mahal untuk chip flagship hanya untuk bermain game kasual ringan dan berkirim pesan sosial media adalah pemborosan karena banyak potensi performa tinggi serta daya baterai terbuang sia-sia.",
    illustrationTitle: "Analogi Kendaraan",
    illustrationText: "Beli mobil sport Formula 1 hanya untuk pergi berbelanja di gang sempit perumahan yang padat. Tidak nyaman, boros bensin, dan potensi kecepatannya sama sekali tidak bisa dikeluarkan."
  }
];

export const QuizQuestionsData: QuizQuestion[] = [
  {
    id: 1,
    question: "Apa kepanjangan dari SoC di smartphone dan apa bedanya dengan CPU biasa di komputer desktop?",
    options: [
      "System on Core; identik dengan CPU komputer biasa tanpa tambahan sirkuit apapun.",
      "System on Chip; menggabungkan seluruh komputer (CPU, GPU, Modem, ISP, NPU, dll.) ke dalam satu chip tunggal yang sangat terpadu.",
      "Silicon on Circuit; teknologi pembungkus baterai smartphone agar tidak meledak.",
      "Signal over Cellular; komponen antena luar untuk mendeteksi jaringan satelit secara langsung."
    ],
    correctAnswer: 1,
    explanation: "SoC adalah singkatan dari System on Chip. Berbeda dengan PC desktop yang memasang CPU, kartu grafis (GPU), kartu internet jaringan, dan RAM secara terpisah-pisah di papan induk, smartphone menjejalkan semua subsistem kompleks ini langsung di atas satu kepingan silikon kecil seukuran kuku demi menghemat ruang dan menekan daya baterai seminimal mungkin!"
  },
  {
    id: 2,
    question: "Komponen manakah pada SoC Smartphone yang bertindak melatih dan mempercepat kecerdasan buatan, seperti pengenalan wajah kilat atau fitur terjemahan audio offline instant?",
    options: [
      "Image Signal Processor (ISP)",
      "Graphics Processing Unit (GPU)",
      "Neural Processing Unit (NPU) / AI Engine",
      "Memory Controller"
    ],
    correctAnswer: 2,
    explanation: "NPU (Neural Processing Unit) atau AI Engine merupakan perangkat keras akselerasi sirkuit khusus yang dibangun khusus untuk komputasi algoritma kecerdasan buatan dan jaringan syaraf tiruan secara instan dan sangat hemat daya."
  },
  {
    id: 3,
    question: "Mengapa ukuran transistor fabrikasi nanometer (nm) yang lebih kecil (seperti 3nm dibanding 5nm) sangat dicari dalam perkembangan teknologi chip terbaru?",
    options: [
      "Karena chip berukuran fisik lebih besar sehingga mudah dipasang di HP besar.",
      "Semakin kecil nanometernya, semakin sedikit transistornya sehingga HP menjadi murah meriah.",
      "Memungkinkan miliaran transistor diletakkan lebih rapat, mempercepat aliran listrik (kinerja naik) serta mengurangi kebocoran energi (baterai jauh lebih awet dan dingin).",
      "Agar HP bisa kebal dari benturan fisik dan air laut."
    ],
    correctAnswer: 2,
    explanation: "Skala nanometer mengukur kerapatan fisik transistor. Fabrikasi 3nm memungkinkan jarak super kecil antar transistor sehingga waktu tempuh sinyal listrik memendek drastis (performa naik) sekaligus menurunkan gesekan termal hambatan daya (panas minim, baterai awet)."
  },
  {
    id: 4,
    question: "Saat Anda mengambil foto beresolusi tinggi di luar ruangan, komponen SoC mana yang memproses data mentah sensor cahaya menjadi foto matang yang tajam dan berwarna cemerlang?",
    options: [
      "Digital Signal Processor (DSP)",
      "Image Signal Processor (ISP)",
      "Cellular Modem",
      "Graphics Processing Unit (GPU)"
    ],
    correctAnswer: 1,
    explanation: "ISP (Image Signal Processor) adalah komponen spesifik SoC yang memproses aliran pixel mentah dari sensor optik kamera, melakukan autofokus otomatis, penyesuaian HDR, pengurangan noise, hingga menghasilkan file gambar indah siap unggah."
  }
];

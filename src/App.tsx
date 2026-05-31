import { useState, useEffect, useRef } from "react";
import {
  Cpu,
  Gamepad2,
  BrainCircuit,
  Camera,
  Volume2,
  Radio,
  Database,
  Layers,
  Zap,
  Grid as GridIcon,
  Thermometer,
  Sparkles,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  RotateCcw,
  Info,
  HelpCircle,
  Award,
  BookOpen,
  ArrowUp,
  Menu,
  Lightbulb,
  CheckCircle,
  AlertCircle
} from "lucide-react";

import {
  SoCComponentsData,
  PerformanceFactorsData,
  PopularSoCsData,
  MythsAndFactsData,
  QuizQuestionsData
} from "./data";

import { SoCComponent, PopularSoC, MythFact, QuizQuestion } from "./types";

export default function App() {
  // Navigation & Scroll State
  const [activeSection, setActiveSection] = useState("hero");
  const [readingProgress, setReadingProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Educational Interactive States
  const [selectedComponent, setSelectedComponent] = useState<string>("cpu");
  const [nanometerValue, setNanometerValue] = useState<number>(3); // Slider state (3nm, 4nm, 5nm, 7nm, 10nm, 14nm)
  const [activeScenario, setActiveScenario] = useState<string>("foto"); // camera scenario, gaming, stream, ai
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({});
  
  // Quiz States
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);
  const [quizHistory, setQuizHistory] = useState<Array<{ q: number; isCorrect: boolean }>>([]);

  // Refs for smooth scroll
  const sectionRefs = {
    hero: useRef<HTMLDivElement>(null),
    apaItuSoC: useRef<HTMLDivElement>(null),
    komponen: useRef<HTMLDivElement>(null),
    caraKerja: useRef<HTMLDivElement>(null),
    faktorPerforma: useRef<HTMLDivElement>(null),
    contohSoC: useRef<HTMLDivElement>(null),
    mitosFakta: useRef<HTMLDivElement>(null),
    kuis: useRef<HTMLDivElement>(null),
  };

  // Handle scroll events for reading progress & sticky nav selection
  useEffect(() => {
    const handleScroll = () => {
      // Reading Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setReadingProgress(progress);
      }

      // Show/Hide Scroll-to-top button
      setShowScrollTop(window.scrollY > 500);

      // Determine Active Section
      const scrollPosition = window.scrollY + 200;
      for (const [sectionId, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const offsetTop = ref.current.offsetTop;
          const offsetHeight = ref.current.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id: keyof typeof sectionRefs) => {
    setIsMobileMenuOpen(false);
    sectionRefs[id].current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Helper to dynamically get Icon component by name string
  const getIcon = (name: string, className: string = "w-5 h-5") => {
    switch (name) {
      case "Cpu": return <Cpu className={className} />;
      case "Gamepad2": return <Gamepad2 className={className} />;
      case "BrainCircuit": return <BrainCircuit className={className} />;
      case "Camera": return <Camera className={className} />;
      case "Volume2": return <Volume2 className={className} />;
      case "Radio": return <Radio className={className} />;
      case "Database": return <Database className={className} />;
      case "Layers": return <Layers className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Grid": return <GridIcon className={className} />;
      case "Thermometer": return <Thermometer className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      default: return <Cpu className={className} />;
    }
  };

  // Toggle Myth Explanation
  const toggleMyth = (id: string) => {
    setRevealedMyths(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Quiz Navigation & Actions
  const handleAnswerSelect = (optionIdx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(optionIdx);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    
    const currentQuestion = QuizQuestionsData[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }

    setQuizHistory(prev => [...prev, { q: currentQuestionIndex, isCorrect }]);
    setIsAnswerSubmitted(true);
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    if (currentQuestionIndex < QuizQuestionsData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowQuizResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setShowQuizResults(false);
    setQuizHistory([]);
  };

  // Interactive Live Scenario log descriptions for Cara Kerja
  const getScenarioLogs = (scenario: string) => {
    switch (scenario) {
      case "foto":
        return [
          { time: "0.0s", text: "Sensor Optik menangkap cahaya, mengirim data pixel mentah (RAW) ke ISP.", highlight: "camera" },
          { time: "0.2s", text: "ISP memproses ISO, koreksi warna, HDR, dan autofocus mumpuni secara instan.", highlight: "isp" },
          { time: "0.4s", text: "CPU menginstruksikan NPU untuk mendeteksi wajah & memisahkan latar belakang (Bokeh).", highlight: "npu" },
          { time: "0.6s", text: "Memory Controller mengalirkan pixel yang dirender menuju RAM LPDDR5X.", highlight: "memory" },
          { time: "0.8s", text: "Modem Seluler aktif mengunggah foto kompresi terbaik ke server sosial media.", highlight: "modem" }
        ];
      case "game":
        return [
          { time: "Loop", text: "CPU mengoordinasikan algoritma fisika, masukan sensor giroskop, dan logika game.", highlight: "cpu" },
          { time: "Loop", text: "GPU bekerja keras merender geometri 3D, bayangan real-time, dan efek partikel.", highlight: "gpu" },
          { time: "Loop", text: "Memory Controller melayani pertukaran data tekstur berat bolak-balik RAM secara konstan.", highlight: "memory" },
          { time: "Sinyal", text: "Modem mentransmisikan data ping game online tetap stabil di bawah 15ms.", highlight: "modem" },
          { time: "Audio", text: "DSP mendatangkan transmisi suara spasial stereo 3D jernih di earphone nirkabel Anda.", highlight: "dsp" }
        ];
      case "stream":
        return [
          { time: "0.0s", text: "Modem Seluler mengunduh paket video terenkripsi 4K HDR dari YouTube/Netflix.", highlight: "modem" },
          { time: "0.1s", text: "DSP mendekode enkripsi audio bita rendah, dan menyinkronkan dengan gerak bibir.", highlight: "dsp" },
          { time: "0.2s", text: "CPU mengoordinasi buffering pemutaran media agar tidak terjadi hang.", highlight: "cpu" },
          { time: "0.3s", text: "GPU mengonversi frame video menjadi output resolusi tinggi ke Layar HP.", highlight: "gpu" },
          { time: "Konstan", text: "Memory Controller membagi memori cache minim agar sistem tetap hemat baterai.", highlight: "memory" }
        ];
      case "ai":
        return [
          { time: "0.0s", text: "Kelepasan mikrofon merekam perintah suara Anda, disalurkan langsung menuju DSP.", highlight: "dsp" },
          { time: "0.2s", text: "DSP meneruskan sinyal berisik dibersihkan menuju sirkuit AI khusus.", highlight: "dsp" },
          { time: "0.4s", text: "NPU memproses model bahasa kecil (LLM / Gemini Nano) secara lokal tanpa internet.", highlight: "npu" },
          { time: "0.6s", text: "CPU mengambil aksi: membuka aplikasi atau menyusun kalimat rancangan asisten.", highlight: "cpu" }
        ];
      default:
        return [];
    }
  };

  // Nanometer Interactive Details
  const getNanometerDetails = (nm: number) => {
    switch (nm) {
      case 14:
        return {
          era: "Tahun 2015-2016 (Era Snapdragon 820)",
          density: "~15-25 Juta Transistor / mm²",
          efficiency: "Sangat Boros (Suhu cepat panas, baterai mudah bocor)",
          perfLevel: "Format Dasar (Hanya sanggup game 2D & multitasking mikro)",
          techFact: "Menggunakan teknologi transistor FinFET generasi awal. Ukuran gerbang yang gemuk membuat pelepasan panas terperangkap hebat jika dipakai gaming."
        };
      case 10:
        return {
          era: "Tahun 2017-2018 (Era Snapdragon 845)",
          density: "45-55 Juta Transistor / mm²",
          efficiency: "Efisiensi Sedang (Stabilitas suhu membaik di aktivitas kasual)",
          perfLevel: "Mulai Mendukung Video 4K & Game 3D awal dengan mulus",
          techFact: "Memulai integrasi NPU elementer untuk asisten suara dasar. Penghematan daya naik sekitar 25% dibanding fabrikasi 14nm."
        };
      case 7:
        return {
          era: "Tahun 2019-2020 (Era Snapdragon 865, Apple A13)",
          density: "90-110 Juta Transistor / mm²",
          efficiency: "Efisiensi Baik (Sangat stabil untuk aktivitas gaming jangka menengah)",
          perfLevel: "Sanggup layar refresh-rate 120Hz & kecerdasan komputasi foto",
          techFact: "Lahirnya era konektivitas 5G terintegrasi. Penggunaan teknologi penyinaran Extreme Ultraviolet (EUV) perdana pada industri silikon."
        };
      case 5:
        return {
          era: "Tahun 2021-2022 (Era Snapdragon 8 Gen 1, Apple A15)",
          density: "130-170 Juta Transistor / mm²",
          efficiency: "Sangat Efisien (Baterai bertahan seharian penuh dengan pemakaian aktif)",
          perfLevel: "Game grafis AAA kelas konsol, foto komputasional instan",
          techFact: "Kepadatan transistor berlipat ganda dari era 10nm. Memungkinkan kecerdasan buatan luar jaringan (on-device AI) berjalan simultan."
        };
      case 4:
        return {
          era: "Tahun 2023-2024 (Era Snapdragon 8 Gen 3, Dimensity 9300)",
          density: "180-220 Juta Transistor / mm²",
          efficiency: "Luar Biasa Hemat (Manajemen suhu dinamis, terhindar dari panas ekstrem)",
          perfLevel: "Ray Tracing real-time untuk gaming, asisten AI generatif lokal",
          techFact: "Arsitektur gerbang transistor berpindah ke sistem nano-sheet tingkat lanjut. Konsumsi listrik berkurang hingga 40% dari 7nm."
        };
      case 3:
        return {
          era: "Tahun 2025-2026 Saat Ini (Snapdragon 8 Elite, Apple A18 Pro, Dimensity 9400)",
          density: "250-300+ Juta Transistor / mm²",
          efficiency: "Puncak Efisiensi Tertinggi (Hampir tanpa kebocoran daya listrik)",
          perfLevel: "Kecerdasan Buatan Generatif Multi-Lokal, Perekaman Film Sinematik 4K120 FPS",
          techFact: "Teknologi puncak buatan TSMC Generasi ke-2. Transistor dirancang dengan presisi seukuran beberapa gugusan atom saja untuk lompatan performa revolusioner."
        };
      default:
        return {
          era: "Unknown",
          density: "-",
          efficiency: "-",
          perfLevel: "-",
          techFact: "-"
        };
    }
  };

  const nmDetails = getNanometerDetails(nanometerValue);

  return (
    <div id="root-container" className="min-h-screen bg-dark-bg text-gray-100 font-sans selection:bg-cyber-blue selection:text-dark-bg overflow-x-hidden">
      
      {/* STICKY NAVIGASI */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        
        {/* PROGRESS BAR MEMBACA */}
        <div 
          id="reading-progress"
          className="h-[3px] bg-gradient-to-r from-cyan-400 via-blue-500 to-cyber-purple transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div 
              id="nav-logo" 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center animate-pulse-slow">
                <Cpu className="w-5 h-5 text-cyber-blue" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-white via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  EduSoC
                </span>
                <span className="hidden sm:inline-block text-[10px] block text-gray-400 font-mono tracking-wider ml-1 uppercase border border-white/10 px-1 py-px rounded bg-white/5">
                  Smartphone
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div id="desktop-nav-menu" className="hidden lg:flex items-center gap-1">
              {[
                { id: "apaItuSoC", label: "Apa Itu SoC?" },
                { id: "komponen", label: "Komponen" },
                { id: "caraKerja", label: "Cara Kerja" },
                { id: "faktorPerforma", label: "Faktor Performa" },
                { id: "contohSoC", label: "Model Populer" },
                { id: "mitosFakta", label: "Mitos & Fakta" },
                { id: "kuis", label: "Kuis" },
              ].map((item) => (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => scrollToSection(item.id as keyof typeof sectionRefs)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-cyber-blue bg-cyan-500/10 border border-cyan-500/30"
                      : "text-gray-400 hover:text-gray-100 hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA/Status Indicator */}
            <div id="nav-cta" className="hidden sm:flex items-center gap-3">
              <button
                onClick={() => scrollToSection("kuis")}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-dark-bg hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 font-medium"
              >
                <Award className="w-4 h-4" />
                Uji Pemahaman
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden">
              <button
                id="mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div id="mobile-drawer" className="lg:hidden border-b border-white/5 bg-dark-bg/95 px-4 pt-2 pb-6 space-y-2 animate-fade-in">
            {[
              { id: "apaItuSoC", label: "Apa Itu SoC?" },
              { id: "komponen", label: "7 Komponen Utama" },
              { id: "caraKerja", label: "Simulasi Cara Kerja" },
              { id: "faktorPerforma", label: "Faktor Penentu Performa" },
              { id: "contohSoC", label: "Tabel Chip Flagship" },
              { id: "mitosFakta", label: "Kupas Mitos & Fakta" },
              { id: "kuis", label: "Kuis Pemahaman" },
            ].map((item) => (
              <button
                id={`mobile-nav-${item.id}`}
                key={item.id}
                onClick={() => scrollToSection(item.id as keyof typeof sectionRefs)}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                  activeSection === item.id
                    ? "bg-cyan-500/10 text-cyber-blue border-l-2 border-cyan-500 font-semibold"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-4">
              <button
                onClick={() => scrollToSection("kuis")}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-semibold bg-cyber-blue text-dark-bg"
              >
                <Award className="w-4 h-4" />
                Uji Pemahaman Kuis
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section 
        id="hero" 
        ref={sectionRefs.hero} 
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col items-center justify-center border-b border-white/5 overflow-hidden"
      >
        {/* Background Grid & Decorative Ambient Ellipses */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-10 left-10 w-[200px] h-[200px] rounded-full bg-cyber-purple/5 blur-[80px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center z-10">
          
          {/* Accent Pill */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-[11px] font-semibold text-cyber-blue tracking-wider uppercase mb-6 font-mono">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            Media Belajar Interaktif Generasi Baru
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight font-display">
            Memahami <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 tech-glow-blue">SoC Smartphone</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Mengenal otak utama yang mengendalikan seluruh sistem, memproses foto, memacu grafis game, dan memperluas daya tahan baterai smartphone Anda.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection("apaItuSoC")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-dark-bg hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
            >
              <BookOpen className="w-5 h-5 shrink-0" />
              Mulai Petualangan Materi
            </button>
            <button
              onClick={() => scrollToSection("caraKerja")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold bg-dark-card border border-white/10 hover:border-cyan-500/30 hover:bg-white/5 text-gray-200 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm"
            >
              <Zap className="w-5 h-5 shrink-0 text-cyber-blue" />
              Simulasi Interaktif
            </button>
          </div>

          {/* Micro Telemetry Board - Aesthetic only, but containing educational statistics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-dark-card/50 border border-white/5 backdrop-blur-sm max-w-3xl mx-auto text-left">
            <div className="p-3 border-r border-white/5 last:border-0">
              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Konsep Utama</span>
              <span className="text-lg font-bold text-cyber-blue font-display">100% Terintegrasi</span>
            </div>
            <div className="p-3 border-r border-white/5 last:border-0">
              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Komponen Kunci</span>
              <span className="text-lg font-bold text-white font-display">7 Blok Silikon</span>
            </div>
            <div className="p-3 border-r border-white/5 last:border-0">
              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Metode Belajar</span>
              <span className="text-lg font-bold text-white font-display">Simulasi Visual</span>
            </div>
            <div className="p-3">
              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Tingkatan</span>
              <span className="text-lg font-bold text-cyber-purple font-display">Pemula ke Instan</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: APA ITU SOC? */}
      <section 
        id="apaItuSoC" 
        ref={sectionRefs.apaItuSoC} 
        className="py-20 md:py-24 border-b border-white/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="text-xs uppercase font-mono tracking-widest text-cyber-blue mb-2">01 // Pembuka Dasar</div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
                Apa Itu <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">System on Chip (SoC)</span>?
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-sm text-gray-400 max-w-md">
              Pernahkah Anda membayangkan bagaimana komputer yang sangat besar bisa dipadatkan hingga muat ke dalam saku celana? Itulah keajaiban di balik SoC.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Educational Explanation Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-dark-card to-dark-card/30 border border-white/5 shadow-xl space-y-5">
                <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl w-fit">
                  <BookOpen className="w-6 h-6 text-cyber-blue" />
                </div>
                
                <h3 className="text-xl font-bold text-white font-display">Pusat Kendali Tunggal</h3>
                
                <p className="text-sm text-gray-300 leading-relaxed">
                  Jika di komputer desktop biasa Anda melihat <strong>prosesor (CPU)</strong>, <strong>kartu grafis (VGA)</strong>, <strong>antena Wi-Fi</strong>, dan <strong>memori RAM</strong> dipasang secara terpisah secara besar-besaran di papan induk (motherboard), smartphone tidak memiliki kemewahan ruang tersebut.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  <strong>SoC (System on Chip)</strong> adalah teknologi yang menjejalkan seluruh subsistem komputer tersebut secara berhimpitan langsung di atas satu kepingan silikon kecil yang terpadu seukuran ujung jari Anda.
                </p>

                <div className="border-t border-white/10 pt-4 mt-2">
                  <h4 className="text-xs font-semibold text-cyber-blue uppercase font-mono tracking-wider mb-2">Mengapa SoC Disebut Jantung Utama?</h4>
                  <p className="text-xs text-gray-400">
                    Menyatukan semua komponen mempercepat transfer data antar-komponen secara ekstrem karena jarak fisiknya hanya seperseribu milimeter, mengonsumsi jauh lebih sedikit baterai, dan menghasilkan HP yang super tipis serta dingin luar biasa.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: HTML/CSS Silicon Die Interactive Diagram representation */}
            <div className="lg:col-span-7">
              <div className="p-6 md:p-8 rounded-3xl bg-dark-card border border-white/5 relative overflow-hidden flex flex-col items-center">
                
                {/* Background circuit lines decoration */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                <div className="text-center mb-6">
                  <span className="text-[11px] text-gray-400 uppercase font-mono tracking-wider">Diagram Struktur Silikon SoC</span>
                  <p className="text-xs text-gray-500 mt-1">Arahkan kursor atau klik wilayah sirkuit untuk menyoroti bagian dari chip die ini</p>
                </div>

                {/* Simulated Chip Wrapper */}
                <div className="w-full max-w-[380px] aspect-square rounded-2xl bg-gradient-to-b from-[#111827] to-[#1f2937] p-4 sm:p-6 border-4 border-gray-700 shadow-[0_0_50px_rgba(0,240,255,0.15)] relative">
                  
                  {/* Silicon Dye Border Inner */}
                  <div className="w-full h-full rounded-lg bg-[#070b13] border border-cyan-500/20 p-2 grid grid-cols-6 grid-rows-6 gap-1.5 relative">
                    
                    {/* CPU - Span 3 cols, 3 rows */}
                    <div 
                      onClick={() => setSelectedComponent("cpu")}
                      className={`col-span-3 row-span-3 rounded-md p-2 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "cpu"
                          ? "bg-cyan-500/20 border-cyan-400 shadow-[inset_0_0_15px_rgba(0,240,255,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-cyan-500/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <Cpu className={`w-4 h-4 ${selectedComponent === "cpu" ? "text-cyber-blue" : "text-gray-500"}`} />
                        <span className="text-[8px] font-mono text-gray-600">35% Area</span>
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block font-display">CPU Core</span>
                        <span className="text-[9px] text-gray-400 block line-clamp-1">Kalkulasi Sistem</span>
                      </div>
                    </div>

                    {/* GPU - Span 3 cols, 2 rows */}
                    <div 
                      onClick={() => setSelectedComponent("gpu")}
                      className={`col-span-3 row-span-2 rounded-md p-2 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "gpu"
                          ? "bg-indigo-500/20 border-indigo-400 shadow-[inset_0_0_15px_rgba(99,102,241,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-indigo-500/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <Gamepad2 className={`w-4 h-4 ${selectedComponent === "gpu" ? "text-indigo-400" : "text-gray-500"}`} />
                        <span className="text-[8px] font-mono text-gray-600">25% Area</span>
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-white block font-display">GPU</span>
                        <span className="text-[9px] text-gray-400 block line-clamp-1">Rendering Virtual</span>
                      </div>
                    </div>

                    {/* NPU - Span 3 cols, 1 row (under GPU) */}
                    <div 
                      onClick={() => setSelectedComponent("npu")}
                      className={`col-span-3 row-span-1 rounded-md p-1.5 flex items-center gap-1.5 transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "npu"
                          ? "bg-emerald-500/20 border-emerald-400 shadow-[inset_0_0_15px_rgba(16,185,129,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-emerald-500/50"
                      }`}
                    >
                      <BrainCircuit className={`w-3.5 h-3.5 ${selectedComponent === "npu" ? "text-emerald-400" : "text-gray-500"}`} />
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-white block font-display">NPU</span>
                      </div>
                    </div>

                    {/* ISP - Span 2 cols, 2 rows */}
                    <div 
                      onClick={() => setSelectedComponent("isp")}
                      className={`col-span-2 row-span-2 rounded-md p-2 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "isp"
                          ? "bg-amber-500/20 border-amber-400 shadow-[inset_0_0_15px_rgba(245,158,11,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-amber-500/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <Camera className={`w-3.5 h-3.5 ${selectedComponent === "isp" ? "text-amber-400" : "text-gray-500"}`} />
                        <span className="text-[8px] font-mono text-gray-600">12%</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-white block font-display">ISP Camera</span>
                      </div>
                    </div>

                    {/* DSP - Span 2 cols, 1 row */}
                    <div 
                      onClick={() => setSelectedComponent("dsp")}
                      className={`col-span-2 row-span-1 rounded-md p-1.5 flex items-center gap-1 transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "dsp"
                          ? "bg-pink-500/20 border-pink-400 shadow-[inset_0_0_15px_rgba(244,63,94,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-pink-500/50"
                      }`}
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${selectedComponent === "dsp" ? "text-pink-400" : "text-gray-500"}`} />
                      <span className="text-[9px] font-bold text-white block font-display">DSP Sensor</span>
                    </div>

                    {/* Modem - Span 4 cols, 2 rows */}
                    <div 
                      onClick={() => setSelectedComponent("modem")}
                      className={`col-span-4 row-span-2 rounded-md p-2 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "modem"
                          ? "bg-violet-500/20 border-violet-400 shadow-[inset_0_0_15px_rgba(139,92,246,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-violet-500/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <Radio className={`w-4 h-4 ${selectedComponent === "modem" ? "text-violet-400" : "text-gray-500"}`} />
                        <span className="text-[8px] font-mono text-gray-600">18% Area</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[11px] font-bold text-white block font-display">Modem 5G LTE</span>
                      </div>
                    </div>

                    {/* System Memory Controller (MCU) - Span 2 cols, 3 rows */}
                    <div 
                      onClick={() => setSelectedComponent("memory")}
                      className={`col-span-2 row-span-3 rounded-md p-2 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${
                        selectedComponent === "memory"
                          ? "bg-sky-500/20 border-sky-400 shadow-[inset_0_0_15px_rgba(14,165,233,0.3)]"
                          : "bg-gray-900/40 border-white/5 hover:border-sky-500/50"
                      }`}
                    >
                      <div className="flex justify-between items-start pt-1">
                        <Database className={`w-4 h-4 ${selectedComponent === "memory" ? "text-sky-300" : "text-gray-500"}`} />
                        <span className="text-[8px] font-mono text-gray-600">Bus</span>
                      </div>
                      <div className="text-left">
                        <span className="text-[9px] font-bold text-white block font-display leading-tight">Memory Controller</span>
                      </div>
                    </div>

                    {/* Golden/Metallic Interconnect Grid Lines Center - Visual Only */}
                    <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-yellow-500/20 bg-yellow-500/5 flex items-center justify-center pointer-events-none">
                      <div className="w-3 h-3 rounded-full bg-yellow-400/30 animate-ping" />
                    </div>
                  </div>
                </div>

                {/* Unified Info-box reflecting selected area in diagram */}
                <div className="mt-6 w-full p-4 rounded-xl border border-white/10 bg-white/5 flex items-start gap-3">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/15">
                    {getIcon(
                      SoCComponentsData.find(c => c.id === selectedComponent)?.iconName || "Cpu", 
                      "w-5 h-5 text-cyber-blue"
                    )}
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs text-gray-400 block font-mono">
                      WILAYAH AKTIF: {SoCComponentsData.find(c => c.id === selectedComponent)?.fullName}
                    </span>
                    <span className="text-sm font-bold text-white block font-display">
                      {SoCComponentsData.find(c => c.id === selectedComponent)?.name}
                    </span>
                    <p className="text-xs text-gray-300 pt-1 leading-relaxed">
                      {SoCComponentsData.find(c => c.id === selectedComponent)?.description}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: KOMPONEN UTAMA SOC */}
      <section 
        id="komponen" 
        ref={sectionRefs.komponen} 
        className="py-20 md:py-24 bg-dark-card/30 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase font-mono tracking-widest text-cyber-purple mb-2">02 // Anatomi Silikon</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              7 Komponen Utama di Dalam SoC
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Setiap komponen adalah spesialis yang memiliki tugas khusus. Pelajari fungsi utama serta penerapannya sehari-hari untuk memahami bagaimana seluruh HP beroperasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
            {/* Elegant Side Selector list for component tabs on small/wide screen */}
            {SoCComponentsData.map((comp) => {
              const isSelected = selectedComponent === comp.id;
              return (
                <button
                  id={`comp-btn-${comp.id}`}
                  key={comp.id}
                  onClick={() => setSelectedComponent(comp.id)}
                  className={`xl:col-span-1 p-3 sm:p-4 rounded-xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer ${
                    isSelected
                      ? `bg-gradient-to-b ${comp.color === "from-cyan-400 to-blue-500" ? "from-cyan-950/40 to-blue-950/40 border-cyan-400" : "from-dark-card to-white/5 border-white/20"} shadow-lg scale-102`
                      : "bg-dark-card/60 border-white/5 hover:border-white/10 hover:bg-dark-card"
                  }`}
                >
                  <div className={`p-2.5 rounded-lg border transition-colors ${
                    isSelected ? "bg-white/10 border-white/20" : "bg-white/5 border-white/5"
                  }`}>
                    {getIcon(comp.iconName, `w-5 h-5 ${isSelected ? "text-cyber-blue" : "text-gray-400"}`)}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-gray-500 block uppercase tracking-wider">{comp.name}</span>
                    <span className="text-xs font-bold text-white block line-clamp-1">{comp.fullName}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Component Showcase Area */}
          <div id="showcase-area" className="mt-8 p-6 md:p-8 rounded-2xl bg-dark-card border border-white/5 relative overflow-hidden">
            {/* Neon Accent Arc */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            
            {SoCComponentsData.map((comp) => {
              if (selectedComponent !== comp.id) return null;
              return (
                <div key={comp.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in-up">
                  
                  {/* Left component card: description */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyber-blue">
                        {getIcon(comp.iconName, "w-6 h-6")}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">{comp.fullName}</span>
                        <h3 className="text-2xl font-bold text-white font-display">{comp.name}</h3>
                      </div>
                    </div>

                    <p className="text-sm text-gray-300 leading-relaxed">
                      {comp.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-cyber-blue uppercase font-mono tracking-wider">
                          <Check className="w-4 h-4 shrink-0" />
                          Fungsi Utama
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {comp.function}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase font-mono tracking-wider">
                          <Lightbulb className="w-4 h-4 shrink-0" />
                          Penggunaan Nyata
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {comp.realLifeExample}
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Right Column: Interactive "Live Monitor Monitor" simulation */}
                  <div className="lg:col-span-5">
                    <div className="p-5 rounded-xl border border-white/10 bg-black/40 font-mono text-[11px] leading-relaxed relative overflow-hidden shadow-2xl">
                      
                      {/* Live monitor title */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                          <span className="text-gray-400 uppercase tracking-wider text-[9px]">DIAGRAM SIMULASI KINERJA</span>
                        </div>
                        <span className="text-[10px] text-cyan-400">STATUS: AKTIF</span>
                      </div>

                      {/* Code comments & statistics simulator */}
                      <div className="space-y-3.5">
                        <div className="text-gray-500">
                          // Menjalankan inisialisasi modul sirkuit {comp.name}...
                        </div>

                        {/* Usage percentage bars */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-gray-400">Penggunaan Daya Listrik</span>
                            <span className="text-cyber-blue">
                              {comp.id === "cpu" || comp.id === "gpu" ? "85% (Tinggi)" : comp.id === "npu" ? "65% (Tengah)" : "30% (Efisien)"}
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${comp.color} transition-all duration-700`}
                              style={{ 
                                width: comp.id === "cpu" || comp.id === "gpu" ? "85%" : comp.id === "npu" ? "65%" : "30%" 
                              }}
                            />
                          </div>
                        </div>

                        {/* Temperature status */}
                        <div className="flex items-center justify-between text-[10px] border-b border-white/5 pb-2">
                          <span className="text-gray-400">Estimasi Efisiensi Panas Jangka Panjang</span>
                          <span className={comp.id === "cpu" || comp.id === "gpu" ? "text-amber-400" : "text-emerald-400"}>
                            {comp.id === "cpu" || comp.id === "gpu" ? "42°C (Optimal)" : "34°C (Sangat Dingin)"}
                          </span>
                        </div>

                        {/* Interactive dynamic usage quotes */}
                        <div className="text-gray-300 p-2.5 bg-white/5 rounded border border-white/5">
                          <span className="text-cyber-blue block text-[10px] font-bold mb-1 uppercase tracking-wider">Laporan Simulator:</span>
                          {comp.id === "cpu" && "Menerima kode teks HTML dari Chrome... Menata koordinat halaman browser dan menjalankan script visual secara simultan."}
                          {comp.id === "gpu" && "Menggerakkan 60 kali per-detik frame visual 3D pada Genshin Impact. Ray Tracing aktif memantulkan cahaya di cipratan air."}
                          {comp.id === "npu" && "Membaca pixel muka user lewat kamera depan... Memanfaatkan deep learning neural network untuk membuka kunci HP (Face Unlock)."}
                          {comp.id === "isp" && "Sensor Sony IMX menerima 50jt titik warna. Melakukan penyesuaian kecerahan gambar seketika, menekan noise di latar belakang gelap."}
                          {comp.id === "dsp" && "Menerjemahkan getaran sensor akselerometer langkah kaki Anda. Meremut gema berisik suara angin sewaktu Anda bertelepon."}
                          {comp.id === "modem" && "Menyambungkan ke gelombang 5G Sub-6GHz. Mengonfigurasi antena MIMO agar download file seberat 2GB selesai dalam 15 detik."}
                          {comp.id === "memory" && "Mengangkut jalur data dari harddisk UFS 4.0 menuju RAM LPDDR5X secepat kilat agar loading game tidak terputus di tengah jalan."}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION: CARA KERJA SOC */}
      <section 
        id="caraKerja" 
        ref={sectionRefs.caraKerja} 
        className="py-20 md:py-24 border-b border-white/5 relative bg-dark-bg"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase font-mono tracking-widest text-cyber-blue mb-2">03 // Simulasi Aliran Data</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Cara Kerja SoC: Simulator Interaktif
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Pilih skenario aktivitas smartphone di bawah untuk melihat bagaimana data mengalir di dalam dan luar SoC. Perhatikan jalur sirkuit yang menyala bergerak!
            </p>
          </div>

          {/* Scenario Selection Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
            {[
              { id: "foto", label: "📸 Potret & Post Sosmed", desc: "Kamera ➔ ISP ➔ CPU/NPU ➔ RAM ➔ Modem" },
              { id: "game", label: "🎮 Gaming Kompetitif", desc: "RAM ➔ CPU ➔ GPU ➔ Layar HP" },
              { id: "stream", label: "🍿 Streaming Video 4K", desc: "Modem ➔ CPU ➔ DSP ➔ GPU ➔ Layar" },
              { id: "ai", label: "🤖 Tanya Jawab Smart Assistant", desc: "Mic/Sensor ➔ DSP ➔ NPU ➔ CPU" },
            ].map((scene) => (
              <button
                id={`scenario-btn-${scene.id}`}
                key={scene.id}
                onClick={() => setActiveScenario(scene.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between ${
                  activeScenario === scene.id
                    ? "bg-cyan-500/10 border-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.15)] leading-tight"
                    : "bg-dark-card border-white/5 hover:border-white/10 hover:bg-dark-card/80"
                }`}
              >
                <span className={`text-[13px] font-bold block mb-1 ${activeScenario === scene.id ? "text-cyber-blue" : "text-white"}`}>
                  {scene.label}
                </span>
                <span className="text-[10px] text-gray-500 block leading-tight font-mono">{scene.desc}</span>
              </button>
            ))}
          </div>

          {/* Interactive Flow visualization Board */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Visual SVGs Connector Panel */}
            <div className="lg:col-span-8 p-6 md:p-8 rounded-3xl bg-dark-card border border-white/5 flex flex-col justify-center relative overflow-hidden">
              
              {/* Outer Glows */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

              <div className="text-center mb-8">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">PETA JALUR INTERKONEKSI SILIKON</span>
                <p className="text-xs text-gray-400 mt-1">Garis putus-putus berkedip menunjukkan data dinamis yang bergerak real-time</p>
              </div>

              {/* Simplified Node Diagram drawn dynamically via SVGs */}
              <div className="relative w-full aspect-[4/3] max-h-[380px] bg-black/30 border border-white/5 rounded-2xl p-4 flex items-center justify-center">
                
                {/* SVG Connecting Tracks */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                  <defs>
                    <linearGradient id="glow-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="glow-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7000ff" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Skenario FOTO: Kamera -> ISP -> CPU/NPU -> RAM -> Modem */}
                  {activeScenario === "foto" && (
                    <>
                      {/* Kamera to ISP */}
                      <path d="M 40 70 L 140 100" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* ISP to CPU/NPU */}
                      <path d="M 140 100 L 200 120" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* NPU to RAM */}
                      <path d="M 200 120 L 360 150" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* RAM to Modem */}
                      <path d="M 360 150 L 200 240" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* Modem to Antena */}
                      <path d="M 200 240 L 40 230" stroke="url(#glow-cyan)" strokeWidth="2" fill="none" className="animated-path" />
                    </>
                  )}

                  {/* Skenario GAME: RAM -> CPU -> GPU -> Layar */}
                  {activeScenario === "game" && (
                    <>
                      {/* RAM to CPU */}
                      <path d="M 360 150 L 200 120" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* CPU to GPU */}
                      <path d="M 200 120 L 200 180" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* GPU to Layar */}
                      <path d="M 200 180 L 360 230" stroke="url(#glow-cyan)" strokeWidth="4" fill="none" className="animated-path" />
                      {/* Modem connection stability */}
                      <path d="M 40 230 L 200 240" stroke="url(#glow-purple)" strokeWidth="2" fill="none" className="animated-path" />
                    </>
                  )}

                  {/* Skenario STREAM: Modem -> CPU -> GPU -> Layar */}
                  {activeScenario === "stream" && (
                    <>
                      {/* Modem to CPU */}
                      <path d="M 40 230 L 200 120" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* CPU/DSP to GPU */}
                      <path d="M 200 120 L 200 180" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* GPU to Layar */}
                      <path d="M 200 180 L 360 230" stroke="url(#glow-cyan)" strokeWidth="4" fill="none" className="animated-path" />
                    </>
                  )}

                  {/* Skenario AI: Mic -> DSP -> NPU -> CPU */}
                  {activeScenario === "ai" && (
                    <>
                      {/* Mic/DSP node to NPU */}
                      <path d="M 40 70 L 200 120" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                      {/* NPU processed data to CPU */}
                      <path d="M 200 120 L 360 150" stroke="url(#glow-cyan)" strokeWidth="3" fill="none" className="animated-path" />
                    </>
                  )}
                </svg>

                {/* Nodes layout over SVG elements representation */}
                
                {/* 1. Kamera (Atas Kiri) */}
                <div className={`absolute top-[15%] left-[5%] p-2 rounded-xl border flex flex-col items-center gap-1 bg-dark-card shadow transition-all duration-300 ${
                  activeScenario === "foto" ? "border-amber-400 text-amber-400 scale-105" : "border-white/5 text-gray-500"
                }`}>
                  <Camera className="w-5 h-5" />
                  <span className="text-[9px] font-mono">KAMERA (50MP)</span>
                </div>

                {/* 2. Micro/Sensor (Bawah Kiri) */}
                <div className={`absolute bottom-[15%] left-[5%] p-2 rounded-xl border flex flex-col items-center gap-1 bg-dark-card shadow transition-all duration-300 ${
                  activeScenario === "ai" ? "border-pink-400 text-pink-400 scale-105" : activeScenario === "stream" ? "border-violet-400 text-violet-400 scale-105" : "border-white/5 text-gray-500"
                }`}>
                  <Radio className="w-5 h-5" />
                  <span className="text-[9px] font-mono">MODEM / ANTENA</span>
                </div>

                {/* 3. SoC Block (Middle Hub containing inside modules) */}
                <div className="absolute top-[35%] left-[40%] -translate-x-[15%] w-[150px] aspect-square rounded-2xl bg-slate-900 border-2 border-dashed border-cyan-400/30 p-2 flex flex-col justify-between shadow-2xl">
                  
                  {/* SoC Module Header */}
                  <div className="text-center border-b border-white/5 pb-1 select-none">
                    <span className="text-[8px] font-bold font-mono text-cyan-400">SILICON SoC DIE</span>
                  </div>

                  {/* Inside Chip Layers Sub-Blocks */}
                  <div className="grid grid-cols-2 gap-1.5 flex-1 mt-1.5 text-center text-[7px] font-mono">
                    
                    <div className={`rounded p-1 border flex flex-col items-center justify-center ${
                      activeScenario === "game" || activeScenario === "stream" || activeScenario === "foto" ? "border-cyan-400 bg-cyan-500/10 text-cyan-300" : "border-white/5 text-gray-500"
                    }`}>
                      <Cpu className="w-3.5 h-3.5 opacity-80" />
                      <span>CPU</span>
                    </div>

                    <div className={`rounded p-1 border flex flex-col items-center justify-center ${
                      activeScenario === "game" ? "border-indigo-400 bg-indigo-500/10 text-indigo-300" : "border-white/5 text-gray-500"
                    }`}>
                      <Gamepad2 className="w-3.5 h-3.5 opacity-80" />
                      <span>GPU</span>
                    </div>

                    <div className={`rounded p-1 border flex flex-col items-center justify-center ${
                      activeScenario === "ai" || activeScenario === "foto" ? "border-emerald-400 bg-emerald-500/10 text-emerald-300" : "border-white/5 text-gray-500"
                    }`}>
                      <BrainCircuit className="w-3.5 h-3.5 opacity-80" />
                      <span>NPU AI</span>
                    </div>

                    <div className={`rounded p-1 border flex flex-col items-center justify-center ${
                      activeScenario === "foto" ? "border-amber-400 bg-amber-500/10 text-amber-300" : "border-white/5 text-gray-500"
                    }`}>
                      <Camera className="w-3.5 h-3.5 opacity-80" />
                      <span>ISP</span>
                    </div>

                  </div>
                </div>

                {/* 4. RAM (Atas Kanan) */}
                <div className={`absolute top-[40%] right-[3%] p-2 rounded-xl border flex flex-col items-center gap-1 bg-dark-card shadow transition-all duration-300 ${
                  activeScenario === "game" || activeScenario === "foto" ? "border-sky-400 text-sky-400 scale-105" : "border-white/5 text-gray-500"
                }`}>
                  <Database className="w-5 h-5" />
                  <span className="text-[9px] font-mono">RAM MEMORY</span>
                </div>

                {/* 5. Layar HP (Bawah Kanan) */}
                <div className={`absolute bottom-[15%] right-[3%] p-2 rounded-xl border flex flex-col items-center gap-1 bg-dark-card shadow transition-all duration-300 ${
                  activeScenario === "game" || activeScenario === "stream" ? "border-teal-400 text-teal-400 scale-105" : "border-white/5 text-gray-500"
                }`}>
                  <Layers className="w-5 h-5" />
                  <span className="text-[9px] font-mono">SCREEN DISPLAY</span>
                </div>

              </div>
            </div>

            {/* Live Terminal & Logs Explanation of Scenario */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div className="p-6 rounded-3xl bg-dark-card border border-white/5 h-full flex flex-col justify-between gap-6">
                
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="p-1 px-2.5 rounded bg-cyan-500/10 text-cyber-blue font-mono text-[10px] border border-cyan-500/20">
                      Tugas Kinerja
                    </span>
                    <span className="text-[11px] text-gray-500 font-mono">Skenario Berjalan</span>
                  </div>

                  <h4 className="text-lg font-bold text-white font-display">
                    {activeScenario === "foto" && "Merekam & Unggah Foto Medsos"}
                    {activeScenario === "game" && "Bermain Game AAA Terberat"}
                    {activeScenario === "stream" && "Streaming Film 4K Bioskop"}
                    {activeScenario === "ai" && "Generative AI Bahasa Lokal"}
                  </h4>

                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {activeScenario === "foto" && "Bagaimana sirkuit menangani aliran multi-pixel. ISP dan NPU bekerja sama dengan CPU sebelum RAM dialiri data untuk disepak oleh modem antena."}
                    {activeScenario === "game" && "Arsitektur performa tinggi. CPU mengidentifikasi perintah kontroler, menyalurkan rendering tekstur 3D ke core khusus GPU untuk dilempar ke frame layar."}
                    {activeScenario === "stream" && "Efisien dan stabil. Modem mengunduh sinyal nirkabel terenkripsi, CPU berkoordinasi hemat daya agar baterai HP tetap dingin berjam-jam berkosentrasi."}
                    {activeScenario === "ai" && "Kecerdasan murni on-device. Menghemat kuota internet karena NPU memproses instruksi cerdas tanpa melempar data ke server cloud sama sekali."}
                  </p>
                </div>

                {/* Simulated Step Logs Feed */}
                <div className="space-y-2 border-t border-white/5 pt-4">
                  <span className="text-[9px] font-mono text-cyan-400 block mb-2 uppercase tracking-wider">LOG AKTIVITAS CHIP:</span>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {getScenarioLogs(activeScenario).map((log, index) => (
                      <div key={index} className="flex gap-2.5 items-start text-[10px] font-mono">
                        <span className="text-gray-500 shrink-0">{log.time}</span>
                        <p className="text-gray-300 leading-tight">
                          <strong className="text-cyber-blue mr-1 uppercase">[{log.highlight}]:</strong>
                          {log.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Restart Loop Banner */}
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-[10px] text-center text-gray-400 flex items-center justify-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-cyber-blue animate-spin-slow" />
                  Aliran data diatur otomatis oleh sistem bus interkonektif.
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: FAKTOR PENENTU PERFORMA SOC & NANOMETER SLIDER */}
      <section 
        id="faktorPerforma" 
        ref={sectionRefs.faktorPerforma} 
        className="py-20 md:py-24 bg-dark-card/30 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase font-mono tracking-widest text-cyber-blue mb-2">04 // Matriks Evaluasi</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Faktor Penentu Performa SoC Sebenarnya
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Jangan teperdaya oleh brosur promosi! Berikut adalah 6 metrik teknis dari sirkuit silicon yang sesungguhnya menentukan kelancaran smartphone Anda.
            </p>
          </div>

          {/* Interactive Feature: Slide Nanometer Density Comparison */}
          <div className="p-6 md:p-8 rounded-3xl bg-dark-card border border-white/10 mb-12 shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Slider Controller Col */}
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <span className="text-[10px] text-cyan-400 font-mono block uppercase tracking-wider">FITUR INTERAKTIF</span>
                  <h3 className="text-xl font-bold text-white font-display mt-0.5">Simulasi Kerapatan Nanometer (nm)</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Geser tombol di bawah untuk melihat evolusi ukuran gerbang transistor dari generasi lawas 14nm hingga generasi termutakhir 3nm yang setara ketebalan DNA!
                </p>

                {/* Slider bar */}
                <div className="space-y-3 pt-3">
                  <div className="flex justify-between text-xs font-mono font-bold text-white">
                    <span>SEAKAN BESAR</span>
                    <span className="text-cyber-blue text-sm">{nanometerValue} nm (Lebih Rapat)</span>
                    <span>SANGAT RApat</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="14" 
                    step="1"
                    value={nanometerValue}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      // Snap to available generations: 3, 4, 5, 7, 10, 14
                      if (val > 10) {
                        setNanometerValue(14);
                      } else if (val > 7) {
                        setNanometerValue(10);
                      } else if (val > 5) {
                        setNanometerValue(7);
                      } else if (val > 4) {
                        setNanometerValue(5);
                      } else if (val > 3) {
                        setNanometerValue(4);
                      } else {
                        setNanometerValue(3);
                      }
                    }}
                    className="w-full h-2 bg-gray-750 rounded-lg appearance-none cursor-pointer accent-cyber-blue"
                  />
                  {/* Milestones labels */}
                  <div className="flex justify-between text-[9px] font-mono text-gray-500 px-1">
                    <span className={nanometerValue === 3 ? "text-cyber-blue font-bold" : ""}>3nm</span>
                    <span className={nanometerValue === 4 ? "text-cyber-blue font-bold" : ""}>4nm</span>
                    <span className={nanometerValue === 5 ? "text-cyber-blue font-bold" : ""}>5nm</span>
                    <span className={nanometerValue === 7 ? "text-cyber-blue font-bold" : ""}>7nm</span>
                    <span className={nanometerValue === 10 ? "text-cyber-blue font-bold text-center" : ""}>10nm</span>
                    <span className={nanometerValue === 14 ? "text-cyber-blue font-bold text-right" : ""}>14nm</span>
                  </div>
                </div>
              </div>

              {/* Dynamic visual representation of transistor density inside a silicon square */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[210px] aspect-square rounded-2xl bg-black border border-white/10 p-4 flex flex-col justify-between items-center text-center">
                  <span className="text-[9px] text-gray-400 block font-mono">ILUSTRASI KERAPATAN TRANSISTOR</span>
                  
                  {/* Density dots matrix simulation */}
                  <div className="w-28 h-28 rounded-lg bg-[#0e1626] border border-white/5 relative overflow-hidden p-1.5 flex flex-wrap gap-1 items-center justify-center">
                    
                    {/* Render dots density based on active nm level */}
                    {Array.from({ length: nanometerValue === 3 ? 90 : nanometerValue === 4 ? 64 : nanometerValue === 5 ? 42 : nanometerValue === 7 ? 24 : nanometerValue === 10 ? 12 : 5 }).map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`rounded-full transition-all duration-300 ${
                          nanometerValue === 3 
                            ? "w-1 h-1 bg-cyan-400" 
                            : nanometerValue === 4 
                              ? "w-1.5 h-1.5 bg-cyan-500" 
                              : nanometerValue === 5 
                                ? "w-2 h-2 bg-blue-500" 
                                : nanometerValue === 7 
                                  ? "w-2.5 h-2.5 bg-indigo-500"
                                  : "w-3 h-3 bg-gray-600"
                        }`} 
                      />
                    ))}
                    
                    {/* Glowing atom center visual */}
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/10 to-transparent pointer-events-none" />
                  </div>

                  <span className="text-[10px] text-cyber-blue font-mono">{nmDetails.density}</span>
                </div>
              </div>

              {/* Dynamic explanations Col */}
              <div className="lg:col-span-4 space-y-3.5">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-400 block font-mono uppercase tracking-wider">ERA CHIPSET</span>
                  <span className="text-xs font-bold text-white block mt-0.5">{nmDetails.era}</span>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-400 block font-mono uppercase tracking-wider">MENGAPA HEMAT ENERGI?</span>
                  <span className="text-xs font-bold text-emerald-400 block mt-0.5">{nmDetails.efficiency}</span>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-400 block font-mono uppercase tracking-wider font-semibold">FAKTA RANCANGAN FISIK</span>
                  <p className="text-[11px] text-gray-300 mt-1 leading-relaxed">
                    {nmDetails.techFact}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Cards Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PerformanceFactorsData.map((fact, index) => (
              <div 
                id={`factor-card-${index}`}
                key={index} 
                className="p-6 rounded-2xl bg-dark-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1 space-y-4 shadow-lg group relative"
              >
                {/* Decorative glow in hover */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/2 rounded-full blur-xl group-hover:bg-cyan-500/5 transition-all" />

                <div className="flex items-start justify-between">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-cyber-blue">
                    {getIcon(fact.iconName)}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider p-1 px-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                    Pentingnya: {fact.importance}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] text-cyan-400 font-mono tracking-wider block uppercase">{fact.metric}</span>
                  <h3 className="text-lg font-bold text-white font-display group-hover:text-cyber-blue transition-colors">
                    {fact.title}
                  </h3>
                  <span className="text-xs text-gray-400 block font-mono font-medium">Standar Acuan: {fact.value}</span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed pt-2 border-t border-white/5">
                  {fact.explanation}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION: CONTOH SOC POPULER */}
      <section 
        id="contohSoC" 
        ref={sectionRefs.contohSoC} 
        className="py-20 md:py-24 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase font-mono tracking-widest text-cyber-blue mb-2">05 // Kompetisi Pasar</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Tabel Perbandingan SoC Flagship Generasi Baru
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Berikut adalah peta kekuatan 4 raksasa chipset smartphone terkemuka di pasar saat ini. Semuanya berdiri megah di atas teknik fabrikasi 3nm buatan TSMC.
            </p>
          </div>

          {/* Desktop Responsive Table View */}
          <div className="overflow-x-auto rounded-2xl border border-white/5 bg-dark-card shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[800px]">
              
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-gray-400">
                  <th className="p-4 sm:p-5">NAMA SOC CHIPSET</th>
                  <th className="p-4 sm:p-5">PROSES FABRIKASI</th>
                  <th className="p-4 sm:p-5">KOMPOSISI CPU CORE</th>
                  <th className="p-4 sm:p-5">FOKUS UTAMA DESAIN</th>
                  <th className="p-4 sm:p-5">KEUNGGULAN UTAMA</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {PopularSoCsData.map((soc, idx) => (
                  <tr key={idx} className="hover:bg-white/2 transition-colors">
                    
                    {/* Chip Name */}
                    <td className="p-4 sm:p-5">
                      <div className="flex flex-col">
                        <span className="font-display font-bold text-white text-base">{soc.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono tracking-wide">{soc.brand}</span>
                        <span className={`inline-block w-fit text-[9px] font-mono px-2 py-0.5 rounded border mt-2.5 ${soc.logoColor}`}>
                          {soc.benchmarkScore}
                        </span>
                      </div>
                    </td>

                    {/* Fabrication info */}
                    <td className="p-4 sm:p-5 font-mono text-gray-300">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        {soc.fabrication}
                      </div>
                    </td>

                    {/* CPU Cores breakdown */}
                    <td className="p-4 sm:p-5 text-gray-300 leading-relaxed font-mono text-[11px] max-w-[250px]">
                      {soc.cpuCores}
                    </td>

                    {/* Main Focus */}
                    <td className="p-4 sm:p-5 text-gray-300 leading-relaxed">
                      {soc.mainFocus}
                    </td>

                    {/* Advantages bullet list */}
                    <td className="p-4 sm:p-5">
                      <ul className="space-y-1.5 list-disc list-inside text-[11px] text-gray-400 max-w-[300px] leading-relaxed">
                        {soc.advantages.map((adv, aIdx) => (
                          <li key={aIdx}>
                            <span className="text-gray-300">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* Quick learning tip */}
          <div className="mt-8 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-start gap-3 max-w-4xl mx-auto">
            <Info className="w-5 h-5 text-cyber-blue shrink-0 mt-0.5" />
            <p className="text-xs text-gray-400 leading-relaxed">
              <strong className="text-cyber-blue">Catatan Edukasi:</strong> Generasi terbaru SoC sudah sepenuhnya berpindah ke fabrikasi 3nm. Perpindahan Google Tensor G5 ke pabrikan TSMC merupakan langkah besar untuk menghasilkan chip yang jauh lebih dingin dan bebas dari isu overheating (panas ekstrem) dibanding pendahulunya. Sementara Snapdragon dan MediaTek kini bersaing ketat merebut rekor skor benchmark sintetis tertinggi.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION: MITOS DAN FAKTA */}
      <section 
        id="mitosFakta" 
        ref={sectionRefs.mitosFakta} 
        className="py-20 md:py-24 bg-dark-card/30 border-b border-white/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase font-mono tracking-widest text-cyber-blue mb-2">06 // Edukasi Kritis</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Mitos & Fakta Populer Seputar SoC
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Banyak miskonsepsi beredar dari pembuat konten medsos atau sales HP. Mari kita bedah kebenaran ilmiah berdasarkan arsitektur sirkuit silicon yang sesungguhnya.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {MythsAndFactsData.map((item, index) => {
              const isRevealed = !!revealedMyths[item.id];
              return (
                <div 
                  id={`myth-card-${item.id}`}
                  key={index} 
                  className={`p-6 sm:p-8 rounded-2xl border transition-all duration-500 flex flex-col justify-between shadow-xl relative overflow-hidden group ${
                    isRevealed 
                      ? "bg-[#0b1424] border-cyan-400/40" 
                      : "bg-dark-card border-white/5 hover:border-white/10"
                  }`}
                >
                  {/* Glowing icon */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/2 rounded-full blur-2xl group-hover:bg-cyan-500/5 transition-all" />

                  <div className="space-y-4">
                    
                    {/* Header line and label */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono tracking-widest uppercase p-1 px-3 rounded-full border ${
                        isRevealed 
                          ? "bg-cyan-500/10 border-cyan-500/20 text-cyber-blue" 
                          : "bg-red-500/10 border-red-500/10 text-red-400"
                      }`}>
                        {isRevealed ? "✓ FAKTA TELAH TERBONGKAR" : "✗ MITOS POPULER"}
                      </span>
                      <HelpCircle className="w-4 h-4 text-gray-500" />
                    </div>

                    {/* Question/Myth text */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 uppercase font-mono">Pernyataan Mitos:</h3>
                      <p className="text-base font-bold text-white font-display mt-1 leading-snug">
                        "{item.myth}"
                      </p>
                    </div>

                    {/* Revealed fact text with collapse transitions */}
                    {isRevealed && (
                      <div className="space-y-4 pt-4 border-t border-white/5 animate-fade-in-up">
                        
                        <div className="p-3.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                          <span className="text-[10px] text-emerald-400 font-bold block uppercase tracking-wider font-mono">Fakta yang Benar:</span>
                          <p className="text-xs text-gray-200 mt-1 leading-relaxed">
                            {item.fact}
                          </p>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-400 uppercase font-mono block">Ulasan Mendalam:</span>
                          <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                            {item.explanation}
                          </p>
                        </div>

                        {/* Analog representation */}
                        <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-[11px] space-y-1">
                          <div className="font-bold flex items-center gap-1 text-cyan-400 font-mono">
                            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                            {item.illustrationTitle}
                          </div>
                          <p className="text-gray-400 leading-normal">
                            {item.illustrationText}
                          </p>
                        </div>

                      </div>
                    )}

                  </div>

                  {/* Call to active trigger button */}
                  <button
                    id={`myth-toggle-${item.id}`}
                    onClick={() => toggleMyth(item.id)}
                    className={`mt-8 w-full py-2.5 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                      isRevealed 
                        ? "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10" 
                        : "bg-cyan-500 text-dark-bg hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    }`}
                  >
                    {isRevealed ? "Tutup Penjelasan" : "Pecahkan Mitos Sekarang"}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isRevealed ? "rotate-180" : ""}`} />
                  </button>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* NEW EDUCATIONAL INTERACTIVE QUIZ UNIT */}
      <section 
        id="kuis" 
        ref={sectionRefs.kuis} 
        className="py-20 md:py-24 border-b border-white/5 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/2 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 z-10">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-[10px] font-semibold text-cyber-blue tracking-wider uppercase mb-3 font-mono">
              <Award className="w-3.5 h-3.5" />
              Sertifikat Kehormatan Digital
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Uji Pengetahuan SoC Anda!
            </h2>
            <p className="mt-3 text-sm text-gray-400 max-w-lg mx-auto">
              Uji seberapa dalam pemahaman Anda mengenai teknologi SoC handphone setelah membaca materi edukasi interaktif di atas.
            </p>
          </div>

          <div className="p-6 md:p-8 rounded-3xl bg-dark-card border border-white/5 shadow-2xl relative overflow-hidden">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/3 rounded-full blur-2xl pointer-events-none" />

            {!showQuizResults ? (
              // Quiz Active State
              <div className="space-y-6">
                
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Daftar Pertanyaan: <strong className="text-white">{currentQuestionIndex + 1}</strong> dari <strong>{QuizQuestionsData.length}</strong></span>
                  <span>Skor Anda saat ini: <strong className="text-cyber-blue">{quizScore}</strong></span>
                </div>
                
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / QuizQuestionsData.length) * 100}%` }}
                  />
                </div>

                {/* Question text block */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[10px] text-cyan-400 font-mono uppercase block tracking-wider">Pertanyaan {currentQuestionIndex + 1}</span>
                  <h3 className="text-base sm:text-lg font-bold text-white font-display leading-relaxed">
                    {QuizQuestionsData[currentQuestionIndex].question}
                  </h3>
                </div>

                {/* Options List */}
                <div className="space-y-3">
                  {QuizQuestionsData[currentQuestionIndex].options.map((option, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrectOption = idx === QuizQuestionsData[currentQuestionIndex].correctAnswer;
                    
                    let btnStyle = "border-white/5 bg-slate-900/60 hover:bg-slate-900 text-gray-300";
                    if (isAnswerSubmitted) {
                      if (isCorrectOption) {
                        btnStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-400";
                      } else if (isSelected) {
                        btnStyle = "border-red-500 bg-red-500/10 text-red-400";
                      } else {
                        btnStyle = "border-white/5 bg-slate-900/40 text-gray-500 opacity-60";
                      }
                    } else if (isSelected) {
                      btnStyle = "border-cyan-400 bg-cyan-500/15 text-white";
                    }

                    return (
                      <button
                        id={`quiz-option-${idx}`}
                        key={idx}
                        disabled={isAnswerSubmitted}
                        onClick={() => handleAnswerSelect(idx)}
                        className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-start gap-3 cursor-pointer ${btnStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-[11px] font-mono leading-none ${
                          isSelected ? "bg-cyan-500 text-dark-bg border-transparent font-bold" : "border-gray-600 text-gray-400"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Action panel */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div>
                    {isAnswerSubmitted && (
                      <div className="flex items-center gap-2">
                        {selectedAnswer === QuizQuestionsData[currentQuestionIndex].correctAnswer ? (
                          <span className="text-emerald-400 text-xs font-bold font-display flex items-center gap-1">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            Jawaban Anda Benar!
                          </span>
                        ) : (
                          <span className="text-red-400 text-xs font-bold font-display flex items-center gap-1">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            Salah! Lihat Ulasan Di Bawah.
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {!isAnswerSubmitted ? (
                    <button
                      id="quiz-submit-btn"
                      disabled={selectedAnswer === null}
                      onClick={submitAnswer}
                      className="px-6 py-2.5 rounded-xl font-bold text-xs bg-cyan-500 text-dark-bg hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed uppercase font-mono tracking-wider"
                    >
                      Kirim Jawaban
                    </button>
                  ) : (
                    <button
                      id="quiz-next-btn"
                      onClick={nextQuestion}
                      className="px-6 py-2.5 rounded-xl font-bold text-xs bg-white text-dark-bg hover:bg-gray-100 transition-all flex items-center gap-1 cursor-pointer uppercase font-mono tracking-wider"
                    >
                      {currentQuestionIndex === QuizQuestionsData.length - 1 ? "Selesaikan Latihan" : "Pertanyaan Lanjutan"}
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
                </div>

                {/* Explanation accordion */}
                {isAnswerSubmitted && (
                  <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 space-y-1.5 animate-fade-in-up">
                    <span className="text-[10px] text-cyan-400 font-mono uppercase block tracking-widest font-bold">Ulasan Solusi:</span>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {QuizQuestionsData[currentQuestionIndex].explanation}
                    </p>
                  </div>
                )}

              </div>
            ) : (
              // Quiz Complete Scoreboard view
              <div className="text-center py-6 space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-cyan-500/15 border-2 border-cyan-400/30 flex items-center justify-center mx-auto animate-bounce">
                  <Award className="w-8 h-8 text-cyber-blue" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">KUIS COMPLETE</span>
                  <h3 className="text-2xl font-bold text-white font-display">
                    Selamat, Kompetensi Anda Selesai Diuji!
                  </h3>
                </div>

                {/* Big scoreboard display */}
                <div className="max-w-xs mx-auto p-6 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-xs text-gray-500 font-mono uppercase tracking-wider block">Skor Kelulusan Anda</span>
                  <span className="text-5xl font-extrabold font-display text-cyber-blue block">
                    {Math.round((quizScore / QuizQuestionsData.length) * 100)}%
                  </span>
                  <span className="text-[11px] text-gray-400 block pt-2">
                    Menjawab benar <strong>{quizScore}</strong> dari total <strong>{QuizQuestionsData.length}</strong> pertanyaan
                  </span>
                </div>

                {/* Assessment Level */}
                <p className="text-xs text-gray-300 max-w-md mx-auto leading-relaxed px-4">
                  {quizScore === QuizQuestionsData.length && "Luar Biasa Sempurna! Anda sudah memahami komponen penyusun SoC dari tingkat mikro ke makro layaknya ahli insinyur smartphone."}
                  {quizScore >= 2 && quizScore < QuizQuestionsData.length && "Sangat Bagus! Kompetensi dasar Anda sudah sangat solid. Anda kini memiliki fondasi kuat untuk memilah smartphone berspesifikasi unggul."}
                  {quizScore < 2 && "Jangan berkecil hati. Mari gulir kembali ke atas dan uji sirkuit diagram interaktif untuk memperluas pemahaman Anda lebih dalam."}
                </p>

                {/* Restart clicker */}
                <button
                  id="quiz-restart-btn"
                  onClick={restartQuiz}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs border border-white/10 hover:bg-white/5 text-gray-300 hover:text-white transition-all flex items-center gap-1.5 mx-auto cursor-pointer font-mono tracking-wider uppercase"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  Mulai Kuis Ulang
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* SECTION: CONCLUSION */}
      <footer className="py-16 bg-black border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          
          <div className="flex items-center justify-center gap-2 mb-2">
            <Cpu className="w-6 h-6 text-cyber-blue" />
            <span className="font-display font-extrabold text-white text-xl tracking-tight">EduSoC Smartphone</span>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            <h4 className="text-lg font-bold text-white font-display">Kesimpulan Ringkasan</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              System on Chip (SoC) adalah mahakarya rekayasa sirkuit silikon modern. SoC bukan hanya sekadar CPU berkecepatan tinggi, melainkan sebuah integrasi ekosistem mikro (CPU, GPU, NPU, ISP, DSP, Modem, Memori) yang diposisikan cerdas di atas satu kepingan cip kecil seukuran ujung jari demi mengendalikan seluruh fungsional ponsel kesayangan Anda.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Memahami arsitektur dasar SoC membebaskan kita dari kebingungan iklan brosur pasar, menjauhkan dari mitos jumlah core GHz semata, serta membekali kecerdasan berbelanja dalam mengidentifikasi smartphone dengan efisiensi daya dan stabilitas termal terbaik jangka panjang.
            </p>
          </div>

          {/* Social media or informational share indicators - aesthetic only but informative */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-mono">
            <span>© 2026 EduSoC - Media Pelajaran Interaktif. All Rights Reserved.</span>
            <div className="flex items-center gap-4">
              <span>Kurikulum: Ilmu Komputer Dasar</span>
              <span>•</span>
              <span>Status: Siap Publikasi</span>
            </div>
          </div>

        </div>
      </footer>

      {/* SMOOTH FLOATING BACK TO TOP BUTTON */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-cyan-500 text-dark-bg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transform hover:-translate-y-1 transition-all duration-300 z-50 cursor-pointer"
          title="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}

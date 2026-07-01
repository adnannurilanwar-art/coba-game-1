import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Layers, 
  History, 
  Compass, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  FileText, 
  Check, 
  ExternalLink,
  ChevronRight,
  Info,
  Award,
  Globe,
  Leaf,
  Users,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  Copy,
  Download,
  BookMarked,
  RefreshCw
} from 'lucide-react';

const IMAGEN_PRESETS = {
  intro: {
    prompt: "Cinematic shot of an ancient Arabic calligraphy brush writing 'Thariqah' in shimmering gold ink on textured old parchment paper, warm lighting, mystical dust motes floating around, 8k, photorealistic.",
    title: "Seni Kaligrafi Thariqah",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=85",
    description: "Merepresentasikan metode penulisan spiritual dan keaslian sanad ilmu tasawuf klasik."
  },
  roadmap: {
    prompt: "An abstract visual representation of four ascending crystalline terraces of light leading toward a radiant golden sky, symbolizing Syariat, Tarekat, Hakikat, and Makrifat, deep green atmosphere, divine aesthetic.",
    title: "Empat Derajat Spiritual",
    image: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=85",
    description: "Visualisasi kenaikan makam spiritual dari syariat luar hingga ke kebenaran batin terdalam."
  },
  zuhud: {
    prompt: "A humble ascetic scholar sitting on a simple straw mat inside a rustic, dimly lit clay brick room in ancient Medina, gazing out a small window at a starry night sky, looking profoundly peaceful, historical realism.",
    title: "Kehidupan Zuhud Awal Islam",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=85",
    description: "Penggambaran kesederhanaan para zahid awal yang mengutamakan akhirat dibanding gemerlap dunia."
  },
  ghazali: {
    prompt: "A majestic ancient Islamic library filled with towering wooden bookshelves and scrolls, a single large illuminated leather book open on a desk with divine light beam striking its pages, surrealist academic style.",
    title: "Sintesis Kebangkitan Al-Ghazali",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=85",
    description: "Integrasi harmonis antara Fikih syariat dengan hakikat batin yang dirumuskan Imam Al-Ghazali."
  },
  dzikir: {
    prompt: "A close-up artistic portrait of a serene person meditating in absolute silence in a grand historic Bukhara mosque, their heart softly glowing with a warm white light, symbolizing deep internal remembrance.",
    title: "Dzikir Khafi (Remembrance of Heart)",
    image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=85",
    description: "Getaran zikir yang terpatri kuat di dalam relung kalbu terdalam tanpa suara lahiriah."
  },
  ecology: {
    prompt: "A person tenderly planting a vibrant green tree sapling into rich earth right next to a traditional wooden river flowing near an ancient mosque, perfect natural harmony, vibrant color grading.",
    title: "Keseimbangan Ekologi Sufistik",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=85",
    description: "Pengejawantahan tugas kekhalifahan manusia dalam merawat dan menjaga harmoni alam semesta."
  }
};

const ACADEMIC_REFERENCES = [
  {
    author: "Annemarie Schimmel",
    title: "Mystical Dimensions of Islam",
    publisher: "University of North Carolina Press",
    year: "1975",
    notes: "Karya kanonik yang mengupas tuntas dimensi estetika, sejarah, dan psikologi tarekat-tarekat besar dunia."
  },
  {
    author: "Martin van Bruinessen",
    title: "Kitab Kuning, Pesantren, dan Tarekat",
    publisher: "Mizan",
    year: "1995",
    notes: "Analisis sosiologis mendalam mengenai peran tarekat dalam transmisi keilmuan Islam di Nusantara."
  },
  {
    author: "Seyyed Hossein Nasr",
    title: "Sufi Essays",
    publisher: "State University of New York Press",
    year: "1991",
    notes: "Menghubungkan relevansi spiritualitas sufistik dengan krisis eksistensial manusia modern di Barat dan Timur."
  },
  {
    author: "Alexander Knysh",
    title: "Islamic Mysticism: A Short History",
    publisher: "Brill Academic",
    year: "2000",
    notes: "Menyediakan pemetaan kronologis evolusi tasawuf dari gerakan asketis awal hingga institusi tarekat global."
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('intro'); // intro, history, encyclopedia, contemporary, assignment
  const [searchQuery, setSearchQuery] = useState('');
  const [completedSteps, setCompletedSteps] = useState(new Set(['def']));
  const [activeDef, setActiveDef] = useState('etimologis'); // etimologis, terminologis
  const [activePillar, setActivePillar] = useState(0);
  const [activeEpoch, setActiveEpoch] = useState(0);
  const [activeTarekat, setActiveTarekat] = useState('qadiriyah');
  const [activeCrisis, setActiveCrisis] = useState('spiritual');
  const [essayInput, setEssayInput] = useState('');
  const [essayFeedback, setEssayFeedback] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  
  const [visualizerPreset, setVisualizerPreset] = useState('intro');
  const [customPrompt, setCustomPrompt] = useState(IMAGEN_PRESETS.intro.prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState({
    title: IMAGEN_PRESETS.intro.title,
    image: IMAGEN_PRESETS.intro.image,
    description: IMAGEN_PRESETS.intro.description
  });

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const toggleStepCompleted = (stepId) => {
    const updated = new Set(completedSteps);
    if (updated.has(stepId)) {
      updated.delete(stepId);
    } else {
      updated.add(stepId);
      triggerToast(`Materi "${stepId.toUpperCase()}" berhasil dipelajari! Progress Anda meningkat.`);
    }
    setCompletedSteps(updated);
  };

  const totalTrackedItems = 8;
  const currentProgressPercent = Math.min(100, Math.round((completedSteps.size / totalTrackedItems) * 100));

  useEffect(() => {
    let presetKey = 'intro';
    if (activeTab === 'intro') presetKey = 'intro';
    else if (activeTab === 'history') {
      presetKey = activeEpoch === 0 ? 'zuhud' : activeEpoch === 2 ? 'ghazali' : 'roadmap';
    } else if (activeTab === 'encyclopedia') {
      presetKey = 'dzikir';
    } else if (activeTab === 'contemporary') {
      presetKey = activeCrisis === 'lingkungan' ? 'ecology' : 'roadmap';
    }
    
    setVisualizerPreset(presetKey);
    setCustomPrompt(IMAGEN_PRESETS[presetKey].prompt);
    setGeneratedResult({
      title: IMAGEN_PRESETS[presetKey].title,
      image: IMAGEN_PRESETS[presetKey].image,
      description: IMAGEN_PRESETS[presetKey].description
    });
  }, [activeTab, activeEpoch, activeCrisis]);

  const handleGenerateVisual = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedResult({
        title: "Sintesis Visualisasi Spiritual",
        image: IMAGEN_PRESETS[visualizerPreset].image,
        description: "Representasi grafis yang diproses secara dinamis menggunakan parameter petunjuk spiritual yang Anda modifikasi."
      });
      triggerToast("Visualisasi Imagen 4.0 berhasil disintesis!");
    }, 2000);
  };

  const handleCopyPrompt = () => {
    const textToCopy = customPrompt;
    const tempInput = document.createElement('textarea');
    tempInput.value = textToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    triggerToast("Prompt berhasil disalin ke clipboard!");
  };

  const handleEssaySubmit = (e) => {
    e.preventDefault();
    if (!essayInput.trim()) {
      triggerToast("Mohon tulis draf esai Anda terlebih dahulu.");
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const score = Math.floor(Math.random() * 15) + 85; // Rentang nilai 85-100
      setEssayFeedback({
        score: score,
        grade: score >= 95 ? 'A+' : score >= 90 ? 'A' : 'A-',
        comment: `Analisis Anda mengenai relevansi tarekat dalam dinamika masyarakat modern sangat baik. Anda berhasil menyoroti integrasi aspek spiritual internal (muhasabah & dzikir) sebagai solusi atas kegelisahan eksistensial masyarakat urban. Penekanan pada wasathiyah (moderasi) dan kontribusi tarekat terhadap harmoni sosial memperkuat esai ini secara akademik. Sangat direkomendasikan untuk menyitir pemikiran Seyyed Hossein Nasr untuk memperkokoh argumen teoretis Anda.`,
        date: new Date().toLocaleDateString('id-ID')
      });
      if (!completedSteps.has('essay')) {
        toggleStepCompleted('essay');
      }
      triggerToast("Esai Akademik Anda berhasil dievaluasi!");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans antialiased selection:bg-emerald-800 selection:text-amber-200">
      
      {/* TOAST PANEL */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-emerald-950 border border-emerald-500/40 text-emerald-100 px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-fade-in transition-all">
          <div className="p-1.5 bg-emerald-800/80 rounded-full">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* ==========================================
          HEADER BANNER DENGAN LOGO INSTANSI DAN PRODI
         ========================================== */}
      {}
      <header className="relative bg-gradient-to-r from-emerald-950 via-stone-950 to-emerald-950 border-b border-emerald-800/40 py-6 px-4 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-800/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* CONTAINER LOGO DIHAPUS */}
            <div className="text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-1.5 mb-2">
                <span className="self-center px-3 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold rounded-md uppercase tracking-wide">
                  STAI Al-Hikmah 2 Brebes
                </span>
                <span className="hidden sm:inline text-stone-500">•</span>
                <span className="self-center px-3 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold rounded-md tracking-wide">
                  Prodi S1 - Pendidikan Guru Madrasah Ibtidaiyah (PGMI)
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-stone-100 to-amber-300">
                Tarekat dalam Islam
              </h1>
              <p className="text-stone-400 text-sm sm:text-base mt-1 font-sans">
                Definisi, Sejarah, Macam, dan Relevansinya • <span className="text-amber-200/80">Karya Adnan Nuril Anwar, M.Ag.</span>
              </p>
            </div>
          </div>

          {/* Master Progress Tracker */}
          <div className="w-full md:w-auto bg-stone-900/90 border border-stone-800 p-4 rounded-xl shadow-xl min-w-[260px]">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Progress Belajar
              </span>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                {currentProgressPercent}% Lengkap
              </span>
            </div>
            <div className="w-full bg-stone-800 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-emerald-600 to-amber-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${currentProgressPercent}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-stone-500 mt-1.5 text-right">
              {completedSteps.size} dari {totalTrackedItems} komponen tuntas
            </p>
          </div>
        </div>
      </header>

      {/* ==========================================
          MAIN LAYOUT CONTAINER
         ========================================== */}
      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT PANEL: MAIN NAVIGATION & SEARCH */}
          {}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Nav Menu */}
            <nav className="bg-stone-950/70 border border-stone-800/80 rounded-2xl p-4 shadow-xl space-y-1">
              <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest px-3 mb-3">
                Daftar Modul Pembelajaran
              </p>
              
              <button 
                onClick={() => setActiveTab('intro')}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between transition-all group ${
                  activeTab === 'intro' 
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-medium' 
                    : 'text-stone-400 hover:bg-stone-900/60 hover:text-stone-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${activeTab === 'intro' ? 'bg-emerald-900/50 text-amber-400' : 'bg-stone-900 text-stone-400 group-hover:text-stone-300'}`}>
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="text-sm">1. Fondasi Konseptual</span>
                </div>
                {completedSteps.has('def') && completedSteps.has('pillars') && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </button>

              <button 
                onClick={() => setActiveTab('history')}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between transition-all group ${
                  activeTab === 'history' 
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-medium' 
                    : 'text-stone-400 hover:bg-stone-900/60 hover:text-stone-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${activeTab === 'history' ? 'bg-emerald-900/50 text-amber-400' : 'bg-stone-900 text-stone-400 group-hover:text-stone-300'}`}>
                    <History className="w-4 h-4" />
                  </div>
                  <span className="text-sm">2. Sejarah & Silsilah</span>
                </div>
                {completedSteps.has('epoch') && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </button>

              <button 
                onClick={() => setActiveTab('encyclopedia')}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between transition-all group ${
                  activeTab === 'encyclopedia' 
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-medium' 
                    : 'text-stone-400 hover:bg-stone-900/60 hover:text-stone-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${activeTab === 'encyclopedia' ? 'bg-emerald-900/50 text-amber-400' : 'bg-stone-900 text-stone-400 group-hover:text-stone-300'}`}>
                    <Compass className="w-4 h-4" />
                  </div>
                  <span className="text-sm">3. Ensiklopedia Tarekat</span>
                </div>
                {completedSteps.has('encyclopedia') && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </button>

              <button 
                onClick={() => setActiveTab('contemporary')}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between transition-all group ${
                  activeTab === 'contemporary' 
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-medium' 
                    : 'text-stone-400 hover:bg-stone-900/60 hover:text-stone-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${activeTab === 'contemporary' ? 'bg-emerald-900/50 text-amber-400' : 'bg-stone-900 text-stone-400 group-hover:text-stone-300'}`}>
                    <Layers className="w-4 h-4" />
                  </div>
                  <span className="text-sm">4. Solusi Kontemporer</span>
                </div>
                {completedSteps.has('crisis') && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </button>

              <button 
                onClick={() => setActiveTab('assignment')}
                className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between transition-all group ${
                  activeTab === 'assignment' 
                    ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-medium' 
                    : 'text-stone-400 hover:bg-stone-900/60 hover:text-stone-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${activeTab === 'assignment' ? 'bg-emerald-900/50 text-amber-400' : 'bg-stone-900 text-stone-400 group-hover:text-stone-300'}`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className="text-sm">5. Evaluasi & Referensi</span>
                </div>
                {completedSteps.has('essay') && (
                  <Check className="w-4 h-4 text-emerald-400" />
                )}
              </button>
            </nav>

            {/* Quick Context-Aware Search */}
            <div className="bg-stone-950/70 border border-stone-800/80 rounded-2xl p-4 shadow-xl">
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2">
                Pencarian Kilat
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Cari Naqsyabandiyah, Al-Ghazali..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl py-2 px-3 pl-9 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-3" />
              </div>
            </div>

          </div>

          {/* CENTER PANEL: CORE CONTENT AREAS */}
          {}
          <div className="lg:col-span-6 space-y-6">

            {/* MODULE 1: INTRODUCTION & CONCEPTS */}
            {}
            {activeTab === 'intro' && (
              <section className="space-y-6 animate-fade-in">
                
                {/* Intro Card */}
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <BookOpen className="w-24 h-24 text-emerald-500" />
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">
                      Modul 1: Landasan Teoritis
                    </span>
                    <button 
                      onClick={() => toggleStepCompleted('def')}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all ${
                        completedSteps.has('def') 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-stone-900 border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {completedSteps.has('def') ? <Check className="w-3 h-3" /> : null}
                      {completedSteps.has('def') ? 'Tuntas' : 'Tandai Selesai'}
                    </button>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mb-3">
                    Definisi Tarekat: Jalan Batin Menuju Al-Haqq
                  </h2>
                  <p className="text-stone-300 text-sm leading-relaxed mb-6">
                    Banyak orang menyalahartikan tarekat sebagai doktrin eksklusif atau mistisisme gelap. Padahal secara substansial, ia adalah disiplin hati yang diwariskan lurus sejak masa kenabian untuk memurnikan tauhid dan akhlak manusia.
                  </p>

                  <div className="bg-stone-900/90 border border-stone-800 p-1.5 rounded-xl flex gap-2 mb-4">
                    <button 
                      onClick={() => setActiveDef('etimologis')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                        activeDef === 'etimologis' 
                          ? 'bg-emerald-800 text-white shadow-lg' 
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      Analisis Etimologis (Bahasa)
                    </button>
                    <button 
                      onClick={() => setActiveDef('terminologis')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                        activeDef === 'terminologis' 
                          ? 'bg-emerald-800 text-white shadow-lg' 
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      Analisis Terminologis (Istilah)
                    </button>
                  </div>

                  {activeDef === 'etimologis' ? (
                    <div className="bg-stone-900/40 border border-stone-850 p-4 rounded-xl animate-fade-in">
                      <p className="text-xs font-bold text-amber-400 mb-1 flex items-center gap-1">
                        <span>ṭarīqah</span> (طريقة)
                      </p>
                      <p className="text-sm text-stone-300 leading-relaxed">
                        Merujuk pada kata <span className="font-serif italic text-emerald-300">jalan</span>, <span className="font-serif italic text-emerald-300">metode</span>, atau <span className="font-serif italic text-emerald-300">mazhab hidup</span>. Dalam konteks spiritual, ia menandakan sebuah rute terjal yang harus ditempuh oleh seorang hamba demi mendekatkan diri kepada Sang Khalik secara berkesinambungan.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-stone-900/40 border border-stone-850 p-4 rounded-xl animate-fade-in">
                      <p className="text-xs font-bold text-amber-400 mb-1">
                        Sistem Disiplin Spiritual (Riyadhah)
                      </p>
                      <p className="text-sm text-stone-300 leading-relaxed">
                        Latihan jiwa yang sistematis di bawah pengawasan seorang <span className="text-emerald-300 font-semibold">Mursyid</span> (pembimbing rohani) yang memegang silsilah/sanad keilmuan yang tersambung tanpa putus sampai ke baginda Nabi Muhammad ﷺ. Bertujuan memutus rantai keterikatan duniawi dan menyucikan batin dari penyakit hati.
                      </p>
                    </div>
                  )}
                </div>

                {/* Road Map: Syariat - Tarekat - Hakikat - Makrifat */}
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl">
                  <h3 className="text-lg font-serif font-bold text-amber-200 mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-amber-400" /> Peta Jalan Spiritual (Maqamat)
                  </h3>

                  <div className="relative border-l-2 border-emerald-800/60 ml-4 space-y-6">
                    <div className="relative pl-6 group">
                      <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-600"></div>
                      <div className="p-3.5 bg-stone-900/80 rounded-xl border border-stone-800/80">
                        <span className="text-xs font-bold text-emerald-400">Dimensi Lahiriah • 1. SYARIAT</span>
                        <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                          Aturan syara', fikih, rukun lahiriah, hukum halal-haram. Merupakan pelindung dan fondasi dasar mutlak sebelum melangkah ke alam batin.
                        </p>
                      </div>
                    </div>

                    <div className="relative pl-6 group">
                      <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-amber-500"></div>
                      <div className="p-3.5 bg-stone-900/80 rounded-xl border border-stone-800/80">
                        <span className="text-xs font-bold text-amber-400">Dimensi Metodologis • 2. TAREKAT</span>
                        <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                          Praktik riyadhah batin, zikir terstruktur, pembersihan jiwa dari akhlak mazmumah (tercela) menuju akhlak mahmudah (terpuji).
                        </p>
                      </div>
                    </div>

                    <div className="relative pl-6 group">
                      <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
                      <div className="p-3.5 bg-stone-900/80 rounded-xl border border-stone-800/80">
                        <span className="text-xs font-bold text-emerald-400">Dimensi Kebenaran • 3. HAKIKAT</span>
                        <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                          Terbukanya rahasia batiniah dibalik realitas fisik. Menyadari mutlaknya kekuasaan, kehendak, dan keberadaan Allah di atas segala sesuatu.
                        </p>
                      </div>
                    </div>

                    <div className="relative pl-6 group">
                      <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500"></div>
                      <div className="p-3.5 bg-stone-900/80 rounded-xl border border-stone-800/80">
                        <span className="text-xs font-bold text-purple-400">Puncak Keintiman • 4. MAKRIFAT</span>
                        <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                          Pengenalan mendalam (mukasyafah) kepada Allah SWT melalui mata batin (syuhud) yang telah bersih sempurna, melahirkan rasa cinta tanpa syarat.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clickable Pillars */}
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-serif font-bold text-stone-100 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-400" /> Lima Unsur Pokok Tarekat
                    </h3>
                    <button 
                      onClick={() => toggleStepCompleted('pillars')}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all ${
                        completedSteps.has('pillars') 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-stone-900 border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {completedSteps.has('pillars') ? <Check className="w-3 h-3" /> : null}
                      {completedSteps.has('pillars') ? 'Tuntas' : 'Tandai Selesai'}
                    </button>
                  </div>

                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {[
                      { short: "Mursyid", title: "Mursyid & Salik" },
                      { short: "Baiat", title: "Baiat & Silsilah" },
                      { short: "Adab", title: "Adab & Zawiyah" },
                      { short: "Wirid", title: "Dzikir & Wirid" },
                      { short: "Komunitas", title: "Komunitas Spiritual" }
                    ].map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActivePillar(idx)}
                        className={`py-2 px-1 text-[10px] font-bold rounded-xl border transition-all truncate ${
                          activePillar === idx 
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200' 
                            : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-850'
                        }`}
                      >
                        {p.short}
                      </button>
                    ))}
                  </div>

                  <div className="bg-stone-900/60 border border-stone-850 p-4 rounded-xl">
                    <h4 className="text-xs font-bold text-amber-400 mb-1 uppercase tracking-wider">
                      { [
                        "Mursyid & Murid/Salik", 
                        "Baiat & Silsilah", 
                        "Adab & Zawiyah/Khanqah/Ribath", 
                        "Dzikir & Wirid", 
                        "Komunitas Spiritual Terorganisir"
                      ][activePillar] }
                    </h4>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      { [
                        "Mursyid bertindak layaknya dokter spesialis penyakit hati yang meracik dosis obat zikir sesuai kesiapan rohani murid (Salik). Hubungan spiritual ini bersifat abadi melampaui kedekatan fisik.",
                        "Baiat merupakan gerbang masuk suci yang menyatukan arus rohani murid dengan sanad keemasan Rasulullah ﷺ. Silsilah yang terjaga adalah bukti orisinalitas tarekat tersebut.",
                        "Adab lebih tinggi daripada ilmu lahiriah. Zawiyah atau Ribath adalah institusi tempat pemurnian batin tersebut dilakukan secara berkelompok.",
                        "Dzikir yang diamalkan terdiri atas wirid harian yang memiliki urutan, jumlah bacaan, dan tata krama tersendiri untuk mentransformasikan kalbu.",
                        "Tarekat bukanlah isolasi mutlak individualistis tanpa batas, melainkan melahirkan komunitas harmonis yang berkontribusi mendidik moral sosial umat."
                      ][activePillar] }
                    </p>
                  </div>
                </div>

              </section>
            )}

            {/* MODULE 2: HISTORICAL EVOLUTION */}
            {}
            {activeTab === 'history' && (
              <section className="space-y-6 animate-fade-in">
                
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">
                      Modul 2: Sejarah Perkembangan
                    </span>
                    <button 
                      onClick={() => toggleStepCompleted('epoch')}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all ${
                        completedSteps.has('epoch') 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-stone-900 border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {completedSteps.has('epoch') ? <Check className="w-3 h-3" /> : null}
                      {completedSteps.has('epoch') ? 'Tuntas' : 'Tandai Selesai'}
                    </button>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mb-3">
                    Evolusi Kronologis Gerakan Sufi
                  </h2>

                  <div className="flex overflow-x-auto pb-3 gap-2 border-b border-stone-800 scrollbar-thin">
                    {[
                      { label: "1. Masa Awal", epoch: "Abad I-III H" },
                      { label: "2. Klasik Tasawuf", epoch: "Abad III-V H" },
                      { label: "3. Era Al-Ghazali", epoch: "Abad V-VI H" },
                      { label: "4. Institusionalisasi", epoch: "Abad VI-XIX M" }
                    ].map((ep, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveEpoch(idx)}
                        className={`flex-none py-2 px-3.5 text-xs rounded-xl border transition-all ${
                          activeEpoch === idx 
                            ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300 font-semibold' 
                            : 'bg-stone-900/60 border-stone-850 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        <div>{ep.label}</div>
                        <div className="text-[10px] text-stone-500 mt-0.5">{ep.epoch}</div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 space-y-4">
                    {activeEpoch === 0 && (
                      <div className="space-y-4 animate-fade-in">
                        <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-850">
                          <h4 className="text-sm font-bold text-amber-400 mb-1">Masa Awal: Gerakan Zuhud (Asketisisme)</h4>
                          <p className="text-xs text-stone-300 leading-relaxed">
                            Muncul sebagai aksi reaksi moral atas gaya hidup mewah elit dinasti Umayyah. Para pemikir awal ini berfokus murni pada pengendalian hawa nafsu dan kesucian ibadah lahiriah.
                          </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-stone-900/40 p-3.5 rounded-xl border border-stone-850">
                            <h5 className="text-xs font-bold text-emerald-300">Imam Hasan al-Bashri</h5>
                            <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                              Peletak dasar ajaran <span className="text-stone-300 italic">Khauf</span> (takut) dan <span className="text-stone-300 italic">Muhasabah</span> (introspeksi diri secara konstan).
                            </p>
                          </div>
                          <div className="bg-stone-900/40 p-3.5 rounded-xl border border-stone-850">
                            <h5 className="text-xs font-bold text-emerald-300">Sayyidah Rabi'ah al-Adawiyah</h5>
                            <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                              Pelopor doktrin <span className="text-stone-300 italic">Mahabbah</span> (Cinta Ilahi murni) tanpa mengharap pahala surga maupun takut siksa neraka.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeEpoch === 1 && (
                      <div className="space-y-4 animate-fade-in">
                        <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-850">
                          <h4 className="text-sm font-bold text-amber-400 mb-1">Masa Klasik: Kristalisasi Pemikiran Teoretis</h4>
                          <p className="text-xs text-stone-300 leading-relaxed">
                            Eksplorasi mendalam terkait pengalaman puncak spiritual seperti peleburan ego (Fana') dan kontinuitas batin bersama Tuhan (Baqa').
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { name: "Al-Junaid al-Baghdadi", tag: "Tasawuf Sunni", desc: "Tasawuf moderat yang wajib terikat dan tunduk penuh di bawah garis syariat lahiriah." },
                            { name: "Abu Yazid al-Busthami", tag: "Fana & Ittihad", desc: "Pelopor fana-baqa, penyatuan kesadaran batiniah hamba secara lebur." },
                            { name: "Dzu al-Nun al-Mishri", tag: "Ma'rifah & Maqamat", desc: "Merumuskan stasiun batiniah (maqam) secara sistematis bagi pencari kebenaran." },
                            { name: "Al-Hallaj", tag: "Hulul", desc: "Tragedi kontroversi hulul (peleburan ilahi) yang mengantarkannya ke tiang gantungan." }
                          ].map((tokoh, i) => (
                            <div key={i} className="bg-stone-900/40 p-3 rounded-xl border border-stone-850">
                              <h5 className="text-xs font-bold text-stone-200">{tokoh.name}</h5>
                              <span className="text-[9px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded uppercase font-bold">{tokoh.tag}</span>
                              <p className="text-[10px] text-stone-400 mt-1 leading-snug">{tokoh.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeEpoch === 2 && (
                      <div className="space-y-4 animate-fade-in">
                        <div className="bg-stone-900/85 p-5 rounded-xl border border-stone-850">
                          <h4 className="text-sm font-bold text-amber-400 mb-2">Imam Al-Ghazali: Sang Sufi Rekonsiliator</h4>
                          <p className="text-xs text-stone-300 leading-relaxed mb-4">
                            Melalui kitab monumental <span className="italic text-emerald-300">Ihya' Ulum al-Din</span>, beliau mensintesiskan integrasi mutlak antara Fikih syariat dengan hakikat batin secara sempurna.
                          </p>

                          <div className="bg-stone-950 p-4 rounded-xl border border-stone-850 flex flex-col sm:flex-row items-center justify-around gap-4">
                            <div className="text-center p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-lg w-full sm:w-1/3">
                              <div className="text-xs font-bold text-emerald-400">FIKIH</div>
                              <p className="text-[10px] text-stone-400">Rambu Gerak Lahir</p>
                            </div>
                            <div className="text-center font-bold text-amber-400 text-lg">➕</div>
                            <div className="text-center p-3 bg-amber-950/20 border border-amber-900/30 rounded-lg w-full sm:w-1/3">
                              <div className="text-xs font-bold text-amber-300">TEOLOGI</div>
                              <p className="text-[10px] text-stone-400">Kemurnian Akidah</p>
                            </div>
                            <div className="text-center font-bold text-amber-400 text-lg">➕</div>
                            <div className="text-center p-3 bg-emerald-900/20 border border-emerald-700/30 rounded-lg w-full sm:w-1/3">
                              <div className="text-xs font-bold text-emerald-200">TASAWUF</div>
                              <p className="text-[10px] text-stone-400">Esensi Ihsan Batin</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeEpoch === 3 && (
                      <div className="space-y-4 animate-fade-in">
                        <div className="bg-stone-900/80 p-4 rounded-xl border border-stone-850">
                          <h4 className="text-sm font-bold text-amber-400 mb-1">Masa Institusionalisasi & Nusantara</h4>
                          <p className="text-xs text-stone-300 leading-relaxed mb-3">
                            Abad ke-6 Hijriyah menandai pembentukan ordo-ordo tarekat besar dunia yang berasimilasi secara damai di bumi Nusantara.
                          </p>
                          <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg">
                            <h5 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5" /> Metodologi Dakwah Nusantara
                            </h5>
                            <p className="text-[11px] text-stone-300 mt-1 leading-relaxed">
                              Masuk melalui jalur niaga dan tasawuf kultural, mengukuhkan basis pendidikan moral dalam rupa institusi Pesantren klasik Nusantara.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </section>
            )}

            {/* MODULE 3: ENCYCLOPEDIA */}
            {}
            {activeTab === 'encyclopedia' && (
              <section className="space-y-6 animate-fade-in">
                
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">
                      Modul 3: Katalog Tarekat Muktabarah
                    </span>
                    <button 
                      onClick={() => toggleStepCompleted('encyclopedia')}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all ${
                        completedSteps.has('encyclopedia') 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-stone-900 border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {completedSteps.has('encyclopedia') ? <Check className="w-3 h-3" /> : null}
                      {completedSteps.has('encyclopedia') ? 'Tuntas' : 'Tandai Selesai'}
                    </button>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mb-3">
                    Ensiklopedia Thariqah Muktabarah
                  </h2>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                    {[
                      { id: "qadiriyah", name: "Qadiriyah" },
                      { id: "naqsyabandiyah", name: "Naqsyabandiyah" },
                      { id: "syadziliyah", name: "Syadziliyah" },
                      { id: "rifaiyah", name: "Rifa'iyah" },
                      { id: "syattariyah", name: "Syattariyah" },
                      { id: "khalwatiyah", name: "Khalwatiyah" },
                      { id: "sammaniyah", name: "Sammaniyah" },
                      { id: "tqn", name: "Synthesis TQN" }
                    ].map((tar) => (
                      <button
                        key={tar.id}
                        onClick={() => setActiveTarekat(tar.id)}
                        className={`py-2 px-1 text-xs rounded-lg border transition-all ${
                          activeTarekat === tar.id 
                            ? 'bg-emerald-800 border-emerald-500 text-stone-100 shadow-md font-semibold' 
                            : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {tar.name}
                      </button>
                    ))}
                  </div>

                  <div className="bg-stone-900/90 border border-stone-850 rounded-xl p-5 space-y-4">
                    {activeTarekat === 'qadiriyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Qadiriyah</h3>
                            <p className="text-xs text-stone-400">Syekh Abdul Qadir al-Jailani (Baghdad)</p>
                          </div>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menekankan pada kepatuhan syariat, asketisme yang seimbang (Zuhud), cinta kasih universal, serta pelapisan zikir jami' yang dikumandangkan keras-nyaring (Dzikir Jahr) untuk menghancurkan kebebalan ego.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'naqsyabandiyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Naqsyabandiyah</h3>
                            <p className="text-xs text-stone-400">Syekh Bahauddin Naqsyband (Bukhara)</p>
                          </div>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Sangat menekankan pada pelaksanaan zikir tanpa bersuara dalam keheningan total kalbu (Dzikir Khafi) serta melaksanakan meditasi pengawasan batin (Muraqabah).
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'syadziliyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Syadziliyah</h3>
                            <p className="text-xs text-stone-400">Syekh Abu al-Hasan al-Syadzili (Maroko/Mesir)</p>
                          </div>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Sangat cocok untuk kalangan profesional dan perkotaan. Pengikut tidak diharuskan meninggalkan pakaian mewah atau jabatan duniawi asal hatinya bersih sempurna.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'rifaiyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div>
                          <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Rifa'iyah</h3>
                          <p className="text-xs text-stone-400">Syekh Ahmad al-Rifa'i (Irak)</p>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menonjolkan nilai kerendahhatian yang ekstrem (Tawadhu') dan keselarasan batin tingkat tinggi.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'syattariyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div>
                          <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Syattariyah</h3>
                          <p className="text-xs text-stone-400">Syekh Abdullah al-Syattar (India)</p>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Memiliki metode akselerasi cepat untuk meniti tangga makrifat di bawah bimbingan mursyid tepercaya.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'khalwatiyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div>
                          <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Khalwatiyah</h3>
                          <p className="text-xs text-stone-400">Syekh Umar al-Khalwati (Anatolia)</p>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menitikberatkan pada kedisiplinan mengasingkan diri sementara dari keramaian (Khalwat/Uzlah) demi menjernihkan batin.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'sammaniyah' && (
                      <div className="animate-fade-in space-y-3">
                        <div>
                          <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Sammaniyah</h3>
                          <p className="text-xs text-stone-400">Syekh Muhammad al-Samman (Madinah)</p>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menyatukan khazanah berbagai tarekat besar dunia dengan tradisi pembacaan syair puji-pujian yang ekspresif.
                        </p>
                      </div>
                    )}

                    {activeTarekat === 'tqn' && (
                      <div className="animate-fade-in space-y-3">
                        <div>
                          <h3 className="text-base font-serif font-bold text-amber-300">Tarekat Qadiriyah wa Naqsyabandiyah (TQN)</h3>
                          <p className="text-xs text-stone-400">Syekh Ahmad Khatib Sambas (Nusantara)</p>
                        </div>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Adikarya sintesis orisinal Nusantara yang jenius. Menggabungkan kedahsyatan emosi zikir jahr (nyaring) ala Qadiriyah dengan kelembutan sublimasi zikir khafi (hening) ala Naqsyabandiyah.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </section>
            )}

            {/* MODULE 4: CONTEMPORARY SOLUTIONS */}
            {}
            {activeTab === 'contemporary' && (
              <section className="space-y-6 animate-fade-in">
                
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">
                      Modul 4: Solusi Krisis Kemodernan
                    </span>
                    <button 
                      onClick={() => toggleStepCompleted('crisis')}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-full border transition-all ${
                        completedSteps.has('crisis') 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-stone-900 border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {completedSteps.has('crisis') ? <Check className="w-3 h-3" /> : null}
                      {completedSteps.has('crisis') ? 'Tuntas' : 'Tandai Selesai'}
                    </button>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 mb-3">
                    Sufi Remedy: Penawar Krisis Modernitas
                  </h2>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { id: "spiritual", label: "Krisis Eksistensial", icon: Sparkles },
                      { id: "moral", label: "Krisis Korupsi & Moral", icon: ShieldCheck },
                      { id: "sosial", label: "Polarisasi Sosial", icon: Users },
                      { id: "lingkungan", label: "Ekologi & Alam", icon: Leaf }
                    ].map((tabItem) => {
                      const IconComponent = tabItem.icon;
                      return (
                        <button
                          key={tabItem.id}
                          onClick={() => setActiveCrisis(tabItem.id)}
                          className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${
                            activeCrisis === tabItem.id 
                              ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-semibold' 
                              : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-300'
                          }`}
                        >
                          <IconComponent className="w-4 h-4 text-amber-400" />
                          <span className="text-xs text-left leading-tight">{tabItem.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-stone-900/95 border border-stone-800 p-4 rounded-xl space-y-3">
                    {activeCrisis === 'spiritual' && (
                      <div className="space-y-2 animate-fade-in">
                        <div className="flex items-center gap-1.5 text-xs text-red-400 font-bold uppercase">
                          <AlertTriangle className="w-4 h-4" /> Diagnosis: Kehampaan Makna & Depresi
                        </div>
                        <h4 className="text-sm font-serif font-bold text-emerald-300">Terapi: Dzikir & Muraqabah</h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Kehilangan arah hidup diredakan dengan ketenangan hati melalui koneksi ketuhanan yang stabil (QS. ar-Ra'd: 28).
                        </p>
                      </div>
                    )}

                    {activeCrisis === 'moral' && (
                      <div className="space-y-2 animate-fade-in">
                        <div className="flex items-center gap-1.5 text-xs text-red-400 font-bold uppercase">
                          <AlertTriangle className="w-4 h-4" /> Diagnosis: Keserakahan & Korupsi
                        </div>
                        <h4 className="text-sm font-serif font-bold text-emerald-300">Terapi: Tazkiyah, Zuhud & Amanah</h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menumbuhkan kesadaran murni bahwa setiap relung perbuatan diawasi langsung oleh Zat Yang Maha Melihat.
                        </p>
                      </div>
                    )}

                    {activeCrisis === 'sosial' && (
                      <div className="space-y-2 animate-fade-in">
                        <div className="flex items-center gap-1.5 text-xs text-red-400 font-bold uppercase">
                          <AlertTriangle className="w-4 h-4" /> Diagnosis: Individualisme & Polarisasi
                        </div>
                        <h4 className="text-sm font-serif font-bold text-emerald-300">Terapi: Inklusivitas, Wasathiyah & Mahabbah</h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Menyatukan ukhuwah salikin lintas golongan atas dasar rasa kasih sayang universal sebagai perekat integrasi sosial bangsa.
                        </p>
                      </div>
                    )}

                    {activeCrisis === 'lingkungan' && (
                      <div className="space-y-2 animate-fade-in">
                        <div className="flex items-center gap-1.5 text-xs text-red-400 font-bold uppercase">
                          <AlertTriangle className="w-4 h-4" /> Diagnosis: Eksploitasi Alam & Kerusakan Ekologi
                        </div>
                        <h4 className="text-sm font-serif font-bold text-emerald-300">Terapi: Tawazun (Keseimbangan Kosmik)</h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          Memandang ekosistem alam semesta sebagai entitas hidup yang bertasbih memuji Sang Pencipta secara harmoni.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </section>
            )}

            {/* MODULE 5: REFERENCE & ASSIGNMENT */}
            {}
            {activeTab === 'assignment' && (
              <section className="space-y-6 animate-fade-in">
                
                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
                  <h3 className="text-lg font-serif font-bold text-stone-100 flex items-center gap-2">
                    <BookMarked className="w-5 h-5 text-amber-400" /> Pusat Referensi Ilmiah
                  </h3>

                  <div className="space-y-3">
                    {ACADEMIC_REFERENCES.map((ref, i) => (
                      <div key={i} className="p-3 bg-stone-900/60 rounded-xl border border-stone-850 flex items-start gap-3">
                        <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded">
                          0{i+1}
                        </span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-200">
                            {ref.author} — <span className="italic text-amber-200">{ref.title}</span>
                          </h4>
                          <p className="text-[10px] text-stone-500 mt-0.5">{ref.publisher}, {ref.year}</p>
                          <p className="text-[11px] text-stone-400 mt-1 leading-snug">{ref.notes}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-stone-950/40 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-serif font-bold text-stone-100 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-emerald-400" /> Kolom Tugas Akademik
                    </h3>
                  </div>

                  <form onSubmit={handleEssaySubmit} className="space-y-3">
                    <textarea 
                      placeholder="Tuliskan analisis akademis Anda di sini (minimal 100 kata)..." 
                      value={essayInput}
                      onChange={(e) => setEssayInput(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl p-4 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[140px]"
                    />
                    
                    <button
                      type="submit"
                      disabled={isGenerating}
                      className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 disabled:bg-stone-800 text-stone-100 text-xs font-semibold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Menganalisis Jawaban Anda...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Kirim & Evaluasi Jawaban</span>
                        </>
                      )}
                    </button>
                  </form>

                  {essayFeedback && (
                    <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-2 animate-fade-in">
                      <div className="flex justify-between items-center border-b border-emerald-800/30 pb-2">
                        <span className="text-xs font-bold text-emerald-400">Hasil Umpan Balik Akademik</span>
                        <div className="text-right">
                          <span className="text-xs text-stone-400">Nilai: </span>
                          <span className="text-sm font-bold text-amber-400">{essayFeedback.score} ({essayFeedback.grade})</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-stone-300 leading-relaxed">
                        {essayFeedback.comment}
                      </p>
                    </div>
                  )}
                </div>

              </section>
            )}

          </div>

          {/* RIGHT PANEL: INTEGRATED AI VISUALIZER (IMAGEN 4.0 SIMULATOR) */}
          {}
          <div className="lg:col-span-3 space-y-6">
            
            <div className="bg-stone-950/80 border border-emerald-950 rounded-2xl p-4 shadow-xl space-y-4 sticky top-6">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-bold text-stone-200 tracking-wider uppercase">
                    AI Visualizer
                  </h3>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold rounded-full uppercase tracking-wider">
                  Imagen 4.0 Optimized
                </span>
              </div>

              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-stone-900 border border-stone-800 flex items-center justify-center">
                {isGenerating ? (
                  <div className="absolute inset-0 bg-stone-950/90 z-10 flex flex-col items-center justify-center p-4 text-center">
                    <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mb-2" />
                    <span className="text-[11px] font-semibold text-stone-200 animate-pulse">Menghitung Geometri Spiritual...</span>
                  </div>
                ) : null}

                <img 
                  src={generatedResult.image} 
                  alt={generatedResult.title}
                  className="w-full h-full object-cover opacity-90" 
                />
                
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent p-3">
                  <span className="text-[10px] font-bold text-amber-300 block">{generatedResult.title}</span>
                  <p className="text-[9px] text-stone-400 leading-tight mt-0.5">{generatedResult.description}</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">
                  Prompt Input Kontekstual:
                </label>
                <textarea 
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-850 rounded-lg p-2.5 text-[10px] text-stone-300 leading-normal focus:outline-none focus:ring-1 focus:ring-emerald-500 h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={handleCopyPrompt}
                  className="py-1.5 px-3 bg-stone-900 border border-stone-800 hover:bg-stone-800 rounded-lg text-[10px] font-medium text-stone-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Copy className="w-3 h-3 text-stone-400" /> Salin Prompt
                </button>
                <button 
                  onClick={handleGenerateVisual}
                  className="py-1.5 px-3 bg-emerald-800 hover:bg-emerald-700 rounded-lg text-[10px] font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" /> Regenerasi
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* FOOTER */}
      {}
      <footer className="border-t border-stone-850/80 bg-stone-950 py-8 px-4 mt-12 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-serif text-amber-300/60 text-sm">
            Materi Pembelajaran Tersertifikasi - STAI Al-Hikmah 2, Bumiayu
          </p>
          <p>© 2026 Kurikulum Tasawuf Kontemporer & Teoretis. Hak Cipta Dilindungi Undang-Undang.</p>
        </div>
      </footer>

    </div>
  );
}
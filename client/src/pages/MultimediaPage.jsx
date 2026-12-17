import { useState } from "react";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  FileText,
  Film,
  Headphones,
  Image as ImageIcon,
  Layers,
  MapPin,
  Palette,
  Play,
  Sparkles,
  Video,
  Volume2,
  Zap,
} from "lucide-react";

const content = {
  id: {
    back: "Kembali ke Portfolio",
    eyebrow: "Sistem Multimedia · Tugas & Karya Teroptimasi",
    title: "Portofolio Tugas Sistem Multimedia",
    subtitle:
      "Kumpulan proyek pengolahan citra digital, animasi morphing, serta produksi video & storyboard oleh Paulus Firal Ohoiwutun (NIM: 2314000004) — dirancang dengan arsitektur web berkecepatan tinggi.",
    perfBadges: [
      { label: "Lazy Code-Split", detail: "Chunk terpisah" },
      { label: "Media Facade", detail: "0 KB sebelum klik" },
      { label: "74 KB Poster", detail: "68% lebih ringan" },
      { label: "Zero CLS", detail: "Dimensi eksplisit" },
    ],
    tabs: [
      { id: "all", label: "Semua Karya (4)" },
      { id: "image", label: "1. Citra & Poster" },
      { id: "morphing", label: "2. Animasi Morphing" },
      { id: "video", label: "3. Video & Storyboard" },
      { id: "audio", label: "4. Analisis Audio" },
    ],
    poster: {
      badge: "Tugas 01 · Pengolahan Citra Digital & Desain Grafis",
      title: "Perbanas Innovation & Technology Festival 2026",
      meta: "25 September 2026 · Tema 1: Promosi Kegiatan Kampus",
      desc: "Poster promosi acara kolaborasi HIMATIKA & BEM Perbanas Institute dengan gaya photographic realism dan antarmuka teknologi modern, menerapkan seamless blending vignette dan hierarki Top-to-Bottom.",
      hsbLabel: "Simulasi Eksperimen HSB Real-Time (GPU Filter):",
      hsbSamples: [
        {
          id: "A",
          label: "Sampel A · Original",
          spec: "H: 210° | S: 65% | B: 85%",
          filter: "none",
        },
        {
          id: "B",
          label: "Sampel B · Low Saturation (-70%)",
          spec: "S: 19.5% (Pucat & Dingin)",
          filter: "saturate(0.3)",
        },
        {
          id: "C",
          label: "Sampel C · Modified Brightness (+35%)",
          spec: "B: 100% (Boosted Luminance)",
          filter: "brightness(1.28) contrast(1.04)",
        },
      ],
      colorsTitle: "Kombinasi 3 Warna Utama (RGB & Hex)",
      colors: [
        {
          name: "Deep Navy Blue",
          hex: "#0F172A",
          rgb: "rgb(15, 23, 42)",
          role: "Dominan / Kanvas High Contrast",
        },
        {
          name: "Vibrant Cyan",
          hex: "#06B6D4",
          rgb: "rgb(6, 182, 212)",
          role: "Aksen Utama / Focal Point",
        },
        {
          name: "Warm Gold",
          hex: "#F59E0B",
          rgb: "rgb(245, 158, 11)",
          role: "Aksen CTA / Free Entry Badge",
        },
      ],
      formatTitle: "Eksperimen Format & Model Warna",
      formatRows: [
        { param: "JPEG (.jpg)", val: "268 KB · Lossy (4.7x lebih kecil untuk sosmed)" },
        { param: "PNG (.png)", val: "1.271 KB · Lossless + Alpha (Web & arsip master)" },
        { param: "RGB vs CMYK", val: "RGB additive untuk layar digital; CMYK subtractive untuk cetak" },
      ],
      openFull: "Lihat Poster Penuh (1024×1024)",
      openPdf: "Buka Laporan PDF (8 Hal.)",
    },
    morphing: {
      badge: "Tugas 02 · Animasi & Transisi Morphing",
      title: "Animasi Morphing Digital",
      meta: "NIM: 2314000004 · Teknik Informatika",
      desc: "Eksperimen transformasi bentuk dan transisi visual (morphing) yang halus antar objek. Pemutar video menggunakan lazy-load facade agar halaman tetap instan dan hanya mengunduh MP4 (2,16 MB) saat diputar.",
      playBtn: "Putar Video Morphing (2,16 MB)",
      driveBtn: "Buka Folder Google Drive",
    },
    gym: {
      badge: "Tugas 03 · Produksi Video & Storyboard",
      title: "Perkenalan Fasilitas Gym Perbanas Institute Jakarta",
      meta: "6 Shot · Durasi ± 49 Detik · YouTube Facade",
      desc: "Video pengenalan lokasi, akses masuk, peralatan (lat pulldown, bench press, dumbbell, treadmill), serta panduan latihan otot punggung, dada, bisep/trisep, dan bahu di ruang kebugaran kampus.",
      location: "Gym / Ruang Kebugaran, Perbanas Institute Jakarta",
      hours: "Senin – Jumat: 06.00–08.00, 12.00–13.00 & 15.00–17.00",
      playYt: "Putar Video YouTube",
      watchYt: "Tonton di YouTube",
      pdfBtn: "Unduh Storyboard PDF",
      storyboardTitle: "Rincian Storyboard (6 Shot / ± 49 Detik)",
      shots: [
        {
          no: "01",
          time: "00:00 - 00:07",
          title: "Pembuka",
          camera: "Medium shot · Kamera statis",
          visual: "Presenter menyapa di depan pintu gym.",
          audio: "“Halo, teman-teman! Kali ini aku mau ajak kalian lihat gym di Perbanas Institute Jakarta.”",
        },
        {
          no: "02",
          time: "00:07 - 00:14",
          title: "Suasana Ruang Gym",
          camera: "Wide shot · Pan ke kanan",
          visual: "Kamera menyapu ruangan dan deretan alat.",
          audio: "“Di sini ada area untuk latihan kardio dan latihan beban.”",
        },
        {
          no: "03",
          time: "00:14 - 00:22",
          title: "Area Kardio",
          camera: "Medium shot · Kamera statis",
          visual: "Treadmill terlihat dari samping.",
          audio: "“Kalau mau latihan kardio, salah satu alat yang bisa digunakan adalah treadmill.”",
        },
        {
          no: "04",
          time: "00:22 - 00:30",
          title: "Area Latihan Beban",
          camera: "Close-up · Kamera statis",
          visual: "Kamera menyorot deretan dumbbell di rak.",
          audio: "“Untuk latihan beban, ada dumbbell dengan beberapa pilihan bobot.”",
        },
        {
          no: "05",
          time: "00:30 - 00:41",
          title: "Contoh Penggunaan Alat",
          camera: "Full shot · Kamera statis",
          visual: "Presenter memperagakan dumbbell curl.",
          audio: "“Misalnya, dumbbell bisa dipakai untuk latihan lengan seperti ini.”",
        },
        {
          no: "06",
          time: "00:41 - 00:49",
          title: "Penutup",
          camera: "Medium shot · Kamera statis",
          visual: "Presenter menutup video dari dalam ruang gym.",
          audio: "“Itu dia sekilas tentang gym Perbanas Institute Jakarta. Terima kasih sudah menonton!”",
        },
      ],
    },
    audio: {
      badge: "Tugas 04 · Praktikum Analisis Karakteristik Suara",
      title: "Analisis Audio: Ucapan “MULTIMEDIA”, Tepukan Tangan & Pulpen Jatuh",
      meta: "Audacity · Sonic Visualiser · Praat · WAV 44.1 kHz 16-bit Mono",
      desc: "Analisis sinyal akustik pada domain waktu (waveform), domain frekuensi (FFT spectrum), dan waktu–frekuensi (spektrogram STFT) untuk membandingkan bunyi kuasi-periodik (vokal) dan bunyi impulsif/transien (tepukan & tumbukan benda keras).",
      reportBtn: "Unduh Laporan Lengkap (22 Hal. DOCX)",
      playLabel: "Muat & Putar Audio (.wav)",
      samples: [
        {
          id: "speech",
          title: "1. Ucapan “MULTIMEDIA”",
          file: "1_Suara_MULTIMEDIA.wav",
          size: "261 KB",
          type: "Kuasi-Periodik (Vokal + Konsonan)",
          summary:
            "Diucapkan ±1,5 s (0,58–2,08 s). Memiliki struktur harmonik rapat dari F0 (102,3 Hz), pola formant jelas per suku kata (F1/F2/F3 median 347/1809/2551 Hz), dan energi dominan di bawah 4 kHz.",
          metrics: [
            { k: "Durasi Berkas / Aktif", v: "2,97 s / ±1,50 s" },
            { k: "Puncak / RMS", v: "-8,85 dBFS / -24,29 dBFS" },
            { k: "Crest Factor", v: "15,4 dB" },
            { k: "Pitch (F0) Rata-rata", v: "102,3 Hz (87,6–118,7 Hz)" },
            { k: "HNR / Jitter", v: "15,1 dB / 2,17%" },
            { k: "Centroid / Roll-off 85%", v: "326 Hz / 420 Hz" },
          ],
        },
        {
          id: "clap",
          title: "2. Tepukan Tangan (6 Tepukan)",
          file: "2_Tepukan_Tangan.wav",
          size: "597 KB",
          type: "Impulsif Broadband (Resonansi Telapak)",
          summary:
            "Memuat 6 tepukan tajam (t = 0,845 s s.d. 5,291 s). Onset <1 ms dan peluruhan cepat ke 10% puncak hanya 3–7 ms. Spektrum membentang hingga 10 kHz dengan energi terbesar di 0,5–2 kHz.",
          metrics: [
            { k: "Durasi Berkas / Peluruhan", v: "6,87 s / 3–7 ms" },
            { k: "Amplitudo Puncak", v: "-1,42 dBFS s.d. -6,6 dBFS" },
            { k: "Crest Factor (Berkas)", v: "35,2 dB (Sangat Tinggi)" },
            { k: "Jumlah Kejadian", v: "6 Tepukan (selang ~0,30–0,34 s)" },
            { k: "Centroid Spektral", v: "889 – 1.311 Hz" },
            { k: "Energi Dominan", v: "0,5 – 2 kHz (Broadband)" },
          ],
        },
        {
          id: "pen",
          title: "3. Pulpen Jatuh (Tumbukan + Pantulan)",
          file: "3_Pulpen_Jatuh.wav",
          size: "487 KB",
          type: "Impulsif Tajam + Pantulan Melemah",
          summary:
            "Tumbukan A (0,949 s) dan tumbukan utama B (4,533 s) diikuti pantulan pada 4,716 s dan 5,245 s. Klik benda keras menghasilkan spektrum frekuensi tinggi (centroid ~6 kHz, jauh di atas tepukan).",
          metrics: [
            { k: "Durasi Berkas / Peluruhan", v: "5,59 s / 6–84 ms" },
            { k: "Puncak Terkeras (Tumbukan B)", v: "-11,13 dBFS" },
            { k: "Crest Factor (Berkas)", v: "36,2 dB" },
            { k: "Pantulan 1 / Pantulan 2", v: "-18,9 dBFS / -22,7 dBFS" },
            { k: "Centroid Tumbukan A / B", v: "5.890 Hz / 6.077 Hz" },
            { k: "Energi Dominan", v: "4 – 6 kHz (High-Freq Click)" },
          ],
        },
      ],
      formantTitle: "Tabel Formant per Suku Kata “MUL-TI-ME-DI-A” (Praat)",
      formants: [
        { syl: "MUL (/u/)", f0: "105 Hz", f1: "386 Hz", f2: "1212 Hz", f3: "2470 Hz", win: "0,72–0,92 s" },
        { syl: "TI (/i/)", f0: "105 Hz", f1: "344 Hz", f2: "2103 Hz", f3: "2828 Hz", win: "1,05–1,25 s" },
        { syl: "ME (/e/)", f0: "101 Hz", f1: "436 Hz", f2: "2023 Hz", f3: "2714 Hz", win: "1,35–1,55 s" },
        { syl: "DI (/i/)", f0: "101 Hz", f1: "270 Hz", f2: "2080 Hz", f3: "3111 Hz", win: "1,68–1,82 s" },
        { syl: "A (/a/)", f0: "99 Hz", f1: "535 Hz", f2: "1545 Hz", f3: "2552 Hz", win: "1,88–2,02 s" },
      ],
      compareTitle: "Perbandingan Karakteristik Ketiga Sumber Bunyi",
      compareRows: [
        { aspect: "Jenis Sinyal", s1: "Kuasi-periodik, kontinu", s2: "Impulsif, broadband", s3: "Impulsif + pantulan" },
        { aspect: "Durasi Kejadian", s1: "≈ 1,5 s", s2: "3–7 ms per tepukan", s3: "6–84 ms per kejadian" },
        { aspect: "Puncak (dBFS)", s1: "-8,85 dBFS", s2: "-1,4 s.d. -6,6 dBFS", s3: "-11,1 s.d. -22,7 dBFS" },
        { aspect: "Crest Factor", s1: "15,4 dB", s2: "35,2 dB", s3: "36,2 dB" },
        { aspect: "Energi Dominan", s1: "< 4 kHz (F0 ≈ 102 Hz)", s2: "0,5–2 kHz", s3: "4–6 kHz (impak)" },
        { aspect: "Centroid", s1: "≈ 0,3 kHz", s2: "0,89–1,31 kHz", s3: "2,1–6,1 kHz" },
      ],
    },
  },
  en: {
    back: "Back to Portfolio",
    eyebrow: "Multimedia Systems · High-Speed Optimized Showcase",
    title: "Multimedia Systems Projects",
    subtitle:
      "A curated showcase of digital image processing, morphing animation, and campus video & storyboard production by Paulus Firal Ohoiwutun (ID: 2314000004) — engineered for peak web performance.",
    perfBadges: [
      { label: "Lazy Code-Split", detail: "Isolated chunk" },
      { label: "Media Facade", detail: "0 KB until click" },
      { label: "74 KB Poster", detail: "68% lighter" },
      { label: "Zero CLS", detail: "Explicit sizing" },
    ],
    tabs: [
      { id: "all", label: "All Works (4)" },
      { id: "image", label: "1. Digital Imaging" },
      { id: "morphing", label: "2. Morphing Animation" },
      { id: "video", label: "3. Video & Storyboard" },
      { id: "audio", label: "4. Audio Analysis" },
    ],
    poster: {
      badge: "Task 01 · Digital Image Processing & Graphic Design",
      title: "Perbanas Innovation & Technology Festival 2026",
      meta: "September 25, 2026 · Theme 1: Campus Activity Promotion",
      desc: "Promotional poster for HIMATIKA & BEM Perbanas Institute combining photographic realism with a modern tech interface, seamless gradient vignette blending, and a Top-to-Bottom visual hierarchy.",
      hsbLabel: "Real-Time HSB Experiment Simulator (GPU Filter):",
      hsbSamples: [
        {
          id: "A",
          label: "Sample A · Original",
          spec: "H: 210° | S: 65% | B: 85%",
          filter: "none",
        },
        {
          id: "B",
          label: "Sample B · Low Saturation (-70%)",
          spec: "S: 19.5% (Muted & Cool)",
          filter: "saturate(0.3)",
        },
        {
          id: "C",
          label: "Sample C · Modified Brightness (+35%)",
          spec: "B: 100% (Boosted Luminance)",
          filter: "brightness(1.28) contrast(1.04)",
        },
      ],
      colorsTitle: "3 Primary Color Palette (RGB & Hex)",
      colors: [
        {
          name: "Deep Navy Blue",
          hex: "#0F172A",
          rgb: "rgb(15, 23, 42)",
          role: "Dominant / High-Contrast Base",
        },
        {
          name: "Vibrant Cyan",
          hex: "#06B6D4",
          rgb: "rgb(6, 182, 212)",
          role: "Primary Accent / Focal Point",
        },
        {
          name: "Warm Gold",
          hex: "#F59E0B",
          rgb: "rgb(245, 158, 11)",
          role: "CTA Accent / Free Entry Badge",
        },
      ],
      formatTitle: "File Format & Color Model Analysis",
      formatRows: [
        { param: "JPEG (.jpg)", val: "268 KB · Lossy (4.7x smaller for social sharing)" },
        { param: "PNG (.png)", val: "1,271 KB · Lossless + Alpha (Web & master archive)" },
        { param: "RGB vs CMYK", val: "RGB additive for digital screens; CMYK subtractive for print" },
      ],
      openFull: "View Full Poster (1024×1024)",
      openPdf: "Open PDF Report (8 Pages)",
    },
    morphing: {
      badge: "Task 02 · Morphing Animation",
      title: "Digital Morphing Animation",
      meta: "Student ID: 2314000004 · Informatics Engineering",
      desc: "Smooth shape-shifting and visual transition experiment. The player uses a zero-preload facade so the page loads instantaneously and only streams the 2.16 MB MP4 when requested.",
      playBtn: "Play Morphing Video (2.16 MB)",
      driveBtn: "Open Google Drive Folder",
    },
    gym: {
      badge: "Task 03 · Video Production & Storyboard",
      title: "Perbanas Institute Jakarta Gym Facility Tour",
      meta: "6 Shots · ± 49 Seconds · YouTube Facade",
      desc: "Facility tour covering entrance access, equipment (lat pulldown, bench press, dumbbells, treadmill), and muscle workout demonstrations (back, chest, biceps/triceps, lateral raise).",
      location: "Gym / Fitness Room, Perbanas Institute Jakarta",
      hours: "Mon – Fri: 06:00–08:00, 12:00–13:00 & 15:00–17:00",
      playYt: "Play YouTube Video",
      watchYt: "Watch on YouTube",
      pdfBtn: "Download Storyboard PDF",
      storyboardTitle: "Storyboard Breakdown (6 Shots / ± 49s)",
      shots: [
        {
          no: "01",
          time: "00:00 - 00:07",
          title: "Opening",
          camera: "Medium shot · Static camera",
          visual: "Presenter greets viewers in front of the gym entrance.",
          audio: "“Hi everyone! Today I'll show you around the gym at Perbanas Institute Jakarta.”",
        },
        {
          no: "02",
          time: "00:07 - 00:14",
          title: "Gym Atmosphere",
          camera: "Wide shot · Pan right",
          visual: "Camera pans across the room and equipment rows.",
          audio: "“Here we have dedicated areas for cardio and weight training.”",
        },
        {
          no: "03",
          time: "00:14 - 00:22",
          title: "Cardio Area",
          camera: "Medium shot · Static camera",
          visual: "Side profile view of the treadmill.",
          audio: "“For cardio workouts, one of the machines available is the treadmill.”",
        },
        {
          no: "04",
          time: "00:22 - 00:30",
          title: "Weight Training Area",
          camera: "Close-up · Static camera",
          visual: "Camera focuses on the dumbbell rack.",
          audio: "“For weight training, there are dumbbells with multiple weight options.”",
        },
        {
          no: "05",
          time: "00:30 - 00:41",
          title: "Equipment Demo",
          camera: "Full shot · Static camera",
          visual: "Presenter demonstrates a dumbbell curl.",
          audio: "“For example, dumbbells can be used for arm exercises like this.”",
        },
        {
          no: "06",
          time: "00:41 - 00:49",
          title: "Closing",
          camera: "Medium shot · Static camera",
          visual: "Presenter wraps up from inside the gym.",
          audio: "“That's a quick look at the Perbanas Institute Jakarta gym. Thanks for watching!”",
        },
      ],
    },
    audio: {
      badge: "Task 04 · Audio Characteristics Analysis Lab",
      title: "Audio Analysis: “MULTIMEDIA” Speech, Hand Claps & Pen Drop",
      meta: "Audacity · Sonic Visualiser · Praat · WAV 44.1 kHz 16-bit Mono",
      desc: "Acoustic signal analysis across time domain (waveform), frequency domain (FFT spectrum), and time–frequency domain (STFT spectrogram), comparing quasi-periodic speech against impulsive broadband transients.",
      reportBtn: "Download Full Report (22p DOCX)",
      playLabel: "Load & Play Audio (.wav)",
      samples: [
        {
          id: "speech",
          title: "1. “MULTIMEDIA” Speech",
          file: "1_Suara_MULTIMEDIA.wav",
          size: "261 KB",
          type: "Quasi-Periodic (Vocal + Consonants)",
          summary:
            "Spoken over ±1.5s (0.58–2.08s). Features dense F0 harmonic bands (102.3 Hz), distinct syllable formants (median F1/F2/F3: 347/1809/2551 Hz), and dominant energy below 4 kHz.",
          metrics: [
            { k: "File / Active Duration", v: "2.97 s / ±1.50 s" },
            { k: "Peak / RMS Level", v: "-8.85 dBFS / -24.29 dBFS" },
            { k: "Crest Factor", v: "15.4 dB" },
            { k: "Mean Pitch (F0)", v: "102.3 Hz (87.6–118.7 Hz)" },
            { k: "HNR / Jitter", v: "15.1 dB / 2.17%" },
            { k: "Centroid / 85% Roll-off", v: "326 Hz / 420 Hz" },
          ],
        },
        {
          id: "clap",
          title: "2. Hand Claps (6 Claps)",
          file: "2_Tepukan_Tangan.wav",
          size: "597 KB",
          type: "Impulsive Broadband (Palm Resonance)",
          summary:
            "Contains 6 sharp claps (t = 0.845s to 5.291s). Sub-millisecond onset (<1 ms) and rapid 10% decay in 3–7 ms. Spectrum spans up to 10 kHz with primary energy at 0.5–2 kHz.",
          metrics: [
            { k: "File / Decay Time", v: "6.87 s / 3–7 ms" },
            { k: "Peak Amplitude", v: "-1.42 dBFS to -6.6 dBFS" },
            { k: "Crest Factor (File)", v: "35.2 dB (Very High)" },
            { k: "Event Count", v: "6 Claps (~0.30–0.34 s interval)" },
            { k: "Spectral Centroid", v: "889 – 1,311 Hz" },
            { k: "Dominant Energy", v: "0.5 – 2 kHz (Broadband)" },
          ],
        },
        {
          id: "pen",
          title: "3. Pen Drop (Impact + Bounces)",
          file: "3_Pulpen_Jatuh.wav",
          size: "487 KB",
          type: "Sharp Impulsive + Decaying Bounces",
          summary:
            "Impact A (0.949s) and primary impact B (4.533s) followed by bounces at 4.716s and 5.245s. Hard-object collision produces high-frequency clicks (centroid ~6 kHz, well above hand claps).",
          metrics: [
            { k: "File / Decay Time", v: "5.59 s / 6–84 ms" },
            { k: "Loudest Peak (Impact B)", v: "-11.13 dBFS" },
            { k: "Crest Factor (File)", v: "36.2 dB" },
            { k: "Bounce 1 / Bounce 2", v: "-18.9 dBFS / -22.7 dBFS" },
            { k: "Centroid Impact A / B", v: "5,890 Hz / 6,077 Hz" },
            { k: "Dominant Energy", v: "4 – 6 kHz (High-Freq Click)" },
          ],
        },
      ],
      formantTitle: "Syllable Formant Table “MUL-TI-ME-DI-A” (Praat)",
      formants: [
        { syl: "MUL (/u/)", f0: "105 Hz", f1: "386 Hz", f2: "1212 Hz", f3: "2470 Hz", win: "0.72–0.92 s" },
        { syl: "TI (/i/)", f0: "105 Hz", f1: "344 Hz", f2: "2103 Hz", f3: "2828 Hz", win: "1.05–1.25 s" },
        { syl: "ME (/e/)", f0: "101 Hz", f1: "436 Hz", f2: "2023 Hz", f3: "2714 Hz", win: "1.35–1.55 s" },
        { syl: "DI (/i/)", f0: "101 Hz", f1: "270 Hz", f2: "2080 Hz", f3: "3111 Hz", win: "1.68–1.82 s" },
        { syl: "A (/a/)", f0: "99 Hz", f1: "535 Hz", f2: "1545 Hz", f3: "2552 Hz", win: "1.88–2.02 s" },
      ],
      compareTitle: "Three-Source Acoustic Comparison",
      compareRows: [
        { aspect: "Signal Type", s1: "Quasi-periodic, continuous", s2: "Impulsive, broadband", s3: "Impulsive + bounces" },
        { aspect: "Event Duration", s1: "≈ 1.5 s", s2: "3–7 ms per clap", s3: "6–84 ms per event" },
        { aspect: "Peak (dBFS)", s1: "-8.85 dBFS", s2: "-1.4 to -6.6 dBFS", s3: "-11.1 to -22.7 dBFS" },
        { aspect: "Crest Factor", s1: "15.4 dB", s2: "35.2 dB", s3: "36.2 dB" },
        { aspect: "Dominant Energy", s1: "< 4 kHz (F0 ≈ 102 Hz)", s2: "0.5–2 kHz", s3: "4–6 kHz (impact)" },
        { aspect: "Centroid", s1: "≈ 0.3 kHz", s2: "0.89–1.31 kHz", s3: "2.1–6.1 kHz" },
      ],
    },
  },
};

export default function MultimediaPage({ language = "id", onBack }) {
  const t = content[language] || content.id;
  const base = import.meta.env.BASE_URL;

  const [activeTab, setActiveTab] = useState("all");
  const [hsbSample, setHsbSample] = useState("A");
  const [morphingActive, setMorphingActive] = useState(false);
  const [ytActive, setYtActive] = useState(false);
  const [selectedAudioId, setSelectedAudioId] = useState("speech");
  const [loadedAudioMap, setLoadedAudioMap] = useState({});

  const currentHsb =
    t.poster.hsbSamples.find((s) => s.id === hsbSample) ||
    t.poster.hsbSamples[0];
  const currentAudio =
    t.audio.samples.find((s) => s.id === selectedAudioId) ||
    t.audio.samples[0];

  const showImage = activeTab === "all" || activeTab === "image";
  const showMorphing = activeTab === "all" || activeTab === "morphing";
  const showVideo = activeTab === "all" || activeTab === "video";
  const showAudio = activeTab === "all" || activeTab === "audio";

  return (
    <section className="mm-page" aria-label={t.title}>
      <div className="container">
        <div className="mm-topbar">
          <button type="button" className="btn btn-secondary mm-back-btn" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{t.back}</span>
          </button>
          <div className="mm-perf-strip" aria-label="Optimization highlights">
            {t.perfBadges.map((item) => (
              <span className="mm-perf-pill" key={item.label} title={item.detail}>
                <Zap size={13} aria-hidden="true" />
                <strong>{item.label}</strong>
                <small>{item.detail}</small>
              </span>
            ))}
          </div>
        </div>

        <header className="mm-hero card">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mm-title">{t.title}</h1>
          <p className="mm-subtitle">{t.subtitle}</p>

          <div className="mm-tabs" role="tablist" aria-label="Filter karya multimedia">
            {t.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`mm-tab ${activeTab === tab.id ? "is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <div className="mm-stack">
          {showImage && (
            <article className="card mm-card">
              <div className="mm-card-head">
                <div>
                  <p className="eyebrow mm-eyebrow-icon">
                    <ImageIcon size={14} aria-hidden="true" />
                    <span>{t.poster.badge}</span>
                  </p>
                  <h2>{t.poster.title}</h2>
                  <p className="mm-meta">{t.poster.meta}</p>
                </div>
                <div className="mm-actions-inline">
                  <a
                    href={`${base}multimedia/poster-festival-2026.jpg`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary mm-btn-sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{t.poster.openFull}</span>
                  </a>
                  <a
                    href={`${base}multimedia/2314000004_PaulusFiralOhoiwutun_ImageProject.pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary mm-btn-sm"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>{t.poster.openPdf}</span>
                  </a>
                </div>
              </div>

              <div className="mm-poster-grid">
                <div className="mm-poster-stage">
                  <div className="mm-poster-frame">
                    <img
                      src={`${base}multimedia/poster-festival-2026-thumb.jpg`}
                      alt="Poster Perbanas Innovation & Technology Festival 2026"
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      style={{ filter: currentHsb.filter }}
                      className="mm-poster-img"
                    />
                  </div>
                  <div className="mm-hsb-box">
                    <p className="mm-hsb-title">
                      <Palette size={15} aria-hidden="true" />
                      <span>{t.poster.hsbLabel}</span>
                    </p>
                    <div className="mm-hsb-buttons">
                      {t.poster.hsbSamples.map((sample) => (
                        <button
                          key={sample.id}
                          type="button"
                          className={`mm-hsb-btn ${hsbSample === sample.id ? "is-active" : ""}`}
                          onClick={() => setHsbSample(sample.id)}
                        >
                          {sample.label}
                        </button>
                      ))}
                    </div>
                    <p className="mm-hsb-spec">{currentHsb.spec}</p>
                  </div>
                </div>

                <div className="mm-poster-details">
                  <p className="mm-desc">{t.poster.desc}</p>

                  <div className="mm-subblock">
                    <h3>{t.poster.colorsTitle}</h3>
                    <div className="mm-swatch-list">
                      {t.poster.colors.map((c) => (
                        <div className="mm-swatch-item" key={c.hex}>
                          <span
                            className="mm-swatch-dot"
                            style={{ backgroundColor: c.hex }}
                            aria-hidden="true"
                          />
                          <div>
                            <strong>
                              {c.name} <code>{c.hex}</code>
                            </strong>
                            <small>
                              {c.rgb} · {c.role}
                            </small>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mm-subblock">
                    <h3>{t.poster.formatTitle}</h3>
                    <div className="mm-spec-list">
                      {t.poster.formatRows.map((row) => (
                        <div className="mm-spec-row" key={row.param}>
                          <span>{row.param}</span>
                          <strong>{row.val}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {showMorphing && (
            <article className="card mm-card">
              <div className="mm-card-head">
                <div>
                  <p className="eyebrow mm-eyebrow-icon">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{t.morphing.badge}</span>
                  </p>
                  <h2>{t.morphing.title}</h2>
                  <p className="mm-meta">{t.morphing.meta}</p>
                </div>
                <a
                  href="https://drive.google.com/drive/folders/1DcjqdlSqz7-hQxArz280V6A6GnzqqzqG?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary mm-btn-sm"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>{t.morphing.driveBtn}</span>
                </a>
              </div>

              <div className="mm-media-grid">
                <div className="mm-player-box">
                  {morphingActive ? (
                    <video
                      src={`${base}multimedia/morphing.mp4`}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="mm-video-el"
                    />
                  ) : (
                    <button
                      type="button"
                      className="mm-facade mm-facade-morph"
                      onClick={() => setMorphingActive(true)}
                      aria-label={t.morphing.playBtn}
                    >
                      <span className="mm-facade-play">
                        <Play size={26} aria-hidden="true" />
                      </span>
                      <span className="mm-facade-label">
                        <Film size={16} aria-hidden="true" />
                        <span>{t.morphing.playBtn}</span>
                      </span>
                    </button>
                  )}
                </div>
                <div className="mm-media-info">
                  <p className="mm-desc">{t.morphing.desc}</p>
                  <div className="tag-list">
                    <span>MP4 H.264</span>
                    <span>Morphing Transition</span>
                    <span>Lazy Stream Facade</span>
                    <span>Zero Initial Payload</span>
                  </div>
                </div>
              </div>
            </article>
          )}

          {showVideo && (
            <article className="card mm-card">
              <div className="mm-card-head">
                <div>
                  <p className="eyebrow mm-eyebrow-icon">
                    <Video size={14} aria-hidden="true" />
                    <span>{t.gym.badge}</span>
                  </p>
                  <h2>{t.gym.title}</h2>
                  <p className="mm-meta">{t.gym.meta}</p>
                </div>
                <div className="mm-actions-inline">
                  <a
                    href="https://youtu.be/Z1akYHmp4vA"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary mm-btn-sm"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{t.gym.watchYt}</span>
                  </a>
                  <a
                    href={`${base}multimedia/storyboard-gym-perbanas.pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary mm-btn-sm"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>{t.gym.pdfBtn}</span>
                  </a>
                </div>
              </div>

              <div className="mm-media-grid">
                <div className="mm-player-box">
                  {ytActive ? (
                    <iframe
                      src="https://www.youtube-nocookie.com/embed/Z1akYHmp4vA?autoplay=1&rel=0"
                      title={t.gym.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="mm-yt-iframe"
                    />
                  ) : (
                    <button
                      type="button"
                      className="mm-facade mm-facade-yt"
                      onClick={() => setYtActive(true)}
                      aria-label={t.gym.playYt}
                    >
                      <img
                        src="https://i.ytimg.com/vi/Z1akYHmp4vA/hqdefault.jpg"
                        alt={t.gym.title}
                        width={480}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="mm-yt-thumb"
                      />
                      <span className="mm-facade-play">
                        <Play size={26} aria-hidden="true" />
                      </span>
                      <span className="mm-facade-label">
                        <Video size={16} aria-hidden="true" />
                        <span>{t.gym.playYt}</span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="mm-media-info">
                  <p className="mm-desc">{t.gym.desc}</p>
                  <div className="mm-info-pills">
                    <p>
                      <MapPin size={15} aria-hidden="true" />
                      <span>{t.gym.location}</span>
                    </p>
                    <p>
                      <Clock size={15} aria-hidden="true" />
                      <span>{t.gym.hours}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mm-storyboard">
                <h3 className="mm-storyboard-heading">
                  <Layers size={16} aria-hidden="true" />
                  <span>{t.gym.storyboardTitle}</span>
                </h3>
                <div className="mm-shot-grid">
                  {t.gym.shots.map((shot) => (
                    <div className="mm-shot-card" key={shot.no}>
                      <div className="mm-shot-top">
                        <span className="mm-shot-num">{shot.no}</span>
                        <span className="mm-shot-time">{shot.time}</span>
                      </div>
                      <h4>{shot.title}</h4>
                      <p className="mm-shot-cam">{shot.camera}</p>
                      <p className="mm-shot-vis">{shot.visual}</p>
                      <blockquote className="mm-shot-audio">{shot.audio}</blockquote>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          {showAudio && (
            <article className="card mm-card">
              <div className="mm-card-head">
                <div>
                  <p className="eyebrow mm-eyebrow-icon">
                    <Headphones size={14} aria-hidden="true" />
                    <span>{t.audio.badge}</span>
                  </p>
                  <h2>{t.audio.title}</h2>
                  <p className="mm-meta">{t.audio.meta}</p>
                </div>
                <a
                  href={`${base}multimedia/Laporan_Praktikum_Analisis_Audio_PaulusFiral.docx`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mm-btn-sm"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>{t.audio.reportBtn}</span>
                </a>
              </div>

              <p className="mm-desc">{t.audio.desc}</p>

              <div className="mm-audio-tabs" role="tablist" aria-label="Pilih sampel audio">
                {t.audio.samples.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedAudioId === sample.id}
                    className={`mm-tab ${selectedAudioId === sample.id ? "is-active" : ""}`}
                    onClick={() => setSelectedAudioId(sample.id)}
                  >
                    {sample.title}
                  </button>
                ))}
              </div>

              <div className="mm-audio-panel">
                <div className="mm-audio-player-card">
                  <div className="mm-audio-meta-row">
                    <div>
                      <h3>{currentAudio.title}</h3>
                      <p className="mm-audio-type">{currentAudio.type}</p>
                    </div>
                    <span className="mm-audio-size">{currentAudio.size} · WAV</span>
                  </div>
                  <p className="mm-desc">{currentAudio.summary}</p>

                  {loadedAudioMap[currentAudio.id] ? (
                    <audio
                      key={currentAudio.file}
                      src={`${base}multimedia/${currentAudio.file}`}
                      controls
                      autoPlay
                      preload="metadata"
                      className="mm-audio-el"
                    />
                  ) : (
                    <button
                      type="button"
                      className="mm-audio-facade"
                      onClick={() =>
                        setLoadedAudioMap((prev) => ({
                          ...prev,
                          [currentAudio.id]: true,
                        }))
                      }
                    >
                      <Volume2 size={18} aria-hidden="true" />
                      <span>
                        {t.audio.playLabel} ({currentAudio.size})
                      </span>
                    </button>
                  )}
                </div>

                <div className="mm-audio-metrics">
                  {currentAudio.metrics.map((m) => (
                    <div className="mm-metric-box" key={m.k}>
                      <span>{m.k}</span>
                      <strong>{m.v}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {selectedAudioId === "speech" && (
                <div className="mm-subblock mm-table-wrap">
                  <h3>{t.audio.formantTitle}</h3>
                  <table className="mm-table">
                    <thead>
                      <tr>
                        <th>Suku Kata</th>
                        <th>F0</th>
                        <th>F1</th>
                        <th>F2</th>
                        <th>F3</th>
                        <th>Jendela</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.audio.formants.map((f) => (
                        <tr key={f.syl}>
                          <td><strong>{f.syl}</strong></td>
                          <td>{f.f0}</td>
                          <td>{f.f1}</td>
                          <td>{f.f2}</td>
                          <td>{f.f3}</td>
                          <td>{f.win}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="mm-subblock mm-table-wrap">
                <h3>{t.audio.compareTitle}</h3>
                <table className="mm-table">
                  <thead>
                    <tr>
                      <th>Aspek</th>
                      <th>Ucapan “MULTIMEDIA”</th>
                      <th>Tepukan Tangan</th>
                      <th>Pulpen Jatuh</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.audio.compareRows.map((row) => (
                      <tr key={row.aspect}>
                        <td><strong>{row.aspect}</strong></td>
                        <td>{row.s1}</td>
                        <td>{row.s2}</td>
                        <td>{row.s3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

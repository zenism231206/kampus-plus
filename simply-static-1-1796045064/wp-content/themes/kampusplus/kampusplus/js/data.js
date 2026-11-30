// Semua konten website ada di sini. Edit teks/gambar di file ini saja.
// Isi field `img` dengan URL/path gambar (mis. "assets/img/foto.jpg"). Kosong = placeholder gradient.
const NAV=[["home","Home"],["whats-happening","What's Happening"],["four-pillars","Explore 4 Pillars"],["learn","Learn"],["watch","Watch"],["discover","Discover"],["career","Career"],["articles","Articles"],["about","About & Connect"]];
const BUZZ=[
{tag:"SKILL UP",c:"primary",meta:"TECH • 2 JAM LALU",title:"Roadmap Fullstack 2026: Dari Beban Kelompok Jadi Tech Lead Bergaji Dollar",by:"Oleh Dev Guild ID",cta:"Baca Gas →",img:""},
{tag:"VLOG LAB",c:"secondary",meta:"CERITA MAHASISWA • 4 JAM LALU",title:"Inside UI Student Lab: Ngoprek AI Buat Skripsi Biar Nggak Kena Mental",by:"Durasi: 18 min",cta:"Nonton Kuy",img:"",play:1},
{tag:"HEALING",c:"tertiary",meta:"BANDUNG • KEMARIN",title:"Bandung Indie Campus Fest: War Tiket Gratis Buat yang Butuh Healing",by:"Tiket Gratis Mahasiswa",cta:"Klaim Tiket",img:""},
{tag:"LOKER MAGANG",c:"primary",meta:"BATCH MAGANG • 2 HARI LALU",title:"Winter Tech Internship Batch: Loker UI/UX, AI Prompting, & Data Analyst",by:"Gaji Layak + Mentor",cta:"Lamar Cepat",img:""}];
const PILLARS=[
{n:"01",k:"SKILLS",t:"BELAJAR",c:"primary",i:"school",d:"Rangkuman kilat materi ngoding, cheatsheet ujian, dan framework kekinian yang langsung kepake.",cta:"Buka Vault Belajar",href:"#learn"},
{n:"02",k:"STREAMING",t:"NONTON",c:"secondary",i:"smart_display",d:"Mini-docu anak kampus, vlog nginep di lab, dan podcast no filter seputar quarter-life crisis.",cta:"Nonton Sekarang",href:"#watch"},
{n:"03",k:"NETWORKING",t:"NONGKRONG",c:"tertiary",i:"explore",d:"Info festival, pameran karya, hackathon, dan circle seru lintas kampus se-Indonesia.",cta:"Gaskeun Cari Event",href:"#discover"},
{n:"04",k:"KARIER",t:"AUTO KARIER",c:"primary-container",i:"rocket_launch",d:"Kurasi magang bergaji manusiawi, side hustle, dan bedah CV biar lolos sistem ATS.",cta:"Bongkar Loker Magang",href:"#career"}];
const LEARN=[
{cat:"tech",badge:"PEMULA GAS",c:"primary",meta:"CODING • 8 MENIT",title:"Tutorial JavaScript & React: Bikin Portofolio Interaktif Pertama Sebelum Weekend",d:"Langsung deploy website pertama lu biar ada modal pamer di LinkedIn.",by:"Rizky Dev",img:""},
{cat:"design",badge:"SEMUA LEVEL",c:"secondary",meta:"PRODUKTIVITAS • 6 MENIT",title:"Top 10 AI Tools Mahasiswa 2026: Ngerjain Paper & Bikin Slide Estetik 10 Menit",d:"Workflow AI yang etis buat bantu sitasi jurnal dan rapihin draft skripsi.",by:"Annisa M.",img:""},
{cat:"kuliah",badge:"KOMUNIKASI",c:"tertiary",meta:"PITCHING • 10 MENIT",title:"Tips Presentasi Anti Garing: Trik Storytelling Bikin Dosen Killer Terpukau",d:"Struktur 3 babak yang bikin audiens fokus dengerin presentasi kamu.",by:"Fahmi K.",img:""},
{cat:"tips",badge:"HACK BELAJAR",c:"primary-container",meta:"METODE • 5 MENIT",title:"Study Hacks: Active Recall & Spaced Repetition Biar Gak Usah Kebut Semalam",d:"Metode ilmiah buat dapet IPK idaman tanpa begadang berlebihan.",by:"Dina S.",img:""}];
const WATCH=[
{meta:"CAMPUS LIFE • ITB BANDUNG",dur:"09:45",title:"Surviving Semester 4 Arsitektur: Room Tour & Tutorial Begadang Tetap Waras",d:"Maya Anggraini spill cara kelola revisi maket tanpa nangis di pojokan lab.",img:""},
{meta:"CAREER VLOG • UGM JOGJA",dur:"16:12",title:"Cara Gue Dapet Remote Job UI Designer US Sambil Kuliah di Jogja",d:"Bagas Satria bedah trik portofolio, cold outreach, dan negosiasi rate.",img:""},
{meta:"TALK SHOW • EPS 18",dur:"24:50",title:"Imposter Syndrome & Quarter-Life Crisis: Obrolan Bareng Psikolog",d:"Diskusi hangat gimana caranya tetap waras di tengah tuntutan serba ambis.",img:""}];
const EVENTS=[
{day:"18",mon:"APR",c:"primary",loc:"JAKARTA / HYBRID",kind:"HACKATHON • 48 JAM",title:"National Campus UI/UX Sprint 2026",d:"Adu skill desain bareng 200+ mahasiswa. Total hadiah Rp 50.000.000 + jalur interview magang!",note:"REGISTRASI GRATIS",btn:"Klaim Tiket ⚡",img:""},
{day:"24",mon:"APR",c:"secondary",loc:"SURABAYA",kind:"FESTIVAL • MUSIK & SENI",title:"Soundwave University Tour: Eastern Stage",d:"Konser indie 12 band mahasiswa, booth zine, dan instalasi seni visual interaktif.",note:"TIKET FREE PASS",btn:"Ambil Tiket",img:""},
{day:"02",mon:"MEI",c:"tertiary",loc:"BANDUNG",kind:"WORKSHOP • AI BUILDER",title:"GenAI Builders Camp: Dari Prompt Doang Sampe Bikin Web App Beneran",d:"Hands-on lab deploy open-weights model dan bikin database kampus berbasis RAG.",note:"SISA 50 KURSI!",btn:"Daftar Kursi",img:""}];
const JOBS=[
{ab:"TC",c:"primary",title:"Frontend Developer Intern",mode:"HYBRID",info:"Tokocoding HQ • Jakarta Selatan • Kontrak 3-6 Bulan",pay:"Rp 5.5M - 7M / bln",dl:"DEADLINE: 30 APR"},
{ab:"SW",c:"secondary",title:"Brand & Content Creator (TikTok/Reels)",mode:"REMOTE",info:"Soundwave ID • Creative & Lifestyle • Jam Fleksibel",pay:"Rp 4.5M - 6M / bln",dl:"DEADLINE: 22 APR"},
{ab:"FG",c:"tertiary",title:"Associate Product Manager Trainee",mode:"ON-SITE",info:"FinGO Tech • SCBD Jakarta • Fast Track Menuju Full-Time",pay:"Rp 8M / bln",dl:"DEADLINE: 05 MEI"}];
const ARTICLES=[
{c:"primary",meta:"KARIER • 5 MENIT",title:"IPK Tinggi Masih Ngaruh Gak Sih di 2026? Ini Bukti Portofolio Lebih Bikin Dilirik",d:"Wawancara dengan 15 founder startup tentang kenapa karya nyata mengalahkan transkrip nilai.",by:"Oleh Amanda Putri",img:""},
{c:"secondary",meta:"HEALTH & MIND • 4 MENIT",title:"Seni Slow Living Waktu Satu Kampus Pada Ambis Gila-gilaan",d:"Cara nikmatin waktu istirahat tanpa ngerasa bersalah pas ngeliat story temen.",by:"Oleh Kevin Sanjaya",img:""},
{c:"tertiary",meta:"TECH INDONESIA • 7 MENIT",title:"Bikin Startup Hardware di Indonesia: Apakah Mahasiswa Kita Mampu Saingan Global?",d:"Melihat langsung lab mahasiswa di Bandung dan Surabaya yang bikin robotika komponen lokal.",by:"Oleh Ilham Prasetyo",img:""}];

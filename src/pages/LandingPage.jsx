import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const leukemiaTypes = [
  {
    name: 'Acute Lymphoblastic Leukemia (ALL)',
    tag: 'Most common in children',
    color: 'cyan',
    desc: 'The most common childhood cancer. It affects lymphoid cells and progresses rapidly. Early detection is critical — survival rates exceed 90% with prompt treatment.',
    icon: '🧒',
  },
  {
    name: 'Acute Myeloid Leukemia (AML)',
    tag: 'Aggressive, adults',
    color: 'orange',
    desc: 'Affects myeloid cells and progresses quickly. It is the most common acute leukemia in adults. Characterized by a rapid increase in abnormal myeloblasts.',
    icon: '⚡',
  },
  {
    name: 'Chronic Lymphocytic Leukemia (CLL)',
    tag: 'Slowest progressing',
    color: 'teal',
    desc: 'Affects mature-looking lymphocytes. It is the most common leukemia in adults over 55. Many patients live years without requiring treatment.',
    icon: '🕐',
  },
  {
    name: 'Chronic Myeloid Leukemia (CML)',
    tag: 'BCR-ABL gene mutation',
    color: 'purple',
    desc: 'Characterized by a chromosomal abnormality called the Philadelphia chromosome. Targeted therapy has dramatically improved survival rates.',
    icon: '🧬',
  },
];

const symptoms = [
  { icon: '🌡️', text: 'Persistent fatigue and weakness' },
  { icon: '💉', text: 'Frequent infections and fever' },
  { icon: '🩸', text: 'Easy bruising or bleeding' },
  { icon: '🦴', text: 'Bone or joint pain' },
  { icon: '⚖️', text: 'Unexplained weight loss' },
  { icon: '🔴', text: 'Swollen lymph nodes or spleen' },
  { icon: '😰', text: 'Excessive sweating (night sweats)' },
  { icon: '🫀', text: 'Shortness of breath' },
];

const features = [
  {
    icon: '🎯',
    title: 'YOLO v8 Detection',
    desc: 'You Only Look Once — our detection model identifies and localizes each individual white blood cell in the smear with bounding-box precision in milliseconds.',
    color: 'cyan',
  },
  {
    icon: '🧠',
    title: 'ResNet-50 Classification',
    desc: 'A 50-layer deep residual network classifies each detected cell as normal or leukemic, achieving high accuracy through transfer learning on clinical datasets.',
    color: 'teal',
  },
  {
    icon: '📊',
    title: 'Risk Stratification',
    desc: 'Automatically computes leukemia ratio and assigns a 4-tier risk level: LOW, MODERATE, HIGH, or VERY HIGH — all color-coded for immediate clinical clarity.',
    color: 'orange',
  },
  {
    icon: '🔬',
    title: 'Cell-Level Insights',
    desc: 'Every detected cell gets its own confidence score, crop image, and label. Browse the full cell gallery to see exactly what the AI flagged.',
    color: 'purple',
  },
  {
    icon: '📋',
    title: 'Persistent Reports',
    desc: 'Every analysis is securely stored under your account. Review, compare, and track historical reports anytime through the history dashboard.',
    color: 'green',
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    desc: 'JWT-authenticated routes, bcrypt password hashing, and Cloudinary secure upload ensure your diagnostic data stays private and protected.',
    color: 'pink',
  },
];

const steps = [
  {
    num: '01',
    title: 'Upload Blood Smear',
    desc: 'Drag and drop a microscopy image or paste a URL. We accept JPEG and PNG up to 10 MB.',
    img: '/lab_smear.png',
  },
  {
    num: '02',
    title: 'AI Detects & Classifies',
    desc: 'YOLO locates every WBC. ResNet-50 classifies each one as normal or leukemic with a confidence score.',
    img: '/yolo_detection.png',
  },
  {
    num: '03',
    title: 'Review Full Report',
    desc: 'Explore interactive charts, a cell gallery, and a detailed risk assessment — all on your results dashboard.',
    img: '/dashboard_preview.png',
  },
];

const colorMap = {
  cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
  teal: 'from-teal-500/20 to-teal-500/5 border-teal-500/30 text-teal-400',
  orange: 'from-orange-500/20 to-orange-500/5 border-orange-500/30 text-orange-400',
  purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
  green: 'from-green-500/20 to-green-500/5 border-green-500/30 text-green-400',
  pink: 'from-pink-500/20 to-pink-500/5 border-pink-500/30 text-pink-400',
};

/* ─────────────────────────────────────────────────────────────
   HELPER: Animated counter
───────────────────────────────────────────────────────────── */
const stats = [
  { val: '400K+', label: 'New cases / year globally' },
  { val: '90%+', label: 'Survival rate with early detection' },
  { val: '<30s', label: 'AI analysis time' },
  { val: '4', label: 'Risk tiers assessed' },
];

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ══════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════ */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Ambient glow blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-cyan-500/6 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] bg-teal-500/4 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-navy-800/40 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className="animate-slide-up">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30
                              bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                AI-Powered Medical Diagnostics
              </div>

              <h1 className="text-5xl sm:text-6xl font-heading font-bold text-white leading-[1.1] mb-6">
                Detect Leukemia{' '}
                Before It<br />Advances
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
                Upload a blood smear image and receive an AI-powered analysis in seconds.
                Our YOLO + ResNet-50 pipeline detects abnormal white blood cells, computes
                leukemia ratio, and stratifies clinical risk — all with no lab required.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Link to={isAuthenticated ? '/analyze' : '/register'} className="btn-primary text-base px-8 py-4">
                  {isAuthenticated ? '🔬 Analyze Now' : '🚀 Start Free Analysis'}
                </Link>
                <a href="#platform" className="btn-secondary text-base px-8 py-4">
                  How It Works
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 text-slate-500 text-xs">
                {['🔐 JWT Secured', '☁️ Cloudinary Storage', '⚡ 30s Analysis', '📊 4-Tier Risk Scale'].map((b) => (
                  <span key={b} className="flex items-center gap-1">{b}</span>
                ))}
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative animate-fade-in hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
                <img
                  src="/ai_analysis_hero.png"
                  alt="AI leukemia analysis visualization"
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              </div>


            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          GLOBAL STATS BAR
      ══════════════════════════════════════════════ */}
      <section className="border-y border-white/5 bg-navy-900/60 backdrop-blur-sm py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-heading font-bold text-white mb-1">{s.val}</p>
              <p className="text-slate-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WHAT IS LEUKEMIA? (Education Section)
      ══════════════════════════════════════════════ */}
      <section id="leukemia" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Head */}
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">Medical Education</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
              What is Leukemia?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Understanding the disease that affects over 400,000 new patients every year worldwide.
            </p>
          </div>

          {/* Two-column intro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-5 text-slate-300 text-base leading-relaxed">
              <p>
                <span className="text-white font-semibold">Leukemia</span> is a type of blood cancer that originates
                in the bone marrow — the soft, spongy tissue inside your bones responsible for producing blood cells.
                In leukemia, the bone marrow begins producing <span className="text-red-400 font-medium">abnormal white blood cells (blasts)</span> that
                don&apos;t function normally, crowding out healthy cells.
              </p>
              <p>
                Unlike normal cells that mature and eventually die, leukemic cells do not die when they should.
                They accumulate and <span className="text-orange-400 font-medium">interfere with the production</span> of
                normal red blood cells, healthy white blood cells, and platelets — leading to anemia,
                susceptibility to infections, and clotting problems.
              </p>
              <p>
                Leukemia accounts for approximately <span className="text-cyan-400 font-semibold">3.5% of all cancer diagnoses</span>.
                Early detection through blood and bone marrow examination is the single most impactful
                factor in treatment outcomes, often increasing survival rates from under 30% to over 90%.
              </p>

              {/* Key facts */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  ['🩸', 'Blood & bone marrow origin'],
                  ['👶', '#1 childhood cancer'],
                  ['📈', '400K+ new cases/year'],
                  ['💊', 'Treatable if caught early'],
                ].map(([icon, text], i) => (
                  <div key={i} className="flex items-center gap-2 bg-navy-800/60 border border-white/8 rounded-lg p-3">
                    <span className="text-xl">{icon}</span>
                    <span className="text-slate-300 text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Blood cells image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500/30 to-teal-500/10 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/blood_cells.png"
                  alt="Blood cells under microscope showing normal and leukemic cells"
                  className="w-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent p-5">
                  <p className="text-slate-300 text-sm font-medium">
                    🔬 Blood smear under microscope showing normal RBCs, WBCs, and abnormal leukemic blasts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Leukemia Progression Illustration */}
          <div className="card overflow-hidden mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">Disease Mechanism</p>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  How Leukemia Develops
                </h3>
                <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                  <p>
                    In healthy bone marrow, stem cells differentiate into mature blood cells through a tightly
                    regulated process. A genetic mutation — often caused by environmental factors, radiation,
                    or chromosomal abnormalities — disrupts this process.
                  </p>
                  <p>
                    The mutated cell <span className="text-red-400">replicates uncontrollably</span>, flooding
                    the bloodstream with immature, non-functional blasts. As these cells multiply, they push
                    out normal cell production.
                  </p>
                  <p>
                    The result: <span className="text-orange-400">anemia</span> (too few red cells),
                    <span className="text-yellow-400"> immunosuppression</span> (too few working white cells),
                    and <span className="text-red-400"> bleeding risks</span> (too few platelets).
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {['Genetic Mutation → Blast Proliferation', 'Normal Cells Crowded Out', 'Organ & System Failure'].map((s, i) => (
                      <span key={i} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-full">
                        {i + 1}. {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src="/leukemia_progression.png"
                  alt="Leukemia progression from healthy to leukemic bone marrow"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Types of Leukemia */}
          <div className="mb-4">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3 text-center">Classification</p>
            <h3 className="text-3xl font-heading font-bold text-white text-center mb-10">
              The 4 Major Types of Leukemia
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {leukemiaTypes.map((type, i) => {
                const colors = colorMap[type.color] || colorMap.cyan;
                return (
                  <div
                    key={i}
                    className={`bg-gradient-to-br ${colors} border rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-4xl flex-shrink-0">{type.icon}</span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h4 className="text-white font-heading font-semibold">{type.name}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${colors} font-medium`}>
                            {type.tag}
                          </span>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{type.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SYMPTOMS SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-20 px-4 bg-navy-900/40">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-red-400 text-sm font-medium uppercase tracking-widest mb-3">Warning Signs</p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
                Common <span className="text-red-400">Symptoms</span> of Leukemia
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Leukemia symptoms are often subtle and can mimic common illnesses, making early diagnosis
                challenging without proper blood testing. Recognizing the combination of these signs is critical.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {symptoms.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-red-500/5 border border-red-500/15 rounded-xl p-3
                               hover:border-red-400/30 hover:bg-red-500/10 transition-all duration-200"
                  >
                    <span className="text-xl flex-shrink-0">{s.icon}</span>
                    <span className="text-slate-300 text-sm">{s.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <p className="text-yellow-400 text-sm font-medium mb-1">⚠️ Important Notice</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  These symptoms can indicate many conditions. This platform is an educational tool to
                  support early screening — always confirm with a licensed hematologist or oncologist.
                </p>
              </div>
            </div>

            {/* Lab image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-red-500/20 to-orange-500/10 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-red-500/15">
                <img
                  src="/lab_smear.png"
                  alt="Laboratory blood smear preparation"
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <p className="text-white font-semibold mb-1">Blood Smear Microscopy</p>
                    <p className="text-slate-400 text-sm">The gold standard for initial leukemia screening</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          PLATFORM SECTION
      ══════════════════════════════════════════════ */}
      <section id="platform" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">The Platform</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
              What HemaView AI Does
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              A complete end-to-end AI diagnostic pipeline — from raw blood smear image to
              clinical risk report in under 30 seconds.
            </p>
          </div>

          {/* Platform overview: image + text */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500/25 to-purple-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20">
                <img
                  src="/yolo_detection.png"
                  alt="YOLO AI detection identifying white blood cells"
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent flex items-end p-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-cyan-400 inline-block" />
                      <span className="text-cyan-300 text-xs font-medium">Cyan boxes = Normal cells</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-red-400 inline-block" />
                      <span className="text-red-300 text-xs font-medium">Red boxes = Leukemic blasts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <h3 className="text-3xl font-heading font-bold text-white">
                Two Models, One Pipeline
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: '1',
                    title: 'YOLO — Cell Detection',
                    body: 'YOLO (You Only Look Once) scans the entire blood smear in a single forward pass, drawing precise bounding boxes around every white blood cell detected. This gives us an exact cell count and positions.',
                    color: 'cyan',
                  },
                  {
                    step: '2',
                    title: 'ResNet-50 — Cell Classification',
                    body: 'Each cropped cell region is passed through a 50-layer Residual Network fine-tuned on labeled leukemia datasets. It outputs a binary classification (normal / leukemic) with a confidence probability.',
                    color: 'teal',
                  },
                  {
                    step: '3',
                    title: 'Risk Engine — Report Generation',
                    body: 'The leukemia ratio (leukemic ÷ total) is computed and mapped to one of four risk tiers. A structured report is saved to MongoDB and returned as an interactive dashboard.',
                    color: 'orange',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-navy-800/50 border border-white/8 rounded-xl hover:border-cyan-500/20 transition-colors">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-${item.color}-500/30 to-${item.color}-500/10 flex items-center justify-center border border-${item.color}-500/30`}>
                      <span className={`text-${item.color}-400 font-bold text-sm`}>{item.step}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-white text-center mb-8">Platform Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((f, i) => {
                const fc = colorMap[f.color] || colorMap.cyan;
                return (
                  <div
                    key={i}
                    className={`bg-gradient-to-br ${fc} border rounded-2xl p-6 hover:scale-[1.03] transition-all duration-300 group`}
                  >
                    <span className="text-4xl mb-4 block">{f.icon}</span>
                    <h4 className="text-white font-heading font-semibold text-lg mb-2">
                      {f.title}
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          HOW IT WORKS — 3 STEPS
      ══════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 px-4 bg-navy-900/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">Workflow</p>
            <h2 className="text-4xl font-heading font-bold text-white mb-4">
              Get Results in 3 Simple Steps
            </h2>
          </div>

          <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/40 to-transparent z-10 -translate-y-1/2" style={{ width: 'calc(100% - 2rem)' }} />
                )}
                <div className="card overflow-hidden hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300">
                  {/* Step image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={step.img}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                    {/* Step number badge */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-heading font-bold text-sm">{step.num}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          DASHBOARD PREVIEW SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest">Results Dashboard</p>
              <h2 className="text-4xl font-heading font-bold text-white">
                Rich Data Visualizations,<br />
                Zero Complexity
              </h2>
              <p className="text-slate-400 leading-relaxed">
                After each analysis, your results page shows a comprehensive interactive dashboard.
                No medical jargon — just clear, color-coded data you can act on immediately.
              </p>
              <ul className="space-y-3">
                {[
                  '🍩 Doughnut chart: normal vs leukemic cell split',
                  '📊 Bar chart: per-cell confidence scores',
                  '🖼️ Cell gallery: every detected cell with its crop image',
                  '🏥 4-tier risk badge: LOW → MODERATE → HIGH → VERY HIGH',
                  '📋 Full report saved to your history for future reference',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to={isAuthenticated ? '/analyze' : '/register'} className="btn-primary inline-flex mt-4">
                {isAuthenticated ? '🔬 Try It Now' : '🚀 Create Free Account'}
              </Link>
            </div>

            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-br from-cyan-500/20 via-teal-500/10 to-purple-500/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
                <img
                  src="/dashboard_preview.png"
                  alt="LeukemiaAI results dashboard with charts and cell gallery"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CTA FINAL SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/8 via-transparent to-teal-500/8" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="card p-12 lg:p-16 border-cyan-500/20 shadow-2xl shadow-cyan-500/5">
            <span className="text-6xl mb-6 block">🩺</span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
              Early Detection Saves Lives
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              With a 90%+ survival rate when caught early, blood smear analysis is one of the most
              powerful tools in leukemia diagnostics. Start your AI-powered screen in seconds.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to={isAuthenticated ? '/analyze' : '/register'}
                className="btn-primary text-lg px-10 py-4"
              >
                {isAuthenticated ? '🔬 Analyze Now' : '🚀 Get Started — Free'}
              </Link>
              {!isAuthenticated && (
                <Link to="/login" className="btn-secondary text-lg px-10 py-4">
                  Sign In
                </Link>
              )}
            </div>
            <p className="text-slate-600 text-xs mt-8">
              For research and educational purposes only. Not a substitute for professional medical diagnosis.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="border-t border-white/5 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <span className="text-white text-sm font-bold">L</span>
              </div>
              <div>
                <p className="text-white font-heading font-semibold">LeukemiaAI</p>
                <p className="text-slate-600 text-xs">AI-Powered Blood Cancer Detection</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-slate-500 text-sm">
              <a href="#leukemia" className="hover:text-cyan-400 transition-colors">About Leukemia</a>
              <a href="#platform" className="hover:text-cyan-400 transition-colors">Platform</a>
              <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
              <Link to="/register" className="hover:text-cyan-400 transition-colors">Sign Up</Link>
            </div>
            <p className="text-slate-600 text-xs text-center">
              © 2026 LeukemiaAI — Educational use only
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

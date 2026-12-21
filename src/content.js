// Single source of truth for all site copy, projects, links, and metadata.

export const PROFILE = {
  name: 'Kelvin Nabil Anshary',
  role: 'Software & IoT Engineer',
  email: 'kelvinanshary@gmail.com',
  github: 'https://github.com/Davinchii53',
  githubLabel: 'github.com/Davinchii53',
  linkedin: 'https://www.linkedin.com/in/kelvin-anshary-062b84329/',
  linkedinLabel: 'in/kelvin-anshary-062b84329',
  location: 'Bandung, Indonesia',
  campus: 'BINUS University, Bandung (B28)',
};

export const HERO_META = [
  { label: 'Based in', value: 'Bandung, Indonesia' },
  { label: 'Focus', value: 'Full-stack web, IoT & AI systems' },
  { label: 'Status', value: 'Open to internships & junior roles', status: true },
];

export const ABOUT_FACTS = [
  { label: 'Degree', value: 'B.Sc. Computer Science (IoT major)' },
  { label: 'Campus', value: 'BINUS University, Bandung (B28)' },
  { label: 'Portfolio', value: '8 shipped projects · 4 live web apps' },
  { label: 'Research', value: 'RAG chunking study (Llama 3.1 8B)' },
];

export const STACK = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    group: 'Backend & Cloud',
    items: ['Node.js', 'Supabase', 'MySQL', 'Cloudflare Workers', 'D1 / SQLite'],
  },
  {
    group: 'AI & Systems',
    items: ['Python', 'PyTorch', 'CUDA', 'OpenCV', 'MediaPipe', 'LangChain', 'Chroma', 'Ollama'],
  },
  {
    group: 'IoT & Hardware',
    items: ['ESP32', 'C++ / Arduino', 'MQTT', 'I2C / ToF Sensors', 'I2S Audio'],
  },
];

export const ENGINEERING_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Systems & Benchmarking',
    detail: 'Measured GPU concurrency, VRAM ablations, and OOM recovery across 3-trial Kaggle Tesla T4 runs.',
  },
  {
    index: '02',
    title: 'Privacy-First IoT',
    detail: 'Edge processing on ESP32 hardware with offline RAM buffering, hysteresis filtering, and real-time MQTT telemetry.',
  },
  {
    index: '03',
    title: 'Full-Stack Delivery',
    detail: 'Production deployments on Vercel and GitHub Pages with Row Level Security, optimistic UI, and clean accessibility.',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & Systems',
  'IoT & Hardware',
  'Full-Stack Web',
];

// All descriptions, highlights, stacks, and metrics come directly from each repository and benchmark run.
export const PROJECTS = [
  {
    id: 'multi-task-inference',
    title: 'Multi-Task Batch Image Inference',
    category: 'AI & Systems',
    kind: 'OS & ML Systems',
    featured: true,
    summary:
      'Priority-scheduled ResNet-50 batch inference pipeline built to study Linux scheduling, CUDA streams, 5-stage VRAM optimization, and fault recovery on a single GPU.',
    highlights: [
      'Non-preemptive PriorityQueue threads cut high-priority avg latency by 82.2% (233 ms vs. 1,309 ms FIFO) while using 551 MB less VRAM than spawned processes',
      '5-stage ablation (inference_mode, FP16 AMP, batch_size=64) reduces peak allocated VRAM by 94.4% (10.7 GB to 597 MB) and lifts throughput by 90.3%',
      'Semaphore(2) throttling isolates corrupt files (256/256 valid) and automatic batch halving (512 to 256) recovers live from real CUDA OOM errors',
    ],
    metrics: [
      { label: 'HP Latency', value: '5.61x faster' },
      { label: 'Peak VRAM', value: '-94.4%' },
      { label: 'Throughput', value: '569 img/s' },
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'ResNet-50', 'Linux'],
    visual: 'inference-benchmark',
    repo: 'https://github.com/Davinchii53/Multi-Task-Batch-Image-Inference',
  },
  {
    id: 'smart-kos',
    title: 'Smart Kos Quiet Hours Monitor',
    category: 'IoT & Hardware',
    kind: 'IoT & Web System',
    featured: true,
    summary:
      'Privacy-first acoustic monitoring dashboard for boarding houses, pairing real-time MQTT telemetry from an ESP32 + INMP441 microphone with fault-tolerant offline buffering.',
    highlights: [
      'Edge-only audio processing: raw sound is never recorded or streamed, only numeric dB summaries and breach metadata',
      'Sustained-breach filtering ignores claps and door clicks, firing alerts only at 60.0 dB or above for 3+ continuous seconds',
      'Circular RAM buffer queues readings during Wi-Fi drops and merges them chronologically on reconnect with Morning/Night circadian theming',
    ],
    metrics: [
      { label: 'Alert Gate', value: '60 dB / 3s' },
      { label: 'Telemetry', value: '2s MQTT' },
      { label: 'Privacy', value: 'No raw audio' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'MQTT.js', 'ESP32'],
    image: '/images/smart-kos.webp',
    imageWidth: 1024,
    imageHeight: 576,
    imageAlt: 'Smart Kos Quiet Hours Monitor live dashboard displaying decibel gauge, acoustic timeline, and breach journal',
    url: 'iot-dashboard-iota-two.vercel.app',
    live: 'https://iot-dashboard-iota-two.vercel.app',
    repo: 'https://github.com/Davinchii53/IoT-architect-dashboard',
  },
  {
    id: 'visiondraw',
    title: 'VisionDraw',
    category: 'AI & Systems',
    kind: 'Edge AI & IoT · Collab',
    featured: true,
    summary:
      'Hands-free virtual drawing system combining MediaPipe hand tracking, classical OpenCV preprocessing, an INT8-quantized SketchCNN, and a live MQTT telemetry dashboard.',
    highlights: [
      'Tracks index and middle finger gestures in real time with exponential smoothing, brush sizing, eraser mode, and PNG export',
      'INT8 static post-training quantization shrinks SketchCNN from 327.1 KB to 124.7 KB while holding 97.7% accuracy at 0.84 ms CPU latency',
      'WebSocket MQTT dashboard displays edge FPS, CPU/RAM metrics, recognized shape events, and remote canvas/toggle controls',
    ],
    metrics: [
      { label: 'INT8 Accuracy', value: '97.7%' },
      { label: 'Model Size', value: '124.7 KB' },
      { label: 'CPU Latency', value: '0.84 ms' },
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'PyTorch', 'MQTT'],
    image: '/images/visiondraw.webp',
    imageWidth: 1024,
    imageHeight: 576,
    imageAlt: 'VisionDraw Edge IoT Dashboard showing MQTT connection controls, edge telemetry cards, and remote actions',
    url: 'visiondraw-iotdashboard.vercel.app',
    live: 'https://visiondraw-iotdashboard.vercel.app',
    repo: 'https://github.com/deasptrmdn/VisionDraw',
  },
  {
    id: 'haptic-cube',
    title: 'IoT Haptic Navigation Cube',
    category: 'IoT & Hardware',
    kind: 'Embedded Hardware',
    featured: false,
    summary:
      'Handheld ESP32 assistive device that maps Front, Left, and Right Time-of-Flight laser distance readings into directional coin-motor haptic cues.',
    highlights: [
      'Reassigns three VL53L0X sensors sharing default I2C address 0x29 to 0x30, 0x31, and 0x32 via sequential XSHUT boot logic (no multiplexer)',
      'Hysteresis thresholds (ON < 100 mm, OFF > 150 mm) stop vibration motors from flickering near obstacle boundaries',
      'Self-contained power subsystem with 18650 Li-ion cell, TP4056 charging/protection, and MT3608 5.0 V boost regulation',
    ],
    stack: ['C++', 'ESP32', 'VL53L0X ToF', 'I2C', 'L9110S'],
    visual: 'haptic-schematic',
    repo: 'https://github.com/Davinchii53/IoT-HapticCubeNav',
  },
  {
    id: 'rag-chunking-study',
    title: 'RAG Text Chunking Study',
    category: 'AI & Systems',
    kind: 'LLM Research Paper',
    featured: false,
    summary:
      'Controlled BINUS Research Methodology study comparing Fixed-size, Semantic, Hierarchical, and Hybrid chunking on an IoT textbook using self-hosted Llama 3.1 (8B) and RAGAS.',
    highlights: [
      'Single-variable end-to-end comparison with Chroma, all-MiniLM-L6-v2 embeddings, and zero commercial API dependency',
      'Hybrid chunking (ParentDocumentRetriever + AbsoluteSemanticChunker) led every metric: 0.7970 Faithfulness, 0.7848 Relevance, 1.0000 Precision, 0.9290 Recall',
      'Publishes full experiment pipelines, 10-question reference benchmark, and explicit methodological limitations',
    ],
    stack: ['Python', 'LangChain', 'Chroma', 'Llama 3.1 8B', 'RAGAS'],
    visual: 'rag-chart',
    repo: 'https://github.com/Davinchii53/Research_LLM_Methodology',
  },
  {
    id: 'helper-assistant',
    title: 'Helper',
    category: 'AI & Systems',
    kind: 'Local-First Desktop AI',
    featured: false,
    summary:
      'Open-source, MIT-licensed push-to-talk Windows assistant that transcribes speech locally with faster-whisper, launches apps, saves Markdown notes, and gates automations behind opt-in safety.',
    highlights: [
      'Listens only while Right Shift is held and runs English transcription locally on the Whisper base.en model',
      'Shell automations stay disabled by default (HELPER_ENABLE_AUTOMATIONS=1) and require interactive confirmation per command',
      'Lazy hardware imports allow hardware-independent unit tests verified continuously on Windows via GitHub Actions',
    ],
    stack: ['Python', 'faster-whisper', 'Edge TTS', 'CLI', 'GitHub Actions'],
    visual: 'helper-pipeline',
    repo: 'https://github.com/Davinchii53/Helper-public',
  },
  {
    id: 'davinchii-lounge',
    title: 'Davinchii Lounge',
    category: 'Full-Stack Web',
    kind: 'Full-Stack Web App',
    featured: false,
    summary:
      'Gaming lounge management system with dual Customer and Admin dashboards, live session tracking, F&B ordering, and Supabase Realtime synchronization.',
    highlights: [
      'Live Supabase subscriptions sync customer balances, pod states, and kitchen order queues across every open screen',
      'Optimistic local state masks ~2-second server round-trips for instant session engagement and order placement',
      'Includes Row Level Security, staff role provisioning, and custom 3D WebGL shader optimized for laptop GPUs',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    image: '/images/lounge.webp',
    imageWidth: 960,
    imageHeight: 540,
    imageAlt: 'Davinchii Lounge admin dashboard showing active pod metrics and pending kitchen orders',
    url: 'davinchii-lounge.vercel.app',
    live: 'https://davinchii-lounge.vercel.app',
    repo: 'https://github.com/Davinchii53/Davinchii-lounge',
  },
  {
    id: 'cafe-aesthetic',
    title: 'Cafe Aesthetic (TPANG.)',
    category: 'Full-Stack Web',
    kind: 'Front-End Website',
    featured: false,
    summary:
      'Responsive commercial cafe storefront demonstrating clean layout craft, vanilla JavaScript state handling, and frictionless ordering flows without heavy frameworks.',
    highlights: [
      'Category-filtered menu built in zero-dependency vanilla JavaScript',
      'Order-ahead shopping cart that generates pre-filled WhatsApp checkout messages',
      'Venue booking form with dynamically generated time-slot grids and validation',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/cafe.webp',
    imageWidth: 1280,
    imageHeight: 720,
    imageAlt: 'Cafe Aesthetic storefront landing page displaying Brewed for the Night hero banner',
    url: 'davinchii53.github.io/project_website',
    live: 'https://davinchii53.github.io/project_website/',
    repo: 'https://github.com/Davinchii53/project_website',
  },
];

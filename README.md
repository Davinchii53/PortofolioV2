# Kelvin Nabil Anshary | Portfolio

Personal portfolio website: [kelvinanshary.my.id](https://www.kelvinanshary.my.id/)

## Tech Stack
- React 19 + Vite 8
- Framer Motion
- Custom WebGL fragment shader (no `three.js` dependency) with static CSS fallback

## Projects Featured
1. **Multi-Task Batch Image Inference** — Priority-scheduled ResNet-50 GPU pipeline, 5-stage VRAM ablation, OOM recovery (`Python`, `PyTorch`, `CUDA`)
2. **Smart Kos Quiet Hours Monitor** — Privacy-first ESP32 acoustic telemetry dashboard (`React`, `TypeScript`, `MQTT.js`, `ESP32`) — [Live](https://iot-dashboard-iota-two.vercel.app)
3. **VisionDraw** — Hand-gesture virtual drawing + INT8 SketchCNN + MQTT dashboard (`Python`, `OpenCV`, `MediaPipe`, `PyTorch`) — [Live](https://visiondraw-iotdashboard.vercel.app)
4. **IoT Haptic Navigation Cube** — 3× VL53L0X ToF laser sensors + L9110S haptics (`C++`, `ESP32`, `I2C`)
5. **RAG Text Chunking Study** — Controlled comparison on Llama 3.1 (8B) with RAGAS (`Python`, `LangChain`, `Chroma`, `Ollama`)
6. **Helper** — Local-first push-to-talk Windows assistant (`Python`, `faster-whisper`, `Edge TTS`)
7. **Davinchii Lounge** — Gaming lounge platform with dual dashboards & Supabase Realtime (`Next.js`, `TypeScript`, `Supabase`) — [Live](https://davinchii-lounge.vercel.app)
8. **Cafe Aesthetic (TPANG.)** — Responsive cafe storefront with WhatsApp checkout (`HTML`, `CSS`, `JavaScript`) — [Live](https://davinchii53.github.io/project_website/)

## Editing Content
All copy, links, metrics, and project entries live in `src/content.js`. Visual tokens and type scale live at the top of `src/index.css`.

## Local Development
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment
Hosted on Vercel. Pushing to `main` deploys to production; feature branches get preview deployments.

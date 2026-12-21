// Bespoke dark-mode engineering visuals grounded in verified repo benchmarks and hardware docs.

const InferenceBenchmarkVisual = () => {
  const rows = [
    { label: 'Exp 2A · FIFO Threads', latency: 1308.94, display: '1,309 ms', vram: '1,548 MB', best: false },
    { label: 'Exp 2B · Spawn Processes', latency: 854.68, display: '855 ms', vram: '2,143 MB', best: false },
    { label: 'Exp 2A · Priority Threads', latency: 233.37, display: '233 ms', vram: '1,592 MB', best: true },
  ];
  const maxLatency = 1350;

  return (
    <div className="evisual" role="img" aria-label="Kaggle Tesla T4 benchmark comparing FIFO threads (1309 ms), Spawn processes (855 ms), and Priority threads (233 ms) plus 5-stage VRAM reduction from 10.7 GB to 597 MB.">
      <div className="evisual-head">
        <span className="evisual-kicker">Kaggle Tesla T4 · 3-Trial Mean</span>
        <span className="evisual-badge">ResNet-50 · 1,200 images</span>
      </div>

      <div className="evisual-group">
        <p className="evisual-sub">High-Priority Avg Latency (lower is better)</p>
        <div className="bar-list">
          {rows.map((r) => (
            <div key={r.label} className="bar-row">
              <div className="bar-meta">
                <span className={r.best ? 'bar-name is-best' : 'bar-name'}>{r.label}</span>
                <span className="bar-val">
                  {r.display} <span className="bar-dim">· {r.vram}</span>
                </span>
              </div>
              <div className="bar-track">
                <div
                  className={r.best ? 'bar-fill is-accent' : 'bar-fill'}
                  style={{ width: `${Math.round((r.latency / maxLatency) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="evisual-split">
        <div className="evisual-stat">
          <span className="evisual-stat-label">Stage 1 → 4 VRAM</span>
          <span className="evisual-stat-value">10.7 GB → 597 MB</span>
          <span className="evisual-stat-note">-94.4% peak allocated</span>
        </div>
        <div className="evisual-stat">
          <span className="evisual-stat-label">Fault Recovery</span>
          <span className="evisual-stat-value">512 → 256 batch</span>
          <span className="evisual-stat-note">Auto OOM recovery · 256/256 valid</span>
        </div>
      </div>
    </div>
  );
};

const HapticSchematicVisual = () => (
  <div className="evisual evisual-compact" role="img" aria-label="ESP32 hardware architecture linking three VL53L0X laser sensors at I2C addresses 0x30, 0x31, 0x32, an L9110S motor driver powering Front, Left, and Right coin motors, and an 18650 TP4056 MT3608 5V power rail.">
    <div className="evisual-head">
      <span className="evisual-kicker">Hardware Topology</span>
      <span className="evisual-badge">ESP32 · I2C + XSHUT</span>
    </div>

    <div className="schematic-grid">
      <div className="schematic-col">
        <div className="node">
          <span className="node-title">VL53L0X Front</span>
          <span className="node-meta">XSHUT 25 · 0x30</span>
        </div>
        <div className="node">
          <span className="node-title">VL53L0X Left</span>
          <span className="node-meta">XSHUT 26 · 0x31</span>
        </div>
        <div className="node">
          <span className="node-title">VL53L0X Right</span>
          <span className="node-meta">XSHUT 27 · 0x32</span>
        </div>
      </div>

      <div className="schematic-mid">
        <div className="node node-core">
          <span className="node-title">ESP32 NodeMCU</span>
          <span className="node-meta">SDA 21 · SCL 22</span>
          <span className="node-chip">ON &lt;100 mm · OFF &gt;150 mm</span>
        </div>
        <div className="node node-power">
          <span className="node-meta">18650 → TP4056 → MT3608 (5V)</span>
        </div>
      </div>

      <div className="schematic-col">
        <div className="node">
          <span className="node-title">Front Motor</span>
          <span className="node-meta">L9110S · GPIO 16/17</span>
        </div>
        <div className="node">
          <span className="node-title">Left Motor</span>
          <span className="node-meta">L9110S · GPIO 18/19</span>
        </div>
        <div className="node">
          <span className="node-title">Right Motor</span>
          <span className="node-meta">L9110S · GPIO 12/13</span>
        </div>
      </div>
    </div>
  </div>
);

const RagChartVisual = () => {
  const strategies = [
    { name: 'Fixed-size', f: 0.5717, r: 0.5446, p: 0.8667, rec: 0.78, best: false },
    { name: 'Semantic', f: 0.7006, r: 0.6396, p: 0.9667, rec: 0.9, best: false },
    { name: 'Hierarchical', f: 0.6958, r: 0.7016, p: 0.9333, rec: 0.905, best: false },
    { name: 'Hybrid', f: 0.797, r: 0.7848, p: 1.0, rec: 0.929, best: true },
  ];

  return (
    <div className="evisual evisual-compact" role="img" aria-label="RAGAS benchmark comparison showing Hybrid chunking achieving 0.797 Faithfulness, 0.785 Answer Relevance, 1.000 Context Precision, and 0.929 Context Recall.">
      <div className="evisual-head">
        <span className="evisual-kicker">RAGAS Mean Scores (n=10)</span>
        <span className="evisual-badge">Llama 3.1 8B · Ollama</span>
      </div>

      <div className="rag-table">
        <div className="rag-row rag-header">
          <span>Strategy</span>
          <span>Faith.</span>
          <span>Rel.</span>
          <span>Prec.</span>
          <span>Recall</span>
        </div>
        {strategies.map((s) => (
          <div key={s.name} className={`rag-row${s.best ? ' is-best' : ''}`}>
            <span className="rag-name">{s.name}</span>
            <span>{s.f.toFixed(3)}</span>
            <span>{s.r.toFixed(3)}</span>
            <span>{s.p.toFixed(3)}</span>
            <span>{s.rec.toFixed(3)}</span>
          </div>
        ))}
      </div>

      <div className="rag-bars">
        {strategies.map((s) => {
          const avg = ((s.f + s.r + s.p + s.rec) / 4) * 100;
          return (
            <div key={s.name} className="rag-bar-item">
              <div className="rag-bar-track">
                <div className={`rag-bar-fill${s.best ? ' is-accent' : ''}`} style={{ width: `${avg.toFixed(1)}%` }} />
              </div>
              <span className="rag-bar-label">{s.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const HelperPipelineVisual = () => {
  const steps = [
    { step: '01', title: 'Right Shift', desc: 'Push-to-talk capture' },
    { step: '02', title: 'faster-whisper', desc: 'Local base.en STT' },
    { step: '03', title: 'Command Router', desc: 'Apps, search & notes' },
    { step: '04', title: 'Safety Gate', desc: 'Opt-in + confirm' },
  ];

  return (
    <div className="evisual evisual-compact" role="img" aria-label="Helper local-first push-to-talk pipeline: Right Shift capture, faster-whisper local STT, rule-based command router, and opt-in confirmed automation safety gate.">
      <div className="evisual-head">
        <span className="evisual-kicker">Local-First Voice Pipeline</span>
        <span className="evisual-badge">MIT · Windows CI</span>
      </div>

      <div className="pipeline-grid">
        {steps.map((item) => (
          <div key={item.step} className="pipeline-step">
            <span className="pipeline-idx">{item.step}</span>
            <span className="pipeline-title">{item.title}</span>
            <span className="pipeline-desc">{item.desc}</span>
          </div>
        ))}
      </div>

      <div className="pipeline-foot">
        <span><code>HELPER_ENABLE_AUTOMATIONS=0</code> by default</span>
        <span><code>--no-speech</code> offline mode</span>
      </div>
    </div>
  );
};

export const ProjectVisual = ({ kind }) => {
  switch (kind) {
    case 'inference-benchmark':
      return <InferenceBenchmarkVisual />;
    case 'haptic-schematic':
      return <HapticSchematicVisual />;
    case 'rag-chart':
      return <RagChartVisual />;
    case 'helper-pipeline':
      return <HelperPipelineVisual />;
    default:
      return null;
  }
};

export default ProjectVisual;

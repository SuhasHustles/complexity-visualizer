import React, { useState, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine, ReferenceDot
} from 'recharts';
import { Settings2, ToggleLeft, ToggleRight, Code2, Activity, Sigma } from 'lucide-react';

const COMPLEXITIES = {
  O1:    { label: 'O(1)',        color: '#22c55e', fn: () => 1 },
  Olog:  { label: 'O(log n)',    color: '#3b82f6', fn: (n) => (n <= 1 ? 0 : Math.log2(n)) },
  On:    { label: 'O(n)',        color: '#eab308', fn: (n) => n },
  Onlog: { label: 'O(n log n)',  color: '#f97316', fn: (n) => (n <= 1 ? 0 : n * Math.log2(n)) },
  On2:   { label: 'O(n^2)',      color: '#ef4444', fn: (n) => Math.pow(n, 2) },
};

const SCENARIOS = {
  search: {
    label: 'Search Problem (Linear vs Binary)',
    highlight: ['On', 'Olog'],
    code: {
      left: {
        title: 'Linear Search — O(n)',
        lang: 'python',
        snippet: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
      },
      right: {
        title: 'Binary Search — O(log n)',
        lang: 'python',
        snippet: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      },
    },
  },
  sorting: {
    label: 'Sorting Problem (Merge Sort vs Bubble Sort)',
    highlight: ['Onlog', 'On2'],
    code: {
      left: {
        title: 'Bubble Sort — O(n^2)',
        lang: 'cpp',
        snippet: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1])
                std::swap(arr[j], arr[j + 1]);
}`,
      },
      right: {
        title: 'Merge Sort — O(n log n)',
        lang: 'cpp',
        snippet: `void mergeSort(int arr[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`,
      },
    },
  },
  matrix: {
    label: 'Matrix Traversal (Single Pass vs Nested Pass)',
    highlight: ['On', 'On2'],
    code: {
      left: {
        title: 'Single Row Scan — O(n)',
        lang: 'cpp',
        snippet: `int sumRow(int row[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++)
        total += row[i];
    return total;
}`,
      },
      right: {
        title: 'Full Matrix Scan — O(n^2)',
        lang: 'cpp',
        snippet: `int sumMatrix(int mat[][N], int n) {
    int total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            total += mat[i][j];
    return total;
}`,
      },
    },
  },
};

function formatOps(val) {
  if (!isFinite(val)) return '—';
  if (val >= 1e9) return (val / 1e9).toFixed(2) + 'B';
  if (val >= 1e6) return (val / 1e6).toFixed(2) + 'M';
  if (val >= 1e3) return (val / 1e3).toFixed(2) + 'K';
  if (val < 1) return val.toFixed(2);
  return Math.round(val).toLocaleString();
}

function CodePanel({ block }) {
  return (
    <div className="bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden flex-1 min-w-0">
      <div className="px-3 py-2 bg-zinc-800/60 border-b border-zinc-700 text-xs font-semibold text-zinc-300 truncate">
        {block.title}
      </div>
      <pre className="p-3 text-[11px] leading-relaxed overflow-x-auto text-zinc-300 font-mono">
        <code>{block.snippet}</code>
      </pre>
    </div>
  );
}

export default function App() {
  const [n, setN] = useState(50);
  const [highScale, setHighScale] = useState(false);
  const [enabled, setEnabled] = useState({
    O1: false, Olog: true, On: true, Onlog: false, On2: false,
  });
  const [scenario, setScenario] = useState('search');

  const maxN = highScale ? 100000 : 1000;
  const sliderMax = highScale ? 100000 : 1000;

  // clamp n if scale changes
  React.useEffect(() => {
    if (n > maxN) setN(maxN);
  }, [maxN]); // eslint-disable-line

  const data = useMemo(() => {
    const points = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      let x;
      if (i === steps) x = maxN;
      else x = Math.max(1, Math.round((maxN / steps) * i));
      const point = { n: x };
      Object.entries(COMPLEXITIES).forEach(([key, cfg]) => {
        if (enabled[key]) point[key] = cfg.fn(x);
      });
      points.push(point);
    }
    // ensure current N is included for the reference dot accuracy
    return points;
  }, [maxN, enabled]);

  const currentValues = useMemo(() => {
    const vals = {};
    Object.entries(COMPLEXITIES).forEach(([key, cfg]) => {
      vals[key] = cfg.fn(n);
    });
    return vals;
  }, [n]);

  const toggleComplexity = (key) => {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeScenario = SCENARIOS[scenario];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 flex items-center gap-3">
          <span>📊</span>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">
              Interactive Asymptotic Complexity Visualizer
            </h1>
            <p className="text-zinc-400 text-sm">
              Compare Big-O growth rates and theoretical operation counts in real time.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN */}
          <div className="space-y-5">
            {/* Controls Panel */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
                <span>⚙️</span> Controls
              </div>

              {/* N Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-zinc-300 font-medium">
                    Input Size (N)
                  </label>
                  <span className="text-sm font-mono bg-zinc-800 px-2 py-0.5 rounded text-yellow-400">
                    N = {n.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={sliderMax}
                  step={1}
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-xs text-zinc-500 mt-1">
                  <span>1</span>
                  <span>{sliderMax.toLocaleString()}</span>
                </div>
              </div>

              {/* Scale Toggle */}
              <div className="flex items-center justify-between bg-zinc-800/50 rounded-lg p-3">
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {highScale ? 'Massive Scale' : 'Low Scale'}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {highScale ? 'N up to 100,000' : 'N up to 1,000'}
                  </p>
                </div>
                <button
                  onClick={() => setHighScale((s) => !s)}
                  className="text-zinc-300 hover:text-yellow-400 transition-colors"
                  aria-label="Toggle scale"
                >
                  {highScale ? <span>ON</span> : <span>OFF</span>}
                </button>
              </div>

              {/* Complexity Toggles */}
              <div>
                <p className="text-sm text-zinc-300 font-medium mb-2">Complexity Curves</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(COMPLEXITIES).map(([key, cfg]) => {
                    const active = enabled[key];
                    return (
                      <button
                        key={key}
                        onClick={() => toggleComplexity(key)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
                        style={{
                          borderColor: cfg.color,
                          backgroundColor: active ? cfg.color + '33' : 'transparent',
                          color: active ? cfg.color : '#71717a',
                        }}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scenario Dropdown */}
              <div>
                <label className="text-sm text-zinc-300 font-medium mb-2 block">
                  Preset Scenario
                </label>
                <select
                  value={scenario}
                  onChange={(e) => setScenario(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  {Object.entries(SCENARIOS).map(([key, s]) => (
                    <option key={key} value={key}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Code Panel */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300 mb-3">
                <span>💻</span> Scenario Code Comparison
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <CodePanel block={activeScenario.code.left} />
                <CodePanel block={activeScenario.code.right} />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-5">
            {/* Chart */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <h2 className="text-sm font-semibold text-zinc-300 mb-3">
                Growth Rate Comparison
              </h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
                    <XAxis
                      dataKey="n"
                      stroke="#a1a1aa"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => formatOps(v)}
                    />
                    <YAxis
                      stroke="#a1a1aa"
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v) => formatOps(v)}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                      labelStyle={{ color: '#e4e4e7' }}
                      formatter={(value, name) => [formatOps(value), COMPLEXITIES[name]?.label || name]}
                      labelFormatter={(l) => `N = ${Number(l).toLocaleString()}`}
                    />
                    <Legend
                      formatter={(value) => COMPLEXITIES[value]?.label || value}
                      wrapperStyle={{ fontSize: '12px' }}
                    />
                    {Object.entries(COMPLEXITIES).map(([key, cfg]) =>
                      enabled[key] ? (
                        <Line
                          key={key}
                          type="monotone"
                          dataKey={key}
                          name={key}
                          stroke={cfg.color}
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive={false}
                        />
                      ) : null
                    )}
                    <ReferenceLine
                      x={n}
                      stroke="#fafafa"
                      strokeDasharray="4 4"
                      strokeOpacity={0.6}
                      label={{ value: `N=${n}`, position: 'top', fill: '#fafafa', fontSize: 11 }}
                    />
                    {Object.entries(COMPLEXITIES).map(([key, cfg]) =>
                      enabled[key] ? (
                        <ReferenceDot
                          key={key + '-dot'}
                          x={n}
                          y={currentValues[key]}
                          r={5}
                          fill={cfg.color}
                          stroke="#fafafa"
                          strokeWidth={1}
                          isFront
                        />
                      ) : null
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300 mb-3">
                <span>Σ</span> Theoretical Operations Counter (N = {n.toLocaleString()})
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(COMPLEXITIES).map(([key, cfg]) => {
                  if (!enabled[key]) return null;
                  return (
                    <div
                      key={key}
                      className="rounded-lg border p-3 bg-zinc-950"
                      style={{ borderColor: cfg.color + '55' }}
                    >
                      <p className="text-xs font-semibold mb-1" style={{ color: cfg.color }}>
                        {cfg.label}
                      </p>
                      <p className="text-lg font-bold text-white font-mono">
                        {formatOps(currentValues[key])}
                      </p>
                      <p className="text-[11px] text-zinc-500 mt-0.5">operations</p>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-zinc-500 mt-3">
                At N = {n.toLocaleString()}, the gap between the fastest and slowest enabled
                complexity is{' '}
                <span className="text-yellow-400 font-semibold">
                  {(() => {
                    const activeVals = Object.entries(currentValues)
                      .filter(([k]) => enabled[k])
                      .map(([, v]) => v);
                    if (activeVals.length < 2) return 'N/A';
                    const max = Math.max(...activeVals);
                    const min = Math.max(Math.min(...activeVals), 1e-9);
                    return formatOps(max / min) + 'x';
                  })()}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
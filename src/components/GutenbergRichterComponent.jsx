import Plot from "react-plotly.js";

function computeGR(magnitudes, mc = -Infinity) {
  const filtered = magnitudes.filter((m) => m >= mc);
  if (filtered.length === 0) return null;

  const uniqueMags = [...new Set(filtered)].sort((a, b) => a - b);

  const x = [];
  const y = [];
  for (const m of uniqueMags) {
    const N = filtered.reduce((acc, v) => acc + (v >= m ? 1 : 0), 0);
    if (N > 0) {
      x.push(m);
      y.push(Math.log10(N));
    }
  }
  if (x.length < 2) return null;

  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((s, xi, i) => s + xi * y[i], 0);
  const sumX2 = x.reduce((s, xi) => s + xi * xi, 0);

  const denom = n * sumX2 - sumX * sumX;
  const slope = denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;

  const minX = Math.min(...x);
  const maxX = Math.max(...x);
  const lineX = [minX, maxX];
  const lineY = lineX.map((xi) => slope * xi + intercept);

  // --- Rug placement ---
  const yDataMin = Math.min(...y);
  const yDataMax = Math.max(...y);
  const ySpan = yDataMax - yDataMin || 1;   // guard degenerate range
  const rugPad = 0.10 * ySpan;
  const yMin = yDataMin - rugPad;            // floor for rug ticks

  // Axis range extended so rug isn't clipped
  const yAxisRange = [yMin - 0.05 * rugPad, yDataMax + rugPad];

  return {
    x,
    y,
    lineX,
    lineY,
    bValue: -slope,
    aValue: intercept,
    nEvents: filtered.length,
    filteredMagnitudes: filtered,   // needed for the rug
    yMin,
    yAxisRange,
  };
}

function GutenbergRichterComponent({dataJson}) {
  if (!dataJson || dataJson.type !== 'FeatureCollection') {
    return <div>Loading graph...</div>;
  }

  const magnitudes = dataJson.features.map((f) => f.properties.mag)
  const mc = -Infinity;
  const title = "Earthquake Frequency vs Magnitude";
  const height = 480;
  const data = computeGR(magnitudes, mc)

  if (!data) {
    return <div style={{ padding: 16 }}>Not enough data to plot.</div>;
  }

  const traces = [
    // 1. Individual events — rug along the bottom
    {
      x: data.filteredMagnitudes,
      y: data.filteredMagnitudes.map(() => data.yMin),
      mode: "markers",
      type: "scatter",
      name: "Individual events",
      marker: {
        symbol: "line-ns",
        size: 8,
        line: { width: 1, color: "rgba(31,119,180,0.25)" },
      },
      hoverinfo: "x",
      showlegend: true,
    },
    // 2. Cumulative observed points
    {
      x: data.x,
      y: data.y,
      mode: "markers",
      type: "scatter",
      name: "Cumulative N(≥M)",
      marker: { size: 8, color: "#1f77b4" },
      hovertemplate: "M = %{x}<br>log₁₀N = %{y:.2f}<extra></extra>",
    },
    // 3. Fitted line
    {
      x: data.lineX,
      y: data.lineY,
      mode: "lines",
      type: "scatter",
      name: `Fit (b = ${data.bValue.toFixed(2)})`,
      line: { color: "black", width: 2, dash: "dash" },
      hoverinfo: "skip",
    },
  ];

  const layout = {
    title: {
      text: `${title}<br><sup>n = ${data.nEvents}${
        mc > -Infinity ? `, Mc = ${mc}` : ""
      } · b = ${data.bValue.toFixed(2)} · a = ${data.aValue.toFixed(2)}</sup>`,
    },
    xaxis: { title: { text: "Magnitude (M)" }, zeroline: false },
    yaxis: {
      title: { text: "Number of events with magnitude ≥ M (log scale)" },
      zeroline: false,
      range: data.yAxisRange,   // <-- keeps the rug inside the frame
    },
    height,
    margin: { t: 80, l: 60, r: 30, b: 60 },
    legend: { orientation: "h", y: -0.2 },
    hovermode: "closest",
  };

  return (
    <Plot
      data={traces}
      layout={layout}
      config={{ responsive: true, displaylogo: false }}
      style={{ width: "100%", height: "100%" }}
      useResizeHandler
    />
  );
}

export default GutenbergRichterComponent
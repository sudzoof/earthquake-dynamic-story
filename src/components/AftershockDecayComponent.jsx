import Plot from 'react-plotly.js';

function AftershockDecayComponent({dataJson}) {
  if (!dataJson || dataJson.type !== 'FeatureCollection') {
    return <div>Loading graph...</div>;
  }

  const quakes = dataJson.features.map((f) => ({
    time: f.properties.time,
    mag: f.properties.mag,
  }));

  // Assuming quakes array already has time, mag fields parsed
  const t0 = Math.min(...quakes.map(q => q.time)); // or manually specify mainshock time
  const bins = [0.1, 0.5, 1, 2, 5, 10, 24, 48, 72, 168, 336, 720]; // hours
  const counts = new Array(bins.length - 1).fill(0);

  quakes.forEach(q => {
    const dt = (q.time - t0) / 3600000; // hours
    for (let i = 0; i < bins.length - 1; i++) {
      if (dt >= bins[i] && dt < bins[i+1]) {
        counts[i]++;
        break;
      }
    }
  });

  const rates = counts.map((c, i) => c / (bins[i+1] - bins[i]));
  const binCenters = bins.slice(0, -1).map((b, i) => (b + bins[i+1]) / 2);

  const trace = {
  x: binCenters,
  y: rates,
  mode: 'markers+lines',
  type: 'scatter',
  marker: { size: 6 },
  line: { shape: 'hv' },
  name: 'Observed rate'
  };

const layout = {
  title: { text: 'Aftershock Decay of the 2024 Noto earthquake (Omori-Utsu)' },
  xaxis: { title: { text: 'Time since mainshock (hours)' }, type: 'log' },
  yaxis: { title: { text: 'Rate (events/hour)' }, type: 'log' }, // log scale recommended
  height: 500
  };

  return (
    <Plot
      data={[trace]}
      layout={layout}
    />
  )
}

export default AftershockDecayComponent
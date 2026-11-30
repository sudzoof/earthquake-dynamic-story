import Plot from 'react-plotly.js';

function SubductionCrossSectionComponent({ dataJson }) {
  if (!dataJson || dataJson.type !== 'FeatureCollection') {
    return <div>Loading graph...</div>;
  }

  const origin = { lon: 143.0, lat: 38.0 };
  const bearing = 300;

  function projectToAxes(lon, lat, lon0, lat0, bearingDeg) {
    const R = 6371;
    const rad = Math.PI / 180;

    const east  = (lon - lon0) * R * Math.cos(lat0 * rad) * rad;
    const north = (lat - lat0) * R * rad;

    const b = bearingDeg * rad;
    const ux = Math.sin(b), uy = Math.cos(b);
    const vx = Math.cos(b), vy = -Math.sin(b);

    return {
      crossKm: east * ux + north * uy,
      alongKm: east * vx + north * vy,
    };
  }

  // dataJson.features, not dataJson
  const projected = dataJson.features
    .filter(
      (f) =>
        f.geometry &&
        Array.isArray(f.geometry.coordinates) &&
        f.geometry.coordinates.length >= 3
    )
    .map((f) => {
      const [lon, lat, depth] = f.geometry.coordinates;
      return {
        depth,
        mag: f.properties?.mag ?? null,
        place: f.properties?.place ?? '',
        ...projectToAxes(lon, lat, origin.lon, origin.lat, bearing),
      };
    });

  if (projected.length === 0) {
    return <div>No valid earthquake features.</div>;
  }

  const trace3d = {
    x: projected.map((p) => p.crossKm),
    y: projected.map((p) => p.alongKm),
    z: projected.map((p) => p.depth),
    mode: 'markers',
    type: 'scatter3d',
    marker: {
      size: 3,
      color: projected.map((p) => p.depth),
      colorscale: 'Viridis',
      showscale: true,
      colorbar: { title: { text: 'Depth (km)' } },
    },
    text: projected.map((p) => `M${p.mag ?? '?'} · ${p.depth} km<br>${p.place}`),
    hovertemplate: '%{text}<extra></extra>',
  };

  const layout3d = {
    height: 600,
    title: { text: 'Wadati–Benioff Zone: Japan Trench Cross-Section (Depth vs. Distance)' },
    scene: {
      xaxis: { title: { text: 'Across Trench (km)' } },
      yaxis: { title: { text: 'Along Trench (km)' } },
      zaxis: { title: { text: 'Depth (km)' }, autorange: 'reversed' },
      aspectmode: 'manual',
      aspectratio: { x: 1, y: 2, z: 1 },
    },
  };

  return (
    <>
      <div>Length: {projected.length}</div>
      <Plot
        data={[trace3d]}
        layout={layout3d}
        config={{ responsive: true }}
        style={{ width: '100%' }}
      />
    </>
  );
}

export default SubductionCrossSectionComponent;
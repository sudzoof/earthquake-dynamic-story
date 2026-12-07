import Plot from "react-plotly.js";
import plateGeoJson from "../assets/PB2002_boundaries.json"
import extractPlateLines from "../extractPlateLines";

export default function EarthquakeDensityMap({dataJson}) {
  if (!dataJson || dataJson.type !== 'FeatureCollection') {
    return <div>Loading graph...</div>;
  }

  const { lats: plateLats, lons: plateLons } = extractPlateLines(plateGeoJson);

  const radius = 15
  const height = 500
  
  const earthquakes = dataJson.features.map((f) => ({
    longitude: f.geometry.coordinates[0],
    latitude: f.geometry.coordinates[1],
    magnitude: f.mag,
  }));

  if (earthquakes.length === 0) return null;

  // Filter out any entries missing coordinates
  const valid = earthquakes.filter(
    (q) => q.latitude != null && q.longitude != null
  );
  if (valid.length === 0) return null;

  const lat = valid.map((q) => q.latitude);
  const lon = valid.map((q) => q.longitude);

  // Weight by magnitude so stronger quakes contribute more "heat"
  // const z = valid.map((q) => q.magnitude || 1)

  const trace = {
    type: "densitymap",
    lat,
    lon,
    undefined,
    radius,
    coloraxis: "coloraxis",
    hoverinfo: "skip",
    name: "Earthquake Density",
  };

  if (!trace) {
    return <div style={{ padding: 16 }}>No earthquake data with coordinates.</div>;
  }

  // Plate boundary lines trace
  const plateTrace = {
    type: "scattermap",
    mode: "lines",
    lat: plateLats,
    lon: plateLons,
    line: {
      color: "rgba(255, 100, 100, 0.9)", // red-ish, visible over heatmap
      width: 1.5,
    },
    hoverinfo: "skip",
    name: "Plate Boundaries",
    showlegend: true,
  };

  const layout = {
    map: {
      style: "carto-positron",
      center: { lat: 20, lon: 0 },
      zoom: 1.5,
    },
    coloraxis: {
      colorscale: "Viridis",
      colorbar: {
        title: "Magnitude-weighted density",
      },
    },
    height,
    margin: { t: 40, b: 0, l: 0, r: 0 },
    title: {
      text: "Earthquake Density Hotspots",
      font: { size: 16 },
    },
  };

  return (
    <Plot
      data={[trace, plateTrace]}
      layout={layout}
      config={{ responsive: true, displaylogo: false }}
      style={{ width: "100%", height: "100%" }}
      useResizeHandler
    />
  );
}
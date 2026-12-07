// Function to extract line coordinates from a GeoJSON FeatureCollection
function extractPlateLines(geojson) {
  const lats = [];
  const lons = [];

  geojson.features.forEach((feature) => {
    const geom = feature.geometry;
    if (!geom) return;

    if (geom.type === "LineString") {
      geom.coordinates.forEach(([lon, lat]) => {
        lons.push(lon);
        lats.push(lat);
      });
      // Break between features
      lons.push(null);
      lats.push(null);
    } else if (geom.type === "MultiLineString") {
      geom.coordinates.forEach((line) => {
        line.forEach(([lon, lat]) => {
          lons.push(lon);
          lats.push(lat);
        });
        lons.push(null);
        lats.push(null);
      });
    }
  });

  return { lats, lons };
}

export default extractPlateLines;
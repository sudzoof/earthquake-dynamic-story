import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import GeoComponent from './components/GeoComponent'
import fetchEarthquakeData from './fetchEarthquakeData'
import DepthMagBoxComponent from './components/DepthMagBoxComponent'
import SubductionCrossSectionComponent from './components/SubductionCrossSectionComponent'
import GutenbergRichterComponent from './components/GutenbergRichterComponent'
import AftershockDecayComponent from './components/AftershockDecayComponent'
import EarthquakeDensityMap from './components/EarthquakeDensityMap'

function App() {

  const [count, setCount] = useState(0)
  const [dataJson, setDataJson] = useState(null);
  const [dataJsonNoto, setDataJsonNoto] = useState(null);
  useEffect(() => { fetchEarthquakeData().then(setDataJson); }, []);
  useEffect(() => { 
    const notoParams = new URLSearchParams({
      format: 'geojson',
      starttime: '2024-01-01T07:10:22',
      endtime: '2024-01-31T07:10:22',
      minlatitude: '36.5',
      maxlatitude: '38.5',
      minlongitude: '136.0',
      maxlongitude: '138.5',
      minmagnitude: '2.5',
      orderby: 'time-asc',
    });
    fetchEarthquakeData(notoParams).then(setDataJsonNoto);
  }, [])

  return (
    <>
      <div className="ticks"></div>
      <section id="spacer"></section>
      <div style={{ width: '1024px', height: '100vh', position: 'relative' }}>
        <GeoComponent dataJson={dataJson} />
      </div>
      <EarthquakeDensityMap dataJson={dataJson} />
      <GutenbergRichterComponent dataJson={dataJson} />
      <DepthMagBoxComponent dataJson={dataJson} />
      <SubductionCrossSectionComponent dataJson={dataJson} />
      <AftershockDecayComponent dataJson={dataJsonNoto} />
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import GeoComponent from './components/GeoComponent'
import DepthMagScatterComponent from './components/DepthMagScatterComponent'
import fetchEarthquakeData from './fetchEarthquakeData'
import DepthMagBoxComponent from './components/DepthMagBoxComponent'
import DepthMagHistogramComponent from './components/DepthMagHistogramComponent'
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
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
      <div style={{ width: '1024px', height: '100vh', position: 'relative' }}>
        <GeoComponent dataJson={dataJson} />
      </div>
      <DepthMagBoxComponent dataJson={dataJson} />
      <SubductionCrossSectionComponent dataJson={dataJson} />
      <GutenbergRichterComponent dataJson={dataJson} />
      <AftershockDecayComponent dataJson={dataJsonNoto} />
      <EarthquakeDensityMap dataJson={dataJson} />
    </>
  )
}

export default App

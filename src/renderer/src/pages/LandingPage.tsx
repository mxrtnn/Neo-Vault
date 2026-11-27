import { ArrowDown, ArrowUpRight, Gamepad2, Joystick, Sparkles } from 'lucide-react'
import '../styles/landing.scss'
import '../styles/landing-extra.scss'

const downloadUrl = import.meta.env.VITE_DOWNLOAD_URL as string | undefined
const downloadBytes = 9340176812
const installedBytes = 9882842034
const gb = (bytes: number): string => `${(bytes / 1_000_000_000).toFixed(2)} GB`

export default function LandingPage(): React.JSX.Element {
  return (
    <div className="landing">
      <div className="landing-scan" aria-hidden="true" />
      <header className="landing-nav">
        <a href="#top" className="landing-brand">
          <span>NV</span>
          <b>
            NEO-VAULT<small>RETRO GAMING PLATFORM</small>
          </b>
        </a>
        <nav>
          <a href="#vibe">EXPERIENCIA</a>
          <a href="#download">DESCARGA</a>
          <a href="#play">CÓMO JUGAR</a>
        </nav>
        <a className="landing-nav-cta" href="#download">
          INSERT COIN <ArrowUpRight size={14} />
        </a>
      </header>
      <main id="top">
        <section className="landing-hero">
          <div className="landing-copy">
            <p className="landing-kicker">
              <i /> ARCADE PERSONAL // V0.1.0
            </p>
            <h1>
              ELIGE TU
              <br />
              <em>PRÓXIMA</em>
              <br />
              PARTIDA<span className="caret">_</span>
            </h1>
            <p>
              Vuelve a la sala arcade. Una biblioteca retro con MAME, perfiles locales y tus
              clásicos listos para jugar desde tu PC.
            </p>
            <a className="landing-button" href="#download">
              DESCARGAR NEO-VAULT <ArrowDown size={17} />
            </a>
            <small>WINDOWS 10/11 · 64-BIT · EDICIÓN PERSONAL</small>
          </div>
          <div className="landing-machine-wrap">
            <div className="landing-orbit orbit-purple" />
            <div className="landing-orbit orbit-red" />
            <div className="landing-machine">
              <div className="machine-head">
                NEO-VAULT{' '}
                <small>
                  <i /> INSERT COIN
                </small>
              </div>
              <div className="machine-screen">
                <small>PLAYER 01 // READY</small>
                <strong>
                  INSERT
                  <br />
                  <em>COIN</em>
                </strong>
                <b>
                  ▟ ▄ ▄ ▙<br />
                  ▌▚▞▚▞▐
                  <br />
                  ▘▚ ▚▘
                </b>
                <small>PRESS START TO PLAY</small>
              </div>
              <div className="machine-panel">
                <Joystick />
                <span>
                  ● <em>●</em> ●
                </span>
                <small>NV / 01</small>
              </div>
            </div>
            <span className="machine-sticker sticker-a">
              ARCADE
              <br />
              SYSTEM <b>01</b>
            </span>
            <span className="machine-sticker sticker-b">
              PLAYER
              <br />
              READY <b>✳</b>
            </span>
          </div>
          <div className="landing-hero-index">
            01 <i>/</i> 03
          </div>
          <a className="landing-scroll" href="#vibe">
            DESLIZA PARA EXPLORAR ↓
          </a>
        </section>
        <div className="landing-ticker" aria-label="MAME, arcade, retro, Neo-Vault">
          <span>MAME</span>
          <i>✳</i>
          <span>INSERT COIN</span>
          <i>✳</i>
          <span>RETRO FOREVER</span>
          <i>✳</i>
          <span>NEO-VAULT</span>
          <i>✳</i>
          <span>MAME</span>
          <i>✳</i>
          <span>INSERT COIN</span>
          <i>✳</i>
          <span>RETRO FOREVER</span>
          <i>✳</i>
          <span>NEO-VAULT</span>
        </div>
        <section id="vibe" className="landing-section">
          <div className="landing-section-head">
            <span>[ 01 — LA EXPERIENCIA ]</span>
            <span>UN LUGAR PARA LOS CLÁSICOS</span>
          </div>
          <div className="landing-columns">
            <div>
              <h2>
                NO ES SOLO
                <br />
                ABRIR UN JUEGO.
                <br />
                <em>ES VOLVER AHÍ.</em>
              </h2>
              <p>
                Neo-Vault organiza tu colección en una interfaz inspirada en los arcades y
                selectores retro. Explora el catálogo MAME, crea perfiles, guarda favoritos y navega
                con teclado o mando.
              </p>
            </div>
            <div className="landing-features">
              <article>
                <Gamepad2 />
                <div>
                  <b>COLECCIÓN A TU MANERA</b>
                  <p>Perfiles locales, favoritos y catálogo listo para explorar.</p>
                </div>
                <small>01</small>
              </article>
              <article>
                <Joystick />
                <div>
                  <b>LISTA PARA EL MANDO</b>
                  <p>Configura teclado y gamepad compatible con Windows.</p>
                </div>
                <small>02</small>
              </article>
              <article>
                <Sparkles />
                <div>
                  <b>HECHA PARA TU PC</b>
                  <p>MAME incluido. Tus perfiles se guardan localmente.</p>
                </div>
                <small>03</small>
              </article>
            </div>
          </div>
        </section>
        <section className="landing-stats" aria-label="Neo-Vault en cifras">
          <div>
            <strong>5,370</strong>
            <span>VARIANTES EN EL CATÁLOGO PERSONAL</span>
          </div>
          <div>
            <strong>01</strong>
            <span>PLATAFORMA JUGABLE: MAME</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>PERFILES Y SESIONES EN TU PC</span>
          </div>
        </section>
        <section id="download" className="landing-section landing-download">
          <p className="landing-section-head">
            [ 02 — DESCARGA ] <span>DESCARGA LA ARCADE</span>
          </p>
          <div className="landing-columns">
            <div>
              <h2>
                INSERTA EL COIN.
                <br />
                <em>ENCIENDE LA NOSTALGIA.</em>
              </h2>
              <p>
                Descarga la edición personal completa con Neo-Vault, MAME y colección arcade
                seleccionada.
              </p>
              {downloadUrl ? (
                <a className="landing-button" href={downloadUrl} target="_blank" rel="noreferrer">
                  DESCARGAR PARA WINDOWS <ArrowDown size={17} />
                </a>
              ) : (
                <button className="landing-button" disabled>
                  DESCARGA PRÓXIMAMENTE <ArrowDown size={17} />
                </button>
              )}
              <small>Publicaremos la descarga cuando el instalador esté listo.</small>
            </div>
            <div className="landing-spec">
              <div>
                NEO-VAULT // FULL EDITION{' '}
                <b>
                  <i /> LISTO
                </b>
              </div>
              <p>
                PAQUETE PERSONAL <strong>{gb(downloadBytes)}</strong>
              </p>
              <p>
                ESPACIO AL EXTRAER <strong>{gb(installedBytes)}</strong>
              </p>
              <p>
                PLATAFORMA <strong>WINDOWS · x64</strong>
              </p>
              <p>
                ARCADE <strong>MAME 0.277</strong>
              </p>
              <p>
                CATÁLOGO <strong>5.370 SETS / VARIANTES</strong>
              </p>
              <small>INTERNET PARA DESCARGAR. DESPUÉS, JUEGA LOCALMENTE.</small>
            </div>
          </div>
        </section>
        <section id="play" className="landing-section">
          <div className="landing-section-head">
            <span>[ 03 — PONTE A JUGAR ]</span>
            <span>TRES PASOS. INSERT COIN.</span>
          </div>
          <h2>
            DE DESCARGA A <em>PARTIDA.</em>
          </h2>
          <div className="landing-steps">
            <article>
              <b>01</b>
              <h3>DESCARGA</h3>
              <p>Baja el ZIP y asegúrate de tener unos 10 GB libres.</p>
            </article>
            <article>
              <b>02</b>
              <h3>EXTRAE</h3>
              <p>Clic derecho al ZIP, “Extraer todo” y elige una carpeta.</p>
            </article>
            <article>
              <b>03</b>
              <h3>JUEGA</h3>
              <p>
                Abre <strong>neo-vault.exe</strong>, entra a MAME y elige un juego.
              </p>
            </article>
          </div>
          <div className="landing-offline">
            <Sparkles />
            <p>
              <b>DESPUÉS DE EXTRAER, PUEDES JUGAR SIN INTERNET.</b>
              <br />
              Perfiles y partidas se guardan localmente en tu PC.
            </p>
          </div>
          <p className="landing-legal">
            Edición personal. El paquete no concede derechos para redistribuir juegos. La página
            pública ofrecerá archivos cuando tengamos permisos adecuados.
          </p>
        </section>
      </main>
      <footer className="landing-footer">
        <div className="landing-footer-top">
          <a className="landing-brand" href="#top">
            <span>NV</span>
            <b>
              NEO-VAULT<small>THE CLASSICS NEVER FADE</small>
            </b>
          </a>
          <a href="#top">VOLVER ARRIBA ↑</a>
        </div>
        <div className="landing-credit">
          <p>[ UNA ARCADE HECHA CON CÓDIGO Y NOSTALGIA ]</p>
          <h2>
            DISEÑADO Y DESARROLLADO
            <br />
            POR <em>MARTÍN.</em>
          </h2>
          <span>
            Proyecto personal de desarrollo: interfaces, juegos clásicos y software local.
          </span>
          <a href="https://github.com/mxrtnn/Neo-Vault" target="_blank" rel="noreferrer">
            GITHUB DEL PROYECTO ↗
          </a>
        </div>
        <div className="landing-footline">
          <span>© 2026 NEO-VAULT · PROYECTO PERSONAL</span>
          <span>BUILT WITH ♥ IN CHILE</span>
        </div>
      </footer>
    </div>
  )
}

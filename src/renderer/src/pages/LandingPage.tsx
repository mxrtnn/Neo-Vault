import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Gamepad2, Joystick, Sparkles } from 'lucide-react'
import brandIcon from '../../../../resources/icon.png'
import '../styles/landing.scss'
import '../styles/landing-extra.scss'
import '../styles/landing-motion.scss'

const downloadUrl = import.meta.env.VITE_DOWNLOAD_URL as string | undefined
const downloadBytes = 9340176812
const installedBytes = 9882842034
const gb = (bytes: number): string => `${(bytes / 1_000_000_000).toFixed(2)} GB`

function LinkedinIcon(): React.JSX.Element {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.4h2.97v8.94ZM6.45 8.18a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.9 10.16h-2.97v-4.35c0-1.04-.02-2.38-1.45-2.38-1.45 0-1.67 1.13-1.67 2.3v4.43H9.29V9.4h2.85v1.22h.04c.4-.75 1.37-1.54 2.82-1.54 3.02 0 3.58 1.99 3.58 4.57v4.69Z" />
    </svg>
  )
}

function GithubIcon(): React.JSX.Element {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.62 5.23-5.12 5.5.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

export default function LandingPage(): React.JSX.Element {
  useEffect(() => {
    const root = document.querySelector('.landing')
    if (!root || !('IntersectionObserver' in window)) return
    const targets = root.querySelectorAll<HTMLElement>(
      '.landing-section, .landing-stats, .landing-footer, .landing-features article, .landing-steps article, .landing-spec'
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    targets.forEach((target, index) => {
      target.classList.add('landing-reveal')
      target.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`)
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="landing">
      <div className="landing-scan" aria-hidden="true" />
      <header className="landing-nav">
        <a href="#top" className="landing-brand">
          <span className="landing-brand-icon">
            <img src={brandIcon} alt="" />
          </span>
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
            <span className="landing-brand-icon">
              <img src={brandIcon} alt="" />
            </span>
            <b>
              NEO-VAULT<small>THE CLASSICS NEVER FADE</small>
            </b>
          </a>
          <a href="#top" className="landing-back-top">
            VOLVER AL INICIO <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="landing-credit">
          <p className="landing-footer-kicker">[ UNA ARCADE HECHA CON CÓDIGO Y NOSTALGIA ]</p>
          <h2>
            DISEÑADO Y DESARROLLADO
            <br />
            POR <em>MARTÍN JARA CASTAÑEDA.</em>
          </h2>
          <span>
            Desarrollador de Neo-Vault. Creo experiencias digitales, interfaces y software con
            identidad propia.
          </span>
          <div
            className="landing-socials"
            aria-label="Redes profesionales de Martín Jara Castañeda"
          >
            <a
              href="https://www.linkedin.com/in/mart%C3%ADn-jara-casta%C3%B1eda-0bb552148/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn de Martín Jara Castañeda"
            >
              <LinkedinIcon /> <span>LINKEDIN</span> <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/mxrtnn"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de mxrtnn"
            >
              <GithubIcon /> <span>GITHUB</span> <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/mxrtnn/Neo-Vault"
              target="_blank"
              rel="noreferrer"
              aria-label="Repositorio de Neo-Vault en GitHub"
            >
              <Gamepad2 size={19} /> <span>PROYECTO NEO-VAULT</span> <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="landing-footline">
          <span>© 2026 NEO-VAULT · DISEÑADO Y DESARROLLADO POR MARTÍN JARA CASTAÑEDA</span>
          <span>HECHO CON ♥ EN CHILE</span>
        </div>
      </footer>
    </div>
  )
}

import { useState } from 'react'
import { CheckCircle2, FolderOpen } from 'lucide-react'
import type { LauncherConfig } from '../../../shared/launcher'
import { useLauncher } from '../hooks/useLauncher'
export default function EmulationSettings(): React.JSX.Element {
  const { config, error, setConfig, refresh } = useLauncher()
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  async function choose(action: () => Promise<LauncherConfig | null>): Promise<void> {
    setBusy(true)
    try {
      const next = await action()
      if (next) {
        setConfig(next)
        setNotice('Configuración guardada en este equipo.')
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'No se pudo guardar la configuración.')
    } finally {
      setBusy(false)
    }
  }
  const rows = [
    {
      label: 'Arcade · MAME',
      file: config?.mamePath,
      action: () => window.api.launcher.chooseMame(),
      hint: 'MAME 0.277 viene incluido. Pong permite probarlo sin ROM externa. Puedes seleccionar otro mame.exe si tu colección necesita otra versión.'
    }
  ]
  return (
    <section className="settings-panel emulation-settings">
      <span className="eyebrow">EDICIÓN ARCADE / WINDOWS</span>
      <h2>MAME incluido</h2>
      <p>
        Esta edición ejecuta juegos arcade con MAME. Las demás consolas y sus juegos son vistas de
        referencia; no incluyen emuladores ni archivos de juegos.
      </p>
      <button
        className="secondary"
        onClick={() => {
          void refresh()
        }}
      >
        Detectar componentes incluidos
      </button>
      <p>
        Conecta una carpeta de ROMs existente. Neo-Vault registra sus rutas sin copiarla ni
        descargarla. Mantén los ZIP y CHD en sus carpetas originales.
      </p>
      <button
        className="primary"
        disabled={busy || !config || !!error}
        onClick={async () => {
          setBusy(true)
          try {
            const result = await window.api.launcher.importArcadeFolder()
            if (result) {
              setConfig(result.config)
              setNotice(result.message)
            }
          } catch (error) {
            setNotice(error instanceof Error ? error.message : 'No se pudo conectar la colección.')
          } finally {
            setBusy(false)
          }
        }}
      >
        <FolderOpen size={18} /> Conectar mi colección
      </button>
      {rows.map((row) => (
        <div className="runtime-row" key={row.label}>
          <div>
            <h3>
              {row.file && <CheckCircle2 size={16} />} {row.label}
            </h3>
            <p>{row.hint}</p>
            <code>{row.file || 'Sin seleccionar'}</code>
          </div>
          <button
            className="secondary"
            disabled={busy || !!error || !config}
            onClick={() => {
              void choose(row.action)
            }}
          >
            <FolderOpen size={16} />
            Seleccionar
          </button>
        </div>
      ))}
      <p>
        En la versión instalada, la configuración y los guardados se conservan en tu perfil de
        Windows, separados de la carpeta del programa. Las actualizaciones no reemplazan esos datos.
        La aplicación no copia tus ROMs y no guarda estados automáticamente.
      </p>
      <p>
        Usa Mandos para configurar Neo-Vault y MAME. Tab dentro del juego permite configurar sus
        controles específicos; P o F5 pausa y reanuda.
      </p>
      {(notice || error) && (
        <p className="notice" role="status">
          {error || notice}
        </p>
      )}
    </section>
  )
}

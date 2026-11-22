// Also supports the project's Electron binary in ELECTRON_RUN_AS_NODE mode.
// Packaging must read app.asar as a file rather than Electron's virtual directory.
process.noAsar = true
const fs = require('node:fs/promises')
const path = require('node:path')
const { build, Platform, Arch } = require('electron-builder')
async function main() {
  const root = path.resolve(__dirname, '..')
  process.chdir(root)
  for (const file of [
    'out/main/index.js',
    'runtime/mame-0277/mame.exe',
    'runtime/mame-0277/docs/legal/GPL-2.0'
  ]) {
    await fs.access(path.join(root, file)).catch(() => {
      throw new Error(`Falta ${file}. Prepara MAME 0.277 y compila Neo-Vault antes de empaquetar.`)
    })
  }
  process.env.ELECTRON_BUILDER_CACHE = path.join(root, 'work/builder-cache')
  process.env.ELECTRON_CACHE = path.join(root, 'work/electron-cache')
  process.env.CSC_IDENTITY_AUTO_DISCOVERY = 'false'
  const artifacts = await build({
    targets: Platform.WINDOWS.createTarget(
      [process.argv.includes('--unpacked') ? 'dir' : 'nsis'],
      Arch.x64
    ),
    publish: 'never',
    ...(process.argv.includes('--prepackaged')
      ? { prepackaged: path.join(root, 'dist/win-unpacked') }
      : {})
  })
  console.log('Archivos generados:', artifacts)
}
main().catch((error) => {
  console.error(error)
  process.exit(1)
})

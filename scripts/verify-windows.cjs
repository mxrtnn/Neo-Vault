process.noAsar = true
const fs = require('node:fs/promises')
const path = require('node:path')
const { spawn } = require('node:child_process')
const asar = require('@electron/asar')
async function main() {
  const root = path.resolve(__dirname, '..')
  const appRoot = path.join(root, 'dist/win-unpacked')
  const packageFile = path.join(appRoot, 'resources/app.asar')
  const entries = asar.listPackage(packageFile)
  const unexpected = entries.filter(
    (entry) =>
      /^[\\/](ROMS|work|data|runtime|scripts|tests)([\\/]|$)/i.test(entry) ||
      /\.(rar|chd|sfc|smc|nes)$/i.test(entry)
  )
  if (unexpected.length)
    throw new Error(`Archivos ajenos a la distribución: ${unexpected.slice(0, 10).join(', ')}`)
  const runtimes = await fs.readdir(path.join(appRoot, 'runtime'))
  if (runtimes.length !== 1 || runtimes[0] !== 'mame-0277')
    throw new Error('La distribución debe incluir solo MAME 0.277')
  for (const file of [
    'neo-vault.exe',
    'runtime/mame-0277/mame.exe',
    'runtime/mame-0277/docs/legal/GPL-2.0',
    'licenses/MAME-SOURCE.txt'
  ])
    await fs.access(path.join(appRoot, file))
  const metadata = JSON.parse(asar.extractFile(packageFile, 'package.json').toString())
  const script = path.join(root, 'work/packaged-pong.lua')
  await fs.mkdir(path.dirname(script), { recursive: true })
  await fs.writeFile(script, 'print("NEOVAULT_PACKAGED_MAME_READY")\n')
  const smokeRoot = path.join(root, 'work/packaged-pong')
  await fs.mkdir(smokeRoot, { recursive: true })
  const mame = path.join(appRoot, 'runtime/mame-0277/mame.exe')
  const result = await new Promise((resolve, reject) => {
    const child = spawn(
      mame,
      [
        'pong',
        '-noreadconfig',
        '-noplugins',
        '-video',
        'none',
        '-sound',
        'none',
        '-seconds_to_run',
        '3',
        '-nothrottle',
        '-autoboot_delay',
        '0',
        '-autoboot_script',
        script,
        '-cfg_directory',
        smokeRoot,
        '-nvram_directory',
        smokeRoot,
        '-snapshot_directory',
        smokeRoot
      ],
      { cwd: path.dirname(mame), windowsHide: true, shell: false }
    )
    let output = ''
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error('Tiempo agotado al probar MAME empaquetado'))
    }, 30000)
    child.stdout.on('data', (data) => {
      output += data
    })
    child.stderr.on('data', (data) => {
      output += data
    })
    child.on('error', (error) => {
      clearTimeout(timer)
      reject(error)
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      resolve({ code, output })
    })
  })
  if (result.code !== 0 || !result.output.includes('NEOVAULT_PACKAGED_MAME_READY'))
    throw new Error(result.output)
  const report = {
    version: metadata.version,
    archiveEntries: entries.length,
    runtimes,
    romsIncluded: false,
    pong: result
  }
  await fs.writeFile(
    path.join(root, 'work/windows-package-verification.json'),
    JSON.stringify(report, null, 2)
  )
  console.log(JSON.stringify(report))
}
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})

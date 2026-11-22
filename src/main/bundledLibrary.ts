import { readFile, stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { arcadeById, arcadeVersion } from '../shared/arcade'
import type { LauncherConfig } from '../shared/launcher'
export type BundledLibrary = { version: string; games: { id: string; archive: string }[] }
export function validateBundledLibrary(value: unknown): BundledLibrary {
  const data = value as BundledLibrary
  if (
    !data ||
    data.version !== arcadeVersion ||
    !Array.isArray(data.games) ||
    data.games.length > 25000
  )
    throw new Error('El manifiesto de la colección no corresponde al catálogo de MAME.')
  const seen = new Set<string>()
  for (const game of data.games) {
    if (
      !game ||
      !arcadeById.has(game.id) ||
      seen.has(game.id) ||
      typeof game.archive !== 'string' ||
      !/^ROMS\/[a-z0-9_]+\.(zip|7z)$/i.test(game.archive)
    )
      throw new Error('El manifiesto de la colección contiene una ruta o juego no válido.')
    seen.add(game.id)
  }
  return data
}
export function applyBundledLibrary(
  config: LauncherConfig,
  root: string,
  library: BundledLibrary
): LauncherConfig {
  const manifest = validateBundledLibrary(library)
  const bindings = { ...config.bindings }
  for (const game of manifest.games) {
    const title = arcadeById.get(game.id)!.title
    const key = `arcade:${title}`
    const previous = config.bundledLibraryRoot
      ? resolve(config.bundledLibraryRoot, game.archive)
      : undefined
    if (!bindings[key] || (previous && bindings[key] === previous))
      bindings[key] = resolve(root, game.archive)
  }
  const oldRoot = config.bundledLibraryRoot ? join(config.bundledLibraryRoot, 'ROMS') : undefined
  return {
    ...config,
    bindings,
    bundledLibraryRoot: root,
    arcadeRomPaths: [
      ...new Set([
        join(root, 'ROMS'),
        ...(config.arcadeRomPaths ?? []).filter((value) => value !== oldRoot)
      ])
    ]
  }
}
export async function readBundledLibrary(root: string): Promise<BundledLibrary | null> {
  const file = join(root, 'neo-vault-library.json')
  try {
    if ((await stat(file)).size > 8 * 1024 * 1024)
      throw new Error('El manifiesto de la colección es demasiado grande.')
    return validateBundledLibrary(JSON.parse(await readFile(file, 'utf8')))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null
    throw error
  }
}

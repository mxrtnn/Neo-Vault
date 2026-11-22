import { dirname, join } from 'node:path'
export function vaultPaths(
  packaged: boolean,
  executable: string,
  userData: string,
  developmentRoot: string
): { storageRoot: string; runtimeRoot: string } {
  return {
    storageRoot: packaged ? userData : developmentRoot,
    runtimeRoot: packaged ? dirname(executable) : developmentRoot
  }
}
export function includedMamePaths(runtimeRoot: string): string[] {
  return [
    join(runtimeRoot, 'runtime', 'mame-0277', 'mame.exe'),
    join(runtimeRoot, 'runtime', 'mame', 'mame.exe')
  ]
}

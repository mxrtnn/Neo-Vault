const { test } = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const { loadSource } = require('./load-source.cjs')
const { vaultPaths, includedMamePaths } = loadSource('src/main/vaultPaths.ts')
test('installed application writes user data separately from program files', () => {
  const exe = path.resolve('work/install/Neo-Vault/neo-vault.exe')
  const user = path.resolve('work/user-profile/Neo-Vault')
  const dev = path.resolve('work/development')
  const installed = vaultPaths(true, exe, user, dev)
  assert.equal(installed.storageRoot, user)
  assert.equal(installed.runtimeRoot, path.dirname(exe))
  assert.notEqual(installed.storageRoot, installed.runtimeRoot)
  assert.equal(
    includedMamePaths(installed.runtimeRoot)[0],
    path.join(path.dirname(exe), 'runtime/mame-0277/mame.exe')
  )
  assert.deepEqual(vaultPaths(false, exe, user, dev), { storageRoot: dev, runtimeRoot: dev })
})

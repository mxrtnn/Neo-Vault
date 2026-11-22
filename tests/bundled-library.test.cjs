const { test } = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const { loadSource } = require('./load-source.cjs')
const { validateBundledLibrary, applyBundledLibrary } = loadSource('src/main/bundledLibrary.ts')
const { arcadeById, arcadeVersion } = loadSource('src/shared/arcade.ts')
test('personal collection uses relative archives including merged clones and follows a moved application', () => {
  const library = {
    version: arcadeVersion,
    games: [
      { id: 'ffight', archive: 'ROMS/ffight.zip' },
      { id: 'ffightu', archive: 'ROMS/ffight.zip' }
    ]
  }
  const original = { retroarchPath: '', cores: {}, bindings: { 'snes:Demo': 'external.sfc' } }
  const first = applyBundledLibrary(original, path.resolve('work/first'), library)
  const key = 'arcade:' + arcadeById.get('ffight').title
  const clone = 'arcade:' + arcadeById.get('ffightu').title
  assert.equal(first.bindings[key], path.resolve('work/first/ROMS/ffight.zip'))
  assert.equal(first.bindings[clone], first.bindings[key])
  const moved = applyBundledLibrary(first, path.resolve('work/moved'), library)
  assert.equal(moved.bindings[key], path.resolve('work/moved/ROMS/ffight.zip'))
  assert.equal(moved.bindings['snes:Demo'], 'external.sfc')
  const custom = applyBundledLibrary(
    { ...first, bindings: { ...first.bindings, [key]: 'my-own/ffight.zip' } },
    path.resolve('work/moved'),
    library
  )
  assert.equal(custom.bindings[key], 'my-own/ffight.zip')
})
test('collection manifest rejects traversal, unknown machines, duplicates and incompatible catalogs', () => {
  assert.throws(() =>
    validateBundledLibrary({
      version: arcadeVersion,
      games: [{ id: 'ffight', archive: '../launcher.json' }]
    })
  )
  assert.throws(() =>
    validateBundledLibrary({
      version: arcadeVersion,
      games: [{ id: 'unknown-machine', archive: 'ROMS/demo.zip' }]
    })
  )
  assert.throws(() => validateBundledLibrary({ version: '0.100', games: [] }))
  assert.throws(() =>
    validateBundledLibrary({
      version: arcadeVersion,
      games: [
        { id: 'ffight', archive: 'ROMS/ffight.zip' },
        { id: 'ffight', archive: 'ROMS/ffight.zip' }
      ]
    })
  )
})

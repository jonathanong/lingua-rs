import assert from 'node:assert/strict'
import { detectLanguage, detectLanguageMany } from 'lingua-rs'

const english = Buffer.from('The quick brown fox jumps over the lazy dog.')
const french = Buffer.from('Bonjour tout le monde, comment allez-vous aujourd’hui ?')
const options = { lowAccuracy: true }
const single = await detectLanguage(english, options)
assert.equal(single.languages[0].iso6391, 'en')
const batch = await detectLanguageMany([french, english], options)
assert.deepEqual(batch.map(result => result.languages[0].iso6391), ['fr', 'en'])

import test from 'node:test'
import assert from 'node:assert/strict'
import { isStoreOpen } from '../src/utils/businessHours.ts'

const hours = { opens: '18:00', closes: '00:00', timeZone: 'America/Sao_Paulo' }

test('São Paulo: inclui a abertura e exclui o fechamento à meia-noite', () => {
  assert.equal(isStoreOpen(hours, new Date('2026-12-23T20:59:59Z')), false)
  assert.equal(isStoreOpen(hours, new Date('2026-12-23T21:00:00Z')), true)
  assert.equal(isStoreOpen(hours, new Date('2026-12-24T02:59:59Z')), true)
  assert.equal(isStoreOpen(hours, new Date('2026-12-24T03:00:00Z')), false)
})

test('turno que continua após a meia-noite', () => {
  const overnight = { ...hours, closes: '02:30' }
  assert.equal(isStoreOpen(overnight, new Date('2026-12-24T04:00:00Z')), true)
  assert.equal(isStoreOpen(overnight, new Date('2026-12-24T05:30:00Z')), false)
})

test('turno diurno com minutos', () => {
  const daytime = { ...hours, opens: '09:15', closes: '17:45' }
  assert.equal(isStoreOpen(daytime, new Date('2026-12-23T12:14:59Z')), false)
  assert.equal(isStoreOpen(daytime, new Date('2026-12-23T12:15:00Z')), true)
  assert.equal(isStoreOpen(daytime, new Date('2026-12-23T20:45:00Z')), false)
})

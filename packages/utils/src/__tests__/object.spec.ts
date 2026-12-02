import { describe, expect, it } from 'vitest'
import { omitEmpty } from '../object'

describe('omitEmpty', () => {
  it('removes only null, undefined and empty string values', () => {
    const input = { name: '', note: null, missing: undefined, age: 0, enabled: false, spaces: '  ', tags: [], meta: {} }
    expect(omitEmpty(input)).toEqual({ age: 0, enabled: false, spaces: '  ', tags: [], meta: {} })
    expect(input).toHaveProperty('name', '')
  })

  it('filters only the top level', () => {
    expect(omitEmpty({ user: { name: '' }, empty: '' })).toEqual({ user: { name: '' } })
  })
})

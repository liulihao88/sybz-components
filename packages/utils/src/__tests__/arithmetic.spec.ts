import { describe, expect, it } from 'vitest'
import { add, divide, multiply, subtract } from '../arithmetic'

describe('decimal arithmetic', () => {
  it('avoids floating-point noise in all four operations', () => {
    expect(add(0.1, 0.2)).toBe(0.3)
    expect(subtract(0.3, 0.1)).toBe(0.2)
    expect(multiply(0.1, 0.2)).toBe(0.02)
    expect(divide(0.3, 0.1)).toBe(3)
  })

  it('handles negative values, scientific notation and original decimal strings', () => {
    expect(add(-0.1, 0.2)).toBe(0.1)
    expect(multiply(1e-7, 0.1)).toBe(1e-8)
    expect(add('9007199254740993.1', '0.2')).toBe(9007199254740994)
  })

  it('rounds division at the requested precision', () => {
    expect(divide(1, 3, 2)).toBe(0.33)
    expect(divide(1, 8, 2)).toBe(0.13)
    expect(divide(-1, 8, 2)).toBe(-0.13)
    expect(divide(1, 2, 0)).toBe(1)
  })

  it('rejects invalid operands and division by zero', () => {
    expect(() => add(Number.NaN, 1)).toThrow(RangeError)
    expect(() => add('oops', 1)).toThrow(TypeError)
    expect(() => divide(1, 0)).toThrow(RangeError)
    expect(() => divide(1, 3, -1)).toThrow(RangeError)
  })
})

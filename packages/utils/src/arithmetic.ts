/** 可用于精确十进制运算的输入；数字字符串可避免先转换成 number 时丢失原始精度。 */
export type DecimalInput = number | string

interface Decimal {
  integer: bigint
  scale: number
}

const pow10 = (exponent: number) => BigInt(`1${'0'.repeat(exponent)}`)

const parseDecimal = (input: DecimalInput): Decimal => {
  if (typeof input === 'number' && !Number.isFinite(input)) {
    throw new RangeError('运算数必须是有限数字')
  }

  const text = String(input).trim()
  const match = /^([+-]?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(text)
  if (!match) throw new TypeError(`无效的十进制数字：${text}`)

  const [, sign, whole, fraction = '', exponentText = '0'] = match
  const exponent = Number(exponentText)
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 1000) {
    throw new RangeError('十进制指数超出支持范围')
  }

  let integer = BigInt(`${sign}${whole}${fraction}`)
  const scale = fraction.length - exponent
  if (scale < 0) integer *= pow10(-scale)
  return { integer, scale: Math.max(0, scale) }
}

const toNumber = ({ integer, scale }: Decimal): number => {
  const negative = integer < BigInt(0) ? '-' : ''
  const digits = (integer < BigInt(0) ? -integer : integer).toString().padStart(scale + 1, '0')
  const text = scale ? `${negative}${digits.slice(0, -scale)}.${digits.slice(-scale)}` : `${negative}${digits}`
  const result = Number(text)
  if (!Number.isFinite(result)) throw new RangeError('运算结果超出 number 范围')
  return result
}

const align = (left: Decimal, right: Decimal): [bigint, bigint, number] => {
  const scale = Math.max(left.scale, right.scale)
  return [left.integer * pow10(scale - left.scale), right.integer * pow10(scale - right.scale), scale]
}

/** 十进制加法，例如 add(0.1, 0.2) === 0.3。 */
export const add = (left: DecimalInput, right: DecimalInput): number => {
  const [a, b, scale] = align(parseDecimal(left), parseDecimal(right))
  return toNumber({ integer: a + b, scale })
}

/** 十进制减法，例如 subtract(0.3, 0.1) === 0.2。 */
export const subtract = (left: DecimalInput, right: DecimalInput): number => {
  const [a, b, scale] = align(parseDecimal(left), parseDecimal(right))
  return toNumber({ integer: a - b, scale })
}

/** 十进制乘法，例如 multiply(0.1, 0.2) === 0.02。 */
export const multiply = (left: DecimalInput, right: DecimalInput): number => {
  const a = parseDecimal(left)
  const b = parseDecimal(right)
  return toNumber({ integer: a.integer * b.integer, scale: a.scale + b.scale })
}

/** 十进制除法；默认保留最多 12 位小数，末位按四舍五入处理。 */
export const divide = (left: DecimalInput, right: DecimalInput, precision = 12): number => {
  if (!Number.isInteger(precision) || precision < 0 || precision > 100) {
    throw new RangeError('precision 必须是 0 到 100 的整数')
  }
  const a = parseDecimal(left)
  const b = parseDecimal(right)
  if (b.integer === BigInt(0)) throw new RangeError('除数不能为 0')

  const numerator = a.integer * pow10(b.scale + precision)
  const denominator = b.integer * pow10(a.scale)
  const quotient = numerator / denominator
  const remainder = numerator % denominator
  const rounded =
    remainder !== BigInt(0) &&
    (remainder < BigInt(0) ? -remainder : remainder) * BigInt(2) >=
      (denominator < BigInt(0) ? -denominator : denominator)
      ? quotient + (numerator < BigInt(0) !== denominator < BigInt(0) ? BigInt(-1) : BigInt(1))
      : quotient
  return toNumber({ integer: rounded, scale: precision })
}

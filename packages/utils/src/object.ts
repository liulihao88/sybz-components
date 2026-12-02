/**
 * 浅层过滤对象中值为 null、undefined 或空字符串的字段，返回新对象。
 * 0、false、空白字符串、空数组和空对象会保留。
 *
 * @example
 * omitEmpty({ name: '', age: 0, enabled: false, note: null })
 * // => { age: 0, enabled: false }
 */
export function omitEmpty<T extends object>(value: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(value).filter(([, field]) => field !== null && field !== undefined && field !== ''),
  ) as Partial<T>
}

import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { consola } from 'consola'

const elementPlusMocks = vi.hoisted(() => {
  const message = vi.fn()
  return {
    message,
    closeAll: vi.fn(),
    confirm: vi.fn(() => Promise.resolve('confirm')),
  }
})

vi.mock('element-plus', () => ({
  ElMessage: Object.assign(elementPlusMocks.message, {
    closeAll: elementPlusMocks.closeAll,
  }),
  ElMessageBox: {
    confirm: elementPlusMocks.confirm,
    install: {},
  },
}))

import {
  $toast,
  clearStorage,
  clone,
  configureUtils,
  confirm,
  copy,
  debounce,
  getStorage,
  getType,
  getUtilsBuildTime,
  getVariable,
  isEmpty,
  log,
  merge,
  processWidth,
  cssSize,
  random,
  setStorage,
  delay,
  test,
  throttle,
  toLine,
  tryCatch,
  mockValue,
  validate,
  validateForm,
  validateOnSubmit,
} from '../base'

describe('base utils', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    configureUtils({ theme: 'default' })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('sets, gets and clears browser storage', () => {
    setStorage('token', 'abc123')
    setStorage('count', 12)
    setStorage('user', { id: 1, name: 'andy' }, true)

    expect(getStorage('token')).toBe('abc123')
    expect(getStorage('count')).toBe(12)
    expect(getStorage('user', true)).toEqual({ id: 1, name: 'andy' })

    clearStorage('token')
    expect(getStorage('token')).toBeNull()

    clearStorage({ exclude: ['count'] })
    expect(getStorage('count')).toBe(12)
    expect(getStorage('user', true)).toBeNull()

    clearStorage()
    expect(getStorage('count')).toBeNull()
  })

  it('checks empty values with strict and loose modes', () => {
    expect(isEmpty(null)).toBe(true)
    expect(isEmpty(undefined)).toBe(true)
    expect(isEmpty('   ')).toBe(true)
    expect(isEmpty([])).toBe(true)
    expect(isEmpty({})).toBe(true)
    expect(isEmpty(new Map())).toBe(true)
    expect(isEmpty(new Set())).toBe(true)
    expect(isEmpty(new Date('invalid'))).toBe(true)
    expect(isEmpty(0)).toBe(false)
    expect(isEmpty(0, false)).toBe(true)
    expect(isEmpty(false)).toBe(false)
    expect(isEmpty(false, false)).toBe(true)
  })

  it('merges objects while preserving non-empty values', () => {
    expect(merge({ name: '', age: 18, city: 'beijing' }, { name: 'andy', age: 20, city: '' })).toEqual({
      name: 'andy',
      age: 20,
      city: 'beijing',
    })
  })

  it('deep clones objects and repeats arrays', () => {
    const source = { user: { name: 'andy' } }
    const cloned = clone(source)

    expect(cloned).toEqual(source)
    expect(cloned).not.toBe(source)
    expect(cloned.user).not.toBe(source.user)
    expect(clone([1, { id: 2 }], 2)).toEqual([1, { id: 2 }, 1, { id: 2 }])
  })

  it('generates deterministic mockValue values for option arrays and number-like modes', () => {
    expect(mockValue([{ label: 'A', value: 'a' }], 4, { optionsIndex: 0 })).toBe('a')

    vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(mockValue('number', 3)).toBe(111)
    expect(mockValue('ip')).toBe('10.0.11.1')
    expect(mockValue('port')).toBe(1)
  })

  it('returns lower-case raw types and converts names to separator case', () => {
    expect(getType([])).toBe('array')
    expect(getType(null)).toBe('null')
    expect(toLine('CompTitle')).toBe('comp-title')
    expect(toLine('CompTitle', '_')).toBe('comp_title')
  })

  it('normalizes width values', () => {
    expect(processWidth(200)).toEqual({ width: '200px' })
    expect(processWidth(0)).toEqual({ width: '0px' })
    expect(processWidth(0, true)).toBe('0px')
    expect(processWidth('0', true)).toBe('0px')
    expect(processWidth('50%', true)).toBe('50%')
    expect(processWidth('12rem')).toEqual({ width: '12rem' })
    expect(processWidth('calc(100% - 24px)', true)).toBe('calc(100% - 24px)')
    expect(processWidth('min(100%, 1200px)')).toEqual({ width: 'min(100%, 1200px)' })
    expect(processWidth('max(50vw, 320px)', true)).toBe('max(50vw, 320px)')
    expect(processWidth('clamp(320px, 80vw, 1200px)', true)).toBe('clamp(320px, 80vw, 1200px)')
    expect(processWidth('var(--content-width)', true)).toBe('var(--content-width)')
    expect(processWidth('fit-content(240px)', true)).toBe('fit-content(240px)')
    expect(processWidth('auto')).toEqual({ width: 'auto' })
    expect(processWidth('auto', true)).toBe('auto')
    expect(processWidth('max-content', true)).toBe('max-content')
    expect(processWidth('min-content', true)).toBe('min-content')
    expect(processWidth('fit-content')).toEqual({ width: 'fit-content' })
    expect(processWidth('stretch', true)).toBe('stretch')
  })

  it('normalizes css size values without validating css keywords', () => {
    expect(cssSize(200)).toBe('200px')
    expect(cssSize('200')).toBe('200px')
    expect(cssSize(' 200 ')).toBe('200px')
    expect(cssSize('-12.5')).toBe('-12.5px')
    expect(cssSize(200, { unit: false })).toBe(200)
    expect(cssSize('200', { unit: false })).toBe(200)
    expect(cssSize('200', { property: 'width' })).toEqual({ width: '200px' })
    expect(cssSize('200', { unit: false, property: 'width' })).toEqual({ width: 200 })
    expect(cssSize('50%')).toBe('50%')
    expect(cssSize('calc(100% - 24px)')).toBe('calc(100% - 24px)')
    expect(cssSize('max-content')).toBe('max-content')
    expect(cssSize('auto')).toBe('auto')
    expect(cssSize('some-invalid-value')).toBe('some-invalid-value')
    expect(cssSize(true)).toBe('100%')
    expect(cssSize(ref('12rem'))).toBe('12rem')
    expect(cssSize('')).toBeUndefined()
    expect(cssSize('  ')).toBeUndefined()
    expect(cssSize(false)).toBeUndefined()
    expect(cssSize(undefined)).toBeUndefined()
    expect(cssSize(Number.NaN)).toBeUndefined()
  })

  it('validates values in pure mode and returns rule objects', () => {
    expect(validate('mobile', '13800138000', true)).toBe(true)
    expect(validate('email', 'wrong', true)).toBe(false)
    expect(validate('ip', '192.168.1.1', true)).toBe(true)
    expect(validate({ type: 'custom', reg: /^sybz$/, value: 'sybz' }, true)).toBe(true)
    expect(validate('required')).toEqual({
      required: true,
      message: '请输入',
      trigger: ['blur', 'change'],
    })
    expect(validate('change', { required: false, message: '请选择项目' })).toEqual({
      required: false,
      message: '请选择项目',
      trigger: ['blur', 'change'],
    })
    expect(validate('自定义提示')).toEqual({
      required: true,
      message: '自定义提示',
      trigger: ['blur', 'change'],
    })
  })

  it('keeps built-in regex validation strict', () => {
    expect(validate('decimal', '12.5', true)).toBe(true)
    expect(validate('decimal', '12.567', true)).toBe(false)
    expect(validate('decimal', 'abc12x', true)).toBe(false)
    expect(validate('port', '60006', true)).toBe(true)
    expect(validate('port', '65536', true)).toBe(false)
    expect(validate('password', undefined, true)).toBe(false)
  })

  it('returns boolean in pure mode for every rule based type', () => {
    expect(validate('required', '', true)).toBe(false)
    expect(validate('required', 'value', true)).toBe(true)
    expect(validate('password', 'abc_1-', true)).toBe(true)
    expect(validate('password', 'abc!', true)).toBe(false)
    expect(validate('between', { min: 1, max: 9, value: 5 }, true)).toBe(true)
    expect(validate('between', { min: 1, max: 9, value: 10 }, true)).toBe(false)
    expect(validate('length', { min: 2, max: 4, value: 'abc' }, true)).toBe(true)
    expect(validate('length', { min: 2, max: 4, value: 'a' }, true)).toBe(false)
    expect(validate('same', { value: 'pwd', compare: 'pwd' }, true)).toBe(true)
    expect(validate('same', { value: 'pwd', compare: 'other' }, true)).toBe(false)
  })

  it('calls the validator callback once and skips empty optional values', () => {
    const runValidator = (rule: any, value: unknown) => {
      const messages: string[] = []
      let calls = 0
      rule.validator(rule, value, (error?: Error) => {
        calls++
        if (error) messages.push(error.message)
      })
      return { messages, calls }
    }

    expect(runValidator(validate('between', { min: 1, max: 9 }), 99)).toEqual({
      messages: ['数字不能大于9'],
      calls: 1,
    })
    expect(runValidator(validate('between', { min: 1, max: 9 }), 'x')).toEqual({ messages: ['请输入数字'], calls: 1 })
    expect(runValidator(validate('same', { value: 'a' }), 'b')).toEqual({
      messages: ['密码和确认密码要一致'],
      calls: 1,
    })
    expect(runValidator(validate('mobile', { required: false }), '')).toEqual({ messages: [], calls: 1 })
    expect(runValidator(validate('mobile'), '')).toEqual({ messages: ['请输入正确的手机号'], calls: 1 })
  })

  it('builds length messages from min and max', () => {
    expect(validate('length').message).toBe('请输入')
    expect(validate('length', { min: 1 }).message).toBe('请输入至少1个字符')
    expect(validate('length', { max: 5 }).message).toBe('请输入最多5个字符')
    expect(validate('length', { min: 1, max: 5 }).message).toBe('请输入1到5个字符')
  })

  it('falls back to required only when custom reg is missing', () => {
    expect(validate('custom')).toEqual({
      required: true,
      message: '请输入',
      trigger: ['blur', 'change'],
    })
  })

  it('creates submit-only validation rules and supports pure validation', () => {
    expect(validateOnSubmit('required')).toEqual({
      required: true,
      message: '请输入',
      trigger: [],
    })
    expect(validateOnSubmit({ type: 'mobile', value: '13800138000' }, true)).toBe(true)
  })

  it('wraps form validation as a promise', async () => {
    elementPlusMocks.message.mockClear()
    const successForm = {
      validate(callback: (valid: boolean, status: Record<string, unknown>) => void) {
        callback(true, { name: 'ok' })
      },
    }

    await expect(validateForm(ref(successForm))).resolves.toEqual({ name: 'ok' })
    expect(elementPlusMocks.message).not.toHaveBeenCalled()

    const errorStatus = { name: [{ message: '请输入名称' }] }
    const failForm = {
      validate(callback: (valid: boolean, status: Record<string, unknown>) => void) {
        callback(false, errorStatus)
      },
    }

    await expect(validateForm(failForm, { showMessage: false })).rejects.toBe(errorStatus)
    expect(elementPlusMocks.message).not.toHaveBeenCalled()
  })

  it('selects a form error message and preserves explicit overrides', async () => {
    elementPlusMocks.message.mockClear()
    const validateWithStatus = (status: Record<string, unknown>) => ({
      validate(callback: (valid: boolean, errors: Record<string, unknown>) => void) {
        callback(false, status)
      },
    })
    const expectToast = (message: string) =>
      expect(elementPlusMocks.message).toHaveBeenLastCalledWith(expect.objectContaining({ message, type: 'error' }))

    const required = { name: [{ message: '请输入名称' }] }
    await expect(validateForm(validateWithStatus(required))).rejects.toBe(required)
    expectToast('存在必填项未填写，请补充完整')

    const mixed = {
      name: [{ message: '请输入名称' }],
      code: [{ message: '编号最多输入 6 个字符' }],
    }
    await expect(validateForm(validateWithStatus(mixed))).rejects.toBe(mixed)
    expectToast('编号最多输入 6 个字符')

    const duplicate = { code: [{ message: '编号已存在', fieldValue: '123456' }] }
    await expect(validateForm(validateWithStatus(duplicate))).rejects.toBe(duplicate)
    expectToast('编号已存在')

    const invalid = { phone: [{ message: '请输入正确的手机号' }] }
    await expect(validateForm(validateWithStatus(invalid))).rejects.toBe(invalid)
    expectToast('请输入正确的手机号')

    await expect(validateForm(validateWithStatus(mixed), { message: '请检查表单', detail: true })).rejects.toBe(mixed)
    expectToast('请检查表单name,code')

    const callCount = elementPlusMocks.message.mock.calls.length
    await expect(validateForm(validateWithStatus(mixed), { message: '' })).rejects.toBe(mixed)
    expect(elementPlusMocks.message).toHaveBeenCalledTimes(callCount)
  })

  it('delays and invokes optional callback', async () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const promise = delay(100, fn)

    await vi.advanceTimersByTimeAsync(100)
    await expect(promise).resolves.toBeUndefined()
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('wraps success and failure with tryCatch and toggles loading refs', async () => {
    const loading = ref(false)

    await expect(tryCatch(Promise.resolve('promise-ok'))).resolves.toEqual({ data: 'promise-ok', error: null })
    await expect(tryCatch(() => 'ok', loading)).resolves.toEqual({ data: 'ok', error: null })
    expect(loading.value).toBe(false)

    const error = new Error('fail')
    const result = await tryCatch(() => {
      throw error
    }, loading)

    expect(result.data).toBeNull()
    expect(result.error).toBe(error)
    expect(loading.value).toBe(false)

    const warn = vi.spyOn(consola, 'warn').mockImplementation(() => {})
    await tryCatch(() => 'ok', { value: false } as any)
    expect(warn).toHaveBeenCalledWith('Cannot modify non-ref sendLoading directly!')
  })

  it('throttles repeated calls', async () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100)

    throttled('first')
    throttled('second')
    throttled('third')

    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('first')

    await vi.advanceTimersByTimeAsync(100)
    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenLastCalledWith('third')
  })

  it('supports throttle leading and trailing options', async () => {
    vi.useFakeTimers()
    const leadingFalseFn = vi.fn()
    const leadingFalse = throttle(leadingFalseFn, 100, { leading: false })

    leadingFalse('first')
    leadingFalse('second')

    expect(leadingFalseFn).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(100)
    expect(leadingFalseFn).toHaveBeenCalledTimes(1)
    expect(leadingFalseFn).toHaveBeenLastCalledWith('second')

    const trailingFalseFn = vi.fn()
    const trailingFalse = throttle(trailingFalseFn, 100, { trailing: false })

    trailingFalse('first')
    trailingFalse('second')

    await vi.advanceTimersByTimeAsync(100)
    expect(trailingFalseFn).toHaveBeenCalledTimes(1)
    expect(trailingFalseFn).toHaveBeenLastCalledWith('first')
  })

  it('supports throttle cancel, flush and result callback', async () => {
    vi.useFakeTimers()
    const resultCallback = vi.fn()
    const fn = vi.fn((value: string) => value.toUpperCase())
    const throttled = throttle(fn, 100, {}, resultCallback)

    expect(throttled('first')).toBe('FIRST')
    expect(resultCallback).toHaveBeenLastCalledWith('FIRST')

    throttled('second')
    expect(throttled.flush()).toBe('SECOND')
    expect(fn).toHaveBeenCalledTimes(2)
    expect(resultCallback).toHaveBeenLastCalledWith('SECOND')

    throttled('third')
    throttled.cancel()

    await vi.advanceTimersByTimeAsync(100)
    expect(fn).toHaveBeenCalledTimes(2)
  })

  it('debounces repeated calls and supports immediate mode', async () => {
    vi.useFakeTimers()
    const resultCallback = vi.fn()
    const fn = vi.fn((value: string) => value.toUpperCase())
    const debounced = debounce(fn, 100, false, resultCallback)
    const promise = debounced('sybz')

    await vi.advanceTimersByTimeAsync(100)
    await expect(promise).resolves.toBe('SYBZ')
    expect(fn).toHaveBeenCalledTimes(1)
    expect(resultCallback).toHaveBeenCalledWith('SYBZ')

    const immediateFn = vi.fn((value: string) => value)
    const immediateDebounced = debounce(immediateFn, 100, true)

    await expect(immediateDebounced('now')).resolves.toBe('now')
    expect(immediateFn).toHaveBeenCalledTimes(1)
  })

  it('supports debounce cancel', async () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)

    debounced('skip')
    debounced.cancel()

    await vi.advanceTimersByTimeAsync(100)
    expect(fn).not.toHaveBeenCalled()
  })

  it('returns random integer inside range', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    expect(random(1, 3)).toBe(2)
  })

  it('normalizes toast calls and shortcuts', () => {
    $toast('保存成功', 's', { closeAll: true, duration: 1000 })
    expect(elementPlusMocks.closeAll).toHaveBeenCalledTimes(1)
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '保存成功',
      type: 'success',
      closeAll: true,
      duration: 1000,
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast s-antd-message',
    })

    $toast({ message: '原生样式', type: 'warning', customClass: 'el' })
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '原生样式',
      type: 'warning',
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast',
    })

    $toast.error('失败')
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '失败',
      type: 'error',
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast s-antd-message',
    })

    $toast('不显示关闭按钮', { showClose: false })
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '不显示关闭按钮',
      type: 'success',
      dangerouslyUseHTMLString: true,
      showClose: false,
      customClass: 's-toast s-antd-message',
    })
  })

  it('normalizes danger aliases to error for all toast call forms', () => {
    for (const type of ['danger', 'd'] as const) {
      $toast('失败', type)
      expect(elementPlusMocks.message.mock.lastCall?.[0]).toMatchObject({ type: 'error' })
      $toast({ message: '失败', type })
      expect(elementPlusMocks.message.mock.lastCall?.[0]).toMatchObject({ type: 'error' })
      $toast('失败', { type })
      expect(elementPlusMocks.message.mock.lastCall?.[0]).toMatchObject({ type: 'error' })
    }
    $toast.danger('失败')
    expect(elementPlusMocks.message.mock.lastCall?.[0]).toMatchObject({ type: 'error' })
    expect($toast.danger).toBe($toast.error)
  })

  it('resolves global Vue components from an HTML toast string', () => {
    const Tag = { name: 'STag', render: () => null }
    const Button = { name: 'SButton', render: () => null }
    const handleClick = vi.fn()
    const appRoot = document.createElement('div') as HTMLDivElement & { __vue_app__?: unknown }
    appRoot.id = 'app'
    appRoot.__vue_app__ = { _context: { components: { STag: Tag, SButton: Button } } }
    document.body.append(appRoot)

    try {
      $toast('<s-tag type="danger">你好</s-tag><s-button @click="showTip">按钮</s-button>', {
        dangerouslyUseHTMLString: true,
        handlers: { showTip: handleClick },
      })
      const options = elementPlusMocks.message.mock.lastCall?.[0]
      expect(options).not.toHaveProperty('handlers')
      expect(options.dangerouslyUseHTMLString).toBe(false)
      expect(options.message.children[0].type).toBe(Tag)
      expect(options.message.children[0].props.type).toBe('danger')
      expect(options.message.children[1].type).toBe(Button)
      options.message.children[1].props.onClick()
      expect(handleClick).toHaveBeenCalledOnce()
    } finally {
      appRoot.remove()
    }
  })

  it('renders string icons through the globally registered SIcon', () => {
    const SIcon = { name: 'SIcon', render: () => null }
    const appContext = { components: { SIcon } }
    const appRoot = document.createElement('div') as HTMLDivElement & { __vue_app__?: unknown }
    appRoot.id = 'app'
    appRoot.__vue_app__ = { _context: appContext }
    document.body.append(appRoot)

    try {
      $toast('图标提示', {
        icon: 'mdi:ab-testing',
        iconAttrs: { size: 24, color: '#f00', source: 'iconify', style: { marginRight: '4px' } },
      })
      const options = elementPlusMocks.message.mock.lastCall?.[0]
      expect(options).not.toHaveProperty('iconAttrs')
      expect(elementPlusMocks.message.mock.lastCall?.[1]).toBe(appContext)
      const icon = options.icon()
      expect(icon.type).toBe(SIcon)
      expect(icon.props).toMatchObject({
        icon: 'mdi:ab-testing',
        cursor: 'default',
        size: 24,
        color: '#f00',
        source: 'iconify',
        style: { marginRight: '4px' },
      })
    } finally {
      appRoot.remove()
    }
  })

  it('finds the app context from a mount container that is not #app', () => {
    const SIcon = { name: 'SIcon', render: () => null }
    const appContext = { components: { SIcon } }
    const appRoot = document.createElement('div') as HTMLDivElement & { __vue_app__?: unknown }
    appRoot.setAttribute('data-v-app', '')
    appRoot.__vue_app__ = { _context: appContext }
    document.body.append(appRoot)

    try {
      $toast('图标提示', { icon: 'Plus' })
      const options = elementPlusMocks.message.mock.lastCall?.[0]
      expect(options.icon().type).toBe(SIcon)
      expect(elementPlusMocks.message.mock.lastCall?.[1]).toBe(appContext)
    } finally {
      appRoot.remove()
    }
  })

  it('copies text and optionally hides toast', async () => {
    vi.stubGlobal('navigator', {})
    const execCommand = vi.fn().mockReturnValue(true)
    Object.defineProperty(document, 'execCommand', {
      value: execCommand,
      configurable: true,
    })

    expect(await copy('复制内容')).toBe(true)
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '复制内容复制成功',
      type: 'success',
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast s-antd-message',
    })

    elementPlusMocks.message.mockClear()
    expect(await copy('静默复制', { hideToast: true })).toBe(true)
    expect(elementPlusMocks.message).not.toHaveBeenCalled()
  })

  it('logs refs and plain values through consola', () => {
    const logger = vi.spyOn(consola, 'log').mockImplementation(() => {})

    log('count', ref(1))
    log('data', { id: 1 })

    expect(logger).toHaveBeenCalledTimes(2)
  })

  it('renders registered components in confirm strings and respects plain text mode', async () => {
    const Tag = { name: 'STag', render: () => null }
    const context = { components: { STag: Tag } } as any
    const message = '<s-tag type="danger">当前记录</s-tag>'
    await confirm(message, { appContext: context })
    const calls = elementPlusMocks.confirm.mock.calls as unknown as [any, { dangerouslyUseHTMLString: boolean }][]
    const [rendered, options] = calls[calls.length - 1]
    expect((rendered as any).children[0].type).toBe(Tag)
    expect((rendered as any).children[0].props.type).toBe('danger')
    expect(options.dangerouslyUseHTMLString).toBe(false)
    await confirm(message, { appContext: context, dangerouslyUseHTMLString: false })
    expect(calls[calls.length - 1][0]).toBe(message)
  })

  it('uses a plain confirm header by default and opts into gradient without forwarding custom options', async () => {
    const calls = elementPlusMocks.confirm.mock.calls as unknown as [unknown, Record<string, any>][]
    await confirm('默认标题栏')
    expect(calls[calls.length - 1][1].customClass).not.toContain('s-message-box--header-gradient')
    await confirm('渐变标题栏', { headerGradient: true })
    expect(calls[calls.length - 1][1].customClass).toContain('s-message-box--header-gradient')
    expect(calls[calls.length - 1][1]).not.toHaveProperty('headerGradient')
  })

  it('opens confirm with default, theme and append target options', async () => {
    const appendTarget = document.createElement('div')
    appendTarget.id = 'dialogRoot'
    document.body.appendChild(appendTarget)

    await expect(confirm('确认删除？', { theme: 'chenghua', appendTo: 'dialogRoot' })).resolves.toBe('confirm')
    expect(elementPlusMocks.confirm).toHaveBeenLastCalledWith(
      '确认删除？',
      expect.objectContaining({
        title: '提示',
        draggable: true,
        showCancelButton: true,
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        dangerouslyUseHTMLString: true,
        appendTo: appendTarget,
        customClass: 's-message-box--selectable-title s-message-box--chenghua',
        confirmButtonClass: 's-message-box__confirm-btn s-message-box__confirm-btn--chenghua',
        cancelButtonClass: 's-message-box__cancel-btn s-message-box__cancel-btn--chenghua',
      }),
    )
  })

  it('uses the global utils theme and allows a call to override it', async () => {
    configureUtils({ theme: 'shijingshan' })

    $toast('全局主题')
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '全局主题',
      type: 'success',
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast s-antd-message s-antd-message--shijingshan',
    })

    $toast({ message: '单次覆盖', theme: 'chenghua' })
    expect(elementPlusMocks.message).toHaveBeenLastCalledWith({
      message: '单次覆盖',
      dangerouslyUseHTMLString: true,
      showClose: true,
      customClass: 's-toast s-antd-message s-antd-message--chenghua',
    })

    await confirm('使用全局主题')
    expect(elementPlusMocks.confirm).toHaveBeenLastCalledWith(
      '使用全局主题',
      expect.objectContaining({
        customClass: 's-message-box--selectable-title s-message-box--shijingshan',
        confirmButtonClass: 's-message-box__confirm-btn s-message-box__confirm-btn--shijingshan',
      }),
    )

    await confirm('关闭全局主题', { theme: 'default' })
    expect(elementPlusMocks.confirm).toHaveBeenLastCalledWith(
      '关闭全局主题',
      expect.objectContaining({
        customClass: 's-message-box--selectable-title',
        confirmButtonClass: 's-message-box__confirm-btn',
      }),
    )
  })

  it('applies delete variant defaults and escapes the target', async () => {
    await expect(
      confirm({
        variant: 'delete',
        target: '<机器之心>',
        theme: 'shijingshan',
      }),
    ).resolves.toBe('confirm')

    expect(elementPlusMocks.confirm).toHaveBeenLastCalledWith(
      '确认要删除<code type="danger">&lt;机器之心&gt;</code>吗？删除后不可恢复。',
      expect.objectContaining({
        title: '删除确认',
        confirmButtonText: '删除',
        customClass: 's-message-box--selectable-title s-message-box--shijingshan s-message-box--delete',
      }),
    )
  })

  it('supports a numeric delete target', async () => {
    await expect(confirm({ variant: 'delete', target: 2 })).resolves.toBe('confirm')

    expect(elementPlusMocks.confirm).toHaveBeenLastCalledWith(
      '确认要删除<code type="danger">2</code>吗？删除后不可恢复。',
      expect.objectContaining({
        title: '删除确认',
        confirmButtonText: '删除',
      }),
    )
  })

  it('reads css variables and reports utils build time fallback', () => {
    document.documentElement.style.setProperty('--sybz-test-color', '#1677ff')

    expect(getVariable('--sybz-test-color')).toBe('#1677ff')
    expect(getVariable('--sybz-missing-color', 'fallback')).toBe('fallback')
    expect(getUtilsBuildTime()).toBe('未注入')
    expect(getUtilsBuildTime('fallback-time')).toBe('fallback-time')
    expect(test()).toBe('build time: 未注入')
  })
})

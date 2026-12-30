import { onBeforeUnmount } from 'vue'

/** 长按开始重复前的等待时间，较 Element Plus 原生 600ms 快一倍 */
export const PRESS_REPEAT_DELAY = 300
/** 长按重复间隔，较 Element Plus 原生 100ms 快一倍 */
export const PRESS_REPEAT_INTERVAL = 50

export interface UsePressRepeatOptions {
  /** 是否在按下时立即触发一次，默认 false */
  immediate?: boolean
}

export function usePressRepeat() {
  let delayTimer: number | undefined
  let intervalTimer: number | undefined
  let stopHandler: (() => void) | undefined

  const stop = () => {
    if (delayTimer !== undefined) {
      window.clearTimeout(delayTimer)
      delayTimer = undefined
    }
    if (intervalTimer !== undefined) {
      window.clearInterval(intervalTimer)
      intervalTimer = undefined
    }
    if (stopHandler) {
      document.removeEventListener('mouseup', stopHandler, true)
      window.removeEventListener('blur', stopHandler)
      stopHandler = undefined
    }
  }

  const start = (action: () => void, options: UsePressRepeatOptions = {}) => {
    stop()
    if (options.immediate) action()
    delayTimer = window.setTimeout(() => {
      delayTimer = undefined
      intervalTimer = window.setInterval(action, PRESS_REPEAT_INTERVAL)
    }, PRESS_REPEAT_DELAY)
    const handleStop = () => stop()
    stopHandler = handleStop
    document.addEventListener('mouseup', handleStop, true)
    window.addEventListener('blur', handleStop)
  }

  onBeforeUnmount(stop)

  return {
    start,
    stop,
  }
}

export default usePressRepeat

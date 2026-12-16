import { onMounted, readonly, ref } from 'vue'
import { getStorage, setStorage } from '@sybz-components/utils'

const codeVisible = ref(false)
let initialized = false

const toggleCodeVisible = () => {
  codeVisible.value = !codeVisible.value

  try {
    setStorage('codeVisible', codeVisible.value)
  } catch {
    // 存储不可用时，仍然即时切换当前页面。
  }
}

export const useCodeVisibility = () => {
  onMounted(() => {
    if (initialized) return
    initialized = true

    try {
      codeVisible.value = getStorage('codeVisible') === true
    } catch {
      // 存储不可用时，默认折叠代码。
    }
  })

  return { codeVisible: readonly(codeVisible), toggleCodeVisible }
}

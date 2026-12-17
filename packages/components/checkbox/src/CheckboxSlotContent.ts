import { cloneVNode, defineComponent, isVNode, onMounted, onUpdated } from 'vue'
import type { VNode } from 'vue'

export interface CheckboxSlotOption {
  value: any
  label: any
  disabled: boolean
}

/** 只解析实际渲染的选项，不执行组件内部插槽；支持 Fragment 和普通容器。 */
export default defineComponent({
  name: 'SCheckboxSlotContent',
  props: {
    border: { type: Boolean, default: false },
  },
  emits: ['options'],
  setup(props, { slots, emit }) {
    let nodes: VNode[] = []
    let previous: CheckboxSlotOption[] = []
    const publish = () => {
      const options: CheckboxSlotOption[] = []
      const visit = (children: unknown) => {
        if (!Array.isArray(children)) return
        for (const node of children) {
          if (!isVNode(node)) continue
          const type = node.type as { name?: string; __name?: string }
          const name = typeof node.type === 'string' ? node.type : type?.name || type?.__name
          if (['ElCheckbox', 'ElCheckboxButton', 'el-checkbox', 'el-checkbox-button'].includes(name || '')) {
            const props = node.props ?? {}
            options.push({
              value: props.value ?? props.label,
              label: props.label,
              disabled: props.disabled === '' || Boolean(props.disabled),
            })
          } else visit(node.children)
        }
      }
      visit(nodes)
      if (
        options.length !== previous.length ||
        options.some((option, i) => {
          const old = previous[i]
          return (
            !old ||
            !Object.is(option.value, old.value) ||
            option.label !== old.label ||
            option.disabled !== old.disabled
          )
        })
      ) {
        previous = options
        emit('options', options)
      }
    }
    onMounted(publish)
    onUpdated(publish)
    const applyBorder = (children: VNode[]): VNode[] =>
      children.map((node) => {
        if (!isVNode(node)) return node
        const type = node.type as { name?: string; __name?: string }
        const name = typeof node.type === 'string' ? node.type : type?.name || type?.__name
        if (name === 'ElCheckbox' || name === 'el-checkbox') {
          return cloneVNode(node, { border: node.props?.border ?? props.border })
        }
        if (Array.isArray(node.children)) {
          const cloned = cloneVNode(node)
          cloned.children = applyBorder(node.children as VNode[])
          return cloned
        }
        return node
      })
    return () => (nodes = applyBorder(slots.default?.() ?? []))
  },
})

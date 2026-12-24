# other 示例中的属性切换

在本组件库新增或修改任意 `other.vue` 时，其中用于切换示例属性的每个 `s-radio` 都遵循同一标题格式：

1. 属性名用 `<s-tag>属性名</s-tag>` 高亮。
2. 紧接一句简短的属性含义，用 `<s-tag type='info'>说明</s-tag>` 展示。使用实际的 `type="info"` 属性。
3. 然后列出可选值，真正的默认值用 `<s-text type='primary'>默认值</s-text>` 高亮，其他值使用普通文本。默认值始终以组件实现为准，不跟随当前选中项变化。

标题只保留这一行，不在示例前后重复解释属性。`s-radio` 的 `title` 默认支持上述组件标签；不要为了标签高亮额外创建包装组件、转换函数或配置数组。

保持一个 `ref` 对象管理待切换属性，`s-radio` 直接绑定对象属性，并将对象 `v-bind` 到同一个演示组件。布尔值可用 `type="boolean"`，其他选项直接写在模板中。

```vue
<script setup lang="ts">
import { ref } from 'vue'

const flexProps = ref({ column: false, wrap: 'nowrap' })
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="flexProps.column"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>column</s-tag> <s-tag type='info' mr='2'>纵向排列</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="flexProps.wrap"
      :options="['wrap', 'nowrap', 'wrap-reverse']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>wrap</s-tag> <s-tag type='info' mr='2'>换行方式</s-tag> wrap / <s-text type='primary'>nowrap</s-text> / wrap-reverse"
    />
    <s-flex v-bind="flexProps">
      <div>1</div>
      <div>2</div>
    </s-flex>
  </s-flex>
</template>
```

`other` 紧跟基础用法，在 `home.md` 中用 `::: other` 引入。简单属性汇总在此处；需要独立组合交互的属性才拆成单独示例，放在示例区末尾、属性表之前。

弹框等遮罩组件的属性切换选项放在其 body 中，打开一次后直接实时调整当前组件，保持控制选项可用。

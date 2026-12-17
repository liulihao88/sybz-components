<template>
  <s-flex column gap>
    <s-warning title="你好">
      <template #icon>
        <s-icon icon="mdi:ab-testing" type="warning" color="warning" />
      </template>
      默认插槽可直接写正文，也可以放
      <s-tag>组件</s-tag>
      。
    </s-warning>
    <s-warning title="自定义图标">
      <template #icon><s-icon icon="mdi:ab-testing" type="warning" /></template>
      自定义图标与默认图标使用相同间距。
    </s-warning>
    <s-warning>
      <template #title>自定义title</template>
      <template #extra><s-tag type="info">extra 插槽</s-tag></template>
      <template #content>具名 content 插槽优先于默认插槽和 content 属性。</template>
      默认正文
    </s-warning>
    <s-warning content="纯文本属性：<b>不会解析</b>" :dangerouslyUseHTMLString="false" />
  </s-flex>
</template>

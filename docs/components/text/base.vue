<template>
  <s-flex direction="column" gap>
    <s-text color="main">强调文字（85）</s-text>
    <s-text>正文文字（65，默认）</s-text>
    <s-text color="secondary">次要文字（45）</s-text>
    <s-text type="primary">主题主色文字</s-text>
    <s-text>
      请在
      <s-text mark>截止日期前</s-text>
      完成提交。
    </s-text>
    <s-text>
      审核结果：
      <s-text mark type="danger">已通过</s-text>
    </s-text>
    <s-text>
      搜索匹配：
      <s-text mark bg="var(--el-color-warning-light-9)">关键词</s-text>
    </s-text>
  </s-flex>
</template>

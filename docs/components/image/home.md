# image图片

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-image src="https://example.com/image.png" width="240" height="150" />' />

## 属性事件插槽简介

<ApiIntro />

[Element Plus Image Documentation](https://element-plus.org/zh-CN/component/image.html)

### 基础用法（width 默认值：未设置；height 默认值：未设置）

:::demo 展示基础图片和尺寸设置。基础写法：`<s-image src="图片地址" width="240" height="150" />`。属性：`src` 类型 `string`，默认值 `''`；`width`、`height` 类型 `string / number`，默认值未设置；`fit` 继承 Element Plus，可选 `fill / contain / cover / none / scale-down`，默认值 `''`。
image/base
:::

### 本地源码图片（resolver 默认值：未设置）

:::demo 展示 `src/assets` 图片的简写路径。基础写法：`<s-image src="overview/group1.png" :resolver="resolver" />`。属性：`resolver` 类型 `(src: string) => string | undefined`，默认值未设置；全局配置后无需在每个组件上传递。
image/resolver
:::

### 插槽

:::demo `s-image` 使用可正常加载的本地图片，并保留 Element Plus Image 的全部插槽。基础写法：`<s-image src="图片地址"><template #error>加载失败</template></s-image>`。插槽：`placeholder / error / viewer / progress / toolbar / viewer-error`；其中 `placeholder` 仅在加载过程中出现，`error` 仅在加载失败时出现。
image/slots
:::

### 更多属性（download 默认值：true；downloadFileName 默认值：''）

:::demo 预览时默认显示下载按钮，可通过 `download-file-name` 指定保存名称。基础写法：`<s-image src="图片地址" preview download-file-name="题目插图.jpg" />`。属性：`download` 可选 `true / false`，默认值 `true`；`downloadFileName` 为文件名字符串，默认值 `''`，此时从预览地址推断。点击按钮下载当前预览图片。跨域图片需要服务端允许 CORS，下载失败时会提示并尝试打开原图。自定义 `toolbar` 插槽时由插槽内容控制按钮。
image/other
:::

### 全局路径配置

如果图片位于 `public/images`，可以统一配置基础路径：

```ts
app.use(SybzComponents, {
  image: {
    basePath: '/images',
  },
})
```

之后业务中只需使用：

```vue
<s-image src="tenant/test1.png" />
```

如果图片位于 `src/assets/images`，必须先让 Vite 静态收集资源，再统一配置解析器：

```ts
import SybzComponents, { createImageResolver } from 'sybz-components'

const imageModules = import.meta.glob('/src/assets/images/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

app.use(SybzComponents, {
  image: {
    resolver: createImageResolver(imageModules, '/src/assets/images'),
  },
})
```

业务组件中同样只需写 `<s-image src="tenant/test1.png" />`。`preview-src-list` 中的相对路径也会自动解析。

### 属性

| 属性名              | 说明                                               | 类型                      | 默认值  |
| ------------------- | -------------------------------------------------- | ------------------------- | ------- |
| `src`               | 图片地址，相对路径会通过 resolver 或 basePath 解析 | string                    | `''`    |
| `width`             | 图片宽度，数字自动补 `px`                          | string / number           | -       |
| `height`            | 图片高度，数字自动补 `px`                          | string / number           | -       |
| `basePath`          | 相对图片的公共基础路径                             | string                    | `''`    |
| `resolver`          | 自定义图片路径解析函数                             | `(src) => string \| void` | -       |
| `preview`           | 是否直接使用当前 `src` 开启单图预览                | boolean                   | `false` |
| `previewTeleported` | 是否将 image-viewer 插入至 body 元素上             | boolean                   | `false` |
| `download`          | 是否在预览工具栏显示当前图片的下载按钮             | boolean                   | `true`  |
| `downloadFileName`  | 下载时使用的文件名；为空时从预览地址推断           | string                    | `''`    |
| `previewSrcList`    | 图片预览列表，其中的相对路径也会被解析             | string[]                  | `[]`    |

其他属性、事件和方法与 Element Plus Image 保持一致，包括 `fit`、`lazy`、`loading`、`preview-src-list`、`load`、`error`、`switch`、`close`、`show` 和 `showPreview()`。

### 问答

**图片预览无法全屏怎么办？**  
如果 `s-image` 嵌套在会修改 `transform`、`overflow` 等属性的父元素中，预览层会被限制在父元素内部。此时设置 `preview-teleported`，将 image-viewer 插入到 body 元素上即可正常全屏。

**如何让预览图片完整居中显示？**

预览工具栏提供“自适应屏幕 / 原始大小”切换按钮；切换到自适应屏幕时会重置缩放和旋转，并按比例缩放至完整居中显示（小图会放大，大图会缩小），切换到原始大小时恢复图片原始尺寸。

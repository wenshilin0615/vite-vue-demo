# 变更：添加Box组件展开收起功能

## 为什么
当前Box组件缺少展开收起功能，用户无法动态调整盒子的显示大小来查看更多或更少的内容。添加此功能可以提升用户体验，让用户根据需要灵活控制界面布局。

## 变更内容
- 在BoxHeader组件的header-right区域添加展开/收起按钮
- 实现点击切换展开状态的交互逻辑
- 展开时盒子整体高度变为原来的2倍（从98px变为196px）
- 添加平滑的过渡动画效果
- 保持组件的响应式特性和类型安全

## 影响
- 受影响规范：box-component
- 受影响代码：
  - src/views/Box/BoxHeader.vue（添加展开按钮和点击事件）
  - src/views/Box/BoxItem.vue（管理展开状态和传递props）
  - src/views/Box/BoxContainer.vue（响应高度变化）
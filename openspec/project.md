# 项目 上下文

## 目的
这是一个基于Vue 3的金融市场数据展示应用，主要用于展示实时价格信息和市场数据。项目包含可展开收起的Box组件，用于显示交易对的买卖价格信息。

## 技术栈
- Vue 3 (Composition API)
- TypeScript
- Vite (构建工具)
- SCSS (样式预处理器)
- Vue Router (路由管理)

## 项目约定

### 代码风格
- 使用TypeScript进行类型安全
- 采用Composition API编写Vue组件
- 使用SCSS进行样式管理，通过@use导入变量
- 组件命名采用PascalCase
- 文件命名采用PascalCase (Vue组件)
- 使用ESLint和Prettier进行代码格式化

### 架构模式
- 组件化架构：将UI拆分为可复用的组件
- 单文件组件(SFC)：template、script、style分离
- Props向下传递，Events向上传递
- 使用computed进行响应式计算
- 样式变量统一管理在variables.scss中

### 测试策略
- 组件单元测试
- 用户交互测试
- 响应式数据变化测试

### Git工作流
- 使用feature分支进行功能开发
- 提交信息遵循约定式提交规范
- 代码审查后合并到主分支

## 领域上下文
- 金融市场数据展示：包含交易对(pair)、工具(instrument)、买价(bid)、卖价(ask)等概念
- 价格状态管理：正常状态(OK)和异常状态的处理
- 实时数据更新：组件需要响应数据变化并更新UI
- Box组件：可展开收起的容器，用于显示市场数据

## 重要约束
- 必须保持响应式设计
- 性能优化：避免不必要的重渲染
- 类型安全：所有props和数据必须有明确的TypeScript类型
- 样式一致性：使用统一的设计变量

## 外部依赖
- Vue 3框架及其生态系统
- Vite构建工具
- SCSS预处理器
- TypeScript编译器

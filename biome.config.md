# Biome 配置说明

## 配置项解释

### vcs (版本控制)
- `enabled: false` - 禁用VCS集成
- `clientKind: "git"` - 指定Git作为VCS客户端
- `useIgnoreFile: false` - 不使用.gitignore文件

### files (文件处理)
- `ignoreUnknown: false` - 不忽略未知文件类型
- `ignore: ["node_modules", "dist", "build"]` - 忽略的目录

### formatter (格式化器)
- `enabled: true` - 启用格式化
- `indentStyle: "space"` - 使用空格缩进
- `indentWidth: 2` - 缩进宽度2个空格
- `lineWidth: 100` - 行宽限制100字符

### organizeImports (导入排序)
- `enabled: true` - 启用自动排序导入语句

### linter (代码检查)
- `recommended: true` - 启用推荐规则
- `useImportType: "off"` - 关闭强制使用import type
- `noExplicitAny: "off"` - 允许使用any类型

### javascript (JavaScript配置)
- `quoteStyle: "single"` - 使用单引号
- `semicolons: "asNeeded"` - 仅在必要时添加分号
- `trailingCommas: "all"` - 在所有可能的地方添加尾随逗号

### css (CSS配置)
- 启用CSS格式化和检查
- 使用2空格缩进和单引号

## trailingCommas 选项说明

- `"none"` - 不添加尾随逗号
- `"es5"` - 仅在ES5支持的地方添加（对象、数组）
- `"all"` - 在所有可能的地方添加（包括函数参数、导入等）

选择 `"all"` 的原因：
1. 现代JavaScript/TypeScript项目通常使用ES2017+
2. 更好的Git diff体验
3. 更容易添加新的参数或属性
4. Vue 3 + TypeScript 项目推荐使用
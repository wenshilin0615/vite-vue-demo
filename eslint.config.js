// ESLint 配置 - 专门处理 Vue 单文件组件
// Biome 处理 JS/TS 文件，ESLint 处理 Vue 文件

import pluginVue from 'eslint-plugin-vue'
import vueTsEslintConfig from '@vue/eslint-config-typescript'
import tseslint from 'typescript-eslint'

export default [
  // Vue 文件配置
  {
    files: ['**/*.vue'], // 仅针对 .vue 文件
    languageOptions: {
      parserOptions: {
        parser: '@typescript-eslint/parser', // 使用 TypeScript 解析器解析 <script> 部分
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  },
  
  // Vue 推荐规则 - 包含更多检查
  ...pluginVue.configs['flat/recommended'],
  
  // TypeScript 规则
  ...tseslint.configs.recommended,
  
  // Vue + TypeScript 配置
  ...vueTsEslintConfig(),
  
  // 自定义规则
  {
    files: ['**/*.vue'],
    rules: {
      'vue/no-unused-components': 'error',     // 检查未使用的组件（如 BoxHeader）
      'vue/no-unused-vars': 'error',           // 检查模板中未使用的变量
      'vue/no-undef-components': 'error',      // 检查未定义的组件
      'vue/component-name-in-template-casing': ['error', 'PascalCase'], // 组件名大小写
      'vue/html-self-closing': 'off',          // 关闭 HTML 自闭合规则，允许 <div></div> 写法
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
]
<template>
  <div>
    <h1>🎉Learning</h1>
    <button @click="count++">点击了 {{ count }} 次</button>
  </div>
</template>

<script>
export default {
  name: 'ToDoList',
}
</script>
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
<style scoped>
/* 这里可以添加样式 */
</style>

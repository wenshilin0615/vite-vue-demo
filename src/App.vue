<!--
 * @Author: 温石林
 * @Description: App
 * @FilePath: \src\App.vue
-->
<!-- src/App.vue -->
<template>
  <div class="container">
    <NavBar />
  </div>
  <RouterView />
</template>

<script>
import NavBar from '@/components/NavBar.vue'

export default {
  components: {
    NavBar,
  },
}
</script>

<style scoped>
.container {
  text-align: center;
  font-family: Arial, sans-serif;
}
button {
  padding: 10px 20px;
  font-size: 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

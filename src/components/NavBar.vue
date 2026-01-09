<template>
  <nav>
    <RouterLink to="/">
      Home
    </RouterLink>
    <RouterLink to="/Count">
      Count
    </RouterLink>
    <RouterLink to="/toDoList">
      ToDo List
    </RouterLink>
    <RouterLink to="/weatherApp">
      Weather App
    </RouterLink>
    <RouterLink to="/box">
      Box
    </RouterLink>
    <!-- 可以添加更多路由链接 -->
  </nav>
</template>

<script lang="ts">
import { RouterLink } from 'vue-router'

export default {
  name: 'NavBar',
  components: {
    RouterLink
  }
}
</script>

<style scoped>
nav {
  background-color: #f0f0f0;
  padding: 1rem;
  display: flex;
  gap: 1rem;
}

router-link {
  text-decoration: none;
  color: #333;
}

router-link:hover {
  color: #007bff;
}
</style>

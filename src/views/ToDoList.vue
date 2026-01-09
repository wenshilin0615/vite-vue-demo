<!--
 * @Author: 温石林
 * @Description: ToDo List
 * @FilePath: \src\views\ToDoList.vue
-->
<template>
  <div class="todo-container">
    <h2>Demo2-ToDo List</h2>

    <!-- 添加待办事项 -->
    <div class="todo-input-section">
      <input
        v-model="newTodoText"
        type="text"
        placeholder="请输入新的待办事项..."
        @keyup.enter="addTodo"
        class="todo-input"
      />
      <button @click="addTodo" class="add-btn">添加</button>
    </div>

    <!-- 待办事项列表 -->
    <ul class="todo-list" v-if="allCount > 0">
      <li v-for="item in todos" :key="item.id" class="todo-item">
        <input type="checkbox" v-model="item.completed" class="todo-checkbox" />
        <span :class="{ completed: item.completed }" class="todo-text">
          {{ item.text }}
        </span>
        <button @click="deleteTodo(item.id)" class="delete-btn">删除</button>
      </li>
    </ul>

    <!-- 空状态 -->
    <div v-else class="empty-state">暂无待办事项，快来添加吧！</div>

    <!-- 统计和操作 -->
    <div class="todo-footer" v-if="allCount > 0">
      <span class="todo-count"> 已完成: {{ completedCount }} / 总数: {{ allCount }} </span>
      <button @click="clearCompleted" class="clear-btn">清空已完成</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

// 响应式数据
const todos = ref<{ completed: boolean; id: number; text: string }[]>([])
const newTodoText = ref('')

// 计算属性：所有待办事项数量
const allCount = computed(() => {
  return todos.value.length
})

// 计算属性：已完成的待办事项数量
const completedCount = computed(() => {
  return todos.value.filter((todo) => todo.completed).length
})

// 添加待办事项
const addTodo = () => {
  if (newTodoText.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: newTodoText.value.trim(),
      completed: false,
    })
    newTodoText.value = ''
    saveTodos()
  }
}

// 删除待办事项
const deleteTodo = (id: number) => {
  todos.value = todos.value.filter((todo) => todo.id !== id)
  saveTodos()
}

// 清空已完成的待办事项
const clearCompleted = () => {
  todos.value = todos.value.filter((todo) => !todo.completed)
  saveTodos()
}

// 保存待办事项到本地存储
const saveTodos = () => {
  localStorage.setItem('todos', JSON.stringify(todos.value))
}

// 从本地存储加载待办事项
const loadTodos = () => {
  const savedTodos = localStorage.getItem('todos')
  if (savedTodos) {
    todos.value = JSON.parse(savedTodos)
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadTodos()
})
</script>

<style scoped>
.todo-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h2 {
  text-align: center;
  color: #333;
}

.todo-input-section {
  display: flex;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
  outline: none;
}

.todo-input:focus {
  border-color: #4caf50;
}

.add-btn {
  padding: 10px 20px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
}

.add-btn:hover {
  background-color: #45a049;
}

.todo-list {
  list-style-type: none;
  padding: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 10px;
  margin-bottom: 10px;
  background-color: #f9f9f9;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.todo-item:hover {
  background-color: #f1f1f1;
}

.todo-checkbox {
  margin-right: 10px;
}

.todo-text {
  flex: 1;
  font-size: 16px;
}

.completed {
  text-decoration: line-through;
  color: #888;
}

.delete-btn {
  padding: 5px 10px;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #d32f2f;
}

.empty-state {
  text-align: center;
  color: #888;
  padding: 20px;
}

.todo-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 10px;
  border-top: 1px solid #ddd;
}

.todo-count {
  color: #666;
}

.clear-btn {
  padding: 5px 10px;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.clear-btn:hover {
  background-color: #0b7dda;
}
</style>

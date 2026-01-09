<template>
  <div>
    <h2>Demo1-Calculate</h2>
    <div>
      <input type="text" v-model="inputNum" />
      <span>Result:{{ num }}</span>
      <button @click="add">add</button> <button @click="sub">sub</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ToDoList',
}
</script>

<script setup>
import { ref } from 'vue'
let num = ref(0)
let inputNum = ref(1)

function add() {
  num.value = Number(inputNum.value) + Number(num.value)
}

function sub() {
  num.value = Number(inputNum.value) - Number(num.value)
}
</script>

<style scoped>
/* 这里可以添加样式 */
</style>

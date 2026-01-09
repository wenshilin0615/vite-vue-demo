<!--
 * @Author: 温石林
 * @Description: 
 * @FilePath: \src\views\Box\BoxFooter.vue
-->
<template>
  <div class="box-footer">
    <div></div>
    <div class="footer-right">
      {{ data?.updateTimeStr }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  data?: Record<string, unknown>
}>()
console.log('BoxFooter', props);
</script>

<style scoped lang="scss">
@use '../styles/variables.scss' as *;
.box-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 24px;
}
.footer-right {
  position: absolute;
  bottom: 2px;
  right: 4px;
  color: $market-box-base-content-spread-text;
  font-size: 12px;
}
</style>

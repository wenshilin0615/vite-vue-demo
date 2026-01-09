<template>
  <div class="box-header">
    <div class="header-left">
      {{ data?.instrument }}
    </div>
    <div class="header-middle">
      {{ data?.pair }}
    </div>
    <div class="header-right" @click="$emit('toggleExpand')">
      {{ isExpanded ? '收起' : '展开' }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  data?: Record<string, unknown>
  isExpanded: boolean
}>()

defineEmits<{
  toggleExpand: []
}>()

console.log('BoxHeader', props);
</script>

<style scoped lang="scss">
@use '../styles/variables.scss' as *;
.box-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;
  height: 28px;
  border-radius: 2px 2px 0 0;
  background: $market-box-base-header-bg;
  color: $market-box-base-header-text;
}

.header-right {
  cursor: pointer;
  user-select: none;
  
  &:hover {
    opacity: 0.8;
  }
}
</style>

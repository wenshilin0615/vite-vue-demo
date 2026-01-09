<!--
 * @Author: 温石林
 * @Description: 
 * @FilePath: \src\views\Box\BoxContainer.vue
-->
<template>
  <div class="box-container" :class="{ expanded: isExpanded }">
    <div class="box-container-item container-left">
      <div class="container-top">
        {{ headerTitleObj.left }}
      </div>
    </div>
    <div class="box-container-item container-right">
      <div class="container-top">
        {{ headerTitleObj.right }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  showHeaderObj: {
    isShowHeaderLeft: boolean,
    isShowHeaderRight: boolean,
  },
  isExpanded: boolean
}>()
console.log('BoxContainer', props);

const headerTitleObj = computed(() => {
  const obj = {
    left: '',
    right: '',
  };
  if (props.showHeaderObj.isShowHeaderLeft) {
    obj.left = 'BID'
  }
  if (props.showHeaderObj.isShowHeaderRight) {
    obj.right = 'OFFER'
  }
  return obj;
})
</script>

<style scoped lang="scss">
@use '../styles/variables.scss' as *;
.box-container {
  width: 100%;
  height: 98px;
  margin-top: 4px;
  color: $market-box-base-content-text;
  display: flex;
  flex-direction: row;
  transition: height 0.3s ease;
  
  &.expanded {
    height: 196px;
  }
}

.container-top {
  height: 20px;
  line-height: 20px;
  padding: 0 8px;
  background: $market-box-base-content-header-bg;
  color: $market-box-base-content-header-text;
}

.box-container-item {
  background: $market-box-base-content-bg;
  flex: 1;
  border-radius: 2px;
  &.container-left {
    margin: 0 1px 0 4px;

    .container-top {
      text-align: left;
    }
  }

  .container-right {
    margin: 0 4px 0 1px;

    .container-top {
      text-align: right;
    }
  }
}
</style>

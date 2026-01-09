<!--
 * @Author: 温石林
 * @Description: 盒子组件
 * @FilePath: \src\views\Box\BoxItem.vue
-->
<template>
  <BoxHeader 
    :data="{ pair: data?.pair, instrument: data?.instrument }" 
    :is-expanded="isExpanded"
    @toggle-expand="toggleExpand"
  />
  <BoxContainer
    :show-header-obj="{
      isShowHeaderLeft: !hasAbnormalBid,
      isShowHeaderRight: !hasAbnormalAsk,
    }"
    :is-expanded="isExpanded"
  />
  <BoxFooter :data="{ updateTimeStr: data?.updateTimeStr }" />
  <div class="box-qty-list"></div>
</template>

<script setup lang="ts">
// import { watch } from 'vue'
import BoxHeader from './BoxHeader.vue'
import BoxContainer from './BoxContainer.vue'
import BoxFooter from './BoxFooter.vue'
import { computed, ref } from 'vue';
import { PriceStatusAbnormalName, NA } from './const.ts'

const props = defineProps<{
  data?: Record<string, unknown>
}>()
console.log('BoxItem', props);

const priceStateObj = computed(() => {
  const stateObj = {
    isNormal: true,
    abnormalName: '',
  };
  const priceState = props.data?.priceState as string;
  if (priceState !== undefined && priceState !== null && priceState !== 'OK' && priceState in PriceStatusAbnormalName) {
    stateObj.isNormal = false;
    stateObj.abnormalName = PriceStatusAbnormalName[priceState as keyof typeof PriceStatusAbnormalName];
  }
  return stateObj;
})

const hasAbnormalAsk = computed(() => {
  return !!priceStateObj.value.abnormalName && (props.data?.ask !== NA);
})

const hasAbnormalBid = computed(() => {
  return !!priceStateObj.value.abnormalName && (props.data?.bid !== NA);
})

const isExpanded = ref(false)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

// watch(
//   () => props.data,
//   (newData) => {
//     console.log('data 更新:', newData)
//   },
//   { immediate: true }
// )
</script>

<style lang="scss" scoped>
@use '../styles/variables.scss' as *;
</style>

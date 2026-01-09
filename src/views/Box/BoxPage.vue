<!--
 * @Author: 温石林
 * @Description:
 * @FilePath: \src\views\Box\BoxPage.vue
-->
<template>
  <div class="box-page">
    <select
      v-model="pairListSelections"
      multiple
    >
      <option
        v-for="pair in pairList"
        :key="pair"
        :value="pair"
      >
        {{ pair }}
      </option>
    </select>
    <button @click="handlePairInputChange">
      展示货币对盒子
    </button>
    <span v-if="loading">加载中...</span>
    <ul
      v-else-if="!loading && eicListLength > 0"
      class="box-list"
    >
      <li
        v-for="eic in eicList"
        :key="eic"
        class="box-item"
      >
        <BoxItem :data="boxDataMap[eic]" />
      </li>
    </ul>
    <div v-else>
      暂无货币对盒子
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { setBoxEicBaseData, DEFAULT_INSTRUMENT } from './actions'
import mockData from './data.js'
import BoxItem from './BoxItem.vue'

interface BoxData {
  [key: string]: unknown
}

const loading = ref(false)
const pairList = ['EURUSD', 'GBPUSD', 'EURGBP', 'USDJPY']
const pairListSelections = ref<string[]>([])
const eicList = ref<string[]>([])
const eicListLength = computed(() => {
  return eicList.value.length
})
const boxDataMap = reactive<Record<string, BoxData>>({})

function handlePairInputChange() {
  eicList.value = pairListSelections.value.map((pair) =>
    setBoxEicBaseData({ pair, instrument: DEFAULT_INSTRUMENT }),
  )
  searchBoxData()
}

const useBoxAPI = async (list: string[] = []) => {
  return new Promise<Record<string, BoxData>>((resolve) => {
    setTimeout(() => {
      const mockDataDetails = (mockData?.data?.result?.details || {}) as Record<string, BoxData>
      const result: Record<string, BoxData> = {}
      for (let i = 0; i < list.length; i++) {
        const eic = list[i]
        if (eic && eic in mockDataDetails) {
          const detail = mockDataDetails[eic]
          if (detail) {
            result[eic] = detail
          }
        }
      }
      resolve(result)
    }, 1000)
  })
}

const searchBoxData = async () => {
  try {
    loading.value = true
    const data = await useBoxAPI(eicList.value)
    for (const eic in data) {
      const boxData = data[eic]
      if (boxData) {
        boxDataMap[eic] = { ...boxData }
      }
    }
    console.log('boxDataMap', boxDataMap)
  } catch (err) {
    console.error('获取box数据失败', err)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
@use '../styles/variables.scss' as *;
.box-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 8px;
  overflow: hidden;
}
.box-list {
  position: relative;
  flex: 1;
  height: 100%;
  padding: 0 8px 0;
  overflow: auto;
}
.box-item {
  border-top: none;
  list-style: none;
  border: 2px solid $market-box-base-qty-list-bg;
  position: relative;
  height: 182px;
  background: $market-box-base-bg;
  color: $market-box-base-text;
  font-size: 12px;
  box-sizing: border-box;
  width: 100%;
  &.open {
    height: 330px;
    z-index: 10;
  }

  &.active {
    border: 2px solid $market-box-base-active-border;
    border-radius: 4px;
  }
}
</style>

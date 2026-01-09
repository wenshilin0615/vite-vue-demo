<template>
  <div class="weather-container">
    <h1>天气查询应用</h1>

    <!-- 城市选择 -->
    <div class="city-selector">
      <input
        v-model="cityInput"
        type="text"
        placeholder="输入城市名称..."
        class="city-input"
        @keyup.enter="searchWeather"
      />
      <button
        class="search-btn"
        @click="searchWeather"
      >
        查询
      </button>

      <!-- 常用城市 -->
      <div class="common-cities">
        <span class="label">常用城市：</span>
        <button
          v-for="city in commonCities"
          :key="city"
          class="city-tag"
          @click="selectCity(city)"
        >
          {{ city }}
        </button>
      </div>
    </div>

    <!-- 加载状态 -->
    <div
      v-if="loading"
      class="loading"
    >
      <div class="spinner"></div>
      <p>正在获取天气数据...</p>
    </div>

    <!-- 错误提示 -->
    <div
      v-else-if="error"
      class="error"
    >
      {{ error }}
    </div>

    <!-- 天气信息 -->
    <div
      v-else-if="currentWeather"
      class="weather-content"
    >
      <!-- 实时天气 -->
      <div
        class="current-weather"
        :class="weatherClass"
      >
        <div class="city-name">
          {{ currentWeather.city }}
        </div>
        <div class="date">
          {{ formatDate(currentWeather.date) }}
        </div>

        <div class="temperature">
          <span class="temp">{{ currentWeather.temperature }}°</span>
          <span class="weather-desc">{{ currentWeather.description }}</span>
        </div>

        <div class="weather-details">
          <div class="detail-item">
            <span class="label">湿度</span>
            <span class="value">{{ currentWeather.humidity }}%</span>
          </div>
          <div class="detail-item">
            <span class="label">风速</span>
            <span class="value">{{ currentWeather.windSpeed }} km/h</span>
          </div>
          <div class="detail-item">
            <span class="label">气压</span>
            <span class="value">{{ currentWeather.pressure }} hPa</span>
          </div>
        </div>
      </div>

      <!-- 天气预报 -->
      <div class="forecast">
        <h2>未来7天预报</h2>
        <div class="forecast-list">
          <div
            v-for="day in forecast"
            :key="day.date"
            class="forecast-item"
          >
            <div class="forecast-date">
              {{ formatForecastDate(day.date) }}
            </div>
            <div class="forecast-icon">
              {{ getWeatherIcon(day.description) }}
            </div>
            <div class="forecast-temp">
              <span class="max">{{ day.maxTemp }}°</span>
              <span class="min">{{ day.minTemp }}°</span>
            </div>
            <div class="forecast-desc">
              {{ day.description }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 初始状态 -->
    <div
      v-else
      class="initial-state"
    >
      <p>请输入城市名称查询天气</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface WeatherData {
  city: string
  date: string
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  pressure: number
}

interface ForecastData {
  date: string
  maxTemp: number
  minTemp: number
  description: string
}

// 响应式数据
const cityInput = ref('')
const currentWeather = ref<WeatherData | null>(null)
const forecast = ref<ForecastData[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const commonCities = ['北京', '上海', '广州', '深圳', '成都']

// 根据天气描述计算CSS类名
const weatherClass = computed(() => {
  if (!currentWeather.value) return ''
  const desc = currentWeather.value.description.toLowerCase()
  if (desc.includes('晴')) return 'sunny'
  if (desc.includes('阴') || desc.includes('多云')) return 'cloudy'
  if (desc.includes('雨')) return 'rainy'
  if (desc.includes('雪')) return 'snowy'
  return 'default'
})

// 搜索天气
const searchWeather = async () => {
  if (!cityInput.value.trim()) {
    error.value = '请输入城市名称'
    return
  }

  try {
    loading.value = true
    error.value = null

    // 模拟API调用延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 调用自定义hook获取天气数据
    const data = await useWeatherAPI(cityInput.value.trim())

    currentWeather.value = data.current
    forecast.value = data.forecast
  } catch (err) {
    error.value = `获取天气数据失败: ${err instanceof Error ? err.message : '未知错误'}`
  } finally {
    loading.value = false
  }
}

// 选择常用城市
const selectCity = (city: string) => {
  cityInput.value = city
  searchWeather()
}

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${weekDays[date.getDay()]}`
}

// 格式化预报日期
const formatForecastDate = (dateString: string) => {
  const date = new Date(dateString)
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}\n${weekDays[date.getDay()]}`
}

// 获取天气图标
const getWeatherIcon = (description: string) => {
  const desc = description.toLowerCase()
  if (desc.includes('晴')) return '☀️'
  if (desc.includes('阴')) return '☁️'
  if (desc.includes('多云')) return '⛅'
  if (desc.includes('雨')) return '🌧️'
  if (desc.includes('雪')) return '❄️'
  return '🌤️'
}

// 自定义Hook：封装天气API调用
const useWeatherAPI = async (city: string) => {
  // 注意：这里使用模拟数据，实际项目中需要使用真实的天气API
  // 实际使用时，需要先安装axios: npm install axios
  /*
  import axios from 'axios'
  const response = await axios.get('https://api.weather.com/data', {
    params: { city, key: 'your_api_key' }
  })
  return response.data
  */

  // 模拟天气数据
  const descriptions = ['晴', '多云', '阴', '小雨', '中雨']
  return {
    current: {
      city: city,
      date: new Date().toISOString(),
      temperature: Math.floor(Math.random() * 20) + 15, // 15-35度
      description: descriptions[Math.floor(Math.random() * 5)] || '晴',
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
      windSpeed: Math.floor(Math.random() * 30) + 5, // 5-35 km/h
      pressure: Math.floor(Math.random() * 50) + 1000, // 1000-1050 hPa
    },
    forecast: Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() + i + 1)
      const description = descriptions[Math.floor(Math.random() * descriptions.length)] || '晴'
      const baseTemp = Math.floor(Math.random() * 10) + 20

      return {
        date: date.toISOString(),
        maxTemp: baseTemp + Math.floor(Math.random() * 8) + 2,
        minTemp: baseTemp - Math.floor(Math.random() * 5) - 2,
        description: description,
      }
    }),
  }
}
</script>

<style scoped>
.weather-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Arial', sans-serif;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

/* 城市选择器 */
.city-selector {
  margin-bottom: 30px;
  text-align: center;
}

.city-input {
  padding: 12px 15px;
  font-size: 16px;
  border: 2px solid #ddd;
  border-radius: 4px 0 0 4px;
  outline: none;
  width: 300px;
}

.city-input:focus {
  border-color: #2196f3;
}

.search-btn {
  padding: 12px 25px;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
  margin-left: -1px;
}

.search-btn:hover {
  background-color: #0b7dda;
}

.common-cities {
  margin-top: 15px;
}

.label {
  color: #666;
  margin-right: 10px;
}

.city-tag {
  padding: 6px 12px;
  margin: 0 5px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.city-tag:hover {
  background-color: #e0e0e0;
  transform: translateY(-1px);
}

/* 加载和错误状态 */
.loading,
.error,
.initial-state {
  text-align: center;
  padding: 50px;
  color: #666;
}

.spinner {
  border: 4px solid rgba(0, 0, 0, 0.1);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border-left-color: #2196f3;
  animation: spin 1s linear infinite;
  margin: 0 auto 15px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error {
  color: #f44336;
}

/* 当前天气样式 */
.current-weather {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  border-radius: 15px;
  margin-bottom: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.current-weather.sunny {
  background: linear-gradient(135deg, #ff6b6b 0%, #ffd166 100%);
}

.current-weather.cloudy {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.current-weather.rainy {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.current-weather.snowy {
  background: linear-gradient(135deg, #8ec5fc 0%, #e0c3fc 100%);
}

.city-name {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 10px;
}

.date {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 20px;
}

.temperature {
  display: flex;
  align-items: center;
  margin-bottom: 25px;
}

.temp {
  font-size: 72px;
  font-weight: 300;
  line-height: 1;
  margin-right: 20px;
}

.weather-desc {
  font-size: 24px;
  opacity: 0.9;
}

.weather-details {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
}

.detail-item {
  text-align: center;
  padding: 10px 20px;
}

.detail-item .label {
  display: block;
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 5px;
  color: white;
}

.detail-item .value {
  display: block;
  font-size: 18px;
  font-weight: bold;
}

/* 天气预报样式 */
.forecast h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 22px;
}

.forecast-list {
  display: flex;
  justify-content: space-between;
  overflow-x: auto;
  padding-bottom: 10px;
  gap: 10px;
}

.forecast-item {
  min-width: 100px;
  background-color: #f8f9fa;
  padding: 15px 10px;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s;
}

.forecast-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.forecast-date {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
  line-height: 1.3;
}

.forecast-icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.forecast-temp {
  font-size: 16px;
  margin-bottom: 5px;
}

.forecast-temp .max {
  font-weight: bold;
  color: #f44336;
  margin-right: 5px;
}

.forecast-temp .min {
  color: #2196f3;
}

.forecast-desc {
  font-size: 12px;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .city-input {
    width: 200px;
  }

  .temp {
    font-size: 56px;
  }

  .weather-details {
    flex-direction: column;
  }

  .detail-item {
    margin-bottom: 15px;
  }

  .forecast-list {
    justify-content: flex-start;
  }
}
</style>

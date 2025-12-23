<template>
  <div class="dashboard">
    <van-nav-bar title="数据看板" left-arrow @click-left="$router.push('/')" />
    <v-chart :option="chartOption" class="chart-container" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'

use([CanvasRenderer, PieChart, TitleComponent, TooltipComponent, LegendComponent])

const chartOption = ref({
  title: {
    text: '考勤统计',
    left: 'center',
  },
  tooltip: {
    trigger: 'item',
  },
  legend: {
    orient: 'vertical',
    left: 'left',
  },
  series: [
    {
      name: '考勤状态',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 1048, name: '已签到' },
        { value: 735, name: '未签到' },
        { value: 580, name: '迟到' },
      ],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
        },
      },
    },
  ],
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.chart-container {
  width: 100%;
  height: 400px;
}
</style>
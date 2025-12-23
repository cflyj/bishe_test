<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const active = ref(0)

const onChange = (index) => {
  if (index === 0) router.push('/')
  else if (index === 1) router.push('/tasks')
  else if (index === 2) router.push('/attendance')
  else if (index === 3) router.push('/dashboard')
}
</script>

<template>
  <van-tabbar v-model="active" @change="onChange">
    <van-tabbar-item icon="home-o">首页</van-tabbar-item>
    <van-tabbar-item icon="orders-o">任务</van-tabbar-item>
    <van-tabbar-item icon="sign">签到</van-tabbar-item>
    <van-tabbar-item icon="chart-trending-o">看板</van-tabbar-item>
  </van-tabbar>
  <router-view />
</template>

<style scoped>
/* 移动端优化 */
body {
  font-size: 14px;
}
</style>

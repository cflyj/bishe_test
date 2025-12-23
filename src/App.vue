<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeIndex = ref('1')

const handleSelect = (key) => {
  if (key === '1') router.push('/')
  else if (key === '2') router.push('/tasks')
  else if (key === '3') router.push('/attendance')
  else if (key === '4') router.push('/dashboard')
}
</script>

<template>
  <el-container style="height: 100vh">
    <el-header>
      <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" @select="handleSelect">
        <el-menu-item index="1">首页</el-menu-item>
        <el-menu-item index="2">任务管理</el-menu-item>
        <el-menu-item index="3">签到</el-menu-item>
        <el-menu-item index="4">数据看板</el-menu-item>
      </el-menu>
    </el-header>
    <el-main>
      <router-view />
    </el-main>
  </el-container>
</template>

<style scoped>
.el-header {
  background-color: #409eff;
}
.el-menu-demo {
  background-color: transparent;
}
</style>

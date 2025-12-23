<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const active = ref(0)

const isLoggedIn = computed(() => !!localStorage.getItem('token'))

// 解析JWT token获取用户信息
const getUserInfo = () => {
  const token = localStorage.getItem('token')
  if (!token) return null
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload
  } catch (error) {
    console.error('Token解析失败:', error)
    return null
  }
}

const userInfo = computed(() => getUserInfo())
const isTeacher = computed(() => userInfo.value?.role === 'teacher')
const isStudent = computed(() => userInfo.value?.role === 'student')

// 根据角色生成不同的导航项
const getTabbarItems = () => {
  if (isTeacher.value) {
    return [
      { icon: 'home-o', text: '首页', route: '/' },
      { icon: 'user-o', text: '我的', route: '/mine' }
    ]
  } else if (isStudent.value) {
    return [
      { icon: 'home-o', text: '首页', route: '/' },
      { icon: 'user-o', text: '我的', route: '/mine' }
    ]
  }
  return []
}

const tabbarItems = computed(() => getTabbarItems())

// 监听路由变化，更新 active 索引
watch(() => route.path, () => {
  const items = tabbarItems.value
  const index = items.findIndex(item => item.route === route.path)
  if (index >= 0) {
    active.value = index
  }
})

// 监听 tabbarItems 变化，初始化或更新 active
watch(tabbarItems, () => {
  const items = tabbarItems.value
  const index = items.findIndex(item => item.route === route.path)
  if (index >= 0) {
    active.value = index
  }
}, { immediate: true })

const onChange = (index) => {
  const items = tabbarItems.value
  if (items[index]) {
    router.push(items[index].route)
  }
}
</script>

<template>
  <van-tabbar v-if="isLoggedIn" v-model="active" @change="onChange">
    <van-tabbar-item
      v-for="(item, index) in tabbarItems"
      :key="index"
      :icon="item.icon"
    >
      {{ item.text }}
    </van-tabbar-item>
  </van-tabbar>
  <router-view />
</template>

<style>
/* 全局样式 - 确保移动端全宽显示 */
* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  width: 100%;
  min-height: 100vh;
  background-color: #f8f9fa;
}

/* 移动端优化 */
@media (max-width: 768px) {
  body {
    font-size: 14px;
  }
}

/* 确保所有容器都全宽 */
.container, .van-cell-group, .van-form, .van-button {
  width: 100% !important;
  max-width: 100% !important;
}

/* 表单和输入框全宽 */
.van-field {
  width: 100% !important;
}

/* 按钮全宽 */
.van-button--block {
  width: 100% !important;
}
</style>

<template>
  <div class="mine">
    <van-nav-bar title="我的" />
    <van-cell-group>
      <van-cell title="用户名" :value="userInfo?.username" />
      <van-cell title="角色" :value="userInfo?.role === 'teacher' ? '教师' : '学生'" />
    </van-cell-group>
    <van-button type="danger" block class="logout-button" @click="logout">退出登录</van-button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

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

const logout = () => {
  localStorage.removeItem('token')
  showToast('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.mine {
  padding: 20px;
}

.logout-button {
  margin-top: 20px;
}
</style>
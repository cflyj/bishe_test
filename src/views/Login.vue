<template>
  <div class="login">
    <van-nav-bar title="登录" left-arrow @click-left="$router.push('/')" />
    <van-form @submit="login">
      <van-field
        v-model="form.email"
        name="email"
        label="邮箱"
        placeholder="请输入邮箱"
        :rules="[{ required: true, message: '请填写邮箱' }]"
      />
      <van-field
        v-model="form.password"
        type="password"
        name="password"
        label="密码"
        placeholder="请输入密码"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
      <div class="login-button-container">
        <van-button round block type="primary" native-type="submit">
          登录
        </van-button>
      </div>
      <div class="register-link-container">
        <van-text>还没有账号？</van-text>
        <van-button type="link" @click="$router.push('/register')">立即注册</van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const form = ref({
  email: '',
  password: '',
})

const login = async () => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value),
    })
    const data = await response.json()
    if (response.ok) {
      localStorage.setItem('token', data.token)
      showToast('登录成功')
      router.push('/')
    } else {
      showToast(data.error)
    }
  } catch (error) {
    showToast('登录失败')
  }
}
</script>

<style scoped>
.login {
  padding: 20px;
}

.login-button-container {
  margin: 16px;
}

.register-link-container {
  text-align: center;
  margin-top: 20px;
}
</style>
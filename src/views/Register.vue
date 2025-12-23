<template>
  <div class="register">
    <van-nav-bar title="注册" left-arrow @click-left="$router.push('/login')" />
    <van-form @submit="register">
      <van-field
        v-model="form.name"
        name="name"
        label="姓名"
        placeholder="请输入姓名"
        :rules="[{ required: true, message: '请填写姓名' }]"
      />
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
      <van-field name="role" label="角色">
        <template #input>
          <van-radio-group v-model="form.role" direction="horizontal">
            <van-radio name="student">学生</van-radio>
            <van-radio name="teacher">教师</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field
        v-if="form.role === 'student'"
        v-model="form.class"
        name="class"
        label="班级"
        placeholder="请输入班级"
      />
      <div class="register-button-container">
        <van-button round block type="primary" native-type="submit">
          注册
        </van-button>
      </div>
      <div class="login-link-container">
        <van-text>已有账号？</van-text>
        <van-button type="link" @click="$router.push('/login')">立即登录</van-button>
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
  name: '',
  email: '',
  password: '',
  role: 'student',
  class: '',
})

const register = async () => {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value),
    })
    const data = await response.json()
    if (response.ok) {
      showToast('注册成功')
      router.push('/login')
    } else {
      showToast(data.error)
    }
  } catch (error) {
    showToast('注册失败')
  }
}
</script>

<style scoped>
.register {
  padding: 20px;
}

.register-button-container {
  margin: 16px;
}

.login-link-container {
  text-align: center;
  margin-top: 20px;
}
</style>
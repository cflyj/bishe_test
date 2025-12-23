<template>
  <div class="register">
    <van-nav-bar title="注册" />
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
      <div style="margin: 16px;">
        <van-button round block type="primary" native-type="submit">
          注册
        </van-button>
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
    const response = await fetch('http://localhost:5000/api/auth/register', {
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
</style>
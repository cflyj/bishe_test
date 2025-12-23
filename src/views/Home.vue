<template>
  <div class="home">
    <h1>智能考勤系统</h1>
    <el-button @click="$router.push('/login')">登录</el-button>
    <el-button @click="$router.push('/register')">注册</el-button>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 50px;
}
</style>
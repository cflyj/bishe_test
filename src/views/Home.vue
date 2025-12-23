<template>
  <div class="home">
    <van-nav-bar title="智能考勤系统" />
    <van-cell-group>
      <van-cell title="登录" is-link @click="$router.push('/login')" />
      <van-cell title="注册" is-link @click="$router.push('/register')" />
    </van-cell-group>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  padding: 20px;
}
</style>
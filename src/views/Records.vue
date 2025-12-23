<template>
  <div class="records">
    <van-nav-bar title="我的签到记录" left-arrow @click-left="$router.push('/')" />
    <van-cell-group>
      <van-cell
        v-for="record in records"
        :key="record._id"
        :title="record.taskId?.title || '未知任务'"
        :label="`签到时间: ${formatDate(record.checkInTime)} | 方式: ${getMethodText(record.method)}`"
        :value="record.verified ? '已验证' : '待验证'"
        :value-class="record.verified ? 'verified' : 'pending'"
      />
    </van-cell-group>
    <van-empty v-if="records.length === 0" description="暂无签到记录" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'

const records = ref([])

const fetchRecords = async () => {
  const token = localStorage.getItem('token')
  try {
    const response = await fetch('/api/attendance', {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (response.ok) {
      records.value = await response.json()
    } else {
      showToast('获取记录失败')
    }
  } catch (error) {
    showToast('网络错误')
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString('zh-CN')
}

const getMethodText = (method) => {
  const methodMap = {
    'location': '地理位置',
    'qr': '二维码',
    'face': '人脸识别'
  }
  return methodMap[method] || method
}

onMounted(fetchRecords)
</script>

<style scoped>
.records {
  padding: 20px;
}

.verified {
  color: #07c160;
}

.pending {
  color: #ff976a;
}
</style>
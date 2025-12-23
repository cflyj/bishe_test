<template>
  <div class="attendance">
    <h2>签到</h2>
    <el-button type="primary" @click="checkInLocation">地理位置签到</el-button>
    <el-button type="primary" @click="checkInQR">二维码签到</el-button>
    <el-button type="primary" @click="checkInFace">人脸识别签到</el-button>
    <el-table :data="records" style="width: 100%; margin-top: 20px;">
      <el-table-column prop="taskId.title" label="任务" />
      <el-table-column prop="checkInTime" label="签到时间" />
      <el-table-column prop="method" label="方式" />
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const records = ref([])

const fetchRecords = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch('http://localhost:5000/api/attendance', {
    headers: { Authorization: `Bearer ${token}` },
  })
  records.value = await response.json()
}

const checkInLocation = async () => {
  if (!navigator.geolocation) {
    ElMessage.error('浏览器不支持地理位置')
    return
  }
  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords
    await submitCheckIn({ latitude, longitude, method: 'location' })
  })
}

const checkInQR = () => {
  // TODO: Implement QR code scanning
  ElMessage.info('二维码签到功能待实现')
}

const checkInFace = () => {
  // TODO: Implement face recognition
  ElMessage.info('人脸识别签到功能待实现')
}

const submitCheckIn = async (data) => {
  const token = localStorage.getItem('token')
  const response = await fetch('http://localhost:5000/api/attendance', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ taskId: 'some-task-id', ...data }), // TODO: Select task
  })
  if (response.ok) {
    ElMessage.success('签到成功')
    fetchRecords()
  } else {
    ElMessage.error('签到失败')
  }
}

onMounted(fetchRecords)
</script>

<style scoped>
.attendance {
  padding: 20px;
}
</style>
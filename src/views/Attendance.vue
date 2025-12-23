<template>
  <div class="attendance">
    <van-nav-bar title="签到" left-arrow @click-left="$router.push('/')" />
    <van-grid :column-num="3">
      <van-grid-item icon="location-o" text="地理位置" @click="checkInLocation" />
      <van-grid-item icon="scan" text="二维码" @click="checkInQR" />
      <van-grid-item icon="photo-o" text="人脸识别" @click="checkInFace" />
    </van-grid>
    <van-divider>签到记录</van-divider>
    <van-cell-group>
      <van-cell v-for="record in records.slice(0, 5)" :key="record._id" :title="record.taskId?.title || '未知任务'" :label="`${formatDate(record.checkInTime)} | ${getMethodText(record.method)}`" />
    </van-cell-group>
    <van-empty v-if="records.length === 0" description="暂无签到记录" />
    <van-popup v-model="qrVisible" position="bottom">
      <div class="qr-scanner">
        <video ref="videoRef" autoplay playsinline></video>
        <van-button @click="stopScan">停止扫描</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'
import QrScanner from 'qr-scanner'

const records = ref([])
const qrVisible = ref(false)
const videoRef = ref(null)
let qrScanner = null

const fetchRecords = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch('/api/attendance', {
    headers: { Authorization: `Bearer ${token}` },
  })
  records.value = await response.json()
}

const checkInLocation = async () => {
  if (!navigator.geolocation) {
    showToast('浏览器不支持地理位置')
    return
  }
  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords
    await submitCheckIn({ latitude, longitude, method: 'location' })
  })
}

const checkInQR = () => {
  qrVisible.value = true
  qrScanner = new QrScanner(videoRef.value, result => {
    qrVisible.value = false
    submitCheckIn({ method: 'qr', qrData: result.data })
  }, error => {
    console.log(error)
  })
  qrScanner.start()
}

const checkInFace = () => {
  showToast('人脸识别功能待实现')
}

const stopScan = () => {
  qrScanner?.stop()
  qrVisible.value = false
}

const submitCheckIn = async (data) => {
  const token = localStorage.getItem('token')
  const response = await fetch('/api/attendance', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ taskId: 'some-task-id', ...data }),
  })
  if (response.ok) {
    showToast('签到成功')
    fetchRecords()
  } else {
    showToast('签到失败')
  }
}

onMounted(fetchRecords)
</script>

<style scoped>
.attendance {
  padding: 20px;
}
.qr-scanner {
  padding: 20px;
}
.qr-scanner video {
  width: 100%;
  height: 300px;
}
</style>
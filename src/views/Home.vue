<template>
  <div class="home">
    <!-- 未登录状态 -->
    <div v-if="!isLoggedIn" class="welcome-screen">
      <div class="logo-section">
        <van-icon name="sign" size="60" color="#1989fa" />
        <h1 class="app-title">智能考勤系统</h1>
        <p class="app-subtitle">高效·准确·便捷</p>
      </div>

      <div class="action-section">
        <van-button
          type="primary"
          size="large"
          block
          @click="$router.push('/login')"
          class="action-button"
        >
          登录账号
        </van-button>
        <van-button
          type="default"
          size="large"
          block
          @click="$router.push('/register')"
          class="action-button secondary"
        >
          创建账号
        </van-button>
      </div>

      <div class="features">
        <van-grid :column-num="3" :border="false">
          <van-grid-item icon="location-o" text="GPS定位" />
          <van-grid-item icon="scan" text="二维码" />
          <van-grid-item icon="photo-o" text="人脸识别" />
        </van-grid>
      </div>
    </div>

    <!-- 教师首页 -->
    <div v-else-if="isTeacher" class="dashboard">
      <van-nav-bar title="教师中心" />

      <!-- 欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-card">
          <div class="welcome-content">
            <h1 class="welcome-title">早上好</h1>
            <p class="welcome-subtitle">{{ userInfo?.username || '教师' }}</p>
          </div>
          <div class="welcome-icon">
            <van-icon name="smile-o" size="32" color="#007AFF" />
          </div>
        </div>
      </div>

      <!-- 统计区域 -->
      <div class="stats-section">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-value">{{ taskCount }}</div>
            <div class="stat-label">活跃任务</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ studentCount }}</div>
            <div class="stat-label">学生总数</div>
          </div>
        </div>
      </div>

      <!-- 快捷操作 -->
      <div class="actions-section">
        <div class="action-grid">
          <div class="action-item" @click="$router.push('/tasks')">
            <div class="action-icon">
              <van-icon name="plus" size="24" color="#007AFF" />
            </div>
            <div class="action-label">管理任务</div>
          </div>
          <div class="action-item" @click="showAttendanceOverview">
            <div class="action-icon">
              <van-icon name="records" size="24" color="#007AFF" />
            </div>
            <div class="action-label">考勤记录</div>
          </div>
          <div class="action-item">
            <div class="action-icon">
              <van-icon name="friends-o" size="24" color="#007AFF" />
            </div>
            <div class="action-label">学生管理</div>
          </div>
          <div class="action-item">
            <div class="action-icon">
              <van-icon name="setting-o" size="24" color="#007AFF" />
            </div>
            <div class="action-label">设置</div>
          </div>
        </div>
      </div>

      <!-- 今日概况 -->
      <div class="overview-section">
        <div class="overview-card">
          <div class="overview-header">
            <span class="overview-title">今日考勤</span>
            <van-icon name="arrow" size="16" color="#C7C7CC" />
          </div>
          <div class="overview-content">
            <div class="overview-stat">
              <div class="overview-number">{{ Math.floor(studentCount * 0.8) }}</div>
              <div class="overview-label">已签到</div>
            </div>
            <div class="overview-stat">
              <div class="overview-number">{{ studentCount - Math.floor(studentCount * 0.8) }}</div>
              <div class="overview-label">未签到</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 学生首页 -->
    <div v-else-if="isStudent" class="dashboard">
      <van-nav-bar title="学生中心" />

      <!-- 欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-card">
          <div class="welcome-content">
            <h1 class="welcome-title">早上好</h1>
            <p class="welcome-subtitle">{{ userInfo?.username || '同学' }}</p>
          </div>
          <div class="welcome-icon">
            <van-icon name="smile-o" size="32" color="#007AFF" />
          </div>
        </div>
      </div>

      <!-- 今日任务 -->
      <div class="tasks-section">
        <div class="section-header">
          <h2 class="section-title">今日任务</h2>
        </div>
        <div v-if="todayTasks.length > 0" class="tasks-list">
          <div
            v-for="task in todayTasks"
            :key="task.id"
            class="task-item"
            @click="$router.push('/attendance')"
          >
            <div class="task-icon">
              <van-icon name="sign" size="20" color="#007AFF" />
            </div>
            <div class="task-content">
              <div class="task-title">{{ task.title }}</div>
              <div class="task-time">{{ task.time }}</div>
            </div>
            <div class="task-arrow">
              <van-icon name="arrow" size="16" color="#C7C7CC" />
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <van-empty description="今日暂无考勤任务" />
        </div>
      </div>

      <!-- 主要操作 -->
      <div class="main-action-section">
        <div class="main-action-button" @click="$router.push('/attendance')">
          <div class="action-icon-large">
            <van-icon name="sign" size="28" color="#FFFFFF" />
          </div>
          <div class="action-text">开始签到</div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="quick-actions-section">
        <div class="quick-actions-grid">
          <div class="quick-action-item">
            <div class="quick-action-icon">
              <van-icon name="records" size="20" color="#007AFF" />
            </div>
            <div class="quick-action-label">考勤记录</div>
          </div>
          <div class="quick-action-item">
            <div class="quick-action-icon">
              <van-icon name="info-o" size="20" color="#007AFF" />
            </div>
            <div class="quick-action-label">个人信息</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const isLoggedIn = computed(() => {
  const token = localStorage.getItem('token')
  return !!token
})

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

// 模拟数据
const taskCount = ref(3)
const studentCount = ref(156)
const todayTasks = ref([
  { id: 1, title: '晨检签到', time: '08:00-08:30' },
  { id: 2, title: '课堂考勤', time: '14:00-14:30' }
])

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
  showToast('已退出登录')
}

const showAttendanceOverview = () => {
  showToast('考勤概况功能开发中')
}

onMounted(() => {
  // 可以在这里获取真实的统计数据
  if (isTeacher.value) {
    // fetchTeacherStats()
  } else if (isStudent.value) {
    // fetchTodayTasks()
  }
})
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: #F2F2F7;
  padding: 0;
}

.welcome-section {
  text-align: center;
  margin-bottom: 30px;
}

.welcome-title {
  font-size: 28px;
  font-weight: bold;
  color: white;
  margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.welcome-subtitle {
  font-size: 16px;
  color: rgba(255,255,255,0.8);
  margin-bottom: 20px;
}

.login-prompt {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 30px 20px;
  margin: 20px;
  border: 1px solid rgba(255,255,255,0.2);
}

.login-title {
  font-size: 24px;
  font-weight: bold;
  color: white;
  margin-bottom: 16px;
  text-align: center;
}

.login-desc {
  color: rgba(255,255,255,0.9);
  text-align: center;
  margin-bottom: 24px;
  line-height: 1.6;
}

.welcome-section {
  margin-bottom: 32px;
  padding: 0 20px;
}

.welcome-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.welcome-content h1 {
  font-size: 28px;
  font-weight: 700;
  color: #1C1C1E;
  margin: 0 0 4px 0;
}

.welcome-content p {
  font-size: 17px;
  color: #8E8E93;
  margin: 0;
}

.welcome-icon {
  opacity: 0.8;
}

.stats-section {
  margin-bottom: 32px;
  padding: 0 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-item {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #007AFF;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #8E8E93;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.actions-section {
  margin-bottom: 32px;
  padding: 0 20px;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.action-item {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
  cursor: pointer;
}

.action-item:active {
  transform: scale(0.98);
}

.action-icon {
  margin-bottom: 8px;
}

.action-label {
  font-size: 13px;
  color: #1C1C1E;
  font-weight: 500;
}

.overview-section {
  padding: 0 20px;
}

.overview-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.overview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.overview-title {
  font-size: 17px;
  font-weight: 600;
  color: #1C1C1E;
}

.overview-content {
  display: flex;
  justify-content: space-between;
}

.overview-stat {
  text-align: center;
  flex: 1;
}

.overview-number {
  font-size: 24px;
  font-weight: 700;
  color: #007AFF;
  margin-bottom: 4px;
}

.overview-label {
  font-size: 13px;
  color: #8E8E93;
  font-weight: 500;
}

.tasks-section {
  margin-bottom: 32px;
  padding: 0 20px;
}

.section-header {
  margin-bottom: 16px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #1C1C1E;
  margin: 0;
}

.tasks-list {
  background: #FFFFFF;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.task-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #E5E5EA;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.task-item:last-child {
  border-bottom: none;
}

.task-item:active {
  background-color: #F2F2F7;
}

.task-icon {
  margin-right: 12px;
}

.task-content {
  flex: 1;
}

.task-title {
  font-size: 17px;
  font-weight: 500;
  color: #1C1C1E;
  margin-bottom: 2px;
}

.task-time {
  font-size: 13px;
  color: #8E8E93;
}

.task-arrow {
  margin-left: 12px;
}

.empty-state {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 40px 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.main-action-section {
  margin-bottom: 32px;
  padding: 0 20px;
}

.main-action-button {
  background: linear-gradient(135deg, #007AFF 0%, #5856D6 100%);
  border-radius: 16px;
  padding: 24px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
  transition: transform 0.2s ease;
}

.main-action-button:active {
  transform: scale(0.98);
}

.action-icon-large {
  margin-right: 12px;
}

.action-text {
  font-size: 17px;
  font-weight: 600;
  color: #FFFFFF;
}

.quick-actions-section {
  padding: 0 20px;
}

.quick-actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.quick-action-item {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
  cursor: pointer;
}

.quick-action-item:active {
  transform: scale(0.98);
}

.quick-action-icon {
  margin-bottom: 8px;
}

.quick-action-label {
  font-size: 13px;
  color: #1C1C1E;
  font-weight: 500;
}
</style>
<template>
  <div class="tasks">
    <van-nav-bar title="任务管理" />
    <van-button type="primary" block @click="showCreateForm = true">创建任务</van-button>
    <van-list>
      <van-cell v-for="task in tasks" :key="task._id" :title="task.title" :label="`类型: ${task.type} | 开始: ${new Date(task.startTime).toLocaleString()}`" is-link @click="generateQR(task)" />
    </van-list>
    <van-popup v-model="showCreateForm" position="bottom">
      <van-form @submit="createTask">
        <van-field v-model="taskForm.title" name="title" label="标题" placeholder="任务标题" :rules="[{ required: true }]" />
        <van-field v-model="taskForm.description" name="description" label="描述" placeholder="任务描述" type="textarea" />
        <van-field name="type" label="类型">
          <template #input>
            <van-radio-group v-model="taskForm.type" direction="horizontal">
              <van-radio name="morning">晨检</van-radio>
              <van-radio name="evening">晚检</van-radio>
              <van-radio name="class">课堂</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field v-model="taskForm.class" name="class" label="班级" placeholder="指定班级" />
        <van-field v-model="taskForm.startTime" name="startTime" label="开始时间" type="datetime-local" :rules="[{ required: true }]" />
        <van-field v-model="taskForm.endTime" name="endTime" label="结束时间" type="datetime-local" :rules="[{ required: true }]" />
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit">创建</van-button>
        </div>
      </van-form>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'

const tasks = ref([])
const showCreateForm = ref(false)
const taskForm = ref({
  title: '',
  description: '',
  type: 'class',
  class: '',
  startTime: '',
  endTime: '',
})

const fetchTasks = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch('http://localhost:5000/api/tasks', {
    headers: { Authorization: `Bearer ${token}` },
  })
  tasks.value = await response.json()
}

const createTask = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch('http://localhost:5000/api/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(taskForm.value),
  })
  if (response.ok) {
    showToast('任务创建成功')
    showCreateForm.value = false
    fetchTasks()
  } else {
    showToast('创建失败')
  }
}

const generateQR = (task) => {
  // TODO: Generate QR code
  showToast('二维码生成功能待实现')
}

onMounted(fetchTasks)
</script>

<style scoped>
.tasks {
  padding: 20px;
}
</style>
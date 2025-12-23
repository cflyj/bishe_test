<template>
  <div class="tasks">
    <h2>考勤任务管理</h2>
    <el-button type="primary" @click="showCreateDialog = true">创建任务</el-button>
    <el-table :data="tasks" style="width: 100%">
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="type" label="类型" />
      <el-table-column prop="startTime" label="开始时间" />
      <el-table-column prop="endTime" label="结束时间" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="mini" @click="generateQR(scope.row)">生成二维码</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="showCreateDialog" title="创建任务">
      <el-form :model="taskForm" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="taskForm.title" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="taskForm.description" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="taskForm.type">
            <el-option label="晨检" value="morning" />
            <el-option label="晚检" value="evening" />
            <el-option label="课堂" value="class" />
          </el-select>
        </el-form-item>
        <el-form-item label="班级">
          <el-input v-model="taskForm.class" />
        </el-form-item>
        <el-form-item label="开始时间">
          <el-date-picker v-model="taskForm.startTime" type="datetime" />
        </el-form-item>
        <el-form-item label="结束时间">
          <el-date-picker v-model="taskForm.endTime" type="datetime" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="createTask">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const tasks = ref([])
const showCreateDialog = ref(false)
const taskForm = ref({
  title: '',
  description: '',
  type: 'class',
  class: '',
  startTime: null,
  endTime: null,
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
    ElMessage.success('任务创建成功')
    showCreateDialog.value = false
    fetchTasks()
  } else {
    ElMessage.error('创建失败')
  }
}

const generateQR = (task) => {
  // TODO: Generate QR code
  ElMessage.info('二维码生成功能待实现')
}

onMounted(fetchTasks)
</script>

<style scoped>
.tasks {
  padding: 20px;
}
</style>
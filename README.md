# 智能考勤系统

一个基于 Vue3 + Node.js 的多场景智能考勤管理系统，支持地理位置、二维码、人脸识别等多种签到方式。

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- MongoDB >= 4.0
- npm 或 yarn

### 安装依赖

#### 前端依赖安装
```bash
cd bishe_test
npm install
```

#### 后端依赖安装
```bash
cd backend
npm install
```

### 数据库配置

1. 安装并启动 MongoDB
2. 创建数据库 `attendance`
3. 后端会自动连接到 `mongodb://localhost:27017/attendance`

### 环境变量配置

在 `backend/.env` 文件中配置环境变量（如果文件不存在，请创建它）：

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/attendance
JWT_SECRET=your_jwt_secret_key
```

**注意**：请将 `your_jwt_secret_key` 替换为一个安全的随机字符串。

## 🏃‍♂️ 运行项目

### 开发环境

#### 快速启动（推荐）
```bash
# 安装依赖
npm install
cd backend && npm install && cd ..

# 启动后端（新终端）
cd backend && npm run dev

# 启动前端（另一个新终端）
npm run dev
```

#### 手动启动

#### 1. 启动后端服务器
```bash
cd backend
npm run dev  # 或 npm start
```
服务器将在 `http://localhost:5000` 启动

#### 2. 启动前端开发服务器
```bash
cd bishe_test  # 返回根目录
npm run dev
```
### 测试项目

1. 打开浏览器访问前端地址（通常是 `http://localhost:5173`）
2. 注册一个新用户账户
3. 登录系统
4. 根据用户角色（学生/教师）测试相应功能

#### 测试账户
- **教师账户**：注册时选择"教师"角色
- **学生账户**：注册时选择"学生"角色，可选填写班级信息

#### 前端构建
```bash
npm run build
npm run preview  # 预览构建结果
```

#### 后端部署
```bash
cd backend
npm start
```

## 📱 功能特性

### 🔐 用户系统
- 用户注册/登录
- JWT 身份认证
- 角色权限管理（学生/教师）

### 📍 签到方式
- **地理位置签到**：基于 GPS 定位，限制签到范围
- **二维码签到**：动态二维码，定时刷新防作弊
- **人脸识别签到**：AI 人脸识别（开发中）

### 👨‍🏫 教师功能
- 创建和管理考勤任务
- 查看考勤统计数据
- 管理学生信息

### 👨‍🎓 学生功能
- 查看待签到任务
- 多方式签到
- 查看个人考勤记录

### 📊 数据可视化
- 实时考勤数据展示
- ECharts 图表统计
- 考勤趋势分析

## 🏗️ 项目结构

```
bishe_test/
├── src/                    # 前端源码
│   ├── views/             # 页面组件
│   │   ├── Home.vue       # 首页
│   │   ├── Login.vue      # 登录页
│   │   ├── Register.vue   # 注册页
│   │   ├── Tasks.vue      # 任务管理
│   │   ├── Attendance.vue # 签到页面
│   │   └── Profile.vue    # 个人中心
│   ├── components/        # 公共组件
│   ├── router.js          # 路由配置
│   └── main.js           # 入口文件
├── backend/               # 后端源码
│   └── src/
│       ├── models/        # 数据模型
│       │   ├── User.js    # 用户模型
│       │   ├── Task.js    # 任务模型
│       │   └── Attendance.js # 考勤模型
│       ├── routes/        # API 路由
│       │   ├── auth.js    # 认证路由
│       │   ├── tasks.js   # 任务路由
│       │   └── attendance.js # 考勤路由
│       └── server.js      # 服务器入口
├── public/                # 静态资源
├── package.json           # 前端依赖配置
└── vite.config.js         # Vite 配置
```

## 🔧 技术栈

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 快速构建工具
- **Vue Router** - 路由管理
- **Pinia** - 状态管理
- **Vant** - 移动端 UI 组件库
- **ECharts** - 数据可视化

### 后端
- **Node.js** - JavaScript 运行环境
- **Express** - Web 应用框架
- **MongoDB** - NoSQL 数据库
- **Mongoose** - MongoDB 对象建模
- **JWT** - JSON Web Token 认证
- **bcryptjs** - 密码加密

## 📡 API 接口

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 任务接口
- `GET /api/tasks` - 获取任务列表
- `POST /api/tasks` - 创建任务
- `PUT /api/tasks/:id` - 更新任务
- `DELETE /api/tasks/:id` - 删除任务

### 考勤接口
- `GET /api/attendance` - 获取考勤记录
- `POST /api/attendance` - 提交签到
- `GET /api/attendance/stats` - 获取统计数据

## 🔒 安全特性

- JWT Token 身份认证
- 密码加密存储
- CORS 跨域保护
- 请求频率限制

## 🐛 常见问题

### 1. 端口占用问题
如果遇到端口被占用的情况：
- 前端：Vite 会自动尝试其他端口
- 后端：修改 `backend/.env` 中的 PORT 配置

### 2. MongoDB 连接失败
确保 MongoDB 服务正在运行：
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 3. 注册失败
- 检查邮箱是否已被注册
- 确保后端服务器正在运行
- 查看控制台错误信息

### 4. 代理错误
如果前端无法连接后端 API：
- 检查 `vite.config.js` 中的代理配置
- 确保后端端口与代理配置一致
- 检查防火墙设置

### 5. 数据库连接错误
```bash
# 检查 MongoDB 服务状态
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl status mongod
```

### 6. 端口冲突
如果遇到端口被占用的情况：
- 前端：Vite 会自动尝试其他端口
- 后端：修改 `backend/.env` 中的 `PORT` 配置

## 📝 开发说明

### 添加新功能
1. 在 `src/views/` 中创建新页面组件
2. 在 `src/router.js` 中添加路由配置
3. 如需要，在 `backend/src/routes/` 中添加 API 路由

### 数据库迁移
项目使用 Mongoose 进行数据建模，支持自动创建集合和索引。

### 代码规范
- 使用 ESLint 进行代码检查
- 遵循 Vue 3 Composition API 最佳实践
- 保持代码注释完整

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👨‍💻 作者

- 项目维护者：您的名字
- 邮箱：your.email@example.com

---

⭐ 如果这个项目对你有帮助，请给它一个星标！

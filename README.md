# TypeScript-MERN-Starter

**项目地址**: [https://github.com/rick-peng-li/TypeScript-MERN-Starter-web](https://github.com/rick-peng-li/TypeScript-MERN-Starter-web)

这是一个使用 TypeScript 构建的全栈博客应用，支持 Web、Android 和 iOS 多平台。

## 项目简介

TypeScript-MERN-Starter 是一个基于 MERN 技术栈（MongoDB、Express.js、React/ReactNative、Node.js）的全栈应用模板。项目采用 TypeScript 进行开发，实现了客户端和服务端的统一类型建模，提供了完整的博客功能。

### 主要特性

- **全栈 TypeScript**: 客户端和服务端均使用 TypeScript，实现统一类型建模
- **RESTful API**: 基于 OAuth2 的安全认证，支持多客户端同时接入
- **多平台支持**: 支持 Web、Android 和 iOS 平台
- **完整博客功能**: 文章、评论、点赞、通知等核心功能
- **响应式设计**: 适配桌面和移动设备
- **现代化前端**: 使用 Vite 构建，React 18 + React Router 6

## 技术架构

### 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18、React Native |
| 后端框架 | Express.js 4 |
| 数据库 | MongoDB + Mongoose 8 |
| 认证 | OAuth2 + Passport.js |
| 状态管理 | Redux + Redux Thunk |
| 路由 | React Router 6 |
| 构建工具 | Vite 5 |
| 语言 | TypeScript 5 |

### 项目结构

```
TypeScript-MERN-Starter-web/
├── client/                    # 客户端代码
│   ├── src/                   # Web 端源代码（Vite）
│   │   ├── components/        # 组件
│   │   │   ├── article/       # 文章相关组件
│   │   │   ├── comment/       # 评论相关组件
│   │   │   ├── shared/        # 共享组件
│   │   │   └── thread/        # 话题相关组件
│   │   ├── layouts/           # 布局组件
│   │   ├── models/            # 类型定义
│   │   ├── pages/             # 页面组件
│   │   │   ├── article/       # 文章页面
│   │   │   ├── auth/          # 认证页面
│   │   │   ├── thread/        # 话题页面
│   │   │   └── user/          # 用户页面
│   │   ├── routes/            # 路由配置
│   │   ├── store/             # Redux 状态管理
│   │   │   ├── actions/       # 动作定义
│   │   │   └── reducers/      # 状态处理器
│   │   ├── utils/             # 工具函数
│   │   └── css/               # 样式文件
│   ├── core/                  # 旧版 Web 端代码（保留兼容）
│   └── src/                   # React Native 移动端代码
├── server/                    # 服务端代码
│   ├── config/                # 配置文件（OAuth2、Passport、SMTP）
│   ├── controllers/           # 路由控制器
│   ├── models/                # 数据库模型和类型定义
│   ├── repository/            # 文件存储接口
│   ├── routes/                # 路由配置
│   ├── translations/          # 服务端国际化
│   └── util/                  # 工具函数
├── .gitignore                 # Git 忽略配置
├── package.json               # 服务端依赖配置
└── tsconfig.json              # TypeScript 配置
```

## 功能模块

### 1. 用户认证模块

**功能**: 注册、登录、密码重置、账户验证

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/oauth2/signup` | POST | 用户注册 |
| `/oauth2/login` | POST | 用户登录 |
| `/oauth2/profile` | GET | 获取用户信息 |
| `/oauth2/updateProfile` | POST | 更新用户资料 |
| `/oauth2/updatePreferences` | POST | 更新用户偏好设置 |
| `/oauth2/updatePassword` | POST | 修改密码 |
| `/oauth2/resetPassword` | POST | 重置密码 |
| `/oauth2/sendOtp` | GET | 发送验证码 |
| `/oauth2/verifyOtp` | GET | 验证验证码 |

**页面**:
- `pages/auth/LogIn.tsx` - 登录页面
- `pages/auth/SignUp.tsx` - 注册页面
- `pages/auth/ForgetPassword.tsx` - 忘记密码页面
- `pages/auth/Consent.tsx` - 授权同意页面

### 2. 文章模块

**功能**: 创建、编辑、删除、浏览文章，支持点赞和评论

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/article/create` | POST | 创建文章 |
| `/api/article/edit` | POST | 编辑文章 |
| `/api/article/remove/:id` | GET | 删除文章 |
| `/api/article/` | GET | 获取文章列表 |
| `/api/article/rate` | GET | 点赞/取消点赞 |

**页面**:
- `pages/article/Articles.tsx` - 文章列表页面
- `pages/article/CreateArticle.tsx` - 创建文章页面
- `pages/article/EditArticle.tsx` - 编辑文章页面
- `pages/article/ArticleDetail.tsx` - 文章详情页面

**组件**:
- `components/article/ArticleList.tsx` - 文章列表组件
- `components/article/ArticleEditor.tsx` - 文章编辑器组件

### 3. 评论模块

**功能**: 文章评论、回复评论、删除评论、评论点赞

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/comment/` | GET | 获取评论列表 |
| `/api/comment/add` | POST | 添加评论 |
| `/api/comment/remove/:id` | GET | 删除评论 |
| `/api/comment/rate` | GET | 点赞评论 |

**组件**:
- `components/comment/CommentSection.tsx` - 评论区组件

### 4. 话题模块

**功能**: 创建话题、回复话题、点赞话题

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/thread/create` | POST | 创建话题 |
| `/api/thread/remove/:id` | GET | 删除话题 |
| `/api/thread/` | GET | 获取话题列表 |
| `/api/thread/rate` | GET | 点赞话题 |

**页面**:
- `pages/thread/Threads.tsx` - 话题列表页面
- `pages/thread/CreateThread.tsx` - 创建话题页面
- `pages/thread/ThreadDetail.tsx` - 话题详情页面

**组件**:
- `components/thread/ThreadList.tsx` - 话题列表组件

### 5. 通知模块

**功能**: 查看通知、标记已读

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/notification/` | GET | 获取通知列表 |
| `/api/notification/acknowledge/:id` | GET | 标记通知已读 |

**页面**:
- `pages/Notifications.tsx` - 通知页面

### 6. 用户资料模块

**功能**: 查看用户资料、上传头像

**接口**:

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/avatar/` | POST | 上传头像 |
| `/api/image/` | POST | 上传图片 |

**页面**:
- `pages/user/Profile.tsx` - 用户资料页面
- `pages/user/Preferences.tsx` - 偏好设置页面
- `pages/user/Security.tsx` - 安全设置页面

## 快速开始

### 环境要求

- Node.js (>= 18.0.0)
- Docker (用于运行 MongoDB)
- npm (包管理器)
- Expo CLI (用于移动开发)

### 安装步骤

1. **克隆项目**

```bash
git clone https://github.com/rick-peng-li/TypeScript-MERN-Starter-web.git <project_name>
cd <project_name>
```

2. **安装服务端依赖**

```bash
npm install
```

3. **安装客户端依赖**

```bash
cd client && npm install
```

4. **配置环境变量**

创建 `.env.development` 文件（项目根目录）：

```bash
SESSION_SECRET=your-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/typescript-mern-starter
STORAGE_ACCOUNT=dev-storage-account
STORAGE_ACCOUNT_KEY=dev-storage-key-for-development-only
```

5. **启动 MongoDB（使用 Docker）**

```bash
docker run -d --name mongodb -p 27017:27017 mongo:latest
```

6. **启动项目**

```bash
# 启动服务端（在项目根目录）
npm run serve

# 启动客户端（在 client 目录）
npm run dev
```

7. **访问应用**

Web 端: [http://localhost:3000](http://localhost:3000)

### 开发模式

```bash
# 开发模式（支持热更新）
npm run debug

# 仅启动 Web 客户端
npm run start-client

# 仅启动移动端
npm run start-mobile

# 仅启动服务端
npm run serve
```

### 构建生产版本

```bash
npm run build
```

## 配置说明

### 环境变量

项目根目录下的 `.env.development` 和 `.env.production` 文件用于配置环境变量：

```bash
# 数据库连接
MONGODB_URI=mongodb://localhost:27017/typescript-mern-starter

# 服务端口
SERVER_PORT=3001

# 会话密钥
SESSION_SECRET=your_secret_key

# 允许的来源
ORIGIN_URI=http://localhost:3000
```

### 邮件服务配置

SMTP 配置位于 `server/config/smtp-transporter.ts`，用于发送验证码邮件。

### 图片存储配置

支持本地存储和 Azure Blob Storage，配置位于 `server/repository/`。

### Vite 配置

前端构建配置位于 `client/vite.config.ts`，包含代理配置和构建选项。

## 项目特点

### 统一类型建模

项目使用 TypeScript 的类型系统，在 `client/src/models/` 目录中定义了客户端和服务端共享的类型接口。这使得：

- 类型安全：编译期检测类型错误
- 代码重构：类型定义变更时自动提示相关修改
- 团队协作：统一的接口定义便于团队协作

### OAuth2 认证

项目集成了完整的 OAuth2 认证系统：

- 授权服务器：处理用户登录、注册和 token 发放
- 资源服务器：保护 API 接口，验证 token
- 支持多种认证方式：密码认证、Bearer token

### 响应式设计

Web 端使用 Semantic UI React 组件库，实现响应式布局，适配桌面和移动设备。

### 现代化前端架构

- **Vite**: 快速的开发服务器和构建工具
- **React 18**: 使用最新的 React 特性和 Hooks
- **React Router 6**: 使用声明式路由和路由树
- **Redux Toolkit**: 现代化的状态管理

## 目录说明

| 目录 | 说明 |
|------|------|
| `client/src/routes/` | 路由配置 |
| `client/src/pages/` | 页面组件 |
| `client/src/components/` | 通用组件 |
| `client/src/layouts/` | 布局组件 |
| `client/src/store/actions/` | Redux 动作定义 |
| `client/src/store/reducers/` | Redux 状态处理器 |
| `client/src/models/` | 类型定义 |
| `client/src/utils/` | 工具函数 |
| `server/controllers/` | 路由控制器 |
| `server/routes/` | 路由配置 |
| `server/models/` | 数据库模型 |
| `server/config/` | 配置文件 |
| `server/repository/` | 文件存储接口 |

## 许可证

MIT License
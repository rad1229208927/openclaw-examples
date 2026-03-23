# ActionFlow 示例项目

> 通过实际项目学习如何使用 ActionFlow 配置 CI/CD

---

## 📖 项目说明

这个项目展示了如何使用 ActionFlow 快速配置 GitHub Actions 工作流。

### 项目结构

```
actionflow-example/
├── .github/
│   └── workflows/
│       ├── nodejs-ci.yml      # Node.js CI 工作流
│       ├── docker.yml         # Docker 构建推送
│       └── vercel-deploy.yml  # Vercel 部署
├── package.json
└── README.md
```

---

## 🚀 使用 ActionFlow 配置 CI/CD

### 场景 1: Node.js 项目 CI

```bash
# 1. 获取项目建议
actionflow suggest

# 输出:
# 💡 Analyzing project...
# Recommended workflows:
# 1. Node.js CI
#    → actionflow init node-ci --template nodejs-ci

# 2. 创建工作流
actionflow init "Node CI" --template nodejs-ci

# 3. 验证工作流
actionflow validate .github/workflows/node-ci.yml

# 4. 提交
git add .github/workflows/
git commit -m "ci: add GitHub Actions workflow"
```

**生成的工作流** (`.github/workflows/nodejs-ci.yml`):
- ✅ 自动安装依赖
- ✅ 运行构建
- ✅ 执行测试
- ✅ 支持多分支

---

### 场景 2: Docker 项目自动构建

```bash
# 创建 Docker 工作流
actionflow init "Docker" --template docker-build-push

# 配置 secrets (在 GitHub Settings 中):
# - DOCKER_USERNAME
# - DOCKER_PASSWORD

# 推送时自动构建
git tag v1.0.0
git push origin v1.0.0
```

**生成的工作流** (`.github/workflows/docker.yml`):
- ✅ 构建 Docker 镜像
- ✅ 推送到 Docker Hub
- ✅ 支持语义化版本标签
- ✅ 构建缓存优化

---

### 场景 3: Vercel 自动部署

```bash
# 创建 Vercel 部署工作流
actionflow init "Vercel" --template vercel-deploy

# 配置 secrets:
# - VERCEL_TOKEN
# - VERCEL_ORG_ID
# - VERCEL_PROJECT_ID

# 推送到 main 分支自动部署
git push origin main
```

**生成的工作流** (`.github/workflows/vercel-deploy.yml`):
- ✅ 自动部署到 Vercel
- ✅ 生成 Preview URL
- ✅ 支持生产环境配置

---

## 📊 完整 CI/CD 流程

```
┌─────────────┐
│  代码推送   │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌─────────────┐
│  Node.js CI │ ──→ │   测试通过  │
└──────┬──────┘     └──────┬──────┘
       │                   │
       ▼                   ▼
┌─────────────┐     ┌─────────────┐
│ Docker 构建  │     │ Vercel 部署 │
└──────┬──────┘     └──────┬──────┘
       │                   │
       ▼                   ▼
┌─────────────┐     ┌─────────────┐
│ Docker Hub  │     │  生产环境   │
└─────────────┘     └─────────────┘
```

---

## 📝 工作流详解

### 1. Node.js CI 工作流

```yaml
name: Node.js CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build

  test:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test
      - uses: codecov/codecov-action@v3
```

**关键点**:
- 两个 Job：build 和 test
- test 依赖 build 成功
- 自动上传覆盖率

---

### 2. Docker 构建推送

```yaml
name: Docker Build and Push

on:
  push:
    tags:
      - 'v*'
  workflow_dispatch:
    inputs:
      version:
        description: 'Version to build'
        required: true

jobs:
  docker:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}
      - uses: docker/build-push-action@v5
        with:
          push: true
          tags: user/app:${{ github.ref_name }}
```

**关键点**:
- 支持 tag 触发和手动触发
- 自动语义化版本标签
- 使用 Buildx 加速构建

---

### 3. Vercel 部署

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

**关键点**:
- 自动构建和部署
- 支持环境变量
- 输出部署 URL

---

## 🎯 常见场景

### 场景 1: 前端项目

```bash
# 推荐工作流
actionflow init "Frontend CI" --template nodejs-ci
actionflow init "Vercel" --template vercel-deploy

# 结果:
# - PR 自动运行测试
# - main 分支自动部署
```

### 场景 2: 后端 API

```bash
# 推荐工作流
actionflow init "Backend CI" --template nodejs-ci
actionflow init "Docker" --template docker-build-push

# 结果:
# - 自动测试
# - 自动构建 Docker 镜像
# - 推送到镜像仓库
```

### 场景 3: 全栈项目

```bash
# 推荐工作流
actionflow init "Fullstack CI" --template nodejs-ci
actionflow init "Docker" --template docker-build-push
actionflow init "Deploy" --template vercel-deploy

# 结果:
# - 完整 CI/CD 流程
# - 前后端分离部署
```

---

## 📈 对比：使用 ActionFlow 前后

### 使用前

```bash
# 手写 YAML
vim .github/workflows/ci.yml
# 查语法 30 分钟
# 调试 2 小时
# 复制网上模板
```

### 使用后

```bash
# ActionFlow
actionflow init "CI" --template nodejs-ci
# 3 秒完成
# 立即可用
# 符合最佳实践
```

---

## 🔗 相关资源

- [ActionFlow 仓库](https://github.com/rad1229208927/actionflow)
- [ActionFlow 中文文档](https://github.com/rad1229208927/actionflow/blob/main/README_CN.md)
- [GitHub Actions 文档](https://docs.github.com/en/actions)
- [Workflow 语法参考](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)

---

**Made with 🦞 by OpenClaw**

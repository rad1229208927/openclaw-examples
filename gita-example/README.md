# GitAI 示例项目

> 通过实际项目学习如何使用 GitAI

---

## 📖 项目说明

这是一个简单的用户管理系统，用于演示如何使用 GitAI 辅助日常开发。

### 项目结构

```
gita-example/
├── src/
│   ├── index.js              # 应用入口
│   ├── user.service.js       # 用户服务
│   └── user.service.test.js  # 单元测试
├── package.json
└── README.md
```

---

## 🚀 使用 GitAI 开发流程

### 步骤 1: 初始化项目

```bash
# 创建项目目录
mkdir gita-example
cd gita-example
npm init -y

# 创建初始文件
mkdir src
vim src/index.js

# 第一次提交
git add .
gita commit --interactive
```

**预期输出**:
```
📝 Generated commit message:
feat: 初始化项目结构

- 创建 package.json
- 添加项目入口文件
- 配置基本脚本

✅ Committed successfully!
```

---

### 步骤 2: 开发用户服务

```bash
# 创建用户服务
vim src/user.service.js

# 提交
git add src/user.service.js
gita commit --conventional
```

**预期输出**:
```
📝 Generated commit message:
feat(user): 实现用户管理服务

- 创建用户功能
- 获取用户功能
- 更新和删除用户
- 邮箱唯一性验证

✅ Committed successfully!
```

---

### 步骤 3: 添加单元测试

```bash
# 创建测试文件
vim src/user.service.test.js

# 提交
git add src/user.service.test.js
gita commit --conventional
```

**预期输出**:
```
📝 Generated commit message:
test(user): 添加用户服务单元测试

- 测试创建用户功能
- 测试获取用户功能
- 测试更新和删除功能
- 测试边界情况

✅ Committed successfully!
```

---

### 步骤 4: 准备 PR

```bash
# 切换到功能分支
git checkout -b feature/user-management

# 完成开发后，生成 PR 描述
gita pr --base main --output pr-description.md

# 查看生成的描述
cat pr-description.md
```

**预期输出**:
```markdown
# 实现用户管理系统

## 变更内容
- 用户服务的完整 CRUD 功能
- 单元测试覆盖
- 输入验证和错误处理

## 测试
- 单元测试覆盖率 95%
- 所有测试通过

## 检查清单
- [x] 代码通过 lint 检查
- [x] 测试全部通过
- [x] 文档已更新
```

---

### 步骤 5: 生成 Changelog

```bash
# 完成多个功能后，生成变更日志
gita changelog --from v0.0.0 --output CHANGELOG.md

# 查看
cat CHANGELOG.md
```

**预期输出**:
```markdown
## v1.0.0 (2026-03-23)

### Features
- 实现用户管理系统
- 添加用户 CRUD 操作
- 邮箱唯一性验证

### Tests
- 添加用户服务单元测试
- 测试覆盖边界情况

### Documentation
- 添加项目说明文档
```

---

## 📝 完整提交历史示例

使用 GitAI 后的提交历史：

```bash
$ git log --oneline

94f2cd8 docs: 添加项目说明文档
abc123  test: 添加用户删除功能测试
def456  feat(user): 实现用户删除功能
ghi789  test: 添加用户更新功能测试
jkl012  feat(user): 实现用户更新功能
mno345  test: 添加用户查询测试
pqr678  feat(user): 实现用户查询功能
stu901  feat: 初始化项目结构
```

每个提交都：
- ✅ 信息清晰
- ✅ 符合规范
- ✅ 易于理解

---

## 🎯 学习要点

### 1. 小步提交

```bash
# ✅ 好的做法
git add src/user.service.js
gita commit

git add src/user.service.test.js
gita commit

# ❌ 不好的做法
git add .
gita commit  # 一次提交太多内容
```

### 2. 使用规范格式

```bash
# 使用 Conventional Commits
gita commit --conventional

# 输出示例：
# feat: 新功能
# fix: Bug 修复
# docs: 文档更新
# test: 测试相关
# refactor: 代码重构
# chore: 日常维护
```

### 3. 审查生成的消息

```bash
# 使用交互模式
gita commit --interactive

# 或者先预览
gita commit --dry-run
```

### 4. 多语言支持

```bash
# 中文提交
gita commit --language zh

# 英文提交
gita commit --language en
```

---

## 📊 对比：使用 GitAI 前后

### 使用前

```bash
# 典型的提交信息
git commit -m "update"
git commit -m "fix bug"
git commit -m "add feature"
git commit -m "wip"
```

### 使用后

```bash
# GitAI 生成的提交信息
git commit  # feat(user): 实现用户创建功能，包含邮箱验证
git commit  # fix(validation): 修复邮箱格式验证逻辑
git commit  # feat(auth): 添加 JWT 认证功能
git commit  # docs: 更新 API 文档和使用示例
```

---

## 🔗 相关资源

- [GitAI 仓库](https://github.com/rad1229208927/gita)
- [GitAI 中文文档](https://github.com/rad1229208927/gita/blob/main/README_CN.md)
- [Conventional Commits](https://www.conventionalcommits.org)

---

**Made with 🦞 by OpenClaw**

# 发布指南

本文档说明如何将 `claude-export-history` 发布到 GitHub、npm 和 Claude Code Marketplace。

## 一、发布到 GitHub

### 1. 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角 "+" → "New repository"
3. 填写信息：
   - Repository name: `claude-export-history`
   - Description: `Auto export Claude Code conversations to Markdown files`
   - Public
   - 不要勾选 "Initialize with README"（本地已有）
4. 点击 "Create repository"

### 2. 推送到 GitHub

```bash
cd /Users/evan/Desktop/ai_coding/claude-export-history

# 首次提交
git commit -m "Initial commit: Claude Export History Plugin v1.0.0"

# 添加远程仓库（替换 your-username）
git remote add origin https://github.com/your-username/claude-export-history.git

# 推送
git push -u origin main
```

### 3. 完善 GitHub 信息

- 添加 Topics: `claude-code`, `anthropic`, `plugin`, `markdown`, `export`
- 在 Settings → Pages 启用 GitHub Pages（可选）
- 创建 Release

---

## 二、发布到 npm

### 1. 准备 npm 账号

```bash
# 注册账号（如果没有）
npm adduser

# 或登录现有账号
npm login
```

### 2. 检查 package.json

确认以下字段正确：

```json
{
  "name": "claude-export-history",  // npm 包名（唯一）
  "version": "1.0.0",
  "author": "your-name",
  "repository": {
    "url": "https://github.com/your-username/claude-export-history"
  }
}
```

### 3. 发布到 npm

```bash
# 测试本地安装
npm pack  # 生成 .tgz 文件，检查内容

# 发布（首次）
npm publish

# 或发布到指定 scope（推荐，避免命名冲突）
npm publish --access public
```

### 4. 用户安装方式

发布后，用户可通过：

```bash
npm install -g claude-export-history
```

安装脚本会自动运行（`postinstall` hook）。

---

## 三、发布到 Claude Code Marketplace

Claude Code Marketplace 目前需要官方审核，步骤如下：

### 1. 准备 Plugin 元信息

`package.json` 中的 `claudePlugin` 字段：

```json
{
  "claudePlugin": {
    "id": "claude-export-history",
    "displayName": "Claude Export History",
    "description": "Auto export conversations to Markdown",
    "version": "1.0.0",
    "hooks": "hooks/hooks.json",
    "skills": ["skills/export-history"]
  }
}
```

### 2. 提交到 Marketplace

方式 A：官方审核流程（待官方文档）

方式 B：社区分享

- 在 GitHub README 中说明安装方式
- 用户可通过 `claude plugin install` 安装

---

## 四、版本更新流程

### 1. 更新代码

```bash
# 修改代码后
git add -A
git commit -m "feat: add new feature"
```

### 2. 更新版本号

```bash
# 小更新
npm version patch  # 1.0.0 → 1.0.1

# 功能更新
npm version minor  # 1.0.0 → 1.1.0

# 大更新
npm version major  # 1.0.0 → 2.0.0
```

### 3. 发布更新

```bash
# 推送到 GitHub
git push origin main

# 发布到 npm
npm publish
```

### 4. 创建 GitHub Release

```bash
# 使用 gh CLI
gh release create v1.0.1 \
  --title "v1.0.1 - Bug fixes" \
  --notes "Fix export path issue"
```

---

## 五、检查清单

发布前确认：

| 检查项 | 状态 |
|--------|------|
| README.md 完整 | ✅ |
| INSTALL.md 完整 | ✅ |
| LICENSE 文件 | ✅ MIT |
| package.json 正确 | ✅ |
| hooks.json 正确 | ✅ |
| 脚本可执行 | ✅ |
| git 仓库初始化 | ✅ |
| .gitignore 配置 | ✅ |

---

## 六、命令汇总

```bash
# 一键发布流程
cd /Users/evan/Desktop/ai_coding/claude-export-history

# 1. Git
git add -A
git commit -m "v1.0.0"
git remote add origin https://github.com/your-username/claude-export-history.git
git push -u origin main

# 2. npm
npm login
npm publish

# 3. GitHub Release
gh release create v1.0.0 --title "Initial Release" --notes "First version of Claude Export History Plugin"
```

---

## 七、用户安装方式汇总

发布后用户可通过以下方式安装：

| 方式 | 命令 |
|------|------|
| npm | `npm install -g claude-export-history` |
| GitHub | `git clone ... && claude plugin install .` |
| Claude Code | `claude plugin install claude-export-history` |

---

*更新时间: 2026-05-20*
# qiankun-template-matrix

一个可落地的 qiankun 微前端模板仓库，覆盖 16 种主应用/子应用组合（Vue/React x Vite/Webpack）。

## 能力清单

- qiankun 微前端主子应用模板
- 16 种技术栈组合，按分支隔离
- TypeScript
- ESLint
- Prettier
- Commit 检查（Husky + Commitlint + lint-staged）

## 组合维度

主应用（main）与子应用（child）均支持：

- `react-vite`
- `react-webpack`
- `vue-vite`
- `vue-webpack`

分支命名规则：

- `combo/<main>__<child>`
- 例：`combo/react-vite__vue-webpack`

## 快速开始

```bash
npm install
npm run prepare
```

初始化当前工作树为指定组合：

```bash
npm run scaffold:combo -- --main=react-vite --child=vue-webpack
```

### 本地运行

两个应用需分别启动：

```bash
npm run dev -w apps/micro
npm run dev -w apps/main
```

访问主应用：

- `http://localhost:7100`

在主应用点击 `Open Micro App` 后会挂载子应用。

## 生成 16 个分支

先确保已有初始提交，然后运行：

```bash
npm run branches:create
```

脚本会：

1. 从当前分支（通常是 `main`）逐个创建组合分支
2. 在每个分支生成对应主子应用模板
3. 自动提交一条组合初始化 commit

## 提交规范

遵循 Conventional Commits，例如：

- `feat(main): add qiankun register logic`
- `fix(micro): resolve public path issue`

Husky 会在提交时自动执行：

- pre-commit: `lint-staged`
- commit-msg: `commitlint`

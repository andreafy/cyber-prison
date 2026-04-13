# 赛博牢房 (Cyber Prison)

给那些「没有认真上线」的项目一个可视化归宿。

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## 一键上线与分享（Vercel）

### 1) 推到 GitHub

把 `cyber-prison` 目录上传到你自己的 GitHub 仓库。

### 2) 导入到 Vercel

1. 打开 [Vercel Dashboard](https://vercel.com/new)
2. 选择你的 GitHub 仓库
3. Framework 保持 `Next.js`
4. 点击 Deploy

部署成功后会得到公网地址（例如 `https://cyber-prison-xxx.vercel.app`），这个链接就可以直接分享给朋友。

### 3) 部署前检查（建议）

```bash
npm run verify
```

## 让朋友可以登记项目（已支持）

现在已经内置在线登记页：`/submit`。

- 朋友填写后提交到 `POST /api/inmates`
- 首页会从 `GET /api/inmates` 拉取并自动展示（按收监日期倒序）
- 未配置存储时会临时存在内存（服务重启丢失）
- 配置 KV/Redis 后可跨用户持久化

在 Vercel 项目设置里添加：

- `NEXT_PUBLIC_APPLY_FORM_URL`：登记表单链接（飞书表单 / Tally / Google Form）
- `NEXT_PUBLIC_APPLY_EMAIL`：可选，邮箱申请入口
- `NEXT_PUBLIC_APPLY_CHANNEL_HINT`：可选，补充说明（如“或发到 #赛博牢房 群”）
- `KV_REST_API_URL`：可选，持久化存储地址
- `KV_REST_API_TOKEN`：可选，持久化存储令牌

本地可复制 `.env.example` 到 `.env.local` 测试。

## 推荐的登记表单字段

- 项目名（必填）
- 一句罪名（必填）
- 刑期类型（候审 / 拒保 / 无期 / 在逃）
- 收监日期（YYYY-MM）
- 补充说明（可选）
- 提交人（可选）

## 审核流（可选下一步）

当前是“提交即展示”模式。

如果你要改成审核后展示，可在下一步加：

1. 提交状态字段（`pending` / `approved`）
2. 管理员审核接口（带 token）
3. 首页只展示 `approved`

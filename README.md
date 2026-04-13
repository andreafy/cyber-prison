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

## 让朋友可以登记项目

当前页面已经内置“查看登记方式”弹窗。你只需要配置环境变量，即可出现登记入口按钮。

在 Vercel 项目设置里添加：

- `NEXT_PUBLIC_APPLY_FORM_URL`：登记表单链接（飞书表单 / Tally / Google Form）
- `NEXT_PUBLIC_APPLY_EMAIL`：可选，邮箱申请入口
- `NEXT_PUBLIC_APPLY_CHANNEL_HINT`：可选，补充说明（如“或发到 #赛博牢房 群”）

本地可复制 `.env.example` 到 `.env.local` 测试。

## 推荐的登记表单字段

- 项目名（必填）
- 一句罪名（必填）
- 刑期类型（候审 / 拒保 / 无期 / 在逃）
- 收监日期（YYYY-MM）
- 补充说明（可选）
- 提交人（可选）

## 下一步（自动登记流）

当前版本是“表单收集 + 人工审核后改数据”。

如果要做到“朋友提交后自动进入列表（可带审核）”，下一步可接：

1. 表单 -> 数据库（Supabase / Airtable）
2. Next.js API Route 读写数据
3. 管理员审核开关（`pending` -> `approved`）

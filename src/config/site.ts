/**
 * 非开发同事如何「申请入狱」：在此配置内部表单链接或邮箱。
 * 复制 .env.example 为 .env.local 后填写（NEXT_PUBLIC_* 会打进前端）。
 */
export const siteConfig = {
  /** 内部登记表单、飞书多维表、语雀文档等完整 URL；空字符串则隐藏该入口 */
  applyFormUrl: process.env.NEXT_PUBLIC_APPLY_FORM_URL ?? "",
  /** 收申请用的邮箱，会渲染为 mailto: 链接 */
  applyEmail: process.env.NEXT_PUBLIC_APPLY_EMAIL ?? "",
  /** 可选：一句话说明渠道，如「或发到 #赛博牢房 群」 */
  applyChannelHint: process.env.NEXT_PUBLIC_APPLY_CHANNEL_HINT ?? "",
};

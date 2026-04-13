/**
 * 「服刑」项目：未认真上线 / 搁置 / 烂尾的内部项目。
 * 按你们公司实际情况改这份列表即可。
 */
export type Sentence = "awaiting_trial" | "life" | "parole_denied" | "escaped";

export type Inmate = {
  id: string;
  name: string;
  nickname?: string;
  crime: string;
  sentence: Sentence;
  lockedSince: string;
  cellNote?: string;
};

export const inmates: Inmate[] = [
  {
    id: "4",
    name: "午夜回声工位",
    nickname: "Echo Desk",
    crime: "试图让算法听见勤奋，最终只录下键盘上反复落下的叹息",
    sentence: "life",
    lockedSince: "2026-04",
    cellNote: "版本日志写到第九章，发布按钮始终像一扇未开的门",
  },
  {
    id: "7",
    name: "Hyrox 训练计划",
    crime: "计划写得像冠军备战，执行卡在第一周",
    sentence: "parole_denied",
    lockedSince: "2026-04",
    cellNote: "体能焦虑已上线，训练流程未上线",
  },
  {
    id: "1",
    name: "奥若飞身",
    nickname: "门2",
    crime: "大跃进到一半而中道崩但尚未徂",
    sentence: "parole_denied",
    lockedSince: "2026-03",
    cellNote: "产品经理已调岗，无人认领",
  },
  {
    id: "3",
    name: "移动端重构",
    nickname: "RN 版",
    crime: "技术栈升级一半，主分支已冻结",
    sentence: "awaiting_trial",
    lockedSince: "2026-02",
    cellNote: "每周站会仍在「下周合」",
  },
  {
    id: "2",
    name: "ADHD专注大法",
    crime: "失而复得双螺旋，痛定思痛后已冻结",
    sentence: "escaped",
    lockedSince: "2026-01",
  },
  {
    id: "6",
    name: "NBTI",
    crime: "人格测试做完了，产品形态仍在灵魂拷问阶段",
    sentence: "awaiting_trial",
    lockedSince: "2025-12",
    cellNote: "问卷很多，落地很少",
  },
  {
    id: "5",
    name: "玻璃海晨会剧场",
    nickname: "Sea of Standup",
    crime: "我们在虚拟海面站立汇报，浪花准时抵达，结论永远缺席",
    sentence: "escaped",
    lockedSince: "2025-12",
    cellNote: "预算像潮汐退去，留下满地术语与一张无人认领的路线图",
  },
];

export const sentenceLabels: Record<Sentence, { zh: string; en: string }> = {
  awaiting_trial: { zh: "候审", en: "Awaiting trial" },
  life: { zh: "无期", en: "Life" },
  parole_denied: { zh: "拒保", en: "Parole denied" },
  escaped: { zh: "在逃", en: "Escaped" },
};

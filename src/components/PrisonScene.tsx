"use client";

import { motion } from "framer-motion";
import { inmates, sentenceLabels, type Inmate, type Sentence } from "@/data/inmates";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { useEffect, useState } from "react";

function Badge({ sentence, stamp = false }: { sentence: Sentence; stamp?: boolean }) {
  const label = sentenceLabels[sentence].zh;
  const colors: Record<Sentence, string> = {
    awaiting_trial: "border-prison-cold/60 text-prison-cold bg-prison-cold/10",
    life: "border-prison-alert/50 text-prison-alert bg-prison-alert/10",
    parole_denied: "border-amber-500/50 text-amber-400 bg-amber-500/10",
    escaped: "border-zinc-500/50 text-zinc-400 bg-zinc-500/10",
  };
  const stampColors: Record<Sentence, string> = {
    awaiting_trial:
      "border-[#60a5fa] text-[#d9ebff] bg-[#0f2038]/85 bg-[radial-gradient(circle_at_6%_48%,rgba(15,32,56,0)_2px,rgba(15,32,56,0.9)_3.2px),radial-gradient(circle_at_94%_54%,rgba(15,32,56,0)_2px,rgba(15,32,56,0.9)_3.2px),radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.22)_1px,transparent_2px),radial-gradient(circle_at_78%_62%,rgba(255,255,255,0.15)_1px,transparent_2px)] shadow-[inset_0_0_0_1px_rgba(20,30,50,0.45),inset_0_-6px_12px_rgba(0,0,0,0.35),0_0_14px_rgba(96,165,250,0.28)]",
    life: "border-[#ff5a76] text-[#ffe1e7] bg-[#3a0c14]/85 bg-[radial-gradient(circle_at_7%_50%,rgba(58,12,20,0)_2px,rgba(58,12,20,0.92)_3.2px),radial-gradient(circle_at_93%_52%,rgba(58,12,20,0)_2px,rgba(58,12,20,0.92)_3.2px),radial-gradient(circle_at_18%_24%,rgba(255,255,255,0.22)_1px,transparent_2px),radial-gradient(circle_at_76%_68%,rgba(255,255,255,0.16)_1px,transparent_2px)] shadow-[inset_0_0_0_1px_rgba(56,15,22,0.45),inset_0_-6px_12px_rgba(0,0,0,0.35),0_0_14px_rgba(255,90,118,0.32)]",
    parole_denied:
      "border-[#f59e0b] text-[#ffe9c8] bg-[#3a2508]/85 bg-[radial-gradient(circle_at_6%_48%,rgba(58,37,8,0)_2px,rgba(58,37,8,0.92)_3.2px),radial-gradient(circle_at_94%_56%,rgba(58,37,8,0)_2px,rgba(58,37,8,0.92)_3.2px),radial-gradient(circle_at_24%_22%,rgba(255,255,255,0.22)_1px,transparent_2px),radial-gradient(circle_at_74%_70%,rgba(255,255,255,0.16)_1px,transparent_2px)] shadow-[inset_0_0_0_1px_rgba(58,40,11,0.45),inset_0_-6px_12px_rgba(0,0,0,0.35),0_0_14px_rgba(245,158,11,0.3)]",
    escaped:
      "border-[#a1a1aa] text-[#f0f0f4] bg-[#27272a]/85 bg-[radial-gradient(circle_at_7%_50%,rgba(39,39,42,0)_2px,rgba(39,39,42,0.92)_3.2px),radial-gradient(circle_at_93%_54%,rgba(39,39,42,0)_2px,rgba(39,39,42,0.92)_3.2px),radial-gradient(circle_at_22%_25%,rgba(255,255,255,0.2)_1px,transparent_2px),radial-gradient(circle_at_80%_66%,rgba(255,255,255,0.14)_1px,transparent_2px)] shadow-[inset_0_0_0_1px_rgba(40,40,44,0.5),inset_0_-6px_12px_rgba(0,0,0,0.35),0_0_12px_rgba(161,161,170,0.26)]",
  };
  const stampRotate: Record<Sentence, string> = {
    awaiting_trial: "-rotate-6",
    life: "rotate-6",
    parole_denied: "-rotate-3",
    escaped: "rotate-3",
  };

  if (stamp) {
    return (
      <span
        className={`inline-flex items-center rounded-full border-[3px] px-[1.3rem] py-[0.52rem] font-mono text-[1.05rem] font-extrabold tracking-[0.16em] ${stampRotate[sentence]} ${stampColors[sentence]}`}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${colors[sentence]}`}
    >
      {label}
    </span>
  );
}

const sentenceDescriptors: Record<Sentence, string[]> = {
  awaiting_trial: ["待立项", "反复评审", "排期漂移"],
  life: ["无人接盘", "长期冻结", "历史包袱"],
  parole_denied: ["目标模糊", "资源不足", "暂缓上线"],
  escaped: ["方向转向", "项目改名", "自然消散"],
};

function Cell({ inmate, onSelect }: { inmate: Inmate; onSelect: () => void }) {
  const displayId =
    /^\d+$/.test(inmate.id) ? `ID-${inmate.id.padStart(3, "0")}` : `ID-${inmate.id.slice(-6).toUpperCase()}`;
  const descriptors = sentenceDescriptors[inmate.sentence];
  const titleColors = [
    "text-[#7dd3fc]",
    "text-[#fda4af]",
    "text-[#86efac]",
    "text-[#fcd34d]",
    "text-[#c4b5fd]",
    "text-[#f9a8d4]",
    "text-[#fdba74]",
  ];
  const hash = inmate.id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const titleColorClass = titleColors[hash % titleColors.length];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex h-[220px] w-full flex-col rounded-lg border border-prison-iron/40 bg-prison-wall/80 p-4 text-left shadow-cell backdrop-blur-sm transition-colors hover:border-prison-neon/35"
    >
      <div className="absolute right-1 top-1 z-20">
        <Badge sentence={inmate.sentence} stamp />
      </div>
      {/* Bar overlay */}
      <div
        className="pointer-events-none absolute inset-3 rounded-lg opacity-35"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 12px,
            rgba(0,240,160,0.12) 12px,
            rgba(0,240,160,0.12) 14px
          )`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="pr-24">
            <h3 className={`font-mono text-base font-semibold tracking-tight ${titleColorClass}`}>
              {inmate.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <p className="inline-flex w-fit items-center rounded border border-prison-neon/35 bg-prison-neon/10 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-prison-neon shadow-bars">
                {displayId}
              </p>
              {inmate.nickname && (
                <p className="inline-flex w-fit items-center rounded border border-prison-cold/35 bg-prison-cold/10 px-1.5 py-0.5 font-mono text-xs text-prison-cold shadow-bars">
                  #{inmate.nickname}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <p className="line-clamp-3 -rotate-[1deg] border-l-4 border-prison-alert bg-[repeating-linear-gradient(-45deg,rgba(255,51,102,0.24),rgba(255,51,102,0.24)_6px,rgba(255,51,102,0.1)_6px,rgba(255,51,102,0.1)_12px)] pl-2.5 py-1.5 font-mono text-base font-black leading-tight tracking-wide text-zinc-50 shadow-[0_2px_0_rgba(0,0,0,0.45)]">
            {inmate.crime}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {descriptors.map((item) => (
              <span
                key={item}
                className="rounded border border-zinc-700/70 bg-zinc-900/35 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="font-mono text-xs font-semibold tracking-wide text-zinc-200">
            收监 · {inmate.lockedSince}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

export function PrisonScene() {
  const [selected, setSelected] = useState<Inmate | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [displayedInmates, setDisplayedInmates] = useState<Inmate[]>(inmates);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/inmates");
        if (!res.ok) return;
        const data = (await res.json()) as { inmates?: Inmate[] };
        if (Array.isArray(data.inmates) && data.inmates.length > 0) {
          setDisplayedInmates(data.inmates);
        }
      } catch {
        // Keep local static list when API is unavailable.
      }
    };
    void load();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden prison-grid">
      {/* Scanline */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)",
        }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[1] h-32 bg-gradient-to-b from-prison-neon/5 to-transparent animate-scan"
        style={{ animationDuration: "12s" }}
      />

      <header className="relative z-10 border-b border-prison-iron/30 bg-prison-void/90 px-6 py-6 backdrop-blur-md">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-prison-neon/80">
            INTERNAL · CYBER PRISON
          </p>
          <div className="relative mt-2 inline-flex">
            <h1 className="inline-block border-y-2 border-[#8a5a3a] bg-[linear-gradient(180deg,#2b1a12_0%,#1a120d_100%)] px-3 py-1 font-serif text-4xl font-black tracking-[0.28em] text-[#f1d3a0] shadow-[0_2px_0_#3b2417,0_0_20px_rgba(241,211,160,0.18)] md:text-5xl">
              赛博牢房
            </h1>
            <span className="absolute -right-9 -top-3 rotate-12 rounded-full border-2 border-[#ff6b7a] bg-[#3a0c12]/85 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#ffd7dd] shadow-[0_0_0_1px_rgba(255,107,122,0.35),0_0_16px_rgba(255,80,100,0.35)]">
              通缉中
            </span>
          </div>
          <p className="mt-2 max-w-2xl font-mono text-sm text-zinc-500">
            参考{" "}
            <a
              href="https://github.com/ziliantech-org/ai-cemetery"
              className="text-prison-cold underline decoration-prison-cold/40 underline-offset-2 hover:text-prison-neon"
              target="_blank"
              rel="noreferrer"
            >
              AI Cemetery
            </a>
            ：墓园给已逝模型，牢房给从未真正「上线」的内部项目。仅供自嘲与复盘，请勿对号入座（除非你想）。
          </p>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[100vw] px-4 py-10 md:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            监区 A · 网格巡视（每行最多 3 个项目）
          </h2>
          <span className="font-mono text-xs text-prison-neon/60 animate-flicker">
            ● REC
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 pb-6 pt-2 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {displayedInmates.map((inmate, i) => (
            <motion.div
              key={inmate.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Cell inmate={inmate} onSelect={() => setSelected(inmate)} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-prison-iron/25 pt-8">
          <p className="text-center font-mono text-sm text-zinc-300">
            想让自己的项目也进牢房？现在支持在线提交，点「立即登记项目」填写后即可自动上墙。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/submit"
              className="rounded-lg border border-prison-neon/40 bg-prison-neon/10 px-4 py-2 font-mono text-sm text-prison-neon shadow-bars transition hover:bg-prison-neon/15"
            >
              立即登记项目（在线）
            </Link>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="rounded-lg border border-zinc-600 px-4 py-2 font-mono text-sm text-zinc-300 transition hover:bg-zinc-800/40"
            >
              查看登记说明
            </button>
          </div>
          <p className="max-w-xl text-center font-mono text-[10px] leading-relaxed text-zinc-600">
            若你懂代码：可在仓库里编辑{" "}
            <code className="text-prison-cold/90">src/data/inmates.ts</code> 后部署；这句话是给维护者看的，普通同事请用上面的说明。
          </p>
        </div>
      </main>

      {selected && (
        <motion.div
          role="dialog"
          aria-modal
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-prison-iron/50 bg-prison-wall p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-mono text-xl font-semibold text-zinc-100">{selected.name}</h3>
                <Badge sentence={selected.sentence} />
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded border border-zinc-600 px-2 py-1 font-mono text-xs text-zinc-400 hover:bg-zinc-800"
              >
                关闭
              </button>
            </div>
            <p className="mt-4 font-mono text-sm leading-relaxed text-zinc-400">{selected.crime}</p>
            {selected.cellNote && (
              <p className="mt-3 border-l-2 border-prison-neon/40 pl-3 font-mono text-sm text-zinc-500">
                {selected.cellNote}
              </p>
            )}
            <p className="mt-4 font-mono text-xs text-zinc-600">收监日期：{selected.lockedSince}</p>
          </motion.div>
        </motion.div>
      )}

      {applyOpen && (
        <motion.div
          role="dialog"
          aria-modal
          aria-labelledby="apply-help-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setApplyOpen(false)}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-prison-iron/50 bg-prison-wall p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 id="apply-help-title" className="font-mono text-lg font-semibold text-zinc-100">
                如何登记项目入狱
              </h2>
              <button
                type="button"
                onClick={() => setApplyOpen(false)}
                className="shrink-0 rounded border border-zinc-600 px-2 py-1 font-mono text-xs text-zinc-400 hover:bg-zinc-800"
              >
                关闭
              </button>
            </div>
            <ol className="mt-4 list-decimal space-y-3 pl-5 font-mono text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
              <li>
                现在支持在线登记：打开首页下方「立即登记项目」，填写项目名、罪名、刑期、收监日期后即可提交。
              </li>
              <li>
                <strong className="text-zinc-300">公司内部同事：</strong>
                若你希望人工把关，也可以把项目名称、一句「罪名」梗、希望标注的刑期类型、收监年月发给负责人
                {siteConfig.applyChannelHint ? `（${siteConfig.applyChannelHint}）` : "（由你们指定对接人）"}
                ，由对方统一审核。
              </li>
              {(siteConfig.applyFormUrl || siteConfig.applyEmail) && (
                <li>
                  <span className="text-zinc-300">快捷入口：</span>
                  <span className="mt-2 flex flex-wrap gap-2">
                    {siteConfig.applyFormUrl ? (
                      <a
                        href={siteConfig.applyFormUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex rounded border border-prison-cold/40 bg-prison-cold/10 px-3 py-1.5 text-xs text-prison-cold hover:bg-prison-cold/20"
                      >
                        打开登记表单
                      </a>
                    ) : null}
                    {siteConfig.applyEmail ? (
                      <a
                        href={`mailto:${siteConfig.applyEmail}?subject=${encodeURIComponent("赛博牢房：申请登记项目")}`}
                        className="inline-flex rounded border border-prison-neon/40 bg-prison-neon/10 px-3 py-1.5 text-xs text-prison-neon hover:bg-prison-neon/15"
                      >
                        发邮件申请
                      </a>
                    ) : null}
                  </span>
                </li>
              )}
              <li>
                <strong className="text-zinc-300">技术同事：</strong>
                仍可直接修改{" "}
                <code className="rounded bg-black/40 px-1 text-prison-cold/90">src/data/inmates.ts</code>{" "}
                提交代码，适合批量维护历史项目。
              </li>
            </ol>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

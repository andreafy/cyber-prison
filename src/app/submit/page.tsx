"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { Sentence } from "@/data/inmates";
import Link from "next/link";

const sentenceOptions: { value: Sentence; label: string }[] = [
  { value: "awaiting_trial", label: "候审" },
  { value: "parole_denied", label: "拒保" },
  { value: "life", label: "无期" },
  { value: "escaped", label: "在逃" },
];

export default function SubmitPage() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    const res = await fetch("/api/inmates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);
    if (!res.ok) {
      setError("提交失败，请稍后重试。");
      return;
    }

    setOk(true);
    e.currentTarget.reset();
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-10 font-mono text-zinc-200">
      <h1 className="text-2xl font-bold">提交项目入狱申请</h1>
      <p className="mt-2 text-sm text-zinc-400">提交后会自动上墙，并按收监日期倒序展示。</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-lg border border-zinc-700 bg-zinc-900/40 p-5">
        <input name="name" required placeholder="项目名（必填）" className="w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2" />
        <input name="nickname" placeholder="简称（可选）" className="w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2" />
        <textarea name="crime" required placeholder="一句罪名（必填）" className="h-24 w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2" />
        <select name="sentence" required defaultValue="parole_denied" className="w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2">
          {sentenceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <input name="lockedSince" required pattern="\\d{4}-\\d{2}" placeholder="收监日期（YYYY-MM）" className="w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2" />
        <input name="cellNote" placeholder="补充说明（可选）" className="w-full rounded border border-zinc-600 bg-zinc-950/60 px-3 py-2" />

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded border border-prison-neon/40 bg-prison-neon/10 px-4 py-2 text-prison-neon disabled:opacity-50"
          >
            {loading ? "提交中..." : "提交入狱"}
          </button>
          <Link href="/" className="text-sm text-zinc-400 underline">
            返回首页
          </Link>
        </div>
      </form>

      {ok && <p className="mt-4 text-sm text-emerald-400">提交成功，返回首页刷新后可看到。</p>}
      {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}
    </main>
  );
}

import { NextResponse } from "next/server";
import { inmates, type Inmate, type Sentence } from "@/data/inmates";
import { addSubmittedInmate, getSubmittedInmates } from "@/lib/inmate-store";

function sortByLockedSinceDesc(list: Inmate[]) {
  return [...list].sort((a, b) => b.lockedSince.localeCompare(a.lockedSince));
}

function isSentence(value: string): value is Sentence {
  return ["awaiting_trial", "life", "parole_denied", "escaped"].includes(value);
}

export async function GET() {
  const submitted = await getSubmittedInmates();
  const merged = sortByLockedSinceDesc([...submitted, ...inmates]);
  return NextResponse.json({ inmates: merged });
}

export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body?.name ?? "").trim();
  const crime = String(body?.crime ?? "").trim();
  const lockedSince = String(body?.lockedSince ?? "").trim();
  const sentence = String(body?.sentence ?? "");
  const nickname = String(body?.nickname ?? "").trim();
  const cellNote = String(body?.cellNote ?? "").trim();

  if (!name || !crime || !lockedSince || !isSentence(sentence)) {
    return NextResponse.json({ error: "参数不完整或格式错误" }, { status: 400 });
  }

  const created: Inmate = {
    id: `U${Date.now().toString().slice(-6)}`,
    name,
    crime,
    lockedSince,
    sentence,
    ...(nickname ? { nickname } : {}),
    ...(cellNote ? { cellNote } : {}),
  };

  await addSubmittedInmate(created);
  return NextResponse.json({ ok: true, inmate: created }, { status: 201 });
}

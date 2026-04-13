import { kv } from "@vercel/kv";
import type { Inmate } from "@/data/inmates";

const STORE_KEY = "cyber-prison:submissions";

declare global {
  // eslint-disable-next-line no-var
  var __cyberPrisonSubmissions: Inmate[] | undefined;
}

function hasKvConfig() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

export async function getSubmittedInmates(): Promise<Inmate[]> {
  if (hasKvConfig()) {
    const data = await kv.get<Inmate[]>(STORE_KEY);
    return Array.isArray(data) ? data : [];
  }

  if (!global.__cyberPrisonSubmissions) {
    global.__cyberPrisonSubmissions = [];
  }
  return global.__cyberPrisonSubmissions;
}

export async function addSubmittedInmate(inmate: Inmate): Promise<void> {
  const current = await getSubmittedInmates();
  const next = [inmate, ...current];

  if (hasKvConfig()) {
    await kv.set(STORE_KEY, next);
    return;
  }

  global.__cyberPrisonSubmissions = next;
}

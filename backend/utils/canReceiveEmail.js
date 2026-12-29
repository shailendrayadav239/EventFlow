import { resolveMx } from "node:dns/promises";

// asks "does this domain accept email?", so made-up ones get refused
export default async function canReceiveEmail(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  try {
    const records = await resolveMx(email.split("@")[1]);
    return records.some((r) => r.exchange && r.exchange !== ".");
  } catch (err) {
    // if our own internet hiccups, don't turn away a real user
    return !["ENOTFOUND", "ENODATA"].includes(err.code);
  }
}

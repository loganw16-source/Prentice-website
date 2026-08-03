import { createHash, timingSafeEqual } from "node:crypto";

export const ACCESS_COOKIE = "prentice_access";

export function accessToken() {
  const password = process.env.SITE_PASSWORD;
  if (!password) return null;
  return createHash("sha256").update(`prentice-cup:${password}`).digest("hex");
}

export function passwordMatches(candidate: string) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return false;
  const candidateBuffer = Buffer.from(candidate);
  const passwordBuffer = Buffer.from(password);
  return candidateBuffer.length === passwordBuffer.length && timingSafeEqual(candidateBuffer, passwordBuffer);
}

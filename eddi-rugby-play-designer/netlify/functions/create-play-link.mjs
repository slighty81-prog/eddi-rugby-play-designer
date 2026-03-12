import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
const store = getStore("rugby-play-links");
export default async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { "content-type": "application/json" } });
  }
  try {
    const body = await req.json();
    const viewerUrl = body?.viewerUrl;
    if (!viewerUrl || typeof viewerUrl !== "string") {
      return new Response(JSON.stringify({ error: "Missing viewerUrl" }), { status: 400, headers: { "content-type": "application/json" } });
    }
    const id = crypto.randomBytes(4).toString("base64url");
    await store.setJSON(id, { viewerUrl, createdAt: new Date().toISOString() });
    const origin = new URL(req.url).origin;
    return new Response(JSON.stringify({ id, shortUrl: `${origin}/p/${id}` }), { status: 200, headers: { "content-type": "application/json" } });
  } catch {
    return new Response(JSON.stringify({ error: "Could not create short link" }), { status: 500, headers: { "content-type": "application/json" } });
  }
};
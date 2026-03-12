import { getStore } from "@netlify/blobs";
const store = getStore("rugby-play-links");
export default async (req) => {
  try {
    const path = new URL(req.url).pathname;
    const id = path.split("/").filter(Boolean).pop();
    if (!id) return new Response("Missing link id", { status: 400 });
    const item = await store.get(id, { type: "json", consistency: "strong" });
    if (!item?.viewerUrl) return new Response("Play link not found", { status: 404 });
    return Response.redirect(item.viewerUrl, 302);
  } catch {
    return new Response("Could not open play link", { status: 500 });
  }
};
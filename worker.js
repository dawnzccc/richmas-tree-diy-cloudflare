const MAX_BODY_BYTES = 4_000_000;
const MAX_PHOTO_CHARS = 1_200_000;
const SHARE_TTL_SECONDS = 60 * 60 * 24 * 180;
const ID_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const ID_PATTERN = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json;charset=UTF-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function sanitizeText(value, maxLength, fallback = "") {
  if (typeof value !== "string") {
    return fallback;
  }
  const trimmed = value.trim().slice(0, maxLength);
  return trimmed || fallback;
}

function sanitizePhoto(value) {
  if (typeof value !== "string" || value.length > MAX_PHOTO_CHARS) {
    return null;
  }
  return /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value)
    ? value
    : null;
}

function normalizeCard(body) {
  const wish =
    body && typeof body.wish === "object" && body.wish ? body.wish : {};
  const photos = Array.isArray(body?.photos) ? body.photos : [];

  return {
    version: 1,
    blessing: sanitizeText(
      body?.blessing,
      90,
      "Merry Richmas to Momo",
    ),
    wish: {
      to: sanitizeText(wish.to, 40, "Momo"),
      message: sanitizeText(
        wish.message,
        180,
        "金够拜 金够拜\n祝你平安富贵发大财",
      ),
      from: sanitizeText(wish.from, 40, "Coco"),
    },
    photos: Array.from({ length: 3 }, (_, index) =>
      sanitizePhoto(photos[index]),
    ),
  };
}

function generateId() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let id = "";
  for (const byte of bytes) {
    id += ID_ALPHABET[byte % ID_ALPHABET.length];
  }
  return id;
}

async function handleCards(request, env) {
  if (!env.CARDS) {
    return jsonResponse(
      {
        error: "STORAGE_NOT_CONFIGURED",
        message:
          "请在 Cloudflare Pages 项目中创建 KV 命名空间，并绑定为 CARDS。",
      },
      503,
    );
  }

  const url = new URL(request.url);

  if (request.method === "GET") {
    const id = (url.searchParams.get("id") || "").trim().toUpperCase();
    if (!ID_PATTERN.test(id)) {
      return jsonResponse(
        { error: "INVALID_SHARE_CODE", message: "分享码格式不正确。" },
        400,
      );
    }

    const stored = await env.CARDS.get(`card:${id}`, { type: "json" });
    if (!stored) {
      return jsonResponse(
        { error: "CARD_NOT_FOUND", message: "分享卡片不存在或已过期。" },
        404,
      );
    }
    return jsonResponse(stored);
  }

  if (request.method === "POST") {
    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { error: "PAYLOAD_TOO_LARGE", message: "分享内容过大。" },
        413,
      );
    }

    let body;
    try {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: "PAYLOAD_TOO_LARGE", message: "分享内容过大。" },
          413,
        );
      }
      body = JSON.parse(raw);
    } catch {
      return jsonResponse(
        { error: "INVALID_JSON", message: "分享数据格式不正确。" },
        400,
      );
    }

    const id = generateId();
    const record = normalizeCard(body);
    await env.CARDS.put(`card:${id}`, JSON.stringify(record), {
      expirationTtl: SHARE_TTL_SECONDS,
    });
    return jsonResponse({ id }, 201);
  }

  return jsonResponse(
    { error: "METHOD_NOT_ALLOWED", message: "不支持该请求方式。" },
    405,
    { allow: "GET, POST" },
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/cards") {
      return handleCards(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

// Vercel Node.js Serverless Function (ESM)
// Handles contact form submissions via Resend with validation, honeypot, and basic per-IP rate limiting.

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const rateStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  // Prune expired entries occasionally
  if (rateStore.size > 500) {
    for (const [key, entry] of rateStore.entries()) {
      if (now > entry.resetAt) rateStore.delete(key);
    }
  }

  const record = rateStore.get(ip);
  if (!record || now > record.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  record.count += 1;
  return record.count > RATE_LIMIT_MAX;
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: "Too many inquiries sent. Please wait a few minutes or message us on WhatsApp.",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }

  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Request body is required." });
  }

  const {
    name = "",
    email = "",
    phone = "",
    business = "",
    service = "",
    message = "",
    website = "",
  } = body;

  // Honeypot check: bots often fill hidden fields; return 200 silently.
  if (typeof website === "string" && website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanPhone = typeof phone === "string" ? phone.trim() : "";
  const cleanBusiness = typeof business === "string" ? business.trim() : "";
  const cleanService = typeof service === "string" ? service.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({ error: "Please enter your name (2–100 characters)." });
  }

  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (cleanPhone.length > 40) {
    return res.status(400).json({ error: "Phone number is too long (max 40 characters)." });
  }

  if (cleanBusiness.length > 120) {
    return res.status(400).json({ error: "Business name is too long (max 120 characters)." });
  }

  if (cleanService.length > 100) {
    return res.status(400).json({ error: "Service selection is too long." });
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 2500) {
    return res.status(400).json({
      error: "Please enter project details between 10 and 2,500 characters.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "info@marwahtech.io";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Marwah Tech <onboarding@resend.dev>";

  if (!apiKey) {
    return res.status(500).json({
      error: "Email service is not configured yet. Please contact us via WhatsApp.",
    });
  }

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1A2633; max-width: 600px;">
      <h2 style="color: #071A2F; margin-bottom: 16px;">New Project Inquiry — Marwah Tech</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: bold; width: 130px;">Name:</td><td>${escapeHtml(cleanName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(cleanEmail)}</td></tr>
        ${cleanPhone ? `<tr><td style="padding: 6px 0; font-weight: bold;">Phone / WA:</td><td>${escapeHtml(cleanPhone)}</td></tr>` : ""}
        ${cleanBusiness ? `<tr><td style="padding: 6px 0; font-weight: bold;">Business:</td><td>${escapeHtml(cleanBusiness)}</td></tr>` : ""}
        ${cleanService ? `<tr><td style="padding: 6px 0; font-weight: bold;">Service:</td><td>${escapeHtml(cleanService)}</td></tr>` : ""}
      </table>
      <div style="background: #F4F7FA; padding: 14px 16px; border-radius: 8px; border: 1px solid #DDE5EE;">
        <p style="margin: 0 0 6px; font-weight: bold; color: #071A2F;">Project Details:</p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
      </div>
    </div>
  `;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanEmail,
        subject: `New Inquiry from ${cleanName}${cleanService ? ` (${cleanService})` : ""}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      return res.status(502).json({
        error: "Unable to deliver your message right now. Please try WhatsApp instead.",
      });
    }

    const data = await resendRes.json();
    return res.status(200).json({ ok: true, id: data?.id || null });
  } catch {
    return res.status(502).json({
      error: "Network error while sending your message. Please try WhatsApp instead.",
    });
  }
}

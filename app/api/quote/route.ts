import { NextResponse } from "next/server";
import { Resend } from "resend";

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!body.name || !body.phone) return NextResponse.json({ error: "missing" }, { status: 400 });

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  const rows = ["name", "company", "phone", "email", "service", "message"]
    .map((k) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px"><b>${esc(body[k])}</b></td></tr>`).join("");

  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL) {
    console.log("[quote] Chưa cấu hình email, dữ liệu:", body);
    return NextResponse.json({ ok: true, dev: true });
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: QUOTE_FROM_EMAIL || "onboarding@resend.dev",
    to: QUOTE_TO_EMAIL,
    replyTo: body.email || undefined,
    subject: `[Website] Yêu cầu báo giá — ${esc(body.name)} (${esc(body.phone)})`,
    html: `<h2>Yêu cầu báo giá mới từ website Phan Minh</h2><table>${rows}</table>`,
  });
  if (error) return NextResponse.json({ error: "send" }, { status: 500 });
  return NextResponse.json({ ok: true });
}

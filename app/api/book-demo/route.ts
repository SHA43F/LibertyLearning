export async function POST(req: Request) {
  const data = await req.json()
  console.log("[v0] Book demo submission:", data)

  // You can integrate with email or CRM here (e.g., Resend, Mailgun, Notion, Airtable)
  // For now, just acknowledge
  return Response.json({ ok: true })
}

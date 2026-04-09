import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  // Log the contact submission (wire to email service like Resend in production)
  console.log("New contact form submission:", {
    name,
    email,
    phone: body.phone ?? "",
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}

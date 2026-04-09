import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { patientName, patientDob, diagnosis, physicianName, physicianPhone } =
    body;

  if (
    !patientName ||
    !patientDob ||
    !diagnosis ||
    !physicianName ||
    !physicianPhone
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  // Log the referral (wire to email service like Resend in production)
  console.log("New referral received:", {
    patientName,
    patientDob,
    diagnosis,
    urgency: body.urgency ?? "routine",
    imagingAvailable: body.imagingAvailable ?? "no",
    physicianName,
    physicianPhone,
    physicianFax: body.physicianFax ?? "",
    physicianEmail: body.physicianEmail ?? "",
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}

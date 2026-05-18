import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, destination, message } = body;

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0a0e1a 0%,#162744 100%);padding:40px 30px;text-align:center;">
              <h1 style="color:#c9a84c;margin:0;font-size:28px;font-weight:700;">MAK Consultants</h1>
              <p style="color:#ffffff;margin:8px 0 0;font-size:14px;opacity:0.8;">New Contact Form Submission</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px 30px;">
              <h2 style="color:#0a0e1a;margin:0 0 24px;font-size:20px;border-bottom:2px solid #c9a84c;padding-bottom:12px;">Contact Details</h2>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:13px;text-transform:uppercase;letter-spacing:0.5px;">Full Name</strong><br>
                    <span style="color:#0a0e1a;font-size:16px;font-weight:500;">${firstName} ${lastName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:13px;text-transform:uppercase;letter-spacing:0.5px;">Email Address</strong><br>
                    <a href="mailto:${email}" style="color:#c9a84c;font-size:16px;text-decoration:none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:13px;text-transform:uppercase;letter-spacing:0.5px;">Phone Number</strong><br>
                    <a href="tel:${phone}" style="color:#c9a84c;font-size:16px;text-decoration:none;">${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:13px;text-transform:uppercase;letter-spacing:0.5px;">Preferred Destination</strong><br>
                    <span style="color:#0a0e1a;font-size:16px;font-weight:500;">${destination || "Not specified"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;">
                    <strong style="color:#555;font-size:13px;text-transform:uppercase;letter-spacing:0.5px;">Message</strong><br>
                    <div style="color:#0a0e1a;font-size:15px;line-height:1.6;margin-top:8px;padding:16px;background:#f8f9fa;border-radius:8px;border-left:4px solid #c9a84c;">
                      ${message || "No message provided"}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Action Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:20px 0;">
                    <a href="mailto:${email}" style="background:linear-gradient(135deg,#c9a84c,#d4b85e);color:#0a0e1a;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
                      Reply to ${firstName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fa;padding:24px 30px;text-align:center;border-top:1px solid #eee;">
              <p style="color:#888;font-size:12px;margin:0;">This email was sent from the MAK Consultants website contact form.</p>
              <p style="color:#888;font-size:12px;margin:4px 0 0;">© ${new Date().getFullYear()} MAK Consultants - Study Abroad Experts</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const { data, error: sendError } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "MAK Consultants <onboarding@resend.dev>",
      to: process.env.EMAIL_TO || "info@maakconsultants.com",
      replyTo: email,
      subject: `New Contact Inquiry from ${firstName} ${lastName} - ${destination || "Study Abroad"}`,
      html: htmlContent,
    });

    if (sendError) {
      console.error("Resend error:", JSON.stringify(sendError));
      return NextResponse.json({ success: false, error: sendError }, { status: 400 });
    }

    console.log("Email sent successfully:", data);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}

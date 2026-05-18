import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      education,
      grades,
      englishTest,
      englishScore,
      destination,
      studyLevel,
      field,
      funding,
      startDate,
      eligibilityScore,
      eligibilityBand,
    } = body;

    const getBandColor = (band: string) => {
      switch (band) {
        case "Excellent": return "#22c55e";
        case "Good": return "#3b82f6";
        case "Moderate": return "#f59e0b";
        default: return "#ef4444";
      }
    };

    const bandColor = getBandColor(eligibilityBand || "");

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
              <p style="color:#ffffff;margin:8px 0 0;font-size:14px;opacity:0.8;">New Eligibility Assessment Submission</p>
            </td>
          </tr>
          <!-- Score Badge -->
          <tr>
            <td style="padding:30px 30px 0;text-align:center;">
              <div style="display:inline-block;background:${bandColor}15;border:2px solid ${bandColor};border-radius:16px;padding:20px 40px;">
                <p style="margin:0;color:#555;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Eligibility Score</p>
                <p style="margin:4px 0;color:${bandColor};font-size:36px;font-weight:700;">${eligibilityScore || "N/A"}%</p>
                <p style="margin:0;color:${bandColor};font-size:14px;font-weight:600;">${eligibilityBand || "Pending"}</p>
              </div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:30px 30px 40px;">
              <h2 style="color:#0a0e1a;margin:0 0 24px;font-size:20px;border-bottom:2px solid #c9a84c;padding-bottom:12px;">Student Information</h2>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;" width="50%">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Full Name</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${fullName || "Not provided"}</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;" width="50%">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Email</strong><br>
                    <a href="mailto:${email}" style="color:#c9a84c;font-size:15px;text-decoration:none;">${email || "Not provided"}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Phone</strong><br>
                    <a href="tel:${phone}" style="color:#c9a84c;font-size:15px;text-decoration:none;">${phone || "Not provided"}</a>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Preferred Destination</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${destination || "Not specified"}</span>
                  </td>
                </tr>
              </table>

              <h2 style="color:#0a0e1a;margin:0 0 24px;font-size:20px;border-bottom:2px solid #c9a84c;padding-bottom:12px;">Academic Profile</h2>
              
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;" width="50%">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Education Level</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${education || "Not specified"}</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;" width="50%">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Grades/GPA</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${grades || "Not specified"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">English Test</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${englishTest || "Not taken"}</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">English Score</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${englishScore || "N/A"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Study Level</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${studyLevel || "Not specified"}</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Field of Study</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${field || "Not specified"}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Funding</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${funding || "Not specified"}</span>
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee;">
                    <strong style="color:#555;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Planned Start</strong><br>
                    <span style="color:#0a0e1a;font-size:15px;font-weight:500;">${startDate || "Not specified"}</span>
                  </td>
                </tr>
              </table>

              <!-- Action Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:20px 0;">
                    <a href="mailto:${email}" style="background:linear-gradient(135deg,#c9a84c,#d4b85e);color:#0a0e1a;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block;">
                      Reply to ${fullName || "Student"}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fa;padding:24px 30px;text-align:center;border-top:1px solid #eee;">
              <p style="color:#888;font-size:12px;margin:0;">This email was sent from the MAK Consultants Eligibility Assessment form.</p>
              <p style="color:#888;font-size:12px;margin:4px 0 0;">© ${new Date().getFullYear()} MAK Consultants - Pakistan's #1 Study Abroad Consultancy</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    await resend.emails.send({
      from: process.env.EMAIL_FROM || "MAK Consultants <onboarding@resend.dev>",
      to: process.env.EMAIL_TO || "info@maakconsultants.com",
      replyTo: email || undefined,
      subject: `New Eligibility Assessment - ${fullName || "Student"} | Score: ${eligibilityScore || "N/A"}% (${eligibilityBand || "Pending"}) | ${destination || "Study Abroad"}`,
      html: htmlContent,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Eligibility email error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}

import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  console.log("[v0] Contact submission:", body);

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: [
      "akashdalla407@gmail.com",
      "singh.lovepreet88@gmail.com",
      "akashdalla408@gmail.com",
    ],
    subject: `New Contact Submission from Aim best Moving ${body.name || "Unknown"}`,
    text: `Client Name: ${body.name || "N/A"}\nClient Email: ${body.email || "N/A"}\nService they want : ${body.service || "N/A"}\nClient Phone No: ${body.phone || "N/A"}\nMessage: ${body.message || "N/A"}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully.");
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return Response.json({ ok: false, error: "Failed to send email." });
  }
}

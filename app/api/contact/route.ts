import nodemailer from 'nodemailer';

function validatePayload(body: any) {
  if (!body) return 'Missing payload';
  if (!body.name || typeof body.name !== 'string') return 'Missing name';
  if (!body.email || typeof body.email !== 'string') return 'Missing email';
  if (!body.address || typeof body.address !== 'string') return 'Missing address';
  if (!body.services || !Array.isArray(body.services) || body.services.length === 0) return 'Select at least one service';
  return null;
}

function formatServices(services: any[]) {
  return services.map((s) => `<li>${String(s)}</li>`).join('\n');
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  console.log('[v1] Contact submission:', body);

  const validationError = validatePayload(body);
  if (validationError) {
    return Response.json({ ok: false, error: validationError }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const html = `
    <h2>New contact request</h2>
    <p><strong>Name:</strong> ${body.name}</p>
    <p><strong>Email:</strong> ${body.email}</p>
    <p><strong>Phone:</strong> ${body.phone || 'N/A'}</p>
    <p><strong>Address:</strong> ${body.address}</p>
    <p><strong>Services requested:</strong></p>
    <ul>
      ${formatServices(body.services)}
    </ul>
    <p><strong>Message:</strong></p>
    <p>${body.message || ''}</p>
  `;

  const text = `New contact request\n\nName: ${body.name}\nEmail: ${body.email}\nPhone: ${body.phone || 'N/A'}\nAddress: ${body.address}\nServices: ${Array.isArray(body.services) ? body.services.join(', ') : body.services}\nMessage: ${body.message || ''}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: [
      'akashdalla407@gmail.com',
      'singh.lovepreet88@gmail.com',
      'akashdalla408@gmail.com',
    ],
    subject: `New contact request — ${body.name}`,
    text,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully.');
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return Response.json({ ok: false, error: 'Failed to send email.' }, { status: 500 });
  }
}

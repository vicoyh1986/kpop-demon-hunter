import { Resend } from "resend";

export const getResend = () => new Resend(process.env.RESEND_API_KEY);

export async function sendConfirmationEmail(
  to: string,
  name: string,
  complaintId: string,
  plan: string
) {
  const resend = getResend();
  await resend.emails.send({
    from: "Aggrieved.sg <hello@aggrieved.sg>",
    to,
    subject: "We've received your complaint — we're on it",
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px">
        <h1 style="color:#1e3a5f">Aggrieved.sg</h1>
        <p>Hi ${name},</p>
        <p>Thank you for trusting us with your complaint. We've received your submission and our team will begin drafting your letter shortly.</p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0">
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Case ID</td><td style="padding:8px">${complaintId}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Plan</td><td style="padding:8px">${plan}</td></tr>
        </table>
        <p>You can track progress and download your letter from your <a href="https://aggrieved.sg/dashboard">dashboard</a>.</p>
        <p>If you have any questions, reply to this email or WhatsApp us at +65 9XXX XXXX.</p>
        <p>Warm regards,<br/>The Aggrieved.sg Team</p>
      </div>
    `,
  });
}

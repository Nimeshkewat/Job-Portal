import brevo from "../config/brevo.js";

export const sendMail = async (email: string, subject: string, htmlContent: string) => {
  const senderEmail = process.env.SENDER_EMAIL;

  await brevo.transactionalEmails.sendTransacEmail({
    sender: { email: senderEmail },
    to: [{ email }],
    subject,
    htmlContent,
  });
};

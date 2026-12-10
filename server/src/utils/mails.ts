import brevo from "../config/brevo.js";
import { ApiError } from "./api-error.js";

export const sendMail = async (email: string, subject: string, htmlContent: string) => {
  const senderEmail = process.env.SENDER_EMAIL;

  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: { email: senderEmail },
      to: [{ email }],
      subject,
      htmlContent,
    });
  } catch (error) {
    console.error("Brevo transactional email request failed:", error);
    const statusCode =
      typeof error === "object" &&
      error !== null &&
      "statusCode" in error &&
      typeof error.statusCode === "number"
        ? error.statusCode
        : undefined;

    if (statusCode === 503) {
      throw new ApiError(
        503,
        "Email delivery is temporarily unavailable. Please try again shortly.",
      );
    }

    throw new ApiError(502, "We couldn't send the email right now. Please try again later.");
  }
};

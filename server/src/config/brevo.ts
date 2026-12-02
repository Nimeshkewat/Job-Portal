import { BrevoClient } from "@getbrevo/brevo";
import { ApiError } from "../utils/api-error.js";

const apiKey = process.env.BREVO_API_KEY;
if (!apiKey) throw new ApiError(400, "BREVO_API_KEY environment variable is missing");

const brevo = new BrevoClient({ apiKey });
export default brevo;

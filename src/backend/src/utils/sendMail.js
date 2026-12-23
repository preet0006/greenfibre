import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

let cachedTransporter = null;
let cachedKey = "";

const getTransporter = () => {
    const user = (process.env.USER_EMAIL || "").trim();
    const pass = (process.env.USER_PASS || "").replace(/\s+/g, "");
    const host = (process.env.SMTP_HOST || "").trim();
    const port = Number(process.env.SMTP_PORT || 0);
    const key = `${host}:${port}:${user}:${pass.length}`;

    if (!user || !pass) return null;
    if (cachedTransporter && cachedKey === key) return cachedTransporter;

    const transportConfig = host
        ? {
              host,
              port: port || 587,
              secure: process.env.SMTP_SECURE === "true" || port === 465,
              pool: true,
              maxConnections: 5,
              maxMessages: 100,
              connectionTimeout: 10000,
              greetingTimeout: 10000,
              socketTimeout: 15000,
              auth: { user, pass },
          }
        : {
              service: "gmail",
              pool: true,
              maxConnections: 5,
              maxMessages: 100,
              connectionTimeout: 10000,
              greetingTimeout: 10000,
              socketTimeout: 15000,
              auth: { user, pass },
          };

    cachedTransporter = nodemailer.createTransport(transportConfig);
    cachedKey = key;
    return cachedTransporter;
};

export const sendMail = async (to, subject, message, attachments = []) => {
    try {
        const user = (process.env.USER_EMAIL || "").trim();
        const transporter = getTransporter();
        if (!transporter || !user) {
            console.warn("sendMail: USER_EMAIL or USER_PASS not set. Skipping email dispatch.");
            return false;
        }

        await transporter.sendMail({
            from: `"GreenFibre" <${user}>`,
            to,
            subject,
            html: message,
            attachments,
        });
        return true;
    } catch (error) {
        console.error("sendMail error:", error.code || "", error.message || error);
        return false;
    }
};


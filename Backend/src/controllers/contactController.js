import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);

export async function submitContact(req, res, next) {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim();
    const message = String(req.body.message || "").trim();

    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({ success: false, message: "Nama harus 2–80 karakter." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      return res.status(400).json({ success: false, message: "Alamat email tidak valid." });
    }
    if (message.length < 10 || message.length > 2000) {
      return res.status(400).json({ success: false, message: "Pesan harus 10–2000 karakter." });
    }

    if (env.smtpHost && env.smtpUser && env.smtpPass && env.contactTo) {
      const transporter = nodemailer.createTransport({
        host: env.smtpHost,
        port: env.smtpPort,
        secure: env.smtpPort === 465,
        auth: { user: env.smtpUser, pass: env.smtpPass }
      });
      await transporter.sendMail({
        from: `"Portfolio Contact" <${env.smtpUser}>`,
        to: env.contactTo,
        replyTo: email,
        subject: `Pesan portfolio dari ${escapeHtml(name)}`,
        text: `Nama: ${name}\nEmail: ${email}\n\n${message}`
      });
    } else {
      console.log("Pesan kontak diterima:", { name: escapeHtml(name), email: escapeHtml(email), message: escapeHtml(message) });
    }

    res.status(201).json({ success: true, message: "Pesan berhasil dikirim!" });
  } catch (error) {
    next(error);
  }
}

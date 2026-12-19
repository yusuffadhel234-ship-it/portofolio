import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { sendContact } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);
  const ref = useScrollReveal();

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setStatus({ type: "", text: "" });
    setSending(true);
    try {
      const response = await sendContact(form);
      setStatus({ type: "success", text: response.message });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="section-heading"><span>04</span><h2>Contact Me</h2><div /></div>
      <div className="contact-grid">
        <div className="contact-intro">
          <span className="prompt-label">&gt; initialize_connection</span>
          <h3>Tertarik bekerja<br />bersama?</h3>
          <p>Kirim pesan untuk kolaborasi, diskusi proyek, atau sekadar menyapa.</p>
          <p className="contact-email"><span>@</span> yusuffadhel234@gmail.com</p>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>
            <span>$ name</span>
            <input name="name" value={form.name} onChange={update} minLength="2" maxLength="80" required placeholder="Nama Anda" />
          </label>
          <label>
            <span>$ email</span>
            <input type="email" name="email" value={form.email} onChange={update} maxLength="120" required placeholder="nama@email.com" />
          </label>
          <label>
            <span>$ message</span>
            <textarea name="message" value={form.message} onChange={update} minLength="10" maxLength="2000" required rows="5" placeholder="Tulis pesan..." />
          </label>
          <button className="btn btn-primary" type="submit" disabled={sending}>
            {sending ? "Mengirim..." : "Send Message"} <FiSend />
          </button>
          {status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
        </form>
      </div>
    </section>
  );
}

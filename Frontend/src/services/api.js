const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || "Permintaan gagal.");
  return body;
}

export const getProjects = () => request("/projects");
export const getSkills = () => request("/skills");
export const sendContact = (data) =>
  request("/contact", { method: "POST", body: JSON.stringify(data) });

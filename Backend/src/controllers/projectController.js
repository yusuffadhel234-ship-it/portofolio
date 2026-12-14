import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function readJson(fileName) {
  const filePath = path.resolve(__dirname, "..", "data", fileName);
  return JSON.parse(await readFile(filePath, "utf8"));
}

export async function getProjects(req, res, next) {
  try {
    res.json({ success: true, data: await readJson("projects.json") });
  } catch (error) {
    next(error);
  }
}

export async function getSkills(req, res, next) {
  try {
    res.json({ success: true, data: await readJson("skills.json") });
  } catch (error) {
    next(error);
  }
}

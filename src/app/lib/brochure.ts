import fs from "fs";
import path from "path";
import pdf from "pdf-parse";

let cachedText: string | null = null;

export async function getBrochureText(): Promise<string> {
  if (cachedText) return cachedText;

  const filePath = path.join(process.cwd(), "public", "creta-brochure.pdf");
  const buffer = fs.readFileSync(filePath);
  const data = await pdf(buffer);
  cachedText = data.text;
  return cachedText;
}
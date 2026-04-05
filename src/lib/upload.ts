import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const UPLOAD_DIR = process.env.UPLOAD_DIR || "./public/uploads";

export async function saveUploadedFile(
  file: File,
  orgId: string,
  subfolder: string = "general"
): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name) || ".bin";
  const filename = `${uuidv4()}${ext}`;
  const dirPath = path.join(UPLOAD_DIR, orgId, subfolder);
  const filePath = path.join(dirPath, filename);

  await mkdir(dirPath, { recursive: true });
  await writeFile(filePath, buffer);

  // Return the public URL path
  return `/uploads/${orgId}/${subfolder}/${filename}`;
}

export function getUploadUrl(relativePath: string): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return `${appUrl}${relativePath}`;
}

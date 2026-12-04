import { useState } from "react";
import { serviceLinks } from "@/lib/site";

const maxBytes = 20 * 1024 * 1024;

function putFile(url: string, file: File, onProgress: (share: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (event) => event.lengthComputable && onProgress(event.loaded / event.total);
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error()));
    xhr.onerror = () => reject(new Error());
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.send(file);
  });
}

export function usePdfUpload() {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function upload(file?: File) {
    if (!file || progress !== null) return;
    setError("");
    if (file.type !== "application/pdf" || !file.name.toLowerCase().endsWith(".pdf"))
      return setError("Choose a PDF file.");
    if (!file.size) return setError("Choose a PDF file that is not empty.");
    if (file.size > maxBytes) return setError("Choose a PDF file up to 20 MB.");
    setProgress(0);
    try {
      const response = await fetch(serviceLinks.pdfUpload, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
          fileSize: file.size,
          contentType: file.type,
        }),
      });
      const { sessionId, uploadUrl } = await response.json();
      if (!response.ok || !sessionId || !uploadUrl) throw new Error();
      await putFile(uploadUrl, file, setProgress);
      const next = new URL(serviceLinks.pdfRegistration);
      next.searchParams.set("uploadSession", sessionId);
      window.location.href = next.toString();
    } catch {
      setProgress(null);
      setError("The upload failed. Try again.");
    }
  }

  return { progress, error, setError, upload };
}

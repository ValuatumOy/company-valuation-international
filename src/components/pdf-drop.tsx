"use client";

import { useState, type DragEvent } from "react";
import { usePdfUpload } from "./use-pdf-upload";

export function PdfDrop() {
  const [dragging, setDragging] = useState(false);
  const { progress, error, upload } = usePdfUpload();

  function drop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    upload(event.dataTransfer.files[0]);
  }

  return (
    <label
      className={`pdf-drop${dragging ? " dragging" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={drop}
    >
      <input
        type="file"
        accept=".pdf,application/pdf"
        disabled={progress !== null}
        onChange={(event) => {
          upload(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {progress === null ? (
        <>
          <strong>Choose a financial statement PDF</strong>
          <span>Or drop it here. Up to 20 MB.</span>
          <span>After the upload, you create an account to open your first report free.</span>
        </>
      ) : (
        <>
          <strong role="status">Uploading… {Math.round(progress * 100)}%</strong>
          <span>Next, create an account to open your report.</span>
        </>
      )}
      {error && <span className="pdf-drop-error" role="alert">{error}</span>}
    </label>
  );
}

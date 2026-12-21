"use client";

import { CheckIcon, ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
};

export default function CopyEmailButton({ email, label, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context / permissions): fall back to mailto
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn-ghost text-xs" aria-live="polite">
      {copied ? (
        <CheckIcon className="h-4 w-4 text-success" />
      ) : (
        <ClipboardDocumentIcon className="h-4 w-4" />
      )}
      {copied ? copiedLabel : label}
    </button>
  );
}

"use client";

import React from "react";

export const RESUME_HREF = "/Akshay_Verma_Resume.pdf";
export const RESUME_FILENAME = "Akshay_Verma_Resume.pdf";

export function openResumeInNewTabAndDownload(
  event: React.MouseEvent<HTMLAnchorElement>
) {
  event.preventDefault();
  window.open(RESUME_HREF, "_blank", "noopener,noreferrer");

  const link = document.createElement("a");
  link.href = RESUME_HREF;
  link.download = RESUME_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function ResumeLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={RESUME_HREF}
      target="_blank"
      rel="noopener noreferrer"
      download={RESUME_FILENAME}
      className={className}
      onClick={(event) => {
        openResumeInNewTabAndDownload(event);
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}

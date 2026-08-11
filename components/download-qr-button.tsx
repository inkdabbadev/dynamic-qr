"use client";

import QRCode from "qrcode";
import { Download } from "lucide-react";
import { useState } from "react";

interface DownloadQrButtonProps {
  slug: string;
  qrUrl: string;
  format: "png" | "svg";
}

const qrOptions = {
  errorCorrectionLevel: "H" as const,
  margin: 4,
  color: {
    dark: "#000000",
    light: "#ffffff",
  },
};

const printSize = {
  widthCm: 5.5,
  heightCm: 6.5,
  dpi: 600,
};

function cmToPixels(value: number) {
  return Math.round((value / 2.54) * printSize.dpi);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to prepare QR image."));
    image.src = src;
  });
}

async function createPrintPng(qrUrl: string) {
  const width = cmToPixels(printSize.widthCm);
  const height = cmToPixels(printSize.heightCm);
  const qrSize = Math.min(width, height);
  const qrDataUrl = await QRCode.toDataURL(qrUrl, {
    ...qrOptions,
    width: qrSize,
  });
  const qrImage = await loadImage(qrDataUrl);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to prepare QR canvas.");
  }

  canvas.width = width;
  canvas.height = height;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(qrImage, (width - qrSize) / 2, (height - qrSize) / 2);

  return canvas.toDataURL("image/png");
}

async function createPrintSvg(qrUrl: string) {
  const qrSvg = await QRCode.toString(qrUrl, {
    ...qrOptions,
    type: "svg",
  });
  const parsed = new DOMParser().parseFromString(qrSvg, "image/svg+xml");
  const sourceSvg = parsed.documentElement;
  const sourceViewBox = sourceSvg.getAttribute("viewBox") ?? "0 0 41 41";
  const sourceContent = sourceSvg.innerHTML;
  const widthUnits = 550;
  const heightUnits = 650;
  const qrUnits = 550;
  const qrOffsetY = (heightUnits - qrUnits) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="55mm" height="65mm" viewBox="0 0 ${widthUnits} ${heightUnits}" shape-rendering="crispEdges">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <svg x="0" y="${qrOffsetY}" width="${qrUnits}" height="${qrUnits}" viewBox="${sourceViewBox}" shape-rendering="crispEdges">
    ${sourceContent}
  </svg>
</svg>`;
}

export function DownloadQrButton({ slug, qrUrl, format }: DownloadQrButtonProps) {
  const [busy, setBusy] = useState(false);

  async function downloadQr() {
    setBusy(true);

    try {
      const anchor = document.createElement("a");
      anchor.download = `${slug}-qr.${format}`;

      if (format === "png") {
        anchor.href = await createPrintPng(qrUrl);
      } else {
        const svg = await createPrintSvg(qrUrl);
        const blob = new Blob([svg], { type: "image/svg+xml" });
        anchor.href = URL.createObjectURL(blob);
      }

      anchor.click();

      if (format === "svg") {
        URL.revokeObjectURL(anchor.href);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={downloadQr}
      disabled={busy}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
    >
      <Download aria-hidden="true" className="size-4" />
      {busy ? "Preparing" : `Download ${format.toUpperCase()}`}
    </button>
  );
}

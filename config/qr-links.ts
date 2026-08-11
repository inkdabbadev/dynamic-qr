export interface QRLink {
  name: string;
  destination: string;
  enabled: boolean;
  description?: string;
  fallback?: string;
}

export const qrLinks: Record<string, QRLink> = {
  main: {
    name: "Main Website",
    description: "Primary company QR",
    destination: "https://inkdabba.com",
    enabled: true,
  },
  brochure: {
    name: "Company Brochure",
    destination: "https://example.com/brochure",
    enabled: true,
  },
  contact: {
    name: "Contact",
    destination: "https://example.com/contact",
    enabled: true,
  },
  "test-disabled": {
    name: "Disabled Test QR",
    destination: "https://example.com",
    fallback: "https://example.com/help",
    enabled: false,
  },
};
